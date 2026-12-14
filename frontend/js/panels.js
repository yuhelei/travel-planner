/* ============================================================
   天气 / 地图与路线 板块（前端占位，数据待接入）
   ------------------------------------------------------------
   任务书里这几处都提到了地图和天气：
     模块 5 出行贴士   —— 要有天气与穿衣建议
     模块 6 打包清单   —— 要结合目的地天气
     模块 8 地图与路线 —— 地图上标景点、画路线、估通勤时间
   这里只做「板块」：结构、交互、样式都齐了，数据先用示例占位。
   接入腾讯位置服务后，把示例数据换成接口返回即可，界面不用改：
     天气  GET https://apis.map.qq.com/ws/weather/v1/?key=&adcode=&type=future&get_md=1
     路线  GET https://apis.map.qq.com/ws/direction/v1/{walking|transit|driving|bicycling}/
     底图  腾讯地图 JS API GL（<script src="https://map.qq.com/api/gljs?key=">）

   三个入口，别重复实现：
     renderWeatherPanel(box, opt)  天气（城市可选、日期跟着行程走）
     renderTripMap(box, data, opt) 全程路线（按天连线，真实数据）
     renderRoutePanel(box, opt)    两点导航（起终点 + 出行方式，占位）
     renderMapPanel(box, opt)      把上面两个地图收进一个带标签页的板块
   ============================================================ */

