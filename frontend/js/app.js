/* ============================================================
   公共脚本：所有页面都引这一个。
     1. api()       —— 统一请求，自动带 CSRF 令牌、自动处理错误
     2. toast()     —— 页面顶部的小提示
     3. renderNav() —— 悬浮岛式侧边栏（自动显示登录/未登录状态）
     4. 滚动动效    —— 进入视口浮现、首屏视差、数字滚动、轨道横向滚动
     5. 增强层      —— 滚动进度条、回到顶部、鼠标光斑、按钮涟漪、卡片倾斜、大图渐显
   ============================================================ */

let csrfToken = '';
let currentUser = null;

/* ---------- 1. 请求封装 ---------- */

// 先领一个 CSRF 令牌。页面加载时调用一次即可。
async function ensureCsrf() {
    if (csrfToken) return csrfToken;
    const r = await fetch('/api/auth/csrf', { credentials: 'same-origin' });
    const j = await r.json();
    csrfToken = j.data.token;
    return csrfToken;
}

/**
 * 调用后端接口。
 * @param path  例如 '/api/cities'
 * @param opt   { method: 'POST', body: {...} }
 * @returns 后端返回的 data 字段；失败时抛出异常
 */
async function api(path, opt = {}) {
    const method = (opt.method || 'GET').toUpperCase();

    // 静态托管（GitHub Pages 等）没有后端，交给 demo.js 用数据快照应答
    if (window.DEMO_MODE && window.demoApi) {
        return window.demoApi(path, method);
    }

    const headers = { 'Accept': 'application/json' };
    const cfg = { method, credentials: 'same-origin', headers };

    if (method !== 'GET' && method !== 'HEAD') {
        await ensureCsrf();
        headers['X-CSRF-Token'] = csrfToken;
    }
    if (opt.form !== undefined) {
        // 上传文件用：Content-Type 交给浏览器自己带（含 boundary），不要手动设
        cfg.body = opt.form;
    } else if (opt.body !== undefined) {
        headers['Content-Type'] = 'application/json';
        cfg.body = typeof opt.body === 'string' ? opt.body : JSON.stringify(opt.body);
    }

    let res;
    try {
        res = await fetch(path, cfg);
    } catch (e) {
        throw new AppError(5000, '连不上服务器，请确认程序还在运行');
    }

    let json;
    try {
        json = await res.json();
    } catch (e) {
        throw new AppError(5000, '服务器返回格式不对（HTTP ' + res.status + '）');
    }

    if (json.code !== 0) {
        // 登录状态失效：回登录页，并记住原来想去的页面
        if (json.code === 2000 && !path.startsWith('/api/auth/')) {
            location.href = 'login.html?from=' + encodeURIComponent(location.pathname + location.search);
            throw new AppError(json.code, json.message);
        }
        throw new AppError(json.code, json.message);
    }
    return json.data;
}

class AppError extends Error {
    constructor(code, message) {
        super(message);
        this.code = code;
    }
}

/* ---------- 2. 小提示 ---------- */

function toast(message, type = '') {
    let box = document.getElementById('toast-box');
    if (!box) {
        box = document.createElement('div');
        box.id = 'toast-box';
        document.body.appendChild(box);
    }
    const el = document.createElement('div');
    el.className = 'toast ' + type;
    el.textContent = message;          // 用 textContent，防止留言内容里的脚本被当代码执行
    box.appendChild(el);
    setTimeout(() => el.remove(), 2600);
}

// 统一的错误处理：把后端的话原样显示出来，别自己编
function showError(e) {
    const msg = e && e.message ? e.message : '操作失败';
    toast(msg, 'error');
    console.error(e);
}

/* ---------- 3. 悬浮岛侧边栏 ---------- */

// 线性图标（24×24，描边由 CSS 控制），不引图标库
const ICONS = {
    compass: '<circle cx="12" cy="12" r="9"/><path d="M15.4 8.6l-2.1 4.7-4.7 2.1 2.1-4.7z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    chart: '<path d="M4 20V11M9.5 20V4M15 20v-6M20.5 20H3"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 21c0-4 3.4-6.2 7.5-6.2s7.5 2.2 7.5 6.2"/>',
    shield: '<path d="M12 3l8 3.8v5.6c0 4.9-3.3 7.6-8 8.6-4.7-1-8-3.7-8-8.6V6.8z"/>',
    out: '<path d="M15 12H4M10 8l-4 4 4 4M14.5 4H19v16h-4.5"/>'
};

