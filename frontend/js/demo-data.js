/* ============================================================
   在线演示数据快照（只读）
   由本地 Spring Boot 的真实接口导出，不是手编的假数据。
   仅在 GitHub Pages / file:// 等没有后端的场景下由 demo.js 使用。
   数据时间：2026-12-08
   ============================================================ */
window.DEMO_SNAPSHOT = {
 "cities": [
  {
   "id": 1,
   "name": "成都",
   "province": "四川",
   "intro": "天府之国，慢生活与美食之都，景点集中在市中心几公里内。",
   "coverImg": null,
   "tags": "人文历史,美食,自然风光",
   "season": "春,秋",
   "lat": 30.657,
   "lng": 104.0657,
   "sortNo": 1,
   "status": 1,
   "createdAt": "2026-12-08T14:27:39.319028"
  },
  {
   "id": 2,
   "name": "西安",
   "province": "陕西",
   "intro": "十三朝古都，城墙内外都是历史，面食和夜市很出名。",
   "coverImg": null,
   "tags": "人文历史,美食,博物馆",
   "season": "春,秋",
   "lat": 34.261,
   "lng": 108.953,
   "sortNo": 2,
   "status": 1,
   "createdAt": "2026-12-08T14:27:39.367121"
  }
 ],
 "cityDetail": {
  "1": {
   "city": {
    "id": 1,
    "name": "成都",
    "province": "四川",
    "intro": "天府之国，慢生活与美食之都，景点集中在市中心几公里内。",
    "coverImg": null,
    "tags": "人文历史,美食,自然风光",
    "season": "春,秋",
    "lat": 30.657,
    "lng": 104.0657,
    "sortNo": 1,
    "status": 1,
    "createdAt": "2026-12-08T14:27:39.319028"
   },
   "hotels": [
    {
     "id": 3,
     "cityId": 1,
     "name": "人民公园周边",
     "priceLevel": "经济",
     "avgPrice": 180.0,
     "intro": "老城区，性价比高",
     "lat": 30.6603,
     "lng": 104.0577,
     "status": 1
    },
    {
     "id": 2,
     "cityId": 1,
     "name": "武侯祠片区",
     "priceLevel": "中",
     "avgPrice": 280.0,
     "intro": "离景点近，晚上可以逛锦里",
     "lat": 30.644,
     "lng": 104.043,
     "status": 1
    },
    {
     "id": 1,
     "cityId": 1,
     "name": "春熙路商圈",
     "priceLevel": "中高",
     "avgPrice": 450.0,
     "intro": "市中心，地铁方便，适合第一次来",
     "lat": 30.6577,
     "lng": 104.0811,
     "status": 1
    }
   ],
   "transports": [
    {
     "id": 1,
     "cityId": 1,
     "type": "地铁",
     "name": "成都地铁",
     "priceDesc": "2-8 元按里程",
     "avgSpeed": 35,
     "status": 1
    },
    {
     "id": 2,
     "cityId": 1,
     "type": "公交",
     "name": "市区公交",
     "priceDesc": "2 元",
     "avgSpeed": 20,
     "status": 1
    },
    {
     "id": 3,
     "cityId": 1,
     "type": "出租车",
     "name": "出租车 / 网约车",
     "priceDesc": "起步价 8 元",
     "avgSpeed": 25,
     "status": 1
    }
   ],
   "spotCount": 12
  },
  "2": {
   "city": {
    "id": 2,
    "name": "西安",
    "province": "陕西",
    "intro": "十三朝古都，城墙内外都是历史，面食和夜市很出名。",
    "coverImg": null,
    "tags": "人文历史,美食,博物馆",
    "season": "春,秋",
    "lat": 34.261,
    "lng": 108.953,
    "sortNo": 2,
    "status": 1,
    "createdAt": "2026-12-08T14:27:39.367121"
   },
   "hotels": [
    {
     "id": 6,
     "cityId": 2,
     "name": "火车站周边",
     "priceLevel": "经济",
     "avgPrice": 200.0,
     "intro": "交通枢纽，性价比高",
     "lat": 34.275,
     "lng": 108.954,
     "status": 1
    },
    {
     "id": 5,
     "cityId": 2,
     "name": "大雁塔片区",
     "priceLevel": "中",
     "avgPrice": 320.0,
     "intro": "晚上可以看喷泉",
     "lat": 34.22,
     "lng": 108.964,
     "status": 1
    },
    {
     "id": 4,
     "cityId": 2,
     "name": "钟楼商圈",
     "priceLevel": "中高",
     "avgPrice": 400.0,
     "intro": "市中心，去各个景点都方便",
     "lat": 34.2619,
     "lng": 108.945,
     "status": 1
    }
   ],
   "transports": [
    {
     "id": 4,
     "cityId": 2,
     "type": "地铁",
     "name": "西安地铁",
     "priceDesc": "2-8 元按里程",
     "avgSpeed": 35,
     "status": 1
    },
    {
     "id": 5,
     "cityId": 2,
     "type": "公交",
     "name": "市区公交",
     "priceDesc": "1-2 元",
     "avgSpeed": 18,
     "status": 1
    },
    {
     "id": 6,
     "cityId": 2,
     "type": "出租车",
     "name": "出租车 / 网约车",
     "priceDesc": "起步价 9 元",
     "avgSpeed": 25,
     "status": 1
    }
   ],
   "spotCount": 11
  }
 },
 "spots": {
  "1": [
   {
    "id": 1,
    "cityId": 1,
    "name": "宽窄巷子",
    "intro": "清代古街改造的街区，青砖灰瓦，适合拍照和喝茶。",
    "openTime": "全天开放",
    "ticketPrice": 0.0,
    "suggestMinutes": 120,
    "perCapita": 80.0,
    "tags": "人文历史,拍照,美食",
    "season": "春,秋",
    "crowd": "朋友",
    "lat": 30.6696,
    "lng": 104.0554,
    "img": null,
    "sortNo": 0,
    "status": 1,
    "createdAt": "2026-12-08T14:27:39.325058"
   },
   {
    "id": 2,
    "cityId": 1,
    "name": "武侯祠",
    "intro": "三国文化主题祠堂，与锦里相邻，可一次逛完。",
    "openTime": "08:00-18:00",
    "ticketPrice": 50.0,
    "suggestMinutes": 90,
    "perCapita": 0.0,
    "tags": "人文历史,博物馆",
    "season": "全年",
    "crowd": "朋友",
    "lat": 30.6467,
    "lng": 104.0432,
    "img": null,
    "sortNo": 0,
    "status": 1,
    "createdAt": "2026-12-08T14:27:39.326064"
   },
   {
    "id": 3,
    "cityId": 1,
    "name": "锦里古街",
    "intro": "紧挨武侯祠的仿古商业街，晚上灯笼亮起最好看。",
    "openTime": "全天开放",
    "ticketPrice": 0.0,
    "suggestMinutes": 120,
    "perCapita": 90.0,
    "tags": "美食,人文历史,夜景",
    "season": "全年",
    "crowd": "朋友",
    "lat": 30.6425,
    "lng": 104.0436,
    "img": null,
    "sortNo": 0,
    "status": 1,
    "createdAt": "2026-12-08T14:27:39.328062"
   },
   {
    "id": 4,
    "cityId": 1,
    "name": "杜甫草堂",
    "intro": "杜甫流寓成都时的故居，园林清幽。",
    "openTime": "08:00-18:30",
    "ticketPrice": 50.0,
    "suggestMinutes": 90,
    "perCapita": 0.0,
    "tags": "人文历史,园林",
    "season": "春,秋",
    "crowd": "老人",
    "lat": 30.6609,
    "lng": 104.0289,
    "img": null,
    "sortNo": 0,
    "status": 1,
    "createdAt": "2026-12-08T14:27:39.329061"
   },
   {
    "id": 5,
    "cityId": 1,
    "name": "成都大熊猫繁育研究基地",
    "intro": "看大熊猫的首选，建议早上去，熊猫更活跃。",
    "openTime": "07:30-18:00",
    "ticketPrice": 55.0,
    "suggestMinutes": 180,
    "perCapita": 0.0,
    "tags": "亲子,动物,自然风光",
    "season": "全年",
    "crowd": "亲子",
    "lat": 30.7333,
    "lng": 104.1467,
    "img": null,
    "sortNo": 0,
    "status": 1,
    "createdAt": "2026-12-08T14:27:39.330066"
   },
   {
    "id": 6,
    "cityId": 1,
    "name": "春熙路",
    "intro": "市中心商圈，购物和吃饭都方便。",
    "openTime": "全天开放",
    "ticketPrice": 0.0,
    "suggestMinutes": 90,
    "perCapita": 120.0,
    "tags": "购物,美食",
    "season": "全年",
    "crowd": "朋友",
    "lat": 30.6577,
    "lng": 104.0811,
    "img": null,
    "sortNo": 0,
    "status": 1,
    "createdAt": "2026-12-08T14:27:39.330066"
   },
   {
    "id": 7,
    "cityId": 1,
    "name": "人民公园",
    "intro": "老成都喝茶的地方，可以体验盖碗茶和掏耳朵。",
    "openTime": "06:00-22:00",
    "ticketPrice": 0.0,
    "suggestMinutes": 90,
    "perCapita": 40.0,
    "tags": "休闲,自然风光",
    "season": "全年",
    "crowd": "老人",
    "lat": 30.6603,
    "lng": 104.0577,
    "img": null,
    "sortNo": 0,
    "status": 1,
    "createdAt": "2026-12-08T14:27:39.332581"
   },
   {
    "id": 8,
    "cityId": 1,
    "name": "金沙遗址博物馆",
    "intro": "商周时期古蜀王都遗址，太阳神鸟金饰就出土在这里。",
    "openTime": "09:00-18:00",
    "ticketPrice": 70.0,
    "suggestMinutes": 120,
    "perCapita": 0.0,
    "tags": "人文历史,博物馆",
    "season": "全年",
    "crowd": "亲子",
    "lat": 30.6812,
    "lng": 104.0126,
    "img": null,
    "sortNo": 0,
    "status": 1,
    "createdAt": "2026-12-08T14:27:39.333581"
   },
   {
    "id": 9,
    "cityId": 1,
    "name": "文殊院",
    "intro": "市区里的千年古刹，香火旺，周边小吃也多。",
    "openTime": "08:00-17:00",
    "ticketPrice": 0.0,
    "suggestMinutes": 60,
    "perCapita": 30.0,
    "tags": "人文历史,美食",
    "season": "全年",
    "crowd": "老人",
    "lat": 30.6754,
    "lng": 104.0726,
    "img": null,
    "sortNo": 0,
    "status": 1,
    "createdAt": "2026-12-08T14:27:39.333581"
   },
   {
    "id": 10,
    "cityId": 1,
    "name": "东郊记忆",
    "intro": "老厂房改造的文创园区，年轻人拍照的地方。",
    "openTime": "全天开放",
    "ticketPrice": 0.0,
    "suggestMinutes": 120,
    "perCapita": 60.0,
    "tags": "拍照,夜景,购物",
    "season": "全年",
    "crowd": "朋友",
    "lat": 30.6667,
    "lng": 104.1289,
    "img": null,
    "sortNo": 0,
    "status": 1,
    "createdAt": "2026-12-08T14:27:39.335097"
   },
   {
    "id": 11,
    "cityId": 1,
    "name": "浣花溪公园",
    "intro": "杜甫草堂旁边的免费公园，本地人散步的地方。",
    "openTime": "06:00-22:00",
    "ticketPrice": 0.0,
    "suggestMinutes": 60,
    "perCapita": 0.0,
    "tags": "自然风光,园林",
    "season": "春,秋",
    "crowd": "老人",
    "lat": 30.66,
    "lng": 104.03,
    "img": null,
    "sortNo": 0,
    "status": 1,
    "createdAt": "2026-12-08T14:27:39.336106"
   },
   {
    "id": 12,
    "cityId": 1,
    "name": "天府广场",
    "intro": "成都的地理中心，往北是科技馆，往南是春熙路。",
    "openTime": "全天开放",
    "ticketPrice": 0.0,
    "suggestMinutes": 45,
    "perCapita": 0.0,
    "tags": "购物,夜景",
    "season": "全年",
    "crowd": "朋友",
    "lat": 30.6574,
    "lng": 104.0657,
    "img": null,
    "sortNo": 0,
    "status": 1,
    "createdAt": "2026-12-08T14:27:39.337099"
   }
  ],
  "2": [
   {
    "id": 13,
    "cityId": 2,
    "name": "秦始皇兵马俑",
    "intro": "世界文化遗产，建议请讲解或租语音导览。",
    "openTime": "08:30-17:30",
    "ticketPrice": 120.0,
    "suggestMinutes": 180,
    "perCapita": 0.0,
    "tags": "人文历史,博物馆",
    "season": "全年",
    "crowd": "朋友",
    "lat": 34.3853,
    "lng": 109.2734,
    "img": null,
    "sortNo": 0,
    "status": 1,
    "createdAt": "2026-12-08T14:27:39.369151"
   },
   {
    "id": 14,
    "cityId": 2,
    "name": "大雁塔",
    "intro": "唐代佛塔，北广场有音乐喷泉。",
    "openTime": "08:00-18:00",
    "ticketPrice": 50.0,
    "suggestMinutes": 90,
    "perCapita": 0.0,
    "tags": "人文历史,夜景",
    "season": "全年",
    "crowd": "朋友",
    "lat": 34.2186,
    "lng": 108.964,
    "img": null,
    "sortNo": 0,
    "status": 1,
    "createdAt": "2026-12-08T14:27:39.369658"
   },
   {
    "id": 15,
    "cityId": 2,
    "name": "西安城墙",
    "intro": "可以租自行车绕城一圈，约 1.5 小时。",
    "openTime": "08:00-22:00",
    "ticketPrice": 54.0,
    "suggestMinutes": 120,
    "perCapita": 0.0,
    "tags": "人文历史,夜景,骑行",
    "season": "全年",
    "crowd": "朋友",
    "lat": 34.261,
    "lng": 108.953,
    "img": null,
    "sortNo": 0,
    "status": 1,
    "createdAt": "2026-12-08T14:27:39.37118"
   },
   {
    "id": 16,
    "cityId": 2,
    "name": "回民街",
    "intro": "小吃一条街，晚上人多。",
    "openTime": "全天开放",
    "ticketPrice": 0.0,
    "suggestMinutes": 120,
    "perCapita": 100.0,
    "tags": "美食,夜景",
    "season": "全年",
    "crowd": "朋友",
    "lat": 34.2658,
    "lng": 108.9475,
    "img": null,
    "sortNo": 0,
    "status": 1,
    "createdAt": "2026-12-08T14:27:39.372182"
   },
   {
    "id": 17,
    "cityId": 2,
    "name": "陕西历史博物馆",
    "intro": "国宝级文物很多，需提前预约。",
    "openTime": "09:00-17:30",
    "ticketPrice": 0.0,
    "suggestMinutes": 150,
    "perCapita": 0.0,
    "tags": "博物馆,人文历史",
    "season": "全年",
    "crowd": "老人",
    "lat": 34.224,
    "lng": 108.953,
    "img": null,
    "sortNo": 0,
    "status": 1,
    "createdAt": "2026-12-08T14:27:39.374185"
   },
   {
    "id": 18,
    "cityId": 2,
    "name": "钟楼",
    "intro": "市中心地标，夜景好看。",
    "openTime": "08:30-21:00",
    "ticketPrice": 30.0,
    "suggestMinutes": 60,
    "perCapita": 0.0,
    "tags": "人文历史,夜景",
    "season": "全年",
    "crowd": "朋友",
    "lat": 34.2619,
    "lng": 108.945,
    "img": null,
    "sortNo": 0,
    "status": 1,
    "createdAt": "2026-12-08T14:27:39.3747"
   },
   {
    "id": 19,
    "cityId": 2,
    "name": "大唐不夜城",
    "intro": "大雁塔南边的步行街，晚上灯光和街头表演都值得看。",
    "openTime": "全天开放",
    "ticketPrice": 0.0,
    "suggestMinutes": 120,
    "perCapita": 80.0,
    "tags": "夜景,美食,拍照",
    "season": "全年",
    "crowd": "朋友",
    "lat": 34.218,
    "lng": 108.964,
    "img": null,
    "sortNo": 0,
    "status": 1,
    "createdAt": "2026-12-08T14:27:39.375708"
   },
   {
    "id": 20,
    "cityId": 2,
    "name": "碑林博物馆",
    "intro": "书法碑刻收藏最多的地方，喜欢历史的可以逛很久。",
    "openTime": "08:00-18:15",
    "ticketPrice": 75.0,
    "suggestMinutes": 90,
    "perCapita": 0.0,
    "tags": "人文历史,博物馆",
    "season": "全年",
    "crowd": "老人",
    "lat": 34.254,
    "lng": 108.955,
    "img": null,
    "sortNo": 0,
    "status": 1,
    "createdAt": "2026-12-08T14:27:39.376704"
   },
   {
    "id": 21,
    "cityId": 2,
    "name": "永兴坊",
    "intro": "陕西非遗美食街，摔碗酒就在这里。",
    "openTime": "10:00-22:00",
    "ticketPrice": 0.0,
    "suggestMinutes": 90,
    "perCapita": 70.0,
    "tags": "美食",
    "season": "全年",
    "crowd": "朋友",
    "lat": 34.268,
    "lng": 108.96,
    "img": null,
    "sortNo": 0,
    "status": 1,
    "createdAt": "2026-12-08T14:27:39.377702"
   },
   {
    "id": 22,
    "cityId": 2,
    "name": "小雁塔",
    "intro": "比大雁塔安静，院子里的荐福寺很适合慢逛。",
    "openTime": "09:00-17:00",
    "ticketPrice": 0.0,
    "suggestMinutes": 60,
    "perCapita": 0.0,
    "tags": "人文历史,园林",
    "season": "全年",
    "crowd": "老人",
    "lat": 34.245,
    "lng": 108.945,
    "img": null,
    "sortNo": 0,
    "status": 1,
    "createdAt": "2026-12-08T14:27:39.378702"
   },
   {
    "id": 23,
    "cityId": 2,
    "name": "大明宫国家遗址公园",
    "intro": "唐代皇宫遗址，地方很大，建议留足时间。",
    "openTime": "08:30-18:00",
    "ticketPrice": 60.0,
    "suggestMinutes": 150,
    "perCapita": 0.0,
    "tags": "人文历史,自然风光",
    "season": "春,秋",
    "crowd": "朋友",
    "lat": 34.296,
    "lng": 108.96,
    "img": null,
    "sortNo": 0,
    "status": 1,
    "createdAt": "2026-12-08T14:27:39.379703"
   }
  ]
 },
 "foods": {
  "1": [
   {
    "id": 1,
    "cityId": 1,
    "name": "龙抄手（春熙路店）",
    "dish": "红油抄手、钟水饺",
    "perCapita": 45.0,
    "address": "春熙路南段",
    "openTime": "10:00-21:00",
    "tags": "红油抄手、钟水饺",
    "lat": 30.657,
    "lng": 104.08,
    "status": 1
   },
   {
    "id": 2,
    "cityId": 1,
    "name": "陈麻婆豆腐",
    "dish": "麻婆豆腐、回锅肉",
    "perCapita": 70.0,
    "address": "西玉龙街",
    "openTime": "11:00-21:00",
    "tags": "麻婆豆腐、回锅肉",
    "lat": 30.668,
    "lng": 104.068,
    "status": 1
   },
   {
    "id": 3,
    "cityId": 1,
    "name": "小谭豆花",
    "dish": "豆花、甜水面",
    "perCapita": 25.0,
    "address": "锦里附近",
    "openTime": "08:00-20:00",
    "tags": "豆花、甜水面",
    "lat": 30.643,
    "lng": 104.044,
    "status": 1
   },
   {
    "id": 4,
    "cityId": 1,
    "name": "蜀九香火锅",
    "dish": "牛油火锅",
    "perCapita": 120.0,
    "address": "武侯祠大街",
    "openTime": "11:00-23:00",
    "tags": "牛油火锅",
    "lat": 30.645,
    "lng": 104.042,
    "status": 1
   },
   {
    "id": 5,
    "cityId": 1,
    "name": "钟水饺（人民公园店）",
    "dish": "红油水饺、担担面",
    "perCapita": 35.0,
    "address": "人民公园东门",
    "openTime": "09:00-20:00",
    "tags": "红油水饺、担担面",
    "lat": 30.6605,
    "lng": 104.058,
    "status": 1
   },
   {
    "id": 6,
    "cityId": 1,
    "name": "马旺子川菜馆",
    "dish": "毛血旺、甜皮鸭",
    "perCapita": 80.0,
    "address": "人民公园附近",
    "openTime": "10:00-21:00",
    "tags": "毛血旺、甜皮鸭",
    "lat": 30.659,
    "lng": 104.0565,
    "status": 1
   },
   {
    "id": 7,
    "cityId": 1,
    "name": "甘食记肥肠粉",
    "dish": "肥肠粉、锅盔",
    "perCapita": 30.0,
    "address": "文殊院",
    "openTime": "07:00-20:00",
    "tags": "肥肠粉、锅盔",
    "lat": 30.675,
    "lng": 104.072,
    "status": 1
   }
  ],
  "2": [
   {
    "id": 8,
    "cityId": 2,
    "name": "老孙家泡馍",
    "dish": "牛羊肉泡馍",
    "perCapita": 55.0,
    "address": "回民街",
    "openTime": "10:00-21:00",
    "tags": "牛羊肉泡馍",
    "lat": 34.2658,
    "lng": 108.9475,
    "status": 1
   },
   {
    "id": 9,
    "cityId": 2,
    "name": "老米家大雨泡馍",
    "dish": "泡馍、小炒",
    "perCapita": 50.0,
    "address": "回民街",
    "openTime": "10:00-22:00",
    "tags": "泡馍、小炒",
    "lat": 34.266,
    "lng": 108.948,
    "status": 1
   },
   {
    "id": 10,
    "cityId": 2,
    "name": "biangbiang 面馆",
    "dish": "油泼面、biangbiang 面",
    "perCapita": 30.0,
    "address": "钟楼附近",
    "openTime": "10:00-21:00",
    "tags": "油泼面、biangbiang 面",
    "lat": 34.262,
    "lng": 108.9455,
    "status": 1
   },
   {
    "id": 11,
    "cityId": 2,
    "name": "子午路张记肉夹馍",
    "dish": "肉夹馍、凉皮",
    "perCapita": 20.0,
    "address": "大雁塔附近",
    "openTime": "09:00-21:00",
    "tags": "肉夹馍、凉皮",
    "lat": 34.219,
    "lng": 108.9635,
    "status": 1
   },
   {
    "id": 12,
    "cityId": 2,
    "name": "西安饭庄",
    "dish": "葫芦鸡、陕菜",
    "perCapita": 100.0,
    "address": "钟楼东",
    "openTime": "11:00-21:00",
    "tags": "葫芦鸡、陕菜",
    "lat": 34.2615,
    "lng": 108.946,
    "status": 1
   },
   {
    "id": 13,
    "cityId": 2,
    "name": "樊记腊汁肉夹馍",
    "dish": "腊汁肉夹馍、冰峰",
    "perCapita": 25.0,
    "address": "竹笆市",
    "openTime": "09:00-20:00",
    "tags": "腊汁肉夹馍、冰峰",
    "lat": 34.262,
    "lng": 108.944,
    "status": 1
   },
   {
    "id": 14,
    "cityId": 2,
    "name": "西安老碗面",
    "dish": "油泼面、葫芦头",
    "perCapita": 35.0,
    "address": "南门里",
    "openTime": "10:00-21:00",
    "tags": "油泼面、葫芦头",
    "lat": 34.253,
    "lng": 108.946,
    "status": 1
   }
  ]
 },
 "statsOverview": {
  "userCount": 2,
  "planCount": 2,
  "spotCount": 23,
  "foodCount": 14,
  "favoriteCount": 0,
  "feedbackCount": 0,
  "avgRating": 0.0,
  "generateCount": 2,
  "adoptedCount": 2,
  "adoptRate": 100,
  "packingTotal": 12,
  "packingChecked": 0,
  "packingRate": 0,
  "packingTemplates": 0
 },
 "statsCharts": {
  "hotCities": [
   {
    "name": "成都",
    "cnt": 1
   },
   {
    "name": "西安",
    "cnt": 1
   }
  ],
  "preference": [
   {
    "name": "自然风光",
    "value": 2
   },
   {
    "name": "美食",
    "value": 2
   }
  ],
  "dailyPlans": [
   {
    "stat_day": "2026-12-08",
    "cnt": 2
   }
  ]
 },
 "plans": [
  {
   "id": 2,
   "userId": 2,
   "title": "西安 2 日行程",
   "fromCity": "成都",
   "cityId": 2,
   "startDate": "2026-12-18",
   "days": 2,
   "people": 3,
   "budgetTotal": 2600.0,
   "budgetTicket": 762.0,
   "budgetFood": 540.0,
   "budgetHotel": 200.0,
   "budgetTransport": 180.0,
   "pace": "紧凑",
   "tags": "人文历史",
   "status": "DRAFT",
   "isTemplate": 0,
   "source": "RULE",
   "createdAt": "2026-12-08T14:36:15.539209",
   "updatedAt": "2026-12-08T14:36:15.539209",
   "cityName": "西安",
   "generateMillis": 4,
   "reason": "生成依据：2 天，每天按「紧凑」节奏排 4 个景点；城市内共 11 个上架景点，按你的偏好标签「人文历史」优先挑选；同一天内按距离最近优先排序，减少来回跑；午餐、晚餐从 7 家美食店里按顺序安排。从「成都」出发，下面的花费只算落地之后在城市里的门票、吃饭、住宿和市内交通，往返大交通（高铁/机票）请另外加。预估总花费约 1682 元，在预算 2600 元以内。"
  },
  {
   "id": 1,
   "userId": 2,
   "title": "成都 3 日行程",
   "fromCity": "重庆",
   "cityId": 1,
   "startDate": "2026-12-10",
   "days": 3,
   "people": 2,
   "budgetTotal": 3200.0,
   "budgetTicket": 340.0,
   "budgetFood": 694.32,
   "budgetHotel": 360.0,
   "budgetTransport": 180.0,
   "pace": "标准",
   "tags": "人文历史,美食,夜景",
   "status": "DRAFT",
   "isTemplate": 0,
   "source": "RULE",
   "createdAt": "2026-12-08T14:28:24.707632",
   "updatedAt": "2026-12-08T14:28:24.707632",
   "cityName": "成都",
   "generateMillis": 13,
   "reason": "生成依据：3 天，每天按「标准」节奏排 3 个景点；城市内共 12 个上架景点，按你的偏好标签「人文历史,美食,夜景」优先挑选；同一天内按距离最近优先排序，减少来回跑；午餐、晚餐从 7 家美食店里按顺序安排。从「重庆」出发，下面的花费只算落地之后在城市里的门票、吃饭、住宿和市内交通，往返大交通（高铁/机票）请另外加。预估总花费约 1574 元，在预算 3200 元以内。"
  }
 ],
 "profile": {
  "id": 2,
  "username": "demo",
  "password": null,
  "nickname": "演示游客",
  "email": "demo@example.com",
  "phone": "13800000000",
  "role": "USER",
  "status": 1,
  "preferenceTags": "自然风光,美食",
  "pace": "标准",
  "crowd": "朋友",
  "dietTaboo": null,
  "createdAt": "2026-12-08T14:27:39.311495",
  "updatedAt": "2026-12-08T14:27:39.311495"
 },
 "packingTemplates": [],
 "favSpots": [],
 "planSets": {
  "1": {
   "detail": {
    "plan": {
     "id": 1,
     "userId": 2,
     "title": "成都 3 日行程",
     "fromCity": "重庆",
     "cityId": 1,
     "startDate": "2026-12-10",
     "days": 3,
     "people": 2,
     "budgetTotal": 3200.0,
     "budgetTicket": 340.0,
     "budgetFood": 694.32,
     "budgetHotel": 360.0,
     "budgetTransport": 180.0,
     "pace": "标准",
     "tags": "人文历史,美食,夜景",
     "status": "DRAFT",
     "isTemplate": 0,
     "source": "RULE",
     "createdAt": "2026-12-08T14:28:24.707632",
     "updatedAt": "2026-12-08T14:28:24.707632",
     "cityName": "成都",
     "generateMillis": 13,
     "reason": "生成依据：3 天，每天按「标准」节奏排 3 个景点；城市内共 12 个上架景点，按你的偏好标签「人文历史,美食,夜景」优先挑选；同一天内按距离最近优先排序，减少来回跑；午餐、晚餐从 7 家美食店里按顺序安排。从「重庆」出发，下面的花费只算落地之后在城市里的门票、吃饭、住宿和市内交通，往返大交通（高铁/机票）请另外加。预估总花费约 1574 元，在预算 3200 元以内。"
    },
    "days": [
     {
      "id": 1,
      "planId": 1,
      "dayIndex": 1,
      "planDate": "2026-12-10",
      "note": "第 1 天共 3 个景点，预计 19:00 结束"
     },
     {
      "id": 2,
      "planId": 1,
      "dayIndex": 2,
      "planDate": "2026-12-11",
      "note": "第 2 天共 3 个景点，预计 19:00 结束"
     },
     {
      "id": 3,
      "planId": 1,
      "dayIndex": 3,
      "planDate": "2026-12-12",
      "note": "第 3 天共 3 个景点，预计 19:00 结束"
     }
    ],
    "itemsByDay": {
     "1": [
      {
       "id": 1,
       "planId": 1,
       "dayIndex": 1,
       "seq": 1,
       "spotId": 1,
       "startTime": "09:05",
       "endTime": "11:05",
       "durationMinutes": 120,
       "transportMode": "起点",
       "transportMinutes": 5,
       "locked": 0,
       "remark": null,
       "spotName": "宽窄巷子",
       "lat": 30.6696,
       "lng": 104.0554,
       "tags": "人文历史,拍照,美食"
      },
      {
       "id": 2,
       "planId": 1,
       "dayIndex": 1,
       "seq": 2,
       "spotId": 9,
       "startTime": "11:12",
       "endTime": "12:12",
       "durationMinutes": 60,
       "transportMode": "公交",
       "transportMinutes": 7,
       "locked": 0,
       "remark": null,
       "spotName": "文殊院",
       "lat": 30.6754,
       "lng": 104.0726,
       "tags": "人文历史,美食"
      },
      {
       "id": 3,
       "planId": 1,
       "dayIndex": 1,
       "seq": 3,
       "spotId": null,
       "startTime": "12:21",
       "endTime": "13:21",
       "durationMinutes": 60,
       "transportMode": "公交",
       "transportMinutes": 9,
       "locked": 0,
       "remark": "人均 45.00 元",
       "spotName": "龙抄手（春熙路店）（午餐）",
       "lat": null,
       "lng": null,
       "tags": null
      },
      {
       "id": 4,
       "planId": 1,
       "dayIndex": 1,
       "seq": 4,
       "spotId": 3,
       "startTime": "13:36",
       "endTime": "15:36",
       "durationMinutes": 120,
       "transportMode": "公交",
       "transportMinutes": 15,
       "locked": 0,
       "remark": null,
       "spotName": "锦里古街",
       "lat": 30.6425,
       "lng": 104.0436,
       "tags": "美食,人文历史,夜景"
      },
      {
       "id": 5,
       "planId": 1,
       "dayIndex": 1,
       "seq": 5,
       "spotId": null,
       "startTime": "18:00",
       "endTime": "19:00",
       "durationMinutes": 60,
       "transportMode": "步行",
       "transportMinutes": 0,
       "locked": 0,
       "remark": "人均 70.00 元",
       "spotName": "陈麻婆豆腐（晚餐）",
       "lat": null,
       "lng": null,
       "tags": null
      }
     ],
     "2": [
      {
       "id": 6,
       "planId": 1,
       "dayIndex": 2,
       "seq": 1,
       "spotId": 2,
       "startTime": "09:08",
       "endTime": "10:38",
       "durationMinutes": 90,
       "transportMode": "起点",
       "transportMinutes": 8,
       "locked": 0,
       "remark": null,
       "spotName": "武侯祠",
       "lat": 30.6467,
       "lng": 104.0432,
       "tags": "人文历史,博物馆"
      },
      {
       "id": 7,
       "planId": 1,
       "dayIndex": 2,
       "seq": 2,
       "spotId": 4,
       "startTime": "10:46",
       "endTime": "12:16",
       "durationMinutes": 90,
       "transportMode": "公交",
       "transportMinutes": 8,
       "locked": 0,
       "remark": null,
       "spotName": "杜甫草堂",
       "lat": 30.6609,
       "lng": 104.0289,
       "tags": "人文历史,园林"
      },
      {
       "id": 8,
       "planId": 1,
       "dayIndex": 2,
       "seq": 3,
       "spotId": null,
       "startTime": "12:26",
       "endTime": "13:26",
       "durationMinutes": 60,
       "transportMode": "公交",
       "transportMinutes": 10,
       "locked": 0,
       "remark": "人均 25.00 元",
       "spotName": "小谭豆花（午餐）",
       "lat": null,
       "lng": null,
       "tags": null
      },
      {
       "id": 9,
       "planId": 1,
       "dayIndex": 2,
       "seq": 4,
       "spotId": 6,
       "startTime": "13:42",
       "endTime": "15:12",
       "durationMinutes": 90,
       "transportMode": "公交",
       "transportMinutes": 16,
       "locked": 0,
       "remark": null,
       "spotName": "春熙路",
       "lat": 30.6577,
       "lng": 104.0811,
       "tags": "购物,美食"
      },
      {
       "id": 10,
       "planId": 1,
       "dayIndex": 2,
       "seq": 5,
       "spotId": null,
       "startTime": "18:00",
       "endTime": "19:00",
       "durationMinutes": 60,
       "transportMode": "步行",
       "transportMinutes": 0,
       "locked": 0,
       "remark": "人均 120.00 元",
       "spotName": "蜀九香火锅（晚餐）",
       "lat": null,
       "lng": null,
       "tags": null
      }
     ],
     "3": [
      {
       "id": 11,
       "planId": 1,
       "dayIndex": 3,
       "seq": 1,
       "spotId": 12,
       "startTime": "09:12",
       "endTime": "09:57",
       "durationMinutes": 45,
       "transportMode": "起点",
       "transportMinutes": 12,
       "locked": 0,
       "remark": null,
       "spotName": "天府广场",
       "lat": 30.6574,
       "lng": 104.0657,
       "tags": "购物,夜景"
      },
      {
       "id": 12,
       "planId": 1,
       "dayIndex": 3,
       "seq": 2,
       "spotId": 8,
       "startTime": "10:20",
       "endTime": "12:20",
       "durationMinutes": 120,
       "transportMode": "公交",
       "transportMinutes": 23,
       "locked": 0,
       "remark": null,
       "spotName": "金沙遗址博物馆",
       "lat": 30.6812,
       "lng": 104.0126,
       "tags": "人文历史,博物馆"
      },
      {
       "id": 13,
       "planId": 1,
       "dayIndex": 3,
       "seq": 3,
       "spotId": null,
       "startTime": "12:40",
       "endTime": "13:40",
       "durationMinutes": 60,
       "transportMode": "公交",
       "transportMinutes": 20,
       "locked": 0,
       "remark": "人均 35.00 元",
       "spotName": "钟水饺（人民公园店）（午餐）",
       "lat": null,
       "lng": null,
       "tags": null
      },
      {
       "id": 14,
       "planId": 1,
       "dayIndex": 3,
       "seq": 4,
       "spotId": 10,
       "startTime": "14:07",
       "endTime": "16:07",
       "durationMinutes": 120,
       "transportMode": "公交",
       "transportMinutes": 27,
       "locked": 0,
       "remark": null,
       "spotName": "东郊记忆",
       "lat": 30.6667,
       "lng": 104.1289,
       "tags": "拍照,夜景,购物"
      },
      {
       "id": 15,
       "planId": 1,
       "dayIndex": 3,
       "seq": 5,
       "spotId": null,
       "startTime": "18:00",
       "endTime": "19:00",
       "durationMinutes": 60,
       "transportMode": "步行",
       "transportMinutes": 0,
       "locked": 0,
       "remark": "人均 80.00 元",
       "spotName": "马旺子川菜馆（晚餐）",
       "lat": null,
       "lng": null,
       "tags": null
      }
     ]
    },
    "conflicts": []
   },
   "foods": {
    "plan": {
     "id": 1,
     "userId": 2,
     "title": "成都 3 日行程",
     "fromCity": "重庆",
     "cityId": 1,
     "startDate": "2026-12-10",
     "days": 3,
     "people": 2,
     "budgetTotal": 3200.0,
     "budgetTicket": 340.0,
     "budgetFood": 694.32,
     "budgetHotel": 360.0,
     "budgetTransport": 180.0,
     "pace": "标准",
     "tags": "人文历史,美食,夜景",
     "status": "DRAFT",
     "isTemplate": 0,
     "source": "RULE",
     "createdAt": "2026-12-08T14:28:24.707632",
     "updatedAt": "2026-12-08T14:28:24.707632",
     "cityName": "成都",
     "generateMillis": 13,
     "reason": "生成依据：3 天，每天按「标准」节奏排 3 个景点；城市内共 12 个上架景点，按你的偏好标签「人文历史,美食,夜景」优先挑选；同一天内按距离最近优先排序，减少来回跑；午餐、晚餐从 7 家美食店里按顺序安排。从「重庆」出发，下面的花费只算落地之后在城市里的门票、吃饭、住宿和市内交通，往返大交通（高铁/机票）请另外加。预估总花费约 1574 元，在预算 3200 元以内。"
    },
    "byDay": {
     "1": [
      {
       "shop": {
        "id": 5,
        "cityId": 1,
        "name": "钟水饺（人民公园店）",
        "dish": "红油水饺、担担面",
        "perCapita": 35.0,
        "address": "人民公园东门",
        "openTime": "09:00-20:00",
        "tags": "红油水饺、担担面",
        "lat": 30.6605,
        "lng": 104.058,
        "status": 1
       },
       "nearSpot": "宽窄巷子",
       "distanceKm": 1.0
      },
      {
       "shop": {
        "id": 6,
        "cityId": 1,
        "name": "马旺子川菜馆",
        "dish": "毛血旺、甜皮鸭",
        "perCapita": 80.0,
        "address": "人民公园附近",
        "openTime": "10:00-21:00",
        "tags": "毛血旺、甜皮鸭",
        "lat": 30.659,
        "lng": 104.0565,
        "status": 1
       },
       "nearSpot": "宽窄巷子",
       "distanceKm": 1.2
      },
      {
       "shop": {
        "id": 7,
        "cityId": 1,
        "name": "甘食记肥肠粉",
        "dish": "肥肠粉、锅盔",
        "perCapita": 30.0,
        "address": "文殊院",
        "openTime": "07:00-20:00",
        "tags": "肥肠粉、锅盔",
        "lat": 30.675,
        "lng": 104.072,
        "status": 1
       },
       "nearSpot": "文殊院",
       "distanceKm": 0.1
      },
      {
       "shop": {
        "id": 2,
        "cityId": 1,
        "name": "陈麻婆豆腐",
        "dish": "麻婆豆腐、回锅肉",
        "perCapita": 70.0,
        "address": "西玉龙街",
        "openTime": "11:00-21:00",
        "tags": "麻婆豆腐、回锅肉",
        "lat": 30.668,
        "lng": 104.068,
        "status": 1
       },
       "nearSpot": "文殊院",
       "distanceKm": 0.9
      }
     ],
     "2": [
      {
       "shop": {
        "id": 4,
        "cityId": 1,
        "name": "蜀九香火锅",
        "dish": "牛油火锅",
        "perCapita": 120.0,
        "address": "武侯祠大街",
        "openTime": "11:00-23:00",
        "tags": "牛油火锅",
        "lat": 30.645,
        "lng": 104.042,
        "status": 1
       },
       "nearSpot": "武侯祠",
       "distanceKm": 0.2
      },
      {
       "shop": {
        "id": 3,
        "cityId": 1,
        "name": "小谭豆花",
        "dish": "豆花、甜水面",
        "perCapita": 25.0,
        "address": "锦里附近",
        "openTime": "08:00-20:00",
        "tags": "豆花、甜水面",
        "lat": 30.643,
        "lng": 104.044,
        "status": 1
       },
       "nearSpot": "武侯祠",
       "distanceKm": 0.4
      },
      {
       "shop": {
        "id": 6,
        "cityId": 1,
        "name": "马旺子川菜馆",
        "dish": "毛血旺、甜皮鸭",
        "perCapita": 80.0,
        "address": "人民公园附近",
        "openTime": "10:00-21:00",
        "tags": "毛血旺、甜皮鸭",
        "lat": 30.659,
        "lng": 104.0565,
        "status": 1
       },
       "nearSpot": "杜甫草堂",
       "distanceKm": 2.6
      },
      {
       "shop": {
        "id": 5,
        "cityId": 1,
        "name": "钟水饺（人民公园店）",
        "dish": "红油水饺、担担面",
        "perCapita": 35.0,
        "address": "人民公园东门",
        "openTime": "09:00-20:00",
        "tags": "红油水饺、担担面",
        "lat": 30.6605,
        "lng": 104.058,
        "status": 1
       },
       "nearSpot": "杜甫草堂",
       "distanceKm": 2.8
      }
     ],
     "3": [
      {
       "shop": {
        "id": 5,
        "cityId": 1,
        "name": "钟水饺（人民公园店）",
        "dish": "红油水饺、担担面",
        "perCapita": 35.0,
        "address": "人民公园东门",
        "openTime": "09:00-20:00",
        "tags": "红油水饺、担担面",
        "lat": 30.6605,
        "lng": 104.058,
        "status": 1
       },
       "nearSpot": "天府广场",
       "distanceKm": 0.8
      },
      {
       "shop": {
        "id": 6,
        "cityId": 1,
        "name": "马旺子川菜馆",
        "dish": "毛血旺、甜皮鸭",
        "perCapita": 80.0,
        "address": "人民公园附近",
        "openTime": "10:00-21:00",
        "tags": "毛血旺、甜皮鸭",
        "lat": 30.659,
        "lng": 104.0565,
        "status": 1
       },
       "nearSpot": "天府广场",
       "distanceKm": 0.9
      },
      {
       "shop": {
        "id": 4,
        "cityId": 1,
        "name": "蜀九香火锅",
        "dish": "牛油火锅",
        "perCapita": 120.0,
        "address": "武侯祠大街",
        "openTime": "11:00-23:00",
        "tags": "牛油火锅",
        "lat": 30.645,
        "lng": 104.042,
        "status": 1
       },
       "nearSpot": "金沙遗址博物馆",
       "distanceKm": 4.9
      },
      {
       "shop": {
        "id": 3,
        "cityId": 1,
        "name": "小谭豆花",
        "dish": "豆花、甜水面",
        "perCapita": 25.0,
        "address": "锦里附近",
        "openTime": "08:00-20:00",
        "tags": "豆花、甜水面",
        "lat": 30.643,
        "lng": 104.044,
        "status": 1
       },
       "nearSpot": "金沙遗址博物馆",
       "distanceKm": 5.2
      }
     ]
    },
    "demoData": true
   },
   "map": {
    "plan": {
     "id": 1,
     "userId": 2,
     "title": "成都 3 日行程",
     "fromCity": "重庆",
     "cityId": 1,
     "startDate": "2026-12-10",
     "days": 3,
     "people": 2,
     "budgetTotal": 3200.0,
     "budgetTicket": 340.0,
     "budgetFood": 694.32,
     "budgetHotel": 360.0,
     "budgetTransport": 180.0,
     "pace": "标准",
     "tags": "人文历史,美食,夜景",
     "status": "DRAFT",
     "isTemplate": 0,
     "source": "RULE",
     "createdAt": "2026-12-08T14:28:24.707632",
     "updatedAt": "2026-12-08T14:28:24.707632",
     "cityName": "成都",
     "generateMillis": 13,
     "reason": "生成依据：3 天，每天按「标准」节奏排 3 个景点；城市内共 12 个上架景点，按你的偏好标签「人文历史,美食,夜景」优先挑选；同一天内按距离最近优先排序，减少来回跑；午餐、晚餐从 7 家美食店里按顺序安排。从「重庆」出发，下面的花费只算落地之后在城市里的门票、吃饭、住宿和市内交通，往返大交通（高铁/机票）请另外加。预估总花费约 1574 元，在预算 3200 元以内。"
    },
    "pointsByDay": {
     "1": [
      {
       "name": "宽窄巷子",
       "lat": 30.6696,
       "lng": 104.0554,
       "time": "09:05",
       "seq": 1
      },
      {
       "name": "文殊院",
       "lat": 30.6754,
       "lng": 104.0726,
       "time": "11:12",
       "seq": 2
      },
      {
       "name": "锦里古街",
       "lat": 30.6425,
       "lng": 104.0436,
       "time": "13:36",
       "seq": 4
      }
     ],
     "2": [
      {
       "name": "武侯祠",
       "lat": 30.6467,
       "lng": 104.0432,
       "time": "09:08",
       "seq": 1
      },
      {
       "name": "杜甫草堂",
       "lat": 30.6609,
       "lng": 104.0289,
       "time": "10:46",
       "seq": 2
      },
      {
       "name": "春熙路",
       "lat": 30.6577,
       "lng": 104.0811,
       "time": "13:42",
       "seq": 4
      }
     ],
     "3": [
      {
       "name": "天府广场",
       "lat": 30.6574,
       "lng": 104.0657,
       "time": "09:12",
       "seq": 1
      },
      {
       "name": "金沙遗址博物馆",
       "lat": 30.6812,
       "lng": 104.0126,
       "time": "10:20",
       "seq": 2
      },
      {
       "name": "东郊记忆",
       "lat": 30.6667,
       "lng": 104.1289,
       "time": "14:07",
       "seq": 4
      }
     ]
    },
    "linesByDay": {
     "1": [
      {
       "from": "宽窄巷子",
       "to": "文殊院",
       "km": 1.8,
       "mode": "公交",
       "minutes": 7
      },
      {
       "from": "文殊院",
       "to": "锦里古街",
       "km": 4.6,
       "mode": "公交",
       "minutes": 18
      }
     ],
     "2": [
      {
       "from": "武侯祠",
       "to": "杜甫草堂",
       "km": 2.1,
       "mode": "公交",
       "minutes": 8
      },
      {
       "from": "杜甫草堂",
       "to": "春熙路",
       "km": 5.0,
       "mode": "公交",
       "minutes": 20
      }
     ],
     "3": [
      {
       "from": "天府广场",
       "to": "金沙遗址博物馆",
       "km": 5.7,
       "mode": "公交",
       "minutes": 23
      },
      {
       "from": "金沙遗址博物馆",
       "to": "东郊记忆",
       "km": 11.2,
       "mode": "公交",
       "minutes": 45
      }
     ]
    },
    "hotels": [
     {
      "name": "人民公园周边",
      "lat": 30.6603,
      "lng": 104.0577,
      "priceRange": "经济",
      "area": "老城区，性价比高"
     },
     {
      "name": "武侯祠片区",
      "lat": 30.644,
      "lng": 104.043,
      "priceRange": "中",
      "area": "离景点近，晚上可以逛锦里"
     },
     {
      "name": "春熙路商圈",
      "lat": 30.6577,
      "lng": 104.0811,
      "priceRange": "中高",
      "area": "市中心，地铁方便，适合第一次来"
     }
    ],
    "bounds": {
     "minLat": 30.6425,
     "maxLat": 30.6812,
     "minLng": 104.0126,
     "maxLng": 104.1289
    },
    "mapProvider": "SVG 简图（未接真实地图 SDK）"
   },
   "tips": {
    "weather": "12-08 小雨 10~12℃；12-09 多云 8~13℃；12-10 多云 8~12℃",
    "weatherReal": true,
    "weatherDays": [
     {
      "date": "2026-12-08",
      "text": "小雨",
      "max": 12,
      "min": 10
     },
     {
      "date": "2026-12-09",
      "text": "多云",
      "max": 13,
      "min": 8
     },
     {
      "date": "2026-12-10",
      "text": "多云",
      "max": 12,
      "min": 8
     }
    ],
    "weatherSource": "天气网免费接口",
    "clothes": "舒适运动鞋 + 薄外套；景点较多，别穿新鞋",
    "transportCard": "当地公共交通可用交通联合卡或手机 NFC 刷码；地铁站可办单程票",
    "ticketBooking": "热门景点建议提前 1 天在官方公众号或小程序预约，节假日需更早",
    "customs": "进入寺庙、展馆请勿大声喧哗；拍照前先看是否允许闪光灯",
    "safety": "随身财物看好；独自出行把当日行程分享给家人（本平台可生成分享链接）",
    "spots": [
     "宽窄巷子",
     "文殊院",
     "锦里古街",
     "武侯祠",
     "杜甫草堂",
     "春熙路",
     "天府广场",
     "金沙遗址博物馆",
     "东郊记忆"
    ],
    "notice": ""
   },
   "packing": {
    "progress": {
     "total": 12,
     "checked": 0,
     "percent": 0
    },
    "items": [
     {
      "id": 11,
      "planId": 1,
      "userId": 2,
      "category": "杂物",
      "name": "雨伞（演示天气为多云，备一把）",
      "checked": 0,
      "sortNo": 11
     },
     {
      "id": 12,
      "planId": 1,
      "userId": 2,
      "category": "杂物",
      "name": "水杯",
      "checked": 0,
      "sortNo": 12
     },
     {
      "id": 8,
      "planId": 1,
      "userId": 2,
      "category": "洗漱",
      "name": "牙刷牙膏",
      "checked": 0,
      "sortNo": 8
     },
     {
      "id": 9,
      "planId": 1,
      "userId": 2,
      "category": "洗漱",
      "name": "小毛巾",
      "checked": 0,
      "sortNo": 9
     },
     {
      "id": 10,
      "planId": 1,
      "userId": 2,
      "category": "洗漱",
      "name": "防晒霜",
      "checked": 0,
      "sortNo": 10
     },
     {
      "id": 6,
      "planId": 1,
      "userId": 2,
      "category": "电子设备",
      "name": "充电器",
      "checked": 0,
      "sortNo": 6
     },
     {
      "id": 7,
      "planId": 1,
      "userId": 2,
      "category": "电子设备",
      "name": "耳机",
      "checked": 0,
      "sortNo": 7
     },
     {
      "id": 3,
      "planId": 1,
      "userId": 2,
      "category": "衣物",
      "name": "换洗衣物 1 套",
      "checked": 0,
      "sortNo": 3
     },
     {
      "id": 4,
      "planId": 1,
      "userId": 2,
      "category": "衣物",
      "name": "薄外套",
      "checked": 0,
      "sortNo": 4
     },
     {
      "id": 5,
      "planId": 1,
      "userId": 2,
      "category": "衣物",
      "name": "舒适运动鞋",
      "checked": 0,
      "sortNo": 5
     },
     {
      "id": 1,
      "planId": 1,
      "userId": 2,
      "category": "证件",
      "name": "身份证",
      "checked": 0,
      "sortNo": 1
     },
     {
      "id": 2,
      "planId": 1,
      "userId": 2,
      "category": "证件",
      "name": "手机（含充电线、充电宝）",
      "checked": 0,
      "sortNo": 2
     }
    ]
   },
   "versions": [
    {
     "id": 2,
     "planId": 1,
     "versionNo": 2,
     "snapshotJson": null,
     "createdBy": 2,
     "createdAt": "2026-12-08T14:28:56.589345"
    },
    {
     "id": 1,
     "planId": 1,
     "versionNo": 1,
     "snapshotJson": null,
     "createdBy": 2,
     "createdAt": "2026-12-08T14:28:24.746922"
    }
   ],
   "members": [],
   "comments": [],
   "shares": []
  },
  "2": {
   "detail": {
    "plan": {
     "id": 2,
     "userId": 2,
     "title": "西安 2 日行程",
     "fromCity": "成都",
     "cityId": 2,
     "startDate": "2026-12-18",
     "days": 2,
     "people": 3,
     "budgetTotal": 2600.0,
     "budgetTicket": 762.0,
     "budgetFood": 540.0,
     "budgetHotel": 200.0,
     "budgetTransport": 180.0,
     "pace": "紧凑",
     "tags": "人文历史",
     "status": "DRAFT",
     "isTemplate": 0,
     "source": "RULE",
     "createdAt": "2026-12-08T14:36:15.539209",
     "updatedAt": "2026-12-08T14:36:15.539209",
     "cityName": "西安",
     "generateMillis": 4,
     "reason": "生成依据：2 天，每天按「紧凑」节奏排 4 个景点；城市内共 11 个上架景点，按你的偏好标签「人文历史」优先挑选；同一天内按距离最近优先排序，减少来回跑；午餐、晚餐从 7 家美食店里按顺序安排。从「成都」出发，下面的花费只算落地之后在城市里的门票、吃饭、住宿和市内交通，往返大交通（高铁/机票）请另外加。预估总花费约 1682 元，在预算 2600 元以内。"
    },
    "days": [
     {
      "id": 4,
      "planId": 2,
      "dayIndex": 1,
      "planDate": "2026-12-18",
      "note": "第 1 天共 4 个景点，预计 19:18 结束"
     },
     {
      "id": 5,
      "planId": 2,
      "dayIndex": 2,
      "planDate": "2026-12-19",
      "note": "第 2 天共 1 个景点，预计 19:00 结束"
     }
    ],
    "itemsByDay": {
     "1": [
      {
       "id": 16,
       "planId": 2,
       "dayIndex": 1,
       "seq": 1,
       "spotId": 15,
       "startTime": "09:06",
       "endTime": "11:06",
       "durationMinutes": 120,
       "transportMode": "起点",
       "transportMinutes": 6,
       "locked": 0,
       "remark": null,
       "spotName": "西安城墙",
       "lat": 34.261,
       "lng": 108.953,
       "tags": "人文历史,夜景,骑行"
      },
      {
       "id": 17,
       "planId": 2,
       "dayIndex": 1,
       "seq": 2,
       "spotId": 18,
       "startTime": "11:17",
       "endTime": "12:17",
       "durationMinutes": 60,
       "transportMode": "步行",
       "transportMinutes": 11,
       "locked": 0,
       "remark": null,
       "spotName": "钟楼",
       "lat": 34.2619,
       "lng": 108.945,
       "tags": "人文历史,夜景"
      },
      {
       "id": 18,
       "planId": 2,
       "dayIndex": 1,
       "seq": 3,
       "spotId": null,
       "startTime": "12:24",
       "endTime": "13:24",
       "durationMinutes": 60,
       "transportMode": "步行",
       "transportMinutes": 7,
       "locked": 0,
       "remark": "人均 55.00 元",
       "spotName": "老孙家泡馍（午餐）",
       "lat": null,
       "lng": null,
       "tags": null
      },
      {
       "id": 19,
       "planId": 2,
       "dayIndex": 1,
       "seq": 4,
       "spotId": 17,
       "startTime": "13:43",
       "endTime": "16:13",
       "durationMinutes": 150,
       "transportMode": "公交",
       "transportMinutes": 19,
       "locked": 0,
       "remark": null,
       "spotName": "陕西历史博物馆",
       "lat": 34.224,
       "lng": 108.953,
       "tags": "博物馆,人文历史"
      },
      {
       "id": 20,
       "planId": 2,
       "dayIndex": 1,
       "seq": 5,
       "spotId": 14,
       "startTime": "16:18",
       "endTime": "17:48",
       "durationMinutes": 90,
       "transportMode": "公交",
       "transportMinutes": 5,
       "locked": 0,
       "remark": null,
       "spotName": "大雁塔",
       "lat": 34.2186,
       "lng": 108.964,
       "tags": "人文历史,夜景"
      },
      {
       "id": 21,
       "planId": 2,
       "dayIndex": 1,
       "seq": 6,
       "spotId": null,
       "startTime": "18:18",
       "endTime": "19:18",
       "durationMinutes": 60,
       "transportMode": "步行",
       "transportMinutes": 0,
       "locked": 0,
       "remark": "人均 50.00 元",
       "spotName": "老米家大雨泡馍（晚餐）",
       "lat": null,
       "lng": null,
       "tags": null
      }
     ],
     "2": [
      {
       "id": 22,
       "planId": 2,
       "dayIndex": 2,
       "seq": 1,
       "spotId": 13,
       "startTime": "11:07",
       "endTime": "14:07",
       "durationMinutes": 180,
       "transportMode": "起点",
       "transportMinutes": 127,
       "locked": 0,
       "remark": null,
       "spotName": "秦始皇兵马俑",
       "lat": 34.3853,
       "lng": 109.2734,
       "tags": "人文历史,博物馆"
      },
      {
       "id": 23,
       "planId": 2,
       "dayIndex": 2,
       "seq": 2,
       "spotId": null,
       "startTime": "14:22",
       "endTime": "15:22",
       "durationMinutes": 60,
       "transportMode": "步行",
       "transportMinutes": 0,
       "locked": 0,
       "remark": "人均 30.00 元",
       "spotName": "biangbiang 面馆（午餐）",
       "lat": null,
       "lng": null,
       "tags": null
      },
      {
       "id": 24,
       "planId": 2,
       "dayIndex": 2,
       "seq": 3,
       "spotId": null,
       "startTime": "18:00",
       "endTime": "19:00",
       "durationMinutes": 60,
       "transportMode": "步行",
       "transportMinutes": 0,
       "locked": 0,
       "remark": "人均 20.00 元",
       "spotName": "子午路张记肉夹馍（晚餐）",
       "lat": null,
       "lng": null,
       "tags": null
      }
     ]
    },
    "conflicts": []
   },
   "foods": {
    "plan": {
     "id": 2,
     "userId": 2,
     "title": "西安 2 日行程",
     "fromCity": "成都",
     "cityId": 2,
     "startDate": "2026-12-18",
     "days": 2,
     "people": 3,
     "budgetTotal": 2600.0,
     "budgetTicket": 762.0,
     "budgetFood": 540.0,
     "budgetHotel": 200.0,
     "budgetTransport": 180.0,
     "pace": "紧凑",
     "tags": "人文历史",
     "status": "DRAFT",
     "isTemplate": 0,
     "source": "RULE",
     "createdAt": "2026-12-08T14:36:15.539209",
     "updatedAt": "2026-12-08T14:36:15.539209",
     "cityName": "西安",
     "generateMillis": 4,
     "reason": "生成依据：2 天，每天按「紧凑」节奏排 4 个景点；城市内共 11 个上架景点，按你的偏好标签「人文历史」优先挑选；同一天内按距离最近优先排序，减少来回跑；午餐、晚餐从 7 家美食店里按顺序安排。从「成都」出发，下面的花费只算落地之后在城市里的门票、吃饭、住宿和市内交通，往返大交通（高铁/机票）请另外加。预估总花费约 1682 元，在预算 2600 元以内。"
    },
    "byDay": {
     "1": [
      {
       "shop": {
        "id": 12,
        "cityId": 2,
        "name": "西安饭庄",
        "dish": "葫芦鸡、陕菜",
        "perCapita": 100.0,
        "address": "钟楼东",
        "openTime": "11:00-21:00",
        "tags": "葫芦鸡、陕菜",
        "lat": 34.2615,
        "lng": 108.946,
        "status": 1
       },
       "nearSpot": "西安城墙",
       "distanceKm": 0.6
      },
      {
       "shop": {
        "id": 10,
        "cityId": 2,
        "name": "biangbiang 面馆",
        "dish": "油泼面、biangbiang 面",
        "perCapita": 30.0,
        "address": "钟楼附近",
        "openTime": "10:00-21:00",
        "tags": "油泼面、biangbiang 面",
        "lat": 34.262,
        "lng": 108.9455,
        "status": 1
       },
       "nearSpot": "西安城墙",
       "distanceKm": 0.7
      },
      {
       "shop": {
        "id": 13,
        "cityId": 2,
        "name": "樊记腊汁肉夹馍",
        "dish": "腊汁肉夹馍、冰峰",
        "perCapita": 25.0,
        "address": "竹笆市",
        "openTime": "09:00-20:00",
        "tags": "腊汁肉夹馍、冰峰",
        "lat": 34.262,
        "lng": 108.944,
        "status": 1
       },
       "nearSpot": "钟楼",
       "distanceKm": 0.1
      },
      {
       "shop": {
        "id": 8,
        "cityId": 2,
        "name": "老孙家泡馍",
        "dish": "牛羊肉泡馍",
        "perCapita": 55.0,
        "address": "回民街",
        "openTime": "10:00-21:00",
        "tags": "牛羊肉泡馍",
        "lat": 34.2658,
        "lng": 108.9475,
        "status": 1
       },
       "nearSpot": "钟楼",
       "distanceKm": 0.5
      }
     ],
     "2": [
      {
       "shop": {
        "id": 9,
        "cityId": 2,
        "name": "老米家大雨泡馍",
        "dish": "泡馍、小炒",
        "perCapita": 50.0,
        "address": "回民街",
        "openTime": "10:00-22:00",
        "tags": "泡馍、小炒",
        "lat": 34.266,
        "lng": 108.948,
        "status": 1
       },
       "nearSpot": "秦始皇兵马俑",
       "distanceKm": 32.7
      },
      {
       "shop": {
        "id": 8,
        "cityId": 2,
        "name": "老孙家泡馍",
        "dish": "牛羊肉泡馍",
        "perCapita": 55.0,
        "address": "回民街",
        "openTime": "10:00-21:00",
        "tags": "牛羊肉泡馍",
        "lat": 34.2658,
        "lng": 108.9475,
        "status": 1
       },
       "nearSpot": "秦始皇兵马俑",
       "distanceKm": 32.7
      }
     ]
    },
    "demoData": true
   },
   "map": {
    "plan": {
     "id": 2,
     "userId": 2,
     "title": "西安 2 日行程",
     "fromCity": "成都",
     "cityId": 2,
     "startDate": "2026-12-18",
     "days": 2,
     "people": 3,
     "budgetTotal": 2600.0,
     "budgetTicket": 762.0,
     "budgetFood": 540.0,
     "budgetHotel": 200.0,
     "budgetTransport": 180.0,
     "pace": "紧凑",
     "tags": "人文历史",
     "status": "DRAFT",
     "isTemplate": 0,
     "source": "RULE",
     "createdAt": "2026-12-08T14:36:15.539209",
     "updatedAt": "2026-12-08T14:36:15.539209",
     "cityName": "西安",
     "generateMillis": 4,
     "reason": "生成依据：2 天，每天按「紧凑」节奏排 4 个景点；城市内共 11 个上架景点，按你的偏好标签「人文历史」优先挑选；同一天内按距离最近优先排序，减少来回跑；午餐、晚餐从 7 家美食店里按顺序安排。从「成都」出发，下面的花费只算落地之后在城市里的门票、吃饭、住宿和市内交通，往返大交通（高铁/机票）请另外加。预估总花费约 1682 元，在预算 2600 元以内。"
    },
    "pointsByDay": {
     "1": [
      {
       "name": "西安城墙",
       "lat": 34.261,
       "lng": 108.953,
       "time": "09:06",
       "seq": 1
      },
      {
       "name": "钟楼",
       "lat": 34.2619,
       "lng": 108.945,
       "time": "11:17",
       "seq": 2
      },
      {
       "name": "陕西历史博物馆",
       "lat": 34.224,
       "lng": 108.953,
       "time": "13:43",
       "seq": 4
      },
      {
       "name": "大雁塔",
       "lat": 34.2186,
       "lng": 108.964,
       "time": "16:18",
       "seq": 5
      }
     ],
     "2": [
      {
       "name": "秦始皇兵马俑",
       "lat": 34.3853,
       "lng": 109.2734,
       "time": "11:07",
       "seq": 1
      }
     ]
    },
    "linesByDay": {
     "1": [
      {
       "from": "西安城墙",
       "to": "钟楼",
       "km": 0.7,
       "mode": "步行",
       "minutes": 11
      },
      {
       "from": "钟楼",
       "to": "陕西历史博物馆",
       "km": 4.3,
       "mode": "公交",
       "minutes": 17
      },
      {
       "from": "陕西历史博物馆",
       "to": "大雁塔",
       "km": 1.2,
       "mode": "公交",
       "minutes": 5
      }
     ],
     "2": []
    },
    "hotels": [
     {
      "name": "火车站周边",
      "lat": 34.275,
      "lng": 108.954,
      "priceRange": "经济",
      "area": "交通枢纽，性价比高"
     },
     {
      "name": "大雁塔片区",
      "lat": 34.22,
      "lng": 108.964,
      "priceRange": "中",
      "area": "晚上可以看喷泉"
     },
     {
      "name": "钟楼商圈",
      "lat": 34.2619,
      "lng": 108.945,
      "priceRange": "中高",
      "area": "市中心，去各个景点都方便"
     }
    ],
    "bounds": {
     "minLat": 34.2186,
     "maxLat": 34.3853,
     "minLng": 108.945,
     "maxLng": 109.2734
    },
    "mapProvider": "SVG 简图（未接真实地图 SDK）"
   },
   "tips": {
    "weather": "12-08 小雪 1~3℃；12-09 多云 1~5℃",
    "weatherReal": true,
    "weatherDays": [
     {
      "date": "2026-12-08",
      "text": "小雪",
      "max": 3,
      "min": 1
     },
     {
      "date": "2026-12-09",
      "text": "多云",
      "max": 5,
      "min": 1
     }
    ],
    "weatherSource": "天气网免费接口",
    "clothes": "舒适运动鞋 + 薄外套；行程不紧，正常轻便出行",
    "transportCard": "当地公共交通可用交通联合卡或手机 NFC 刷码；地铁站可办单程票",
    "ticketBooking": "热门景点建议提前 1 天在官方公众号或小程序预约，节假日需更早",
    "customs": "进入寺庙、展馆请勿大声喧哗；拍照前先看是否允许闪光灯",
    "safety": "随身财物看好；独自出行把当日行程分享给家人（本平台可生成分享链接）",
    "spots": [
     "西安城墙",
     "钟楼",
     "陕西历史博物馆",
     "大雁塔",
     "秦始皇兵马俑"
    ],
    "notice": ""
   },
   "packing": {
    "progress": {
     "total": 0,
     "checked": 0,
     "percent": 0
    },
    "items": []
   },
   "versions": [
    {
     "id": 3,
     "planId": 2,
     "versionNo": 1,
     "snapshotJson": null,
     "createdBy": 2,
     "createdAt": "2026-12-08T14:36:15.545205"
    }
   ],
   "members": [],
   "comments": [],
   "shares": []
  }
 }
};
