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
        // 登录状态失效：不再把人踢到另一个页面，原地弹出登录卡片，登录完刷新本页
        if (json.code === 2000 && !path.startsWith('/api/auth/')) {
            openAuthModal('login');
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
        const login = el('button', 'btn block', '登录 / 注册');
        login.type = 'button';
        login.style.marginTop = '4px';
        login.onclick = () => openAuthModal('login');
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

/** 重新挂一次侧边栏：登录状态变了但页面不刷新时用（登录名、后台入口都要跟着变） */
async function mountNav() {
    const old = document.querySelector('.sider');
    if (old) old.remove();
    await renderNav();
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
 * 故意不抢鼠标滚轮：轨道自己会走，滚轮留给页面上下滚，
 * 否则滚到这一段时页面会被卡住。
 * 不做「暂停」按钮 —— 鼠标移上去本来就会停，再加一个按钮就是重复功能。
 */
function initRailAuto() {
    document.querySelectorAll('.rail[data-auto]').forEach(rail => {
        const wrap = rail.closest('.rail-wrap');
        const section = rail.closest('section');
        const prev = wrap ? wrap.querySelector('.rail-btn.prev') : null;
        const next = wrap ? wrap.querySelector('.rail-btn.next') : null;
        const bar = section ? section.querySelector('.rail-progress i') : null;

        const originals = Array.from(rail.children);
        if (!originals.length) return;

        // 自动滚动时不要入场淡入 —— 一边滚一边淡会显得很脏
        originals.forEach(n => { n.dataset.noReveal = ''; });

        const SPEED = 0.7;     // 60fps 下每帧走多少像素
        const HOLD = 2200;     // 手动操作后停多久再自动接着走
        let period = 0;        // 一份内容有多宽，滚过一个周期就跳回开头
        let pos = rail.scrollLeft;
        let ours = false;      // 上一帧的位置是不是我们自己写的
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

        const running = () => !hovering && !holdTimer && visible;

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
 * 首屏展开进度：往下滚时把 0 → 1 的进度写进 CSS 变量 --open。
 * 具体怎么变由 style.css 决定：镜头收回一点、文字上移淡出、纸面从底部升起。
 */
function initHeroExpand() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    let ticking = false;
    const apply = () => {
        const span = Math.max(1, hero.offsetHeight * 0.6);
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

/**
 * 首屏视频：负责三件事
 *   - 浏览器可能拦自动播放（尤其省流量模式），被拦就再试一次，仍不行就停在封面图上
 *   - 系统开了「减少动态效果」就不自动播
 *   - 标签页切到后台时暂停，回来再播，不白烧 CPU
 */
function initHeroVideo() {
    const video = document.querySelector('.hero-video');
    if (!video) return;

    if (REDUCE) {
        video.removeAttribute('autoplay');
        video.pause();
        return;
    }

    const play = () => {
        const p = video.play();
        if (p && typeof p.catch === 'function') {
            p.catch(() => {
                // 自动播放被拦：等用户第一次交互再播
                const once = () => {
                    video.play().catch(() => { /* 还是不行就停在封面，不影响阅读 */ });
                    window.removeEventListener('pointerdown', once);
                    window.removeEventListener('keydown', once);
                };
                window.addEventListener('pointerdown', once, { once: true });
                window.addEventListener('keydown', once, { once: true });
            });
        }
    };

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) video.pause();
        else play();
    });

    if (video.readyState >= 2) play();
    else video.addEventListener('loadeddata', play, { once: true });
}

/** 侧边栏里的实时时钟：每秒走一次，证明页面是活的 */
function startClock() {
    const node = document.getElementById('sider-clock');
    if (!node) return;
    // 侧边栏可能被重新渲染（登录后），旧定时器要先停掉，不然会叠好几个
    if (window.__clockTimer) clearInterval(window.__clockTimer);
    const pad = n => String(n).padStart(2, '0');
    const tick = () => {
        const d = new Date();
        node.textContent = pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
    };
    tick();
    window.__clockTimer = setInterval(tick, 1000);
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
    initHeroVideo();
    initFlipTap();
    initEnhance();
    initAuthModal();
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

/* ---------- 6. 景点实拍图映射 ----------
   数据库里 t_spot.img 目前是空的，后台也没有改图接口。
   这里按「城市 + 景点名」兜底：数据库有图就用数据库的，没有再用这张表。
   图片来自视觉中国（带水印，仅课程设计演示用），以后在后台补了 img 字段，
   这张表里的对应项可以直接删掉，不会冲突。 */
const SPOT_IMG = {
    '成都|春熙路': 'assets/spots/chengdu-tv-tower.jpg',
    '成都|东郊记忆': 'assets/spots/chengdu-red-brick.jpg',
    '西安|大雁塔': 'assets/spots/xian-dayanta-qinling.jpg',
    '西安|钟楼': 'assets/spots/xian-bell-tower-night.jpg'
};

/** 取景点图片地址：优先数据库字段，其次本地映射，都没有就返回空 */
function spotImage(spot, cityName) {
    if (!spot) return '';
    if (spot.img) return spot.img;
    return SPOT_IMG[(cityName || '') + '|' + (spot.name || '')] || '';
}

// 校验登录，没登录就弹出登录卡片（页面级调用）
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
        openAuthModal('login');
        throw new AppError(2000, '请先登录');
    }
    return currentUser;
}

/* ---------- 6. 登录 / 注册悬浮卡片 ----------
   登录不再是一个单独的页面：点侧边栏的「登录 / 注册」，卡片直接浮在当前页面上。
   登录状态失效时也不跳转，原地弹出来，登录完刷新本页，人不用重新找刚才看到哪。
   ------------------------------------------------------------ */

// 卡片左侧轮播的地标：每次打开随机挑一张，之后每 5 秒自动换一张
const AUTH_SPOTS = [
    { img: 'assets/img/chengdu.jpg', city: '成都', prov: '四川', geo: 'CHINA · 30.7°N 104.1°E' },
    { img: 'assets/img/xian.jpg', city: '西安', prov: '陕西', geo: 'CHINA · 34.3°N 108.9°E' },
    { img: 'assets/img/beijing.jpg', city: '北京', prov: '北京', geo: 'CHINA · 39.9°N 116.4°E' },
    { img: 'assets/img/shanghai.jpg', city: '上海', prov: '上海', geo: 'CHINA · 31.2°N 121.5°E' },
    { img: 'assets/img/shenzhen.jpg', city: '深圳', prov: '广东', geo: 'CHINA · 22.5°N 114.1°E' },
    { img: 'assets/img/hangzhou.jpg', city: '杭州', prov: '浙江', geo: 'CHINA · 30.3°N 120.2°E' },
    { img: 'assets/img/chongqing.jpg', city: '重庆', prov: '重庆', geo: 'CHINA · 29.6°N 106.6°E' },
    { img: 'assets/img/guangzhou.jpg', city: '广州', prov: '广东', geo: 'CHINA · 23.1°N 113.3°E' }
];

let authTimer = null;

function authModal() {
    return document.getElementById('auth-modal') || buildAuthModal();
}

function buildAuthModal() {
    const wrap = el('div', 'auth-modal');
    wrap.id = 'auth-modal';
    wrap.hidden = true;
    wrap.innerHTML = `
        <div class="auth-dialog" role="dialog" aria-modal="true" aria-labelledby="auth-title">
            <button class="auth-x" type="button" aria-label="关闭">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
            </button>

            <div class="auth-side">
                <img class="auth-side-img" src="" alt="">
                <div class="auth-side-cap">
                    <span class="auth-geo"></span>
                    <b class="auth-city"></b>
                </div>
            </div>

            <div class="auth-main">
                <div class="auth-brand"><span class="mark">TR</span>行迹</div>
                <h3 class="auth-title" id="auth-title">登录你的行程本</h3>
                <p class="auth-sub">登录后可以保存方案、生成清单，并把行程发给同行的人。</p>

                <div class="auth-tabs">
                    <button type="button" class="on" data-tab="login">登录</button>
                    <button type="button" data-tab="register">注册</button>
                </div>

                <form class="auth-form" data-form="login">
                    <div class="form-item">
                        <label for="auth-login-user">用户名</label>
                        <input id="auth-login-user" type="text" name="username" autocomplete="username" placeholder="请输入用户名" required>
                    </div>
                    <div class="form-item">
                        <label for="auth-login-pwd">密码</label>
                        <input id="auth-login-pwd" type="password" name="password" autocomplete="current-password" placeholder="请输入密码" required>
                    </div>
                    <button class="btn block" type="submit">登录</button>
                    <button class="auth-link" type="button" data-act="forgot">忘记密码？</button>
                </form>

                <form class="auth-form" data-form="register" hidden>
                    <div class="form-item">
                        <label for="auth-reg-user">用户名（至少 3 个字符）</label>
                        <input id="auth-reg-user" type="text" name="username" autocomplete="username" placeholder="登录时使用" required>
                    </div>
                    <div class="form-item">
                        <label for="auth-reg-pwd">密码（至少 6 位）</label>
                        <input id="auth-reg-pwd" type="password" name="password" autocomplete="new-password" placeholder="至少 6 位" required>
                    </div>
                    <button class="btn block" type="submit">注册并登录</button>
                </form>

                <div class="auth-note" hidden>
                    <b>暂时没法自助找回密码</b>
                    <p>平台还没有接邮件服务，所以不能通过邮箱重置密码。你可以重新注册一个账号，或者联系管理员处理。</p>
                </div>

                <div class="demo-hint">演示账号　admin / admin123（管理员）　demo / demo123（普通用户）</div>
            </div>
        </div>`;
    document.body.appendChild(wrap);

    /* --- 关闭：点 ×、点卡片外面、按 Esc --- */
    wrap.addEventListener('click', (e) => {
        if (e.target === wrap) closeAuthModal();
    });
    wrap.querySelector('.auth-x').addEventListener('click', closeAuthModal);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !wrap.hidden) closeAuthModal();
    });

    /* --- 切换登录 / 注册 --- */
    wrap.querySelectorAll('.auth-tabs button').forEach(b => {
        b.addEventListener('click', () => switchAuthTab(b.dataset.tab));
    });

    /* --- 忘记密码：就地说明，不跳走 --- */
    wrap.querySelector('[data-act=forgot]').addEventListener('click', () => {
        const note = wrap.querySelector('.auth-note');
        note.hidden = !note.hidden;
    });

    /* --- 提交 --- */
    wrap.querySelectorAll('.auth-form').forEach(form => {
        form.addEventListener('submit', async (ev) => {
            ev.preventDefault();
            const username = form.querySelector('input[name=username]').value.trim();
            const password = form.querySelector('input[name=password]').value;
            const isReg = form.dataset.form === 'register';

            if (isReg && username.length < 3) { toast('用户名至少 3 个字符', 'error'); return; }
            if (isReg && password.length < 6) { toast('密码至少 6 位', 'error'); return; }

            const btn = form.querySelector('button[type=submit]');
            if (btn) btn.disabled = true;
            try {
                // 注册只交用户名和密码 —— 昵称、邮箱都不问了
                const data = await api(isReg ? '/api/auth/register' : '/api/auth/login', {
                    method: 'POST',
                    body: { username, password }
                });
                csrfToken = data.csrfToken || '';
                currentUser = data.user || null;
                closeAuthModal();
                toast(isReg ? '注册成功，已自动登录' : '登录成功');
                // 页面自己声明了「登录后要做什么」就交给它（表单不用重填），
                // 否则刷新本页：登录换了 session，侧边栏和列表都要按新身份重新取
                if (typeof window.__afterLogin === 'function') {
                    try {
                        window.__afterLogin(currentUser);
                    } catch (e) {
                        console.error(e);
                    }
                    mountNav();
                } else {
                    setTimeout(() => location.reload(), 320);
                }
            } catch (e) {
                showError(e);
                form.classList.remove('shake');
                void form.offsetWidth;          // 强制重排，让抖动动画能重新触发
                form.classList.add('shake');
            } finally {
                if (btn) btn.disabled = false;
            }
        });
    });

    return wrap;
}