function svgIcon(name) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
}

// 侧边栏分组：顺序即视觉顺序
const NAV_ITEMS = [
    { group: '开始' },
    { href: 'index.html', text: '目的地', icon: 'compass' },
    { href: 'plan-new.html', text: '做规划', icon: 'plus' },
    { group: '我的' },
    { href: 'my-plans.html', text: '我的行程', icon: 'calendar' },
    { href: 'stats.html', text: '数据看板', icon: 'chart' },
    { href: 'profile.html', text: '个人中心', icon: 'user' }
];

function el(tag, cls, html) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html !== undefined) n.innerHTML = html;
    return n;
}

async function renderNav() {
    // 先问后端当前登录的是谁
    try {
        const me = await api('/api/auth/me');
        currentUser = me.user;
    } catch (e) {
        currentUser = null;
    }

    const here = location.pathname.split('/').pop() || 'index.html';
    const sider = el('aside', 'sider');

    // 品牌区
    sider.appendChild(el('a', 'sider-brand',
        '<span class="mark">TR</span>' +
        '<span class="txt">行迹<small>travel planner</small></span>'));
    sider.querySelector('.sider-brand').href = 'index.html';

    // 导航区
    const nav = el('nav', 'sider-nav');
    NAV_ITEMS.forEach(it => {
        if (it.group) {
            nav.appendChild(el('div', 'sider-group', it.group));
            return;
        }
        const a = el('a', 'sider-link' + (here === it.href ? ' active' : ''),
            svgIcon(it.icon) + '<span>' + it.text + '</span>');
        a.href = it.href;
        nav.appendChild(a);
    });

    // 管理员才有后台入口
    if (currentUser && currentUser.role === 'ADMIN') {
        nav.appendChild(el('div', 'sider-group', '管理'));
        const a = el('a', 'sider-link' + (here === 'admin.html' ? ' active' : ''),
            svgIcon('shield') + '<span>后台管理</span>');
        a.href = 'admin.html';
        nav.appendChild(a);
    }
    sider.appendChild(nav);

    // 底部：用户 / 登录入口
    const foot = el('div', 'sider-foot');
    if (currentUser) {
        const displayName = currentUser.nickname || currentUser.username;
        const u = el('a', 'sider-user',
            '<span class="sider-avatar">' + escapeHtml(displayName.slice(0, 1)) + '</span>' +
            '<span class="who"><b></b><span></span></span>');
        u.href = 'profile.html';
        u.querySelector('b').textContent = displayName;
        u.querySelector('.who span').textContent = currentUser.role === 'ADMIN' ? '管理员' : '旅行者';
        foot.appendChild(u);

        const out = el('a', 'sider-out', svgIcon('out') + '<span>退出登录</span>');
        out.href = 'javascript:void(0)';
        out.onclick = async () => {
            try {
                await api('/api/auth/logout', { method: 'POST' });
            } catch (e) { /* 退出失败也当成功，前端清状态就行 */ }
            csrfToken = '';
            location.href = 'login.html';
        };
        foot.appendChild(out);
    } else {
        const login = el('a', 'btn block', '登录 / 注册');
        login.href = 'login.html';
        login.style.marginTop = '4px';
        foot.appendChild(login);
    }
    sider.appendChild(foot);

    // 实时时钟：每秒走一次，放在用户区下面
    sider.appendChild(el('div', 'sider-live',
        '<i class="dot"></i><span>实时</span><b id="sider-clock">--:--:--</b>'));

    // 挂到 body 最前面（.sider 是 fixed，位置不受影响）
    document.body.insertBefore(sider, document.body.firstChild);

    // 侧边栏是异步渲染的，时钟要等它挂上去再启动
    startClock();

    // 小屏时底部胶囊条需要占位，避免内容被压
    document.body.classList.add('has-sider');
}

/* ---------- 4. 滚动动效 ---------- */

const REDUCE = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * 进入视口时浮现。
 * 注意：类名是 JS 加的 —— 万一脚本没跑起来，内容依然是可见的，不会白屏。
 */