(function () {
    /* ---------- 工具：确定性伪随机 ----------
       同一个城市 + 同一个日期，永远算出同一份示例天气。
       这样切换城市能看到差别，刷新页面也不会每次都变。 */

    function hash(str) {
        let h = 2166136261;
        for (let i = 0; i < str.length; i++) {
            h ^= str.charCodeAt(i);
            h = Math.imul(h, 16777619);
        }
        return h >>> 0;
    }

    function rnd(seed) {
        let t = seed + 0x6D2B79F5;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }

    /* ---------- 天气 ---------- */

    // 12 月中旬各城市的大致气候，用来生成示例数据。接入真实接口后整段删掉
    const CLIMATE = {
        '成都': { high: 12, low: 6, rain: 0.30, wind: '东北风' },
        '西安': { high: 7, low: -1, rain: 0.12, wind: '西北风' },
        '上海': { high: 13, low: 7, rain: 0.28, wind: '东风' },
        '北京': { high: 4, low: -5, rain: 0.08, wind: '北风' },
        '重庆': { high: 13, low: 8, rain: 0.32, wind: '东北风' },
        '杭州': { high: 12, low: 5, rain: 0.30, wind: '东风' },
        '广州': { high: 20, low: 12, rain: 0.25, wind: '东南风' },
        '深圳': { high: 21, low: 14, rain: 0.25, wind: '东南风' }
    };
    const CLIMATE_DEFAULT = { high: 12, low: 5, rain: 0.2, wind: '东风' };

    const WEEK = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

    /** 第 i 天的日期标签：有出发日期就显示真实日期，否则退回「今天 / 明天 / 后天」 */
    function dayLabel(startDate, i) {
        if (!startDate) {
            return ['今天', '明天', '后天'][i] || ('第 ' + (i + 1) + ' 天');
        }
        const d = new Date(startDate + 'T00:00:00');
        if (isNaN(d.getTime())) return '第 ' + (i + 1) + ' 天';
        d.setDate(d.getDate() + i);
        return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + WEEK[d.getDay()];
    }

    /** 生成一天的示例天气 */
    function sampleDay(city, startDate, i) {
        const c = CLIMATE[city] || CLIMATE_DEFAULT;
        const dateStr = startDate ? (function () {
            const d = new Date(startDate + 'T00:00:00');
            d.setDate(d.getDate() + i);
            return d.toISOString().slice(0, 10);
        })() : ('d' + i);

        const seed = hash(city + '|' + dateStr);
        const r1 = rnd(seed), r2 = rnd(seed + 1), r3 = rnd(seed + 2), r4 = rnd(seed + 3);

        const rainy = r1 < c.rain;
        const desc = rainy ? (r2 < 0.5 ? '小雨' : '阵雨')
            : (r2 < 0.45 ? '晴' : (r2 < 0.8 ? '多云' : '阴'));
        const icon = rainy ? (desc === '小雨' ? '🌧' : '🌦')
            : (desc === '晴' ? '☀' : (desc === '多云' ? '⛅' : '☁'));

        const high = Math.round(c.high + (r3 - 0.5) * 4 - (rainy ? 2 : 0));
        const low = Math.round(c.low + (r4 - 0.5) * 3 - (rainy ? 1 : 0));
        const hum = Math.round(rainy ? 78 + r3 * 14 : 50 + r3 * 22) + '%';
        const wind = c.wind + ' ' + (1 + Math.floor(r4 * 3)) + ' 级';

        return { label: dayLabel(startDate, i), icon, desc, high, low, hum, wind, rainy };
    }

    // 穿衣 / 携带 / 玩法建议：按当天的温度和天气现算，不是写死的文案
    function advice(d) {
        const rainy = /雨/.test(d.desc);
        const cold = d.high <= 8;
        const cool = d.high > 8 && d.high <= 15;
        return [
            ['穿', cold ? '厚外套 + 毛衣，早晚加围巾' : (cool ? '薄外套 + 长袖，早晚再加一件' : '短袖 + 薄外套就够了')],
            ['带', rainy ? '折叠伞、防滑的鞋' : '防晒霜、墨镜'],
            ['玩', rainy ? '把户外景点挪到上午，下午安排博物馆、书店这类室内' : '适合步行逛老街、拍城市夜景']
        ];
    }

    /**
     * 渲染天气板块。
     * @param box 容器节点
     * @param opt {
     *   city:      '成都'                当前城市
     *   cities:    ['成都','西安',...]   给了就显示城市下拉，用户能自己换城市看
     *   startDate: '2026-12-15'          出发日期，日期标签按它排
     *   days:      3                     出行天数（1~7）
     *   compact:   true                  紧凑模式：只留一行摘要，给出行贴士页用
     *   onCity:    function (city) {}    换城市时回调
     * }
     */
    window.renderWeatherPanel = function (box, opt) {
        if (!box) return;
        opt = opt || {};

        let city = opt.city || '这座城市';
        const cities = Array.isArray(opt.cities) && opt.cities.length ? opt.cities : null;
        let cur = 0;

        // 这两个值外部会改（做规划页换日期、换天数），所以每次重画都要现读，不能固化成常量
        const startDateOf = () => opt.startDate || '';
        const countOf = () => Math.max(1, Math.min(7, Number(opt.days) || 7));

        const days = () => {
            const list = [];
            for (let i = 0; i < countOf(); i++) list.push(sampleDay(city, startDateOf(), i));
            return list;
        };

        const rangeText = (list) => {
            if (!startDateOf() || list.length < 2) return '';
            return list[0].label.split(' ')[0] + ' – ' + list[list.length - 1].label.split(' ')[0]
                + ' · ' + list.length + ' 天';
        };

        const draw = () => {
            const list = days();
            const d = list[Math.min(cur, list.length - 1)];
            const tips = advice(d);

            const picker = cities ? `
                <label class="wx-pick">
                    <span>城市</span>
                    <select id="wx-city">
                        ${cities.map(c =>
                            `<option value="${escapeHtml(c)}" ${c === city ? 'selected' : ''}>${escapeHtml(c)}</option>`
                        ).join('')}
                    </select>
                </label>` : '';

            if (opt.compact) {
                box.innerHTML = `
                    <div class="wx-compact">
                        <div class="wx-compact-main">
                            <i class="wx-ico" aria-hidden="true">${d.icon}</i>
                            <div>
                                <b>${escapeHtml(city)} · ${escapeHtml(d.label)}</b>
                                <span>${escapeHtml(d.desc)} ${d.low}° ~ ${d.high}° · 湿度 ${d.hum} · ${escapeHtml(d.wind)}</span>
                            </div>
                        </div>
                        <ul class="wx-tips">
                            ${tips.map(t => `<li><span>${t[0]}</span>${escapeHtml(t[1])}</li>`).join('')}
                        </ul>
                        <p class="wx-foot">示例数据。接入腾讯位置服务天气接口后，这里和行程页显示同一份真实预报。</p>
                    </div>`;
                bind();
                return;
            }

            box.innerHTML = `
                <div class="wx-head">
                    <div>
                        <h3>${escapeHtml(city)}的天气</h3>
                        <p class="card-note">${rangeText(list) || '点一天，看那天出门穿什么、带不带伞'}</p>
                    </div>
                    <div class="wx-head-act">
                        ${picker}
                        <span class="badge orange">待接入</span>
                    </div>
                </div>

                <div class="wx-days" role="tablist" aria-label="选择日期">
                    ${list.map((x, i) => `
                        <button type="button" class="wx-day ${i === cur ? 'on' : ''}" data-i="${i}"
                                role="tab" aria-selected="${i === cur}">
                            <b>${escapeHtml(x.label)}</b>
                            <i class="wx-ico" aria-hidden="true">${x.icon}</i>
                            <span class="wx-t">${x.high}°</span>
                            <span class="wx-d">${escapeHtml(x.desc)}</span>
                        </button>`).join('')}
                </div>

                <div class="wx-detail">
                    <div class="wx-now">
                        <div class="wx-temp">${d.high}<small>°C</small></div>
                        <div class="wx-meta">${escapeHtml(d.desc)} · ${d.low}° ~ ${d.high}° · 湿度 ${d.hum} · ${escapeHtml(d.wind)}</div>
                    </div>
                    <ul class="wx-tips">
                        ${tips.map(t => `<li><span>${t[0]}</span>${escapeHtml(t[1])}</li>`).join('')}
                    </ul>
                </div>

                <p class="wx-foot">现在显示的是示例数据（按城市和日期推算，仅用于演示交互）。接入腾讯位置服务天气接口后，这里会换成目的地真实预报。</p>`;

            bind();
        };

        function bind() {
            box.querySelectorAll('.wx-day').forEach(btn => {
                btn.addEventListener('click', () => {
                    cur = Number(btn.dataset.i);
                    draw();
                });
            });
            const sel = box.querySelector('#wx-city');
            if (sel) {
                sel.addEventListener('change', () => {
                    city = sel.value;
                    cur = 0;
                    if (typeof opt.onCity === 'function') opt.onCity(city);
                    draw();
                });
            }
        }

        draw();

        // 外部改城市 / 日期 / 天数时重画（做规划页会用到）
        box.__refreshWeather = function (next) {
            if (!next) return;
            if (next.city) city = next.city;
            if (next.startDate !== undefined) opt.startDate = next.startDate;
            if (next.days !== undefined) opt.days = next.days;
            cur = 0;
            draw();
        };
    };

    /* ---------- 全程路线（真实数据，来自 /api/plans/{id}/map） ---------- */

    const COLORS = ['#2f6fed', '#1a9c6b', '#e8890c', '#8b5cf6', '#d9363e', '#0891b2', '#ca8a04'];

    /**
     * 画全程路线简图 + 每天的通勤表。
     * @param box  容器节点
     * @param data /api/plans/{id}/map 的返回
     * @param opt  { height: 460, showLines: true }
     */
    window.renderTripMap = function (box, data, opt) {
        if (!box) return;
        opt = opt || {};
        const W = 900, H = opt.height || 460, PAD = 60;

        if (!data || !Object.keys(data.pointsByDay || {}).length) {
            box.innerHTML = '<div class="empty">这个行程没有带坐标的景点</div>';
            return;
        }

        const b = Object.assign({}, data.bounds || {});
        // 所有点重合时人为撑开一点，避免除零
        if (b.maxLat === b.minLat) b.maxLat = b.minLat + 0.01;
        if (b.maxLng === b.minLng) b.maxLng = b.minLng + 0.01;

        const project = (lat, lng) => {
            const spanLat = Math.max(0.0001, b.maxLat - b.minLat);
            const spanLng = Math.max(0.0001, b.maxLng - b.minLng);
            return {
                x: PAD + (lng - b.minLng) / spanLng * (W - PAD * 2),
                y: H - PAD - (lat - b.minLat) / spanLat * (H - PAD * 2)
            };
        };

        const days = Object.keys(data.pointsByDay || {});
        let svg = '';

        days.forEach((d, di) => {
            const pts = data.pointsByDay[d] || [];
            const color = COLORS[di % COLORS.length];
            const xy = pts.map(p => project(p.lat, p.lng));

            for (let i = 1; i < xy.length; i++) {
                svg += `<line x1="${xy[i - 1].x}" y1="${xy[i - 1].y}" x2="${xy[i].x}" y2="${xy[i].y}"
                        stroke="${color}" stroke-width="2" stroke-dasharray="6 4" opacity=".75"/>`;
            }
            xy.forEach((p, i) => {
                svg += `<circle cx="${p.x}" cy="${p.y}" r="7" fill="#fff" stroke="${color}" stroke-width="3"/>`;
                svg += `<text x="${p.x}" y="${p.y - 13}" text-anchor="middle" font-size="12" fill="#1f2630">${escapeHtml(pts[i].name || '')}</text>`;
                svg += `<text x="${p.x}" y="${p.y + 4}" text-anchor="middle" font-size="9" fill="${color}">${i + 1}</text>`;
            });
        });

        // 住宿位置：小方块（任务书要求景点与住宿都标）
        (data.hotels || []).forEach((h, hi) => {
            const p = project(h.lat, h.lng);
            svg += `<rect x="${p.x - 8}" y="${p.y - 8}" width="16" height="16" rx="3"
                    fill="#fff5e6" stroke="#e8890c" stroke-width="2.5"/>`;
            svg += `<text x="${p.x}" y="${p.y + 3.5}" text-anchor="middle" font-size="9" fill="#e8890c">H${hi + 1}</text>`;
            svg += `<text x="${p.x}" y="${p.y + 22}" text-anchor="middle" font-size="11" fill="#b26b00">${escapeHtml(h.name || '')}</text>`;
        });

        const legend = days.map((d, di) =>
            `<span class="badge" style="background:${COLORS[di % COLORS.length]};color:#fff">第 ${escapeHtml(d)} 天</span>`
        ).join('') + ((data.hotels || []).length
            ? '<span class="badge" style="background:#fff5e6;color:#b26b00;border:1px solid #e8890c">H = 住宿区域</span>'
            : '');

        const lineDays = Object.keys(data.linesByDay || {});
        let lines = '';
        lineDays.forEach((d, di) => {
            const list = data.linesByDay[d] || [];
            if (!list.length) return;
            lines += `
                <div class="trip-line-day">
                    <h4 style="color:${COLORS[di % COLORS.length]}">第 ${escapeHtml(d)} 天的通勤</h4>
                    <table>
                        <tr><th>从</th><th>到</th><th>直线距离</th><th>建议方式</th><th>估算时间</th></tr>
                        ${list.map(l => `
                            <tr>
                                <td>${escapeHtml(l.from || '')}</td>
                                <td>${escapeHtml(l.to || '')}</td>
                                <td>${l.km} km</td>
                                <td>${escapeHtml(l.mode || '')}</td>
                                <td>${l.minutes} 分钟</td>
                            </tr>`).join('')}
                    </table>
                </div>`;
        });

        box.innerHTML = `
            <div class="trip-map-box">
                <svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}" preserveAspectRatio="xMidYMid meet"
                     style="background:#fbfcfe;border-radius:8px;display:block">${svg}</svg>
            </div>
            <div class="trip-legend">${legend}</div>
            ${opt.showLines === false ? '' : (lines || '<div class="empty">行程里还没有可以连成路线的点</div>')}`;
    };

    /* ---------- 两点导航（占位） ---------- */

    // 四种出行方式：距离、耗时、步骤都是示例，接入路线规划接口后替换
    const MODES = [
        {
            key: 'walk', name: '步行', km: 1.1, min: 15,
            steps: (a, b) => [`从 ${a} 出发，向东步行约 350 米`, '沿长顺下街直行 400 米', '右转进入祠堂街，步行 260 米', `到达 ${b}`]
        },
        {
            key: 'bus', name: '公交', km: 1.6, min: 12,
            steps: (a, b) => [`从 ${a} 步行 180 米到「宽窄巷子」站`, '乘坐 58 路，2 站（约 8 分钟）', '在「人民公园」站下车，步行 120 米', `到达 ${b}`]
        },
        {
            key: 'taxi', name: '打车', km: 1.9, min: 8,
            steps: (a, b) => [`在 ${a} 上车`, '经蜀都大道，约 1.9 公里', '在景区门口靠边下车', `到达 ${b}`]
        },
        {
            key: 'bike', name: '骑行', km: 1.3, min: 7,
            steps: (a, b) => [`从 ${a} 扫码取车`, '沿长顺下街骑行 900 米', '在祠堂街口还车', `步行 60 米到达 ${b}`]
        }
    ];

    /**
     * 渲染两点导航板块。
     * @param box 容器节点
     * @param opt { spots: ['宽窄巷子', '人民公园', ...] }  没给就用默认示例
     */
    window.renderRoutePanel = function (box, opt) {
        if (!box) return;
        opt = opt || {};
        const spots = (opt.spots && opt.spots.length >= 2)
            ? opt.spots
            : ['宽窄巷子', '人民公园', '锦里', '武侯祠', '杜甫草堂'];
        let from = spots[0];
        let to = spots[1];
        let mode = 'walk';

        const draw = () => {
            const m = MODES.find(x => x.key === mode) || MODES[0];
            const steps = m.steps(from, to);
            const opts = (sel) => spots.map(s =>
                `<option value="${escapeHtml(s)}" ${s === sel ? 'selected' : ''}>${escapeHtml(s)}</option>`).join('');

            box.innerHTML = `
                <div class="rmap-pick">
                    <label class="rmap-field">
                        <span>起点</span>
                        <select id="rmap-from">${opts(from)}</select>
                    </label>
                    <span class="rmap-arrow" aria-hidden="true">→</span>
                    <label class="rmap-field">
                        <span>终点</span>
                        <select id="rmap-to">${opts(to)}</select>
                    </label>
                    <div class="rmap-modes" role="tablist" aria-label="出行方式">
                        ${MODES.map(x => `
                            <button type="button" class="${x.key === mode ? 'on' : ''}" data-mode="${x.key}"
                                    role="tab" aria-selected="${x.key === mode}">${x.name}</button>`).join('')}
                    </div>
                </div>

                <div class="rmap-canvas">
                    <!-- 示意图按百分比铺满画布（preserveAspectRatio="none"），
                         线宽用 non-scaling-stroke 锁成屏幕像素，横向拉宽也不会变形；
                         起终点圆点改用 HTML 定位，和下面两个标签严格对齐 -->
                    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                        <rect width="100" height="100" fill="#f4f5f7"/>
                        <g stroke="#e3e6eb" stroke-width="12" fill="none">
                            <path d="M-5 22H105" vector-effect="non-scaling-stroke"/>
                            <path d="M-5 50H105" vector-effect="non-scaling-stroke"/>
                            <path d="M-5 78H105" vector-effect="non-scaling-stroke"/>
                            <path d="M15 -5V105" vector-effect="non-scaling-stroke"/>
                            <path d="M38 -5V105" vector-effect="non-scaling-stroke"/>
                            <path d="M62 -5V105" vector-effect="non-scaling-stroke"/>
                            <path d="M86 -5V105" vector-effect="non-scaling-stroke"/>
                        </g>
                        <path d="M14 70C30 62 40 53 52 50S72 40 86 30"
                              stroke="#d9502e" stroke-width="4" fill="none" stroke-linecap="round"
                              vector-effect="non-scaling-stroke"/>
                    </svg>
                    <span class="rmap-dot from"></span>
                    <span class="rmap-dot to"></span>
                    <!-- 接入腾讯地图 JS API GL 后，把这个容器换成 <div id="tmap-container">，
                         地图实例挂在 window.__tmap 上，路线用 map.setMapStyle / polyline 画 -->
                    <div class="rmap-mask" id="tmap-container">地图加载区 · 接入腾讯地图 JS API GL 后显示真实底图</div>
                    <div class="rmap-pin from"><b>起</b><span>${escapeHtml(from)}</span></div>
                    <div class="rmap-pin to"><b>终</b><span>${escapeHtml(to)}</span></div>
                </div>

                <div class="rmap-summary">
                    <div><b>${m.km}</b><span>公里</span></div>
                    <div><b>${m.min}</b><span>分钟</span></div>
                    <div><b>${m.name}</b><span>出行方式</span></div>
                </div>

                <ol class="rmap-steps">
                    ${steps.map(s => `<li>${escapeHtml(s)}</li>`).join('')}
                </ol>

                <p class="wx-foot">现在显示的是示例数据。接入腾讯位置服务路线规划接口后，这里会换成真实路线和导航步骤。</p>`;

            box.querySelector('#rmap-from').addEventListener('change', (e) => { from = e.target.value; draw(); });
            box.querySelector('#rmap-to').addEventListener('change', (e) => { to = e.target.value; draw(); });
            box.querySelectorAll('.rmap-modes button').forEach(btn => {
                btn.addEventListener('click', () => { mode = btn.dataset.mode; draw(); });
            });
        };

        draw();
    };

    /* ---------- 地图与路线：两个标签页，收成一个板块 ---------- */

    /**
     * 「全程路线」+「两点导航」合成一个板块，避免页面里出现两套地图。
     * @param box 容器节点
     * @param opt {
     *   planId: 2                 有就自动去拉 /api/plans/{id}/map
     *   mapData: {...}            已经拉好的数据，直接用
     *   spots: ['宽窄巷子', ...]  两点导航的起终点候选
     *   fullMapUrl: 'map.html?planId=2'  全屏地图入口
     * }
     */
    window.renderMapPanel = function (box, opt) {
        if (!box) return;
        opt = opt || {};
        let tab = opt.tab === 'nav' ? 'nav' : 'trip';

        const draw = () => {
            box.innerHTML = `
                <div class="map-head">
                    <div>
                        <h3>地图与路线</h3>
                        <p class="card-note">${tab === 'trip'
                            ? '把每天要去的点按顺序连起来，一眼看出这天跑得远不远'
                            : '选起点和终点，看怎么走、要多久'}</p>
                    </div>
                    <div class="map-head-act">
                        ${opt.fullMapUrl ? `<a class="link-act" href="${escapeHtml(opt.fullMapUrl)}">全屏看</a>` : ''}
                        <span class="badge orange">待接入</span>
                    </div>
                </div>

                <div class="map-tabs" role="tablist" aria-label="地图视图">
                    <button type="button" class="${tab === 'trip' ? 'on' : ''}" data-tab="trip"
                            role="tab" aria-selected="${tab === 'trip'}">全程路线</button>
                    <button type="button" class="${tab === 'nav' ? 'on' : ''}" data-tab="nav"
                            role="tab" aria-selected="${tab === 'nav'}">两点导航</button>
                </div>

                <div id="map-tab-trip" ${tab === 'trip' ? '' : 'hidden'}></div>
                <div id="map-tab-nav" ${tab === 'nav' ? '' : 'hidden'}></div>`;

            box.querySelectorAll('.map-tabs button').forEach(btn => {
                btn.addEventListener('click', () => {
                    tab = btn.dataset.tab;
                    draw();
                    if (tab === 'trip') loadTrip();
                });
            });

            if (tab === 'nav') {
                renderRoutePanel(box.querySelector('#map-tab-nav'), { spots: opt.spots });
            }
        };

        function loadTrip() {
            const el = box.querySelector('#map-tab-trip');
            if (!el) return;
            if (opt.mapData) {
                renderTripMap(el, opt.mapData, { height: 420 });
                return;
            }
            if (!opt.planId) {
                el.innerHTML = '<div class="empty">没有行程可画</div>';
                return;
            }
            el.innerHTML = '<div class="loading">正在画路线…</div>';
            api('/api/plans/' + opt.planId + '/map').then(data => {
                opt.mapData = data;
                renderTripMap(el, data, { height: 420 });
            }).catch(e => {
                el.innerHTML = '<div class="tip error">路线加载失败：' + escapeHtml(e.message) + '</div>';
            });
        }

        draw();
        if (tab === 'trip') loadTrip();
    };
})();
