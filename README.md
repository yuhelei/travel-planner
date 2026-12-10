# 旅行方案智能规划平台

《Web 全栈开发综合设计》课程设计项目 · 三人小组 · 两周周期

用户填写出发地、日期、天数、人数、预算和偏好，平台自动生成逐日行程：景点顺序、交通方式与通勤耗时、就餐推荐、住宿区域建议、四块预算拆分。行程可交互修改（拖拽排序、增删、替换、锁定后重新生成），并能生成美食清单、出行贴士、打包清单，支持分享协作、地图查看、数据统计和管理员后台。

---

## 目录

- [在线预览](#在线预览)
- [快速开始](#快速开始)
- [演示账号](#演示账号)
- [十个模块在哪里](#十个模块在哪里)
- [界面设计](#界面设计)
- [目录结构](#目录结构)
- [前后端分离与热更新](#前后端分离与热更新)
- [预览版的实现原理](#预览版的实现原理)
- [技术栈](#技术栈)
- [数据库](#数据库)
- [测试](#测试)
- [外部接口：哪些是真的，哪些是演示数据](#外部接口哪些是真的哪些是演示数据)
- [自动部署](#自动部署)
- [已知限制](#已知限制)
- [后续可扩展方向](#后续可扩展方向)

---

## 在线预览

**https://yuhelei.github.io/travel-planner/**

GitHub Pages 只能托管 HTML / CSS / JS，跑不了 Spring Boot 和 H2。因此预览版由 `frontend/js/demo.js` 拦截 `/api/...` 请求，用一份**从本地真实接口导出的只读数据快照**（`frontend/js/demo-data.js`）应答，不是手编的假数据。

| 能看 | 不能看 |
|---|---|
| ✅ 城市列表与卡片翻转 | ❌ 登录 / 注册（预览版直接以「演示游客」进入） |
| ✅ 城市详情（景点 / 住宿 / 交通 / 美食） | ❌ 生成新行程 |
| ✅ 数据看板（数字、排行、条形图） | ❌ 拖拽调整、增删景点 |
| ✅ 两份完整行程（成都 3 日 / 西安 2 日） | ❌ 收藏、上传、版本保存 |
| ✅ 美食清单、出行贴士、地图路线、打包清单、版本记录 | ❌ 分享链接生成 |
| ✅ 个人中心（演示账号视角） | |

写操作会弹出「需要本地运行完整版」的提示，不会白屏。页面右上角有「在线预览版」角标。

**要完整体验全部功能，请在本地跑**（见下节）。本地运行时演示层自动禁用，不影响真实接口。

## 快速开始

### 前置条件

- **JDK 17 或更高**（命令行 `java -version` 能看到版本号；本项目在 JDK 21 上验证）
- **Maven 3.6+**（`mvn -v`；用 IntelliJ IDEA 的话自带 Maven，可跳过）
- 首次构建需要联网下载依赖

### 方式一：打包后运行（推荐演示时用）

```powershell
cd "D:\ai储存\龙虾\课程设计\travel-planner"
mvn -DskipTests package
```

构建成功后在项目根目录双击 **`启动.bat`**，或命令行执行：

```powershell
java -jar target/travel-planner-1.0.0.jar
```

浏览器打开 <http://127.0.0.1:8080>（或 <http://localhost:8080>）。

> `启动.bat` 使用**内存数据库**：每次启动自动建表并写入成都、西安两个城市的演示数据，关掉窗口即清空。答辩演示时每次都是干净数据。
>
> 注意：不要用 VS Code 编辑并保存 `启动.bat`。该文件是 GBK 编码 + CRLF 换行，VS Code 默认存成 UTF-8 + LF 会导致 cmd 解析出错。

### 方式二：在 IntelliJ IDEA 里运行（开发时用）

1. IDEA 打开项目目录，等它自动导入 Maven 依赖
2. 运行 `src/main/java/com/travel/TravelPlannerApplication.java` 的 `main` 方法
3. 这种方式默认用**文件数据库**（`data/travel.mv.db`），数据会保留

### 手机 / 同学访问（同一 WiFi）

服务监听 `0.0.0.0:8080`，同一网络下用 `http://<你的局域网 IP>:8080` 即可。IP 会随网络变化，用 `ipconfig` 查看。校园网若开了 AP 隔离则连不上，改用手机热点。

## 演示账号

| 角色 | 用户名 | 密码 | 能看到什么 |
|---|---|---|---|
| 平台管理员 | `admin` | `admin123` | 全部功能 + 管理后台 `/admin.html` |
| 普通用户 | `demo` | `demo123` | 除管理后台外的全部功能 |

账号由 `DataInitializer` 在数据库为空时自动创建，无需手工执行 SQL。

## 十个模块在哪里

| 模块 | 页面 | 访问地址 |
|---|---|---|
| 1 用户与角色权限 | `login.html`、`profile.html` | `/login.html`、`/profile.html` |
| 2 目的地与资源库 | `index.html`、`city.html` | `/`、`/city.html?id=1` |
| 3 智能行程生成 | `plan-new.html` | `/plan-new.html?cityId=1` |
| 4 交互式行程编辑 | `plan.html` | `/plan.html?id=2` |
| 5 美食清单与出行贴士 | `foods.html` | `/foods.html?planId=2` |
| 6 打包清单生成 | `packing.html` | `/packing.html?planId=2` |
| 7 行程管理与协作 | `my-plans.html`、`share.html` | `/my-plans.html`、`/share.html?planId=2` |
| 8 地图与路线可视化 | `map.html` | `/map.html?planId=2` |
| 9 数据统计与内容运营 | `stats.html` | `/stats.html` |
| 10 平台管理员后台 | `admin.html` | `/admin.html`（需 admin 登录） |

> 地址里的 `id` / `planId` 是行程编号。先登录生成一次行程，再从「我的行程」点进去，编号会自动带对。

## 界面设计

前端 13 个页面共用一套设计系统，写在 `frontend/css/style.css`（约 2500 行，23 个章节），设计变量集中在 `:root`：墨黑 / 暖纸底 / 砖橘主色 / 玉绿辅助色，圆角 10–28px 分四级，阴影分三级表达层级。

**布局骨架**

- **悬浮岛式侧边栏**：离屏幕边缘 18px 留白，28px 圆角，毛玻璃（`backdrop-filter: blur(18px) saturate(1.4)`）+ 柔和投影表达层级，分组标题 + 当前页黑底高亮。窄屏（≤900px）自动变为底部悬浮胶囊。
- **页面留白**：正文左内边距 268px 为侧边栏让位，统一 `clamp()` 流体字号，标题 32–60px 随视口缩放。

**动效与交互**（原生实现，无第三方库）

| 效果 | 实现 |
|---|---|
| 滚动触发浮现 | `IntersectionObserver` + `.reveal` 类，按元素顺序错峰 `--d` 延迟 |
| 视差滚动 | `requestAnimationFrame` 监听滚动，首屏大图 `translateY(scrollY * -0.06)` |
| **首屏遮罩展开** | 进场时深色幕布从中间向两侧展开露出城市图；往下滚时图片窗口由内缩圆角向外铺满，进度写进 CSS 变量 `--open` |
| 卡片翻转 | `perspective: 1400px` + `transform-style: preserve-3d`，悬停 `rotateY(180deg)`，触屏点击也可翻 |
| **横向滚动** | 轨道 `scroll-snap-type: x mandatory` + 滚动吸附。**只有滚动，没有拖拽**：鼠标滚轮（纵向转横向，到头自动放行）、左右箭头按钮、键盘方向键三种方式，轨道下方有进度条 |
| 吸顶 | `position: sticky` 用于分组小标和城市详情页右侧辅助栏 |
| 数字滚动 | 看板数值 `data-count` 属性 + `easeOutCubic` 缓动 |
| 跑马灯 | 内容复制一份 + `@keyframes` 无缝位移 |
| 无障碍 | `@media (prefers-reduced-motion: reduce)` 关闭全部动画；`@media print` 隐藏侧边栏/首屏/按钮 |

**实时交互增强层**（`app.js` 的 `initEnhance()`，部件全部由 JS 注入，13 个页面一次生效）

| 部件 | 说明 |
|---|---|
| 顶部滚动进度条 | 随滚动位置实时伸缩，读到哪一目了然 |
| 回到顶部 | 滚动超过 360px 后浮现，圆形毛玻璃按钮 |
| 鼠标跟随光斑 | 暖色径向渐变跟着指针走，仅桌面端 |
| 按钮点击涟漪 | 按下位置生成水波扩散 |
| 卡片 3D 倾斜 | 卡片随指针轻微倾斜并带跟随高光（`.card` / `.stat-cell` / `.spot-card` / `.food-cell`） |
| 大图模糊渐显 | 图片先糊后清再定格，比直接弹出有质感 |
| 侧边栏实时时钟 | 每秒走一次，带绿色脉冲点 |
| 骨架微光 | 加载态从「转圈文字」改成横向扫光 |
| 输入即筛 | 首页搜索框边打字边出结果，右侧实时显示「筛出 n / m 座」 |

**登录页**：左右分栏（`grid-template-columns: minmax(0, 1.05fr) minmax(0, .95fr)`），左侧上海外滩实拍图 + 26s 缓慢推镜 + 坐标 / 城市名 / 数据浮层，右侧是登录注册切换卡片。

**城市素材**：`frontend/assets/img/` 下 8 张城市封面（成都、西安、北京、上海、深圳、杭州、重庆、广州），已裁掉图源水印边条并压到最大边 1800px。数据库当前只有成都、西安两城，其余 6 张用于首页「正在接入的城市」轨道。

## 目录结构

```
travel-planner/
├── pom.xml                          Maven 配置（依赖、插件、资源拷贝）
├── maven-settings.xml               阿里云镜像（加速依赖下载）
├── 启动.bat                          Windows 一键启动（GBK + CRLF，内存数据库）
├── index.html                       线上入口，重定向到 frontend/index.html
├── .nojekyll                        关闭 Jekyll，避免 README 被渲染成首页
├── .github/workflows/deploy-pages.yml   push 后自动发布 frontend/
│
├── frontend/                        ★ 前端全部在这里，独立于后端
│   ├── *.html                       13 个页面
│   ├── css/style.css                统一设计系统（约 2500 行）
│   ├── js/app.js                    公共库：api / toast / 导航 / 动效（408 行）
│   ├── js/demo-data.js              在线预览用的只读数据快照
│   ├── js/demo.js                   预览模式：拦截 /api 请求
│   ├── assets/img/                  8 张城市封面图
│   └── .nojekyll
│
├── src/main/java/com/travel/
│   ├── TravelPlannerApplication.java 启动类
│   ├── common/                      统一返回体、异常处理、登录上下文、拦截器、XSS 工具
│   ├── config/                      Web 配置（拦截器注册）、演示数据初始化
│   ├── controller/                  12 个 Controller，按模块拆接口
│   ├── dao/                         JdbcTemplate 数据访问，SQL 全在这里
│   ├── model/                       21 个实体类（手写 getter/setter）
│   └── service/                     业务逻辑（行程生成算法、权限、分享、统计等）
├── src/main/resources/
│   ├── application.yml              端口、数据库、上传目录、天气额度
│   ├── application-mysql.yml        切 MySQL 用
│   └── sql/schema.sql               建表脚本（21 张表，H2 与 MySQL 通用）
└── src/test/java/                   20 个单元测试
```

规模：67 个 Java 类 / 13 个页面 / 21 张表 / 8 张素材图。

## 前后端分离与热更新

静态页面已从 `src/main/resources/static/` 迁到项目根目录 `frontend/`，两处配置配合实现「改前端不用重启、不用重新打包」：

**`application.yml`**

```yaml
spring:
  web:
    resources:
      static-locations: file:./frontend/,classpath:/static/
```

`file:./frontend/` 放在第一位，Spring 会先读磁盘目录。

**`pom.xml`**

```xml
<resources>
    <resource><directory>src/main/resources</directory></resource>
    <resource>
        <directory>frontend</directory>
        <targetPath>static</targetPath>
        <filtering>false</filtering>
    </resource>
</resources>
```

打包时仍会把 `frontend/` 拷进 jar 的 `static/` 下，所以 jar 单独发给别人也能跑。

**效果**：服务运行中改 HTML / CSS / JS，浏览器刷新即生效。测试方法：追加一行注释，不重启，响应字节数增加即证明读的是外部目录。

> `启动.bat` 里也显式带了 `--spring.web.resources.static-locations=file:./frontend/,classpath:/static/`，确保从任何目录启动都能找到前端。

## 预览版的实现原理

三个文件各管一段，互不干扰：

| 文件 | 作用 |
|---|---|
| `frontend/js/demo-data.js` | 数据快照。由本地真实接口逐个 `curl` 导出后合并，含 2 座城市、24 个景点、15 家餐馆、2 份完整行程及其美食/贴士/地图/打包/版本数据、看板统计 |
| `frontend/js/demo.js` | 路由层。重写 `window.fetch`，按 URL 返回快照；写操作一律抛出带提示的错误 |
| `frontend/js/app.js` | 唯一改动是 `api()` 开头加一行分流：演示模式下直接返回快照，不发起网络请求 |

**启用条件**（满足任一）：域名匹配 `\.github\.io$`、协议为 `file:`、URL 带 `?__demo=1`（调试用）。

**本地不受影响**：本地跑 `mvn` / `jar` 时域名是 `127.0.0.1`，三个条件都不满足，`DEMO_MODE=false`，请求照常走后端。

## 技术栈

| 层 | 选型 | 说明 |
|---|---|---|
| 语言 / 运行时 | Java 17（本机 JDK 21 验证） | |
| 后端框架 | Spring Boot 3.3.5 | Spring MVC + 内嵌 Tomcat 10.1 |
| 数据访问 | Spring JdbcTemplate + 手写 SQL | 不引 MyBatis，SQL 全部可见可改 |
| 数据库 | H2（默认，免安装）/ MySQL 8（可选） | 建表脚本为同一份 `schema.sql` |
| 密码加密 | spring-security-crypto 的 BCryptPasswordEncoder | 只引 crypto 模块，不引整套 Spring Security |
| 认证 | Session + Cookie，`AuthInterceptor` + `CsrfInterceptor` | 自定义 `@RequireLogin` / `@RequireRole` 注解 |
| 前端 | 原生 HTML + CSS + JS（fetch） | 无框架、无构建步骤 |
| 地图 | 页面内 SVG 自绘 | 见「外部接口」说明 |

**统一返回体** `Result<T>`：`{code, message, data}`，`code` 为 0 成功、1000 参数错、2000 未登录、3000 权限不足、4000 业务错、5000 服务器异常。

## 数据库

默认 H2，不需要安装任何数据库。

- 内存模式（`启动.bat`）：关掉即清空
- 文件模式（IDEA 里跑）：数据存 `data/travel.mv.db`
- H2 控制台：<http://localhost:8080/h2-console>，JDBC URL 填 `jdbc:h2:file:./data/travel`，用户名 `sa`，密码留空

**切换 MySQL 8：**

1. 执行 `src/main/resources/sql/mysql-init.sql` 建库（表由程序启动时自动建）
2. 修改 `application-mysql.yml` 里的用户名和密码
3. 启动加参数 `--spring.profiles.active=mysql`

> MySQL 分支的配置和建表脚本已写好并做过加载验证，但**未在真实 MySQL 实例上跑过**（当时环境是 MySQL 5.5，root 密码不可得）。

## 测试

```powershell
mvn test
```

20 个单元测试，覆盖：

- `ItineraryGeneratorTest`（6）：每天都有景点和午晚饭、同日时间不重叠、预算四块相加正确、超预算会提示、景点为空会报错、偏好标签影响选点
- `XssUtilTest`（6）：脚本标签识别、危险属性识别、正常文本不误判、转义、手机号打码
- `AuthInterceptorTest`（3）：普通用户访问管理员接口被拒、未登录被拒、放行时能取到用户；三个用例都验证了拦截后线程上下文被清理
- `ValuesTest`（5）：前端传来的布尔值兼容 `true` / `1` / `"yes"`

**页面层验证**：全部 13 个页面已用无头 Edge 逐页截图核对过渲染结果（含需登录的页面，通过 CDP 先登录再截）。核对中发现并修掉的问题：

- 容器残留 `class="loading"` 导致正文整体居中、末尾多出脉冲圆点
- 行程页「生成依据：」前缀重复
- 行程条目删除按钮为刺眼红块且被卡片边缘裁切
- 城市详情筛选条 13 个元素挤在一行、按钮折行
- 数据看板 0 值仍画出条形（`Math.max` 保底宽度导致失真）
- 登录页右栏被挤出屏幕（grid 子项 min-width 未归零）

## 外部接口：哪些是真的，哪些是演示数据

评分时最容易被问的一句，所以写清楚，**不把模拟说成真实调用**。

| 能力 | 现状 | 说明 |
|---|---|---|
| 天气 | **真实调用** | 优先国内天气网免费接口（按城市代码），失败再试 Open-Meteo。两者都失败则退回演示文案，并标记 `weatherReal=false`，页面显示橙色提示「演示数据，未接真实天气」。每日上限 200 次，超出后当天降级；管理后台「地图 / 天气接口配置」可看已用次数 |
| 地图 | **页面内自绘** | 用 SVG 把经纬度按范围投影成简图，画景点、住宿区和按天连线，列出直线距离与估算通勤时间。**未接入高德 / 百度 / 腾讯等真实地图 SDK**，接口 `mapProvider` 字段如实返回「SVG 简图（未接真实地图 SDK）」 |
| 行程生成 | **本地规则算法** | 按偏好标签打分排序、按节奏决定每天景点数、同日按距离就近排序、生成时间轴与四块预算。**未调用大模型**（按指导老师要求不做 AI 服务），接口 `source` 字段为 `RULE` |
| 景点 / 美食数据 | **演示数据** | 成都、西安两城的景点、餐馆、住宿区、交通方式为内置示例（店名用真实品牌，票价为常见参考价），非开放数据集抓取 |

## 自动部署

`.github/workflows/deploy-pages.yml`：push 到 `main` 后自动把 `frontend/` 目录发布到 GitHub Pages，无需进入设置页手动操作。

> 背景：仓库最初的 Pages 源是「分支模式」，但后来该模式失效（推送提交包括空提交都不触发构建，部署记录停更）。补上这个工作流后恢复自动部署。
>
> 根目录的 `index.html` 与 `.nojekyll` 解决另一个问题：Pages 发布根目录时没有首页文件，Jekyll 会把 `README.md` 当首页渲染，打开看到的就成了项目说明文档。

## 已知限制

如实写在前面，避免验收时被当成「藏起来的问题」：

1. **演示数据只有成都、西安两个城市**，两城共 24 个景点、15 家餐馆。北京 / 上海 / 深圳 / 杭州 / 重庆 / 广州的封面图已备好，数据库记录尚未录入。
2. **地图是示意图，不是导航**。只算直线距离和粗略通勤时间，不返回真实路径规划。
3. **天气有每日调用上限**（默认 200 次），超出后当天降级为演示文案。
4. **分享链接**支持「只读」和「可编辑」两种权限；只读链接不能加入协作，也不能写入。
5. **预览版无后端**。GitHub Pages 上的登录、生成行程、拖拽等写操作不可用，仅用于展示界面与已生成的样例数据。
6. **MySQL 分支未经真实实例验证**（配置与脚本已写好）。

## 后续可扩展方向

按「期末课程设计、控制成本」的前提，性价比排序：

| 优先级 | 事项 | 工时 | 收益 |
|---|---|---|---|
| P0 | 补北京、上海的数据（每城约 40 分钟：10–12 景点 / 3 住宿区 / 3 交通 / 4–6 餐馆） | 2 h | 演示立刻有「一线城市」 |
| P0 | 在 `reason` 里加三条解释文案（今天景点都在几号线沿线 / 你勾了美食所以中午排了哪家 / 合计比预算低多少） | 1 h | 答辩最出彩，改动最小，属「可解释的 AI」 |
| P1 | 景点串联改贪心最近邻：`偏好匹配 × 0.6 + 距离惩罚 × 0.4` | 4 h | 补上「AI 串联规划」的说法 |
| P1 | 交通时长加绕路系数（直线距离 × 1.35 + 固定等待） | 1 h | 数字更可信 |
| P1 | 费用预估补人数乘算、人均/合计切换、超预算提示 | 1.5 h | 补上「费用预估」完整度 |
| P2 | 再补 4 座城市 | 3 h | 锦上添花 |
| P2 | 「用腾讯地图打开这条路线」跳转按钮（纯拼 URL，不引 SDK） | 0.5 h | 演示时点一下真能导航，且离线不崩 |

**腾讯地图注意两点**：现有经纬度是 WGS84，腾讯用 GCJ-02，直接把坐标传过去会偏 50–500 米，需要转换工具类（约 40 行）；apikey 不能明文写在前端源码里，要走服务端代理。

**不建议**替换现有 SVG 地图为腾讯地图 JS SDK——外部脚本一旦加载失败，答辩现场整页白屏。

---

课程设计说明书、答辩提纲等材料另附。