function initReveal() {
    if (REDUCE || !('IntersectionObserver' in window)) return;
    const targets = document.querySelectorAll(
        '.page-head, .hero, .section-head, .card, .stat-cell, .flip, .rail-item, .step, .day-block, .table-wrap, .budget-cell'
    );
    const io = new IntersectionObserver((entries) => {
        entries.forEach(en => {
            if (!en.isIntersecting) return;
            en.target.classList.add('in');
            io.unobserve(en.target);
        });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });

    targets.forEach((n, i) => {
        if (n.dataset.noReveal !== undefined) return;
        n.classList.add('reveal');
        // 同屏内做一点错峰，最多 240ms，避免像排队
        n.style.setProperty('--d', Math.min(i % 6, 5) * 60 + 'ms');
        io.observe(n);
    });

    // 安全网：异步渲染出来的节点有可能错过第一次观察，1.2 秒后把视口内还没浮现的直接显示出来
    setTimeout(() => {
        document.querySelectorAll('.reveal:not(.in)').forEach(n => {
            const r = n.getBoundingClientRect();
            if (r.top < window.innerHeight && r.bottom > 0) n.classList.add('in');
        });
    }, 1200);
}

/** 首屏图片视差：只处理 .hero-media，滚动时轻微上移 */
function initParallax() {
    if (REDUCE) return;
    const media = document.querySelectorAll('.hero-media');
    if (!media.length) return;
    let ticking = false;
    const apply = () => {
        const y = window.scrollY;
        media.forEach(m => {
            const rect = m.parentElement.getBoundingClientRect();
            if (rect.bottom < -200 || rect.top > window.innerHeight + 200) return;
            const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * -0.06;
            m.style.transform = 'translate3d(0,' + offset.toFixed(2) + 'px,0)';
        });
        ticking = false;
    };
    window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(apply);
    }, { passive: true });
    apply();
    void 0;
}

/**
 * 数字滚动：HTML 上写 <span class="num count" data-count="1280">0</span>
 * 进入视口后从 0 滚到目标值。
 */
function initCountUp() {
    const nodes = document.querySelectorAll('[data-count]');
    if (!nodes.length) return;

    const run = (node) => {
        const target = parseFloat(node.dataset.count) || 0;
        const decimals = (node.dataset.decimals | 0);
        if (REDUCE) {
            node.textContent = target.toFixed(decimals);
            return;
        }
        const dur = 900;
        const t0 = performance.now();
        const tick = (t) => {
            const p = Math.min(1, (t - t0) / dur);
            // easeOutCubic
            const e = 1 - Math.pow(1 - p, 3);
            node.textContent = (target * e).toFixed(decimals);
            if (p < 1) requestAnimationFrame(tick);
            else node.textContent = target.toFixed(decimals);
        };
        requestAnimationFrame(tick);
    };

    if (!('IntersectionObserver' in window)) {
        nodes.forEach(run);
        return;
    }
    const io = new IntersectionObserver((entries) => {
        entries.forEach(en => {
            if (!en.isIntersecting) return;
            run(en.target);
            io.unobserve(en.target);
        });
    }, { threshold: 0.4 });
    nodes.forEach(n => io.observe(n));
}

/**
 * 横向轨道：只做「滚动」，不再支持按住拖拽。
 * 三种滚动方式：鼠标滚轮（纵向滚动量转横向）、左右箭头按钮、键盘方向键。
 * 到底或到头时自动放行，不会把页面纵向滚动卡住。
 */
function initRailScroll() {
    document.querySelectorAll('.rail').forEach(rail => {
        // 带 data-auto 的轨道交给 initRailAuto()，两边都绑会互相打架
        if (rail.hasAttribute('data-auto')) return;
        const wrap = rail.closest('.rail-wrap');
        const prev = wrap ? wrap.querySelector('.rail-btn.prev') : null;
        const next = wrap ? wrap.querySelector('.rail-btn.next') : null;
        const bar = wrap && wrap.parentElement
            ? wrap.parentElement.querySelector('.rail-progress i')
            : null;

        const maxScroll = () => rail.scrollWidth - rail.clientWidth;

        const sync = () => {
            const m = maxScroll();
            const p = m > 0 ? rail.scrollLeft / m : 0;
            if (bar) bar.style.transform = 'scaleX(' + Math.max(0.04, p).toFixed(4) + ')';
            if (prev) prev.disabled = rail.scrollLeft <= 2;
            if (next) next.disabled = rail.scrollLeft >= m - 2;
            rail.classList.toggle('is-end', m - rail.scrollLeft <= 2);
        };

        const step = (dir) => {
            rail.scrollBy({
                left: dir * rail.clientWidth * 0.82,
                behavior: REDUCE ? 'auto' : 'smooth'
            });
        };

        if (prev) prev.addEventListener('click', () => step(-1));
        if (next) next.addEventListener('click', () => step(1));

        // 滚轮：纵向滚动量转成横向。到头了就放行，页面照常往下滚
        rail.addEventListener('wheel', (e) => {
            if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
            const m = maxScroll();
            if (m <= 0) return;
            const atStart = rail.scrollLeft <= 1;
            const atEnd = rail.scrollLeft >= m - 1;
            if ((e.deltaY > 0 && atEnd) || (e.deltaY < 0 && atStart)) return;
            e.preventDefault();
            rail.scrollLeft += e.deltaY;
        }, { passive: false });

        rail.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
            else if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
        });

        let ticking = false;
        rail.addEventListener('scroll', () => {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(() => { sync(); ticking = false; });
        }, { passive: true });
        window.addEventListener('resize', sync);
        sync();
    });
}

