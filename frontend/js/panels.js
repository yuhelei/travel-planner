/* ============================================================
   天气 / 路线地图 板块（前端占位）
   ------------------------------------------------------------
   任务书里这三处都提到了地图和天气：
     模块 5 出行贴士 —— 要有天气与穿衣建议
     模块 6 打包清单 —— 要结合目的地天气
     模块 8 地图与路线可视化 —— 地图上标景点、画路线、估通勤时间
   这里只做「板块」：结构、交互、样式都齐了，数据先用示例占位。
   接入腾讯位置服务后，把 SAMPLE_DAYS / MODES 换成接口返回即可：
     天气   GET https://apis.map.qq.com/ws/weather/v1/?key=&adcode=&type=future&get_md=1
     路线   GET https://apis.map.qq.com/ws/direction/v1/{walking|transit|driving|bicycling}/
   ============================================================ */

(function () {
    /* ---------- 天气 ---------- */

    // 示例数据：成都 12 月中旬的样子。真实接入后由接口返回替换
    const SAMPLE_DAYS = [
        { label: '今天', icon: '☀', desc: '晴', high: 14, low: 6, hum: '58%', wind: '东北风 2 级' },
        { label: '明天', icon: '⛅', desc: '多云', high: 13, low: 7, hum: '66%', wind: '北风 1 级' },
        { label: '后天', icon: '🌧', desc: '小雨', high: 11, low: 8, hum: '82%', wind: '东风 2 级' },
        { label: '第 4 天', icon: '☁', desc: '阴', high: 12, low: 7, hum: '71%', wind: '东北风 1 级' },
        { label: '第 5 天', icon: '☀', desc: '晴', high: 15, low: 6, hum: '55%', wind: '南风 1 级' },
        { label: '第 6 天', icon: '⛅', desc: '多云', high: 14, low: 8, hum: '64%', wind: '东南风 2 级' },
        { label: '第 7 天', icon: '🌧', desc: '阵雨', high: 12, low: 9, hum: '85%', wind: '东风 3 级' }
    ];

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
     * @param box  容器节点
     * @param opt  { city: '成都' }
     */
    window.renderWeatherPanel = function (box, opt) {
        if (!box) return;
        opt = opt || {};
        const city = opt.city || '这座城市';
        let cur = 0;

        const draw = () => {
            const d = SAMPLE_DAYS[cur];
            const tips = advice(d);
            box.innerHTML = `
                <div class="wx-head">
                    <div>
                        <h3>${escapeHtml(city)}的天气</h3>
                        <p class="card-note">点一天，看那天出门穿什么、带不带伞</p>
                    </div>
                    <span class="badge orange">待接入</span>
                </div>

                <div class="wx-days" role="tablist" aria-label="选择日期">
                    ${SAMPLE_DAYS.map((x, i) => `
                        <button type="button" class="wx-day ${i === cur ? 'on' : ''}" data-i="${i}"
                                role="tab" aria-selected="${i === cur}">
                            <b>${x.label}</b>
                            <i class="wx-ico" aria-hidden="true">${x.icon}</i>
                            <span class="wx-t">${x.high}°</span>
                            <span class="wx-d">${x.desc}</span>
                        </button>`).join('')}
                </div>

                <div class="wx-detail">
                    <div class="wx-now">
                        <div class="wx-temp">${d.high}<small>°C</small></div>
                        <div class="wx-meta">${d.desc} · ${d.low}° ~ ${d.high}° · 湿度 ${d.hum} · ${d.wind}</div>
                    </div>
                    <ul class="wx-tips">
                        ${tips.map(t => `<li><span>${t[0]}</span>${t[1]}</li>`).join('')}
                    </ul>
                </div>

                <p class="wx-foot">现在显示的是示例数据。接入腾讯位置服务天气接口后，这里会换成目的地真实预报。</p>`;

            box.querySelectorAll('.wx-day').forEach(btn => {
                btn.addEventListener('click', () => {
                    cur = Number(btn.dataset.i);
                    draw();
                });
            });
        };

        draw();
    };

    /* ---------- 路线与导航 ---------- */

    // 四种出行方式：距离、耗时、步骤都是示例，接入路线规划接口后替换
    const MODES = [
        {
            key: 'walk', name: '步行', km: 1.1, min: 15,
            steps: (a, b) => [`从 ${a} 出发，向东步行约 350 米`, '沿长顺下街直行 400 米', `右转进入祠堂街，步行 260 米`, `到达 ${b}`]
        },
        {
            key: 'bus', name: '公交', km: 1.6, min: 12,
            steps: (a, b) => [`从 ${a} 步行 180 米到「宽窄巷子」站`, '乘坐 58 路，2 站（约 8 分钟）', `在「人民公园」站下车，步行 120 米`, `到达 ${b}`]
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
     * 渲染路线板块。
     * @param box  容器节点
     * @param opt  { spots: ['宽窄巷子', '人民公园', ...] }  没给就用默认示例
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
                <div class="rmap-head">
                    <div>
                        <h3>路线与导航</h3>
                        <p class="card-note">选起点和终点，看怎么走、要多久</p>
                    </div>
                    <span class="badge orange">待接入</span>
                </div>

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
                    <div class="rmap-mask">地图加载区 · 接入腾讯地图 JS API GL 后显示真实底图</div>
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
})();
