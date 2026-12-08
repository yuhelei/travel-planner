/* ============================================================
   在线演示模式（GitHub Pages 等纯静态环境）
   ------------------------------------------------------------
   这个项目有 Spring Boot 后端和 H2 数据库，GitHub Pages 只能托管
   静态文件，`/api/...` 在那边根本不存在。所以这里做一层拦截：
   把只读接口换成 demo-data.js 里导出的真实数据快照，写操作明确告知
   需要本地运行。

   只在 hostname 以 .github.io 结尾、或直接 file:// 打开时启用，
   本地跑 mvn / jar 时完全不受影响。
   ============================================================ */

(function () {
    // 上线后靠域名判断；file:// 双击打开也算；?__demo=1 是给本地调试用的开关
    const forced = /[?&]__demo=1/.test(location.search);
    const isStatic = forced
        || /\.github\.io$/i.test(location.hostname)
        || location.protocol === 'file:';
    window.DEMO_MODE = isStatic;
    if (!isStatic) return;

    const S = window.DEMO_SNAPSHOT || {};
    const DEMO_USER = { id: 2, username: 'demo', nickname: '演示游客', role: 'USER', admin: false };

    function makeError(msg) {
        const e = new Error(msg);
        e.code = 4000;
        return e;
    }

    function haversineKm(lat1, lng1, lat2, lng2) {
        const R = 6371;
        const rad = d => d * Math.PI / 180;
        const dLat = rad(lat2 - lat1);
        const dLng = rad(lng2 - lng1);
        const h = Math.sin(dLat / 2) ** 2
            + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLng / 2) ** 2;
        return Math.round(2 * R * Math.asin(Math.sqrt(h)) * 10) / 10;
    }

    // 「附近还有什么」：拿同一座城市的景点按直线距离排
    function nearby(id) {
        const sid = Number(id);
        for (const cid in S.spots) {
            const list = S.spots[cid];
            const self = list.find(s => s.id === sid);
            if (!self) continue;
            return list
                .filter(s => s.id !== sid && s.lat && s.lng)
                .map(s => ({
                    id: s.id,
                    name: s.name,
                    distanceKm: haversineKm(self.lat, self.lng, s.lat, s.lng),
                    ticketPrice: s.ticketPrice,
                    suggestMinutes: s.suggestMinutes
                }))
                .sort((a, b) => a.distanceKm - b.distanceKm)
                .slice(0, 5);
        }
        return [];
    }

    function readRoute(path) {
        const raw = String(path || '');
        const qIndex = raw.indexOf('?');
        const p = qIndex >= 0 ? raw.slice(0, qIndex) : raw;
        const q = new URLSearchParams(qIndex >= 0 ? raw.slice(qIndex + 1) : '');
        let m;

        // ---- 登录态：演示模式直接算已登录，这样行程相关页面才进得去 ----
        if (p === '/api/auth/me') return { user: DEMO_USER };
        if (p === '/api/auth/csrf') return { token: 'demo-mode' };
        if (p === '/api/auth/profile') return S.profile || null;

        // ---- 城市与景点 ----
        if (p === '/api/cities') return S.cities || [];
        if ((m = p.match(/^\/api\/cities\/(\d+)$/))) return S.cityDetail[m[1]] || null;
        if ((m = p.match(/^\/api\/cities\/(\d+)\/spots$/))) return S.spots[m[1]] || [];
        if ((m = p.match(/^\/api\/cities\/(\d+)\/foods$/))) return S.foods[m[1]] || [];
        if ((m = p.match(/^\/api\/spots\/(\d+)\/nearby$/))) return nearby(m[1]);

        // ---- 数据看板 ----
        if (p === '/api/stats/overview') return S.statsOverview || null;
        if (p === '/api/stats/charts') return S.statsCharts || null;

        // ---- 行程：快照里有几份就渲染几份，任何 id 都能打开 ----
        if (p === '/api/plans/mine') return S.plans || [];
        if ((m = p.match(/^\/api\/plans\/(\d+)(?:\/([a-z]+))?$/))) {
            const set = (S.planSets && (S.planSets[m[1]] || S.planSets['1'])) || {};
            const sub = m[2];
            if (!sub) return set.detail || null;
            if (sub === 'feedback') return [];
            const v = set[sub];
            return v === undefined ? [] : v;
        }

        // ---- 收藏与清单模板 ----
        if (p === '/api/favorites/check') return { favorited: false };
        if (p === '/api/favorites') return S.favSpots || [];
        if (p === '/api/packing/templates') return S.packingTemplates || [];

        // 没覆盖到的接口：给个中性空值，页面不会卡在“加载中”，控制台留个线索
        console.warn('[在线预览] 这个接口没有快照，返回空值：', p, q.toString());
        return null;
    }

    window.demoApi = async function (path, method) {
        const m = (method || 'GET').toUpperCase();

        if (m !== 'GET' && m !== 'HEAD') {
            if (/^\/api\/auth\/(login|register)$/.test(path)) {
                throw makeError('在线预览版不校验账号密码。想体验登录/注册，请把项目下下来本地运行，用 demo / demo123 或 admin / admin123。');
            }
            throw makeError('在线预览版只能浏览。生成行程、收藏、修改这些操作要连后端，请本地运行后再试。');
        }

        // 模拟一点网络延迟，加载态不会一闪而过
        await new Promise(r => setTimeout(r, 60));
        return readRoute(path);
    };

    /* ---------- 顶部角标：说明这是预览版，避免被当成坏掉的页面 ---------- */
    function mountBadge() {
        if (document.getElementById('demo-badge')) return;

        const a = document.createElement('button');
        a.id = 'demo-badge';
        a.type = 'button';
        a.className = 'demo-badge';
        a.innerHTML = '<span class="dot"></span>在线预览版';
        a.title = '这是一个静态演示版：数据是真实导出的快照，但不能生成或修改行程。';
        a.onclick = () => {
            if (typeof toast === 'function') {
                toast('这是静态预览版：能浏览城市、景点、数据看板和一份样例行程；生成行程、登录、收藏需要本地运行后端。');
            }
        };
        document.body.appendChild(a);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mountBadge);
    } else {
        mountBadge();
    }
})();