/**
 * 自动横向滚动：把轨道里的内容复制一份接在后面，滚到第一份末尾时瞬移回开头，
 * 看起来就是一条没有尽头的环。
 *   - 鼠标移上去、轨道有焦点时暂停，移开继续
 *   - 点箭头 / 按方向键手动滚，滚完停 2.2 秒再自动接着走
 *   - 轨道滚出屏幕时也停，不白烧帧
 *   - 「暂停」按钮可以彻底关掉自动滚动
 * 故意不抢鼠标滚轮：轨道自己会走，滚轮留给页面上下滚，
 * 否则滚到这一段时页面会被卡住。
 */
function initRailAuto() {
    document.querySelectorAll('.rail[data-auto]').forEach(rail => {
        const wrap = rail.closest('.rail-wrap');
        const section = rail.closest('section');
        const prev = wrap ? wrap.querySelector('.rail-btn.prev') : null;
        const next = wrap ? wrap.querySelector('.rail-btn.next') : null;
        const bar = section ? section.querySelector('.rail-progress i') : null;
        const toggle = section ? section.querySelector('.rail-toggle') : null;

        const originals = Array.from(rail.children);
        if (!originals.length) return;

        // 自动滚动时不要入场淡入 —— 一边滚一边淡会显得很脏
        originals.forEach(n => { n.dataset.noReveal = ''; });

        const SPEED = 0.7;     // 60fps 下每帧走多少像素
        const HOLD = 2200;     // 手动操作后停多久再自动接着走
        let period = 0;        // 一份内容有多宽，滚过一个周期就跳回开头
        let pos = rail.scrollLeft;
        let ours = false;      // 上一帧的位置是不是我们自己写的
        let paused = false;    // 用户按了「暂停」
        let hovering = false;  // 鼠标停在轨道上 / 轨道有焦点
        let visible = true;    // 轨道在不在屏幕里
        let holdTimer = null;
        let copies = 0;

        const addCopy = () => {
            copies += 1;
            originals.forEach(n => {
                const c = n.cloneNode(true);
                c.dataset.noReveal = '';
                c.setAttribute('aria-hidden', 'true');
                rail.appendChild(c);
            });
            const head = rail.children[originals.length * copies];
            if (head) head.dataset.copy = String(copies);
            return head;
        };

        const measure = () => {
            const head = rail.querySelector('[data-copy="1"]') || addCopy();
            if (!head) return false;
            period = head.offsetLeft - originals[0].offsetLeft;
            if (period <= 0) return false;
            // 内容至少要有「一份 + 一屏」，不然滚到头接不上
            let guard = 0;
            while (rail.scrollWidth < rail.clientWidth + period && guard < 4) {
                addCopy();
                guard += 1;
            }
            return true;
        };

        const sync = () => {
            if (!bar || period <= 0) return;
            const p = (((rail.scrollLeft % period) + period) % period) / period;
            bar.style.transform = 'scaleX(' + Math.max(0.04, p).toFixed(4) + ')';
        };

        const hold = () => {
            if (holdTimer) clearTimeout(holdTimer);
            holdTimer = setTimeout(() => { holdTimer = null; }, HOLD);
        };

        const running = () => !paused && !hovering && !holdTimer && visible;

        const step = (dir) => {
            hold();
            // 往回滚时先跳到上一份，保证有路可退
            if (dir < 0 && rail.scrollLeft < period * 0.5) rail.scrollLeft += period;
            requestAnimationFrame(() => {
                rail.scrollBy({
                    left: dir * rail.clientWidth * 0.82,
                    behavior: REDUCE ? 'auto' : 'smooth'
                });
            });
        };

        if (prev) prev.addEventListener('click', () => step(-1));
        if (next) next.addEventListener('click', () => step(1));
        rail.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
            else if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
        });

        rail.addEventListener('pointerenter', () => { hovering = true; });
        rail.addEventListener('pointerleave', () => { hovering = false; });
        rail.addEventListener('focusin', () => { hovering = true; });
        rail.addEventListener('focusout', () => { hovering = false; });
        rail.addEventListener('pointerdown', hold);
        rail.addEventListener('touchstart', hold, { passive: true });

        if (toggle) {
            toggle.addEventListener('click', () => {
                paused = !paused;
                toggle.setAttribute('aria-pressed', paused ? 'true' : 'false');
                const label = toggle.querySelector('span');
                if (label) label.textContent = paused ? '继续' : '暂停';
                rail.classList.toggle('is-paused', paused);
            });
        }

        if ('IntersectionObserver' in window) {
            new IntersectionObserver((entries) => {
                entries.forEach(en => { visible = en.isIntersecting; });
            }, { threshold: 0.01 }).observe(rail);
        }

        window.addEventListener('resize', () => { measure(); sync(); });

        if (!measure()) return;
        sync();

        let last = null;
        const frame = (t) => {
            requestAnimationFrame(frame);
            // rAF 给的时间戳是这一帧开始的时刻，可能比上一帧结束时还早，
            // 所以 dt 必须夹到 0 以上，否则 pos 会往回走、被回绕到周期末尾
            const dt = last === null ? 16.7 : Math.max(0, Math.min(64, t - last));
            last = t;

            if (!running() || period <= 0) {
                pos = rail.scrollLeft;
                ours = false;
                return;
            }
            // 停过之后位置以浏览器的为准，人可能手动滚过
            if (!ours) pos = rail.scrollLeft;

            pos += SPEED * (dt / 16.7);
            if (pos >= period) pos -= period;
            if (pos < 0) pos += period;

            rail.scrollLeft = pos;
            ours = true;
            sync();
        };
        requestAnimationFrame(frame);
    });
}