function switchAuthTab(tab) {
    const wrap = authModal();
    wrap.querySelectorAll('.auth-tabs button').forEach(b => {
        b.classList.toggle('on', b.dataset.tab === tab);
    });
    wrap.querySelectorAll('.auth-form').forEach(f => {
        f.hidden = f.dataset.form !== tab;
    });
    const note = wrap.querySelector('.auth-note');
    if (note) note.hidden = true;
    const title = wrap.querySelector('.auth-title');
    if (title) title.textContent = tab === 'login' ? '登录你的行程本' : '注册一个账号';
}

function showAuthSpot(wrap, i) {
    const spot = AUTH_SPOTS[i % AUTH_SPOTS.length];
    const img = wrap.querySelector('.auth-side-img');
    img.classList.remove('swap');
    void img.offsetWidth;
    img.src = spot.img;
    img.alt = spot.city;
    img.classList.add('swap');
    wrap.querySelector('.auth-geo').textContent = spot.geo;
    // 直辖市的省份名和城市名一样，就不重复写两遍
    wrap.querySelector('.auth-city').textContent =
        spot.prov && spot.prov !== spot.city ? spot.city + ' · ' + spot.prov : spot.city;
}

function openAuthModal(tab = 'login') {
    const wrap = authModal();
    const already = !wrap.hidden;
    wrap.hidden = false;
    document.body.classList.add('auth-open');
    switchAuthTab(tab);

    if (!already) {
        let idx = Math.floor(Math.random() * AUTH_SPOTS.length);
        showAuthSpot(wrap, idx);
        if (authTimer) clearInterval(authTimer);
        authTimer = setInterval(() => {
            if (wrap.hidden) return;
            idx += 1;
            showAuthSpot(wrap, idx);
        }, 5200);
    }

    const first = wrap.querySelector('.auth-form:not([hidden]) input[name=username]');
    if (first) setTimeout(() => first.focus(), 60);
}

function closeAuthModal() {
    const wrap = document.getElementById('auth-modal');
    if (!wrap) return;

    // 直接打开 login.html 时，卡片后面只有一张背景图，没有页面可回。
    // 这时关掉卡片必须把人送回原页面，否则就停在空背景上不动了。
    if (document.body.classList.contains('auth-page')) {
        location.href = query('from') || 'index.html';
        return;
    }

    wrap.hidden = true;
    document.body.classList.remove('auth-open');
    if (authTimer) {
        clearInterval(authTimer);
        authTimer = null;
    }
}

/** 页面加载时先把卡片建好（藏在后台），点的时候直接弹出，不会卡一下 */
function initAuthModal() {
    authModal();
}
