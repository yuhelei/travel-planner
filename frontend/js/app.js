/* ============================================================
   公共脚本：所有页面都引这一个。
     1. api()       —— 统一请求，自动带 CSRF 令牌、自动处理错误
     2. toast()     —— 页面顶部的小提示
     3. renderNav() —— 悬浮岛式侧边栏（自动显示登录/未登录状态）
     4. 滚动动效    —— 进入视口浮现、首屏视差、数字滚动、轨道拖拽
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

    // 挂到 body 最前面（.sider 是 fixed，位置不受影响）
    document.body.insertBefore(sider, document.body.firstChild);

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
        '.page-head, .hero, .section-head, .card, .stat-cell, .flip, .rail-item, .day-block, .table-wrap, .budget-cell'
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

/** 横向轨道支持鼠标拖拽（触屏本身就是原生滑动） */
function initRailDrag() {
    document.querySelectorAll('.rail').forEach(rail => {
        let down = false, startX = 0, startLeft = 0;
        rail.addEventListener('mousedown', e => {
            down = true;
            startX = e.pageX;
            startLeft = rail.scrollLeft;
            rail.style.cursor = 'grabbing';
        });
        window.addEventListener('mouseup', () => {
            if (!down) return;
            down = false;
            rail.style.cursor = '';
        });
        rail.addEventListener('mousemove', e => {
            if (!down) return;
            e.preventDefault();
            rail.scrollLeft = startLeft - (e.pageX - startX) * 1.2;
        });
        // 拖拽时别把卡片点击带出来
        rail.addEventListener('click', e => {
            if (Math.abs(rail.scrollLeft - startLeft) > 6) e.preventDefault();
        }, true);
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
    initReveal();
    initParallax();
    initCountUp();
    initRailDrag();
    initFlipTap();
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