/**
 * 首屏遮罩展开：往下滚时，图片窗口向外铺满整块首屏。
 * 进度写进 CSS 变量 --open（0 → 1），具体怎么变由 style.css 决定。
 */
function initHeroExpand() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    let ticking = false;
    const apply = () => {
        const span = Math.max(1, hero.offsetHeight * 0.55);
        const p = Math.min(1, Math.max(0, window.scrollY / span));
        hero.style.setProperty('--open', p.toFixed(3));
        ticking = false;
    };
    window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(apply);
    }, { passive: true });
    apply();
}

/** 侧边栏里的实时时钟：每秒走一次，证明页面是活的 */
function startClock() {
    const node = document.getElementById('sider-clock');
    if (!node) return;
    const pad = n => String(n).padStart(2, '0');
    const tick = () => {
        const d = new Date();
        node.textContent = pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
    };
    tick();
    setInterval(tick, 1000);
}

/**
 * 全站交互增强层。全部靠 JS 注入，不改各页面的 HTML 结构，
 * 所以 13 个页面一次生效。
 *   - 顶部滚动进度条 / 回到顶部
 *   - 鼠标跟随光斑（仅桌面）
 *   - 按钮点击涟漪
 *   - 卡片 3D 倾斜 + 高光
 *   - 大图模糊渐显
 */
function initEnhance() {
    const fine = window.matchMedia && window.matchMedia('(hover: hover)').matches;

    /* --- 顶部滚动进度条 + 回到顶部 --- */
    const bar = el('div', 'scroll-progress');
    document.body.appendChild(bar);

    const top = el('button', 'to-top');
    top.type = 'button';
    top.setAttribute('aria-label', '回到顶部');
    top.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';
    top.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: REDUCE ? 'auto' : 'smooth' });
    });
    document.body.appendChild(top);

    let ticking = false;
    const onScroll = () => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        const p = max > 0 ? window.scrollY / max : 0;
        bar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
        top.classList.toggle('show', window.scrollY > 360);
        ticking = false;
    };
    window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(onScroll);
    }, { passive: true });
    onScroll();

    /* --- 鼠标跟随光斑 --- */
    if (fine && !REDUCE) {
        const glow = el('div', 'cursor-glow');
        document.body.appendChild(glow);
        let mx = 0, my = 0, pending = false;
        window.addEventListener('pointermove', (e) => {
            mx = e.clientX; my = e.clientY;
            if (pending) return;
            pending = true;
            requestAnimationFrame(() => {
                glow.style.setProperty('--mx', mx + 'px');
                glow.style.setProperty('--my', my + 'px');
                pending = false;
            });
        }, { passive: true });
    }

    /* --- 按钮涟漪 --- */
    if (!REDUCE) {
        document.addEventListener('pointerdown', (e) => {
            const btn = e.target.closest('.btn');
            if (!btn || btn.disabled) return;
            const r = btn.getBoundingClientRect();
            const size = Math.max(r.width, r.height);
            const dot = el('span', 'ripple');
            dot.style.width = dot.style.height = size + 'px';
            dot.style.left = (e.clientX - r.left) + 'px';
            dot.style.top = (e.clientY - r.top) + 'px';
            btn.appendChild(dot);
            setTimeout(() => dot.remove(), 700);
        });
    }

    /* --- 卡片 3D 倾斜 + 跟随高光 --- */
    if (fine && !REDUCE) {
        document.querySelectorAll('.card, .spot-card, .stat-cell, .food-cell').forEach(n => {
            if (n.dataset.noTilt !== undefined) return;
            if (n.closest('.modal') || n.closest('.sider')) return;
            n.classList.add('tilt');
            n.addEventListener('pointermove', (e) => {
                const r = n.getBoundingClientRect();
                const x = (e.clientX - r.left) / r.width - .5;
                const y = (e.clientY - r.top) / r.height - .5;
                n.style.setProperty('--rx', (-y * 4.5).toFixed(2) + 'deg');
                n.style.setProperty('--ry', (x * 4.5).toFixed(2) + 'deg');
                n.style.setProperty('--gx', (e.clientX - r.left).toFixed(1) + 'px');
                n.style.setProperty('--gy', (e.clientY - r.top).toFixed(1) + 'px');
            });
            n.addEventListener('pointerleave', () => {
                n.style.setProperty('--rx', '0deg');
                n.style.setProperty('--ry', '0deg');
            });
        });
    }

    /* --- 大图模糊渐显：先糊后清，比直接出现有质感 --- */
    document.querySelectorAll('.hero-media img, .flip-front img, .rail-item img, .spot-thumb, .auth-visual img')
        .forEach(img => {
            if (img.dataset.noFade !== undefined) return;
            if (img.complete && img.naturalWidth) {
                img.classList.add('img-in');
                return;
            }
            img.classList.add('img-wait');
            img.addEventListener('load', () => {
                img.classList.remove('img-wait');
                img.classList.add('img-in');
            }, { once: true });
            img.addEventListener('error', () => img.classList.remove('img-wait'), { once: true });
        });
}

/** 卡片翻面：触屏没有 hover，点一下翻过来 */
function initFlipTap() {
    document.querySelectorAll('.flip').forEach(card => {
        card.addEventListener('click', e => {
            if (!window.matchMedia('(hover: none)').matches) return;
            if (!card.classList.contains('on')) {
                e.preventDefault();
                card.classList.add('on');
            }
        });
    });
}

// 统一在 DOM 就绪后初始化动效
document.addEventListener('DOMContentLoaded', () => {
    initRailAuto();   // 要排在 initReveal 前面：自动轨道里的卡片不做入场淡入
    initReveal();
    initParallax();
    initCountUp();
    initRailScroll();
    initHeroExpand();
    initFlipTap();
    initEnhance();
    startClock();
});

/* ---------- 5. 小工具 ---------- */

function money(n) {
    if (n === null || n === undefined) return '—';
    return '¥' + Number(n).toFixed(0);
}

function escapeHtml(s) {
    if (s === null || s === undefined) return '';
    return String(s)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

// 从地址栏取参数
function query(name) {
    return new URLSearchParams(location.search).get(name);
}

// 校验登录，没登录就跳走（页面级调用）
// 注意：/api/auth/me 没登录时返回的是 code=0 + user=null，不能只看请求成功
async function requireLogin() {
    let me = null;
    try {
        me = await api('/api/auth/me');
    } catch (e) {
        me = null;
    }
    currentUser = me ? me.user : null;
    if (!currentUser) {
        location.href = 'login.html?from=' + encodeURIComponent(location.pathname + location.search);
        throw new AppError(2000, '请先登录');
    }
    return currentUser;
}
