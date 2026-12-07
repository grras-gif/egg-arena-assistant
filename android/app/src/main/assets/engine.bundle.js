var EggArena = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // algo/browser_entry.mjs
  var browser_entry_exports = {};
  __export(browser_entry_exports, {
    CARDS: () => CARDS,
    CLASSES: () => CLASSES,
    HEROES: () => HEROES,
    SKILLS: () => SKILLS,
    SUMMONERS: () => SUMMONERS,
    bpAdvice: () => bpAdvice,
    buildPath: () => buildPath,
    burstTable: () => burstTable,
    decide: () => decide,
    opponentLikelyCards: () => opponentLikelyCards,
    resolveCard: () => resolveCard
  });

  // algo/data/heroes.mjs
  var HEROES = [
    // ═══ 战士 ═══
    {
      id: "danxiaohong",
      name: "\u86CB\u5C0F\u7EA2",
      cls: "\u6218\u58EB",
      skills: { passive: "\u7EA2\u8863\u6012\u706B", s1: "\u62D4\u5200\u65A9", s2: "\u7834\u5200\u5F0F", ult: "\u8D85\u71C3\u767B\u573A" },
      tags: ["\u8FD1\u6218", "\u7206\u53D1", "\u65A9\u6740"],
      powerCurve: [62, 78, 82],
      engage: 8,
      cc: 4,
      burst: 8,
      sustain: 4,
      mobility: 6,
      notes: "\u8FD1\u8DDD\u79BB\u6218\u58EB\uFF0C\u7834\u5200\u5F0F\u5F3A\u5316\u666E\u653B\uFF0C\u8D85\u71C3\u767B\u573A\u8303\u56F4\u4F24\u5BB3+\u4F53\u683C\u589E\u957F",
      confidence: "high"
    },
    {
      id: "danxiaohuang",
      name: "\u86CB\u5C0F\u9EC4",
      cls: "\u6218\u58EB",
      skills: { passive: "\u91CD\u542F\u56DE\u54CD", s1: "\u65CB\u98CE\u65A9", s2: "\u5251\u6C14\u6CE2", ult: "\u6EDA\u52A8" },
      tags: ["\u8FD1\u6218", "AOE", "\u673A\u52A8"],
      powerCurve: [58, 72, 70],
      engage: 6,
      cc: 5,
      burst: 6,
      sustain: 5,
      mobility: 7,
      notes: "\u65CB\u98CE\u65A9\u7AD9\u64B8AOE\uFF0C\u6EDA\u52A8\u53EF\u5148\u624B\u53EF\u64A4\u9000",
      confidence: "high"
    },
    {
      id: "meiguiqishi",
      name: "\u73AB\u7470\u9A91\u58EB",
      cls: "\u6218\u58EB",
      skills: { passive: "\u51CB\u96F6\u5370\u8BB0", s1: "\u82B1\u5251\u7A81\u523A", s2: "\u73AB\u7470\u8FDE\u523A", ult: "\u51CB\u96F6\u5251\u6CD5" },
      tags: ["\u8FD1\u6218", "\u8FDE\u51FB", "\u51CF\u7597"],
      powerCurve: [60, 75, 76],
      engage: 7,
      cc: 4,
      burst: 7,
      sustain: 5,
      mobility: 7,
      notes: "\u9AD8\u673A\u52A8\u8FDE\u523A\u578B\u6218\u58EB\uFF0C\u51CB\u96F6\u5251\u6CD5\u51CF\u7597",
      confidence: "high"
    },
    {
      id: "ninghongye",
      name: "\u5B81\u7EA2\u591C",
      cls: "\u6218\u58EB",
      skills: { passive: "\u751F\u673A\u52C3\u52C3", s1: "\u70DB\u795E\u5251\u672F", s2: "\u5347\u9F99", ult: "\u7EA2\u83B2\u7EFD\u653E" },
      tags: ["\u8FD1\u6218", "\u7A81\u8FDB", "\u767E\u5206\u6BD4\u4F24\u5BB3"],
      powerCurve: [65, 80, 78],
      engage: 8,
      cc: 5,
      burst: 8,
      sustain: 6,
      mobility: 7,
      notes: "\u5347\u9F99\u6311\u7A7A\u63A5\u70DB\u795E\u5251\u672F\uFF1B\u65E7\u7248\u88AB\u52A8\u6309\u8840\u91CF\u767E\u5206\u6BD4\u4F24\u5BB3\uFF08\u540E\u88AB\u8C03\u6574\uFF09",
      confidence: "high"
    },
    {
      id: "moguidan",
      name: "\u9B54\u9B3C\u86CB",
      cls: "\u6218\u58EB",
      skills: { passive: "\u53CC\u91CD\u4EBA\u683C", s1: "\u51B2\u950B", s2: "\u70AE\u62F3", ult: "\u8FC7\u80A9\u6454" },
      tags: ["\u8FD1\u6218", "\u63A7\u5236", "\u7206\u53D1"],
      powerCurve: [60, 76, 80],
      engage: 9,
      cc: 7,
      burst: 8,
      sustain: 5,
      mobility: 7,
      notes: "\u51B2\u950B\u5148\u624B+\u8FC7\u80A9\u6454\u6295\u63B7\u63A7\u5236\uFF1B\u793E\u533A\u4E3B\u6D41\u51FA\u88C5\uFF1A\u70ED\u7194\u94BB\u5934/\u593A\u9B42\u4E4B\u9570/\u78BE\u538B\u8005\u624B\u7532",
      confidence: "high"
    },
    {
      id: "xianyudan",
      name: "\u54B8\u9C7C\u86CB",
      cls: "\u6218\u58EB",
      skills: { passive: "\u54B8\u9C7C\u5200\u610F", s1: "\u5355\u5200", s2: "\u54B8\u9C7C\u53CC\u5200", ult: "\u54B8\u9C7C\u4E09\u5200" },
      tags: ["\u8FD1\u6218", "\u8FDE\u6BB5", "\u53E0\u4F24"],
      powerCurve: [55, 74, 84],
      engage: 7,
      cc: 3,
      burst: 8,
      sustain: 4,
      mobility: 6,
      notes: "\u5200\u610F\u53E0\u5C42\uFF0C\u4E09\u5200\u7206\u53D1\u540E\u671F\u5F3A\u52BF",
      confidence: "high"
    },
    {
      id: "linye",
      name: "\u53CC\u9762\u6559\u5E08\u6797\u91CE",
      cls: "\u6218\u58EB",
      skills: { passive: "\u53CC\u91CD\u8EAB\u4EFD", s1: "\u5DE5\u4F5C\u5F62\u6001\xB7\u8FDC\u7A0B", s2: "\u6447\u6EDA\u5F62\u6001\xB7\u8FD1\u6218", ult: "\u653E\u5B66\u94C3" },
      tags: ["\u53CC\u5F62\u6001", "\u8FDC\u8FD1\u517C\u4FEE"],
      powerCurve: [64, 78, 80],
      engage: 7,
      cc: 5,
      burst: 8,
      sustain: 5,
      mobility: 7,
      notes: '\u53CC\u5F62\u6001\u5207\u6362\uFF1B2026\u7248\u672C\u957F\u671F\u5F3A\u52BF\uFF08\u793E\u533A"\u8FD8\u4E0D\u8D85\u6807"\uFF09\uFF0CBP\u4F18\u5148\u7EA7\u9AD8',
      confidence: "high"
    },
    {
      id: "leina",
      name: "\u6668\u66E6\u9A91\u58EB\u857E\u5A1C",
      cls: "\u6218\u58EB",
      skills: { passive: "\u6668\u66E6\u795D\u798F", s1: "\u5723\u5149\u5E87\u4F51", s2: "\u5723\u67AA\u4E09\u8BEB", ult: "\u82CD\u7A79\u5BA1\u5224" },
      tags: ["\u8FD1\u6218", "\u6CBB\u7597", "\u56E2\u961F"],
      powerCurve: [58, 72, 74],
      engage: 6,
      cc: 5,
      burst: 6,
      sustain: 8,
      mobility: 5,
      notes: "\u6CBB\u7597\u578B\u6218\u58EB\uFF0C\u5723\u5149\u5E87\u4F51\u53EF\u4FDD\u961F\u53CB",
      confidence: "high"
    },
    {
      id: "xiaohuomiao",
      name: "\u5C0F\u706B\u82D7\u71C3\u71C3",
      cls: "\u6218\u58EB",
      skills: { passive: "\u4F59\u70EC", s1: "\u7206\u71C3", s2: "\u7206\u88C2\u731B\u51FB", ult: "\u98DE\u706B\u6D41\u661F" },
      tags: ["\u8FD1\u6218", "\u70B9\u71C3", "\u771F\u4F24"],
      powerCurve: [66, 80, 76],
      engage: 8,
      cc: 4,
      burst: 9,
      sustain: 3,
      mobility: 7,
      notes: '\u70B9\u71C3\u53E0\u52A0\u771F\u4F24\uFF1B\u793E\u533A"\u98DE\u96F7\u795E"\u6253\u6CD5\uFF1B\u51FA\u88C5\u9ED1\u795E\u4FEE\u70BC\u5FC3\u6CD5/\u8DF3\u9690\u77AC\u7206',
      confidence: "high"
    },
    {
      id: "daodungou",
      name: "\u5200\u76FE\u72D7",
      cls: "\u6218\u58EB",
      skills: { passive: "\u5200\u76FE\u4E4B\u52BF", s1: "\u770B\u7834", s2: "\u76FE\u51FB", s3: "\u95EA\u907F", ult: "\u5200\u76FE\u5927\u519B" },
      tags: ["\u8FD1\u6218", "\u683C\u6321", "\u56DB\u6280\u80FD"],
      powerCurve: [62, 76, 78],
      engage: 7,
      cc: 6,
      burst: 7,
      sustain: 7,
      mobility: 6,
      notes: "\u9996\u4E2A\u56DB\u6280\u80FD\u6218\u58EB\uFF0C\u770B\u7834\u683C\u6321\u53CD\u5236\u7206\u53D1",
      confidence: "high"
    },
    {
      id: "taoqiwanzi",
      name: "\u6DD8\u6C14\u4E38\u5B50",
      cls: "\u6218\u58EB",
      skills: { passive: "\u8FDF\u5230\u6050\u60E7", s1: "\u5FEB\u8FDF\u5230\u4E86", s2: "\u62CD\u62CD\u62CD", s3: "\u9E21\u817F\u6325\u51FB", ult: "\u9E21\u817F\u5168\u5792\u6253" },
      tags: ["\u8FD1\u6218", "\u8FFD\u51FB"],
      powerCurve: [56, 72, 74],
      engage: 8,
      cc: 4,
      burst: 7,
      sustain: 4,
      mobility: 8,
      notes: "\u5FEB\u8FDF\u5230\u4E86\u4F4D\u79FB\u8FFD\u51FB",
      confidence: "high"
    },
    {
      id: "yuanqiwanzi",
      name: "\u5143\u6C14\u4E38\u5B50",
      cls: "\u6218\u58EB",
      skills: { passive: "\u5143\u6C14\u6EE1\u6EE1", s1: "\u9E21\u817F\u6325\u51FB", s2: "\u9E21\u817F\u5927\u964D\u4EF7", ult: "\u9E21\u817F\u5168\u5792\u6253" },
      tags: ["\u8FD1\u6218", "\u7EED\u822A"],
      powerCurve: [54, 70, 72],
      engage: 7,
      cc: 4,
      burst: 6,
      sustain: 6,
      mobility: 6,
      notes: "\u9E21\u817F\u7CFB\u7EED\u822A\u6218\u58EB",
      confidence: "high"
    },
    // ═══ 法师 ═══
    {
      id: "danxiaolan",
      name: "\u86CB\u5C0F\u84DD",
      cls: "\u6CD5\u5E08",
      skills: { passive: "\u6D1E\u5BDF", s1: "\u9AD8\u80FD\u6FC0\u5149", s2: "\u91CF\u5B50\u7403", ult: "\u8D85\u80FD\u6FC0\u5149" },
      tags: ["\u8FDC\u7A0B", "\u6FC0\u5149", "\u6CD5\u7A7F"],
      powerCurve: [58, 76, 82],
      engage: 4,
      cc: 4,
      burst: 9,
      sustain: 3,
      mobility: 4,
      notes: '\u88AB\u52A8\u6210\u957F\u6CD5\u7A7F\uFF0C\u8D85\u80FD\u6FC0\u5149\u9AD8\u7206\u53D1\uFF1B\u793E\u533A"\u4E00\u4E2A\u8D85\u80FD\u6FC0\u5149\u628A\u5B81\u7EA2\u591C\u79D2\u4E86"',
      confidence: "high"
    },
    {
      id: "bailiuxian",
      name: "\u6E38\u6E38\u767D\u67F3\u4ED9",
      cls: "\u6CD5\u5E08",
      skills: { passive: "\u67F3\u7075", s1: "\u7F1A\u7075", s2: "\u5410\u7389", ult: "\u4E07\u67F3\u5F52\u5B97" },
      tags: ["\u8FDC\u7A0B", "\u63A7\u5236"],
      powerCurve: [52, 70, 76],
      engage: 4,
      cc: 7,
      burst: 7,
      sustain: 4,
      mobility: 5,
      notes: "\u7F1A\u7075\u63A7\u5236\u578B\u6CD5\u5E08",
      confidence: "high"
    },
    {
      id: "leitingtainai",
      name: "\u96F7\u9706\u592A\u5976",
      cls: "\u6CD5\u5E08",
      skills: { passive: "\u592A\u5976\u95F4\u7684\u7F81\u7ECA", s1: "\u638C\u5FC3\u624B\u96F7", s2: "\u9B45\u529B\u96F7\u4E91", ult: "\u5929\u96F7\u6EDA\u6EDA" },
      tags: ["\u8FDC\u7A0B", "\u70AE\u53F0", "\u6210\u957F"],
      powerCurve: [50, 72, 84],
      engage: 3,
      cc: 6,
      burst: 8,
      sustain: 3,
      mobility: 3,
      notes: "\u6210\u957F\u578B\u70AE\u53F0\u6CD5\u5E08\uFF0C\u96F7\u4E91\u6301\u7EED\u8F93\u51FA",
      confidence: "high"
    },
    {
      id: "gelei",
      name: "\u753B\u4E2D\u5C11\u5973\u683C\u857E",
      cls: "\u6CD5\u5E08",
      skills: { passive: "\u753B\u4E2D\u4E16\u754C", s1: "\u73CD\u73E0\u5370\u8BB0", s2: "\u73CD\u73E0\u620F\u6CD5", s3: "\u753B\u4E2D\u5E7D\u7075", ult: "\u73CD\u73E0\u9707\u8361" },
      tags: ["\u8FDC\u7A0B", "\u6D88\u8017", "\u5370\u8BB0"],
      powerCurve: [60, 78, 78],
      engage: 3,
      cc: 5,
      burst: 8,
      sustain: 4,
      mobility: 5,
      notes: "\u6D88\u8017\u578B\u6CD5\u5E08\uFF0C\u73CD\u73E0\u5370\u8BB0\u5F15\u7206\uFF1B\u5B98\u65B9\u804C\u4E1A\u4E00\u5EA6\u6807\u9519(\u523A\u5BA2\u2192\u6CD5\u5E08)",
      confidence: "high"
    },
    {
      id: "lifulka",
      name: "\u4E3D\u8299\u5361",
      cls: "\u6CD5\u5E08",
      skills: { passive: "\u5965\u80FD\u4EB2\u548C", s1: "\u5965\u80FD\u5370\u8BB0", s2: "\u5965\u80FD\u6CD5\u7403", ult: "\u5965\u80FD\u55B5\u638C" },
      tags: ["\u8FDC\u7A0B", "\u6CD5\u5E08", "\u5965\u80FD"],
      powerCurve: [56, 74, 80],
      engage: 3,
      cc: 5,
      burst: 8,
      sustain: 4,
      mobility: 5,
      notes: "\u5965\u80FD\u6CD5\u7403\u5F39\u9053\u6D88\u8017",
      confidence: "high"
    },
    {
      id: "dianyi",
      name: "\u6781\u5149\u5973\u795E\u5178\u4F0A",
      cls: "\u6CD5\u5E08",
      skills: { passive: "\u6781\u5149\u5E87\u62A4", s1: "\u6781\u5149\u65B0\u661F", s2: "\u6781\u5730\u98CE\u96EA", ult: "\u6781\u5149\u7206\u53D1" },
      tags: ["\u8FDC\u7A0B", "AOE", "\u51CF\u901F"],
      powerCurve: [54, 74, 82],
      engage: 3,
      cc: 7,
      burst: 8,
      sustain: 4,
      mobility: 4,
      notes: '\u793E\u533A\u79F0"\u8D85\u71C3\u738B\u662D\u541B"\uFF0C\u6781\u5730\u98CE\u96EA\u8303\u56F4\u51CF\u901F+\u6781\u5149\u7206\u53D1\u5927\u4F24\u5BB3',
      confidence: "high"
    },
    {
      id: "cangshumizai",
      name: "\u4ED3\u9F20\u7C73\u4ED4",
      cls: "\u6CD5\u5E08",
      skills: { passive: "\u4E50\u5728\u753B\u4E2D", s1: "\u843D\u7B14\u751F\u82B1", s2: "\u6625\u5149\u7ED8\u5377", ult: "\u753B\u5377\u5C55\u5F00" },
      tags: ["\u8FDC\u7A0B", "painter", "\u673A\u52A8"],
      powerCurve: [55, 74, 76],
      engage: 3,
      cc: 5,
      burst: 7,
      sustain: 5,
      mobility: 7,
      notes: "\u843D\u7B14\u751F\u82B1\u8D85\u8FDC\u8DDD\u79BB\u6D88\u8017\uFF0825m\u219220m\u524A\u5F31\uFF09",
      confidence: "high"
    },
    {
      id: "ciweibengbeng",
      name: "\u523A\u732C\u7EF7\u7EF7",
      cls: "\u6CD5\u5E08",
      skills: { passive: "\u91CD\u542F\u56DE\u54CD", s1: "\u5316\u8EAB\u5E7D\u7075", s2: "\u9B3C\u602A\u4F19\u4F34", ult: "\u5E7D\u6E38\u4F19\u4F34" },
      tags: ["\u8FDC\u7A0B", "\u53EC\u5524"],
      powerCurve: [52, 72, 76],
      engage: 4,
      cc: 5,
      burst: 7,
      sustain: 5,
      mobility: 6,
      notes: "\u53EC\u5524\u4F19\u4F34\u4F5C\u6218",
      confidence: "high"
    },
    {
      id: "raoshe",
      name: "\u9976\u820C\u8BD7\u4EBA",
      cls: "\u6CD5\u5E08",
      skills: { passive: "\u8282\u594F\u611F", s1: "\u5F8B\u52A8\u8282\u62CD", s2: "\u8BF4\u5531\u9886\u57DF", ult: "\u8DDF\u4E0A\u6211\u7684\u8282\u594F" },
      tags: ["\u8FDC\u7A0B", "\u9886\u57DF", "\u97F3\u6CE2"],
      powerCurve: [54, 74, 78],
      engage: 4,
      cc: 6,
      burst: 7,
      sustain: 5,
      mobility: 5,
      notes: "\u8BF4\u5531\u9886\u57DF\u6301\u7EED\u589E\u76CA\uFF1B\u6CD5\u653B\u7CFB\u6570\uFF1B\u65B0\u7248\u672C\u529F\u80FD\u5361\u51FA\u88C5",
      confidence: "high"
    },
    // ═══ 射手 ═══
    {
      id: "kuikui",
      name: "\u5C0F\u592A\u9633\u8475\u8475",
      cls: "\u5C04\u624B",
      skills: { passive: "\u5149\u5408\u4F5C\u7528", s1: "\u6696\u9633\u5149\u70AE", s2: "\u8DC3\u5347\u4E91\u7AEF", ult: "\u70BD\u7130\u5149\u675F" },
      tags: ["\u8FDC\u7A0B", "\u5149\u70AE"],
      powerCurve: [50, 70, 84],
      engage: 3,
      cc: 3,
      burst: 8,
      sustain: 4,
      mobility: 6,
      notes: "\u8DC3\u5347\u4E91\u7AEF\u4F4D\u79FB+\u70BD\u7130\u5149\u675F\u9AD8\u4F24",
      confidence: "high"
    },
    {
      id: "quanxue",
      name: "\u529D\u5B66\u5C0F\u5B50",
      cls: "\u5C04\u624B",
      skills: { passive: "\u5FAA\u5E8F\u6E10\u8FDB", s1: "\u95EA\u8000\u51B2\u523A", s2: "\u80FD\u91CF\u5149\u6CE2", ult: "\u9898\u6D77\u6218\u672F" },
      tags: ["\u8FDC\u7A0B", "\u7269\u7A7F"],
      powerCurve: [48, 68, 82],
      engage: 3,
      cc: 3,
      burst: 8,
      sustain: 3,
      mobility: 6,
      notes: "\u88AB\u52A8\u6210\u957F\u7269\u7A7F\uFF0C\u6280\u80FD\u578B\u5C04\u624B",
      confidence: "high"
    },
    {
      id: "dongdongyang",
      name: "DongDong\u7F8A",
      cls: "\u5C04\u624B",
      skills: { passive: "Dong\u611F", s1: "Dong\u529B\u5168\u5F00", s2: "\u6BDB\u7EBF\u7403", s3: "\u54A9\u54A9\u624B\u96F7", ult: "DongDong\u5F39\u5E55" },
      tags: ["\u8FDC\u7A0B", "\u5F39\u5E55", "\u624B\u96F7"],
      powerCurve: [50, 72, 82],
      engage: 4,
      cc: 5,
      burst: 8,
      sustain: 4,
      mobility: 5,
      notes: "\u5F39\u5E55\u538B\u5236\u578B\u5C04\u624B",
      confidence: "high"
    },
    {
      id: "yaoguangxingma",
      name: "\u7476\u5149\u661F\u661F\u9A6C",
      cls: "\u5C04\u624B",
      skills: { passive: "\u661F\u5149", s1: "\u5723\u5149", s2: "\u7834\u7A7A\u661F\u7FBD", s3: "\u5723\u5149\u75BE\u884C", ult: "\u5929\u9A6C\u964D\u4E34" },
      tags: ["\u8FDC\u7A0B", "\u6210\u957F", "\u4E94\u73A9\u6CD5"],
      powerCurve: [52, 74, 84],
      engage: 4,
      cc: 4,
      burst: 8,
      sustain: 5,
      mobility: 7,
      notes: '\u6210\u957F\u578B\u5C04\u624B\uFF0C\u793E\u533A"\u4E94\u79CD\u73A9\u6CD5"',
      confidence: "high"
    },
    {
      id: "qiuqiu",
      name: "\u4ED9\u4EBA\u638C\u4E18\u4E18",
      cls: "\u5C04\u624B",
      skills: { passive: "\u9488\u523A", s1: "\u6295\u63B7\u98DE\u9556", s2: "\u5206\u6563\u9556", s3: "\u8737\u7F29\u9003\u8DD1", ult: "\u5FEB\u901F\u6295\u63B7" },
      tags: ["\u8FDC\u7A0B", "\u98DE\u9556"],
      powerCurve: [54, 72, 78],
      engage: 3,
      cc: 4,
      burst: 7,
      sustain: 3,
      mobility: 5,
      notes: "\u5B98\u65B9\u5F52\u7269\u7406\u7CFB\uFF0C\u793E\u533A\u5F52\u5C04\u624B\uFF1B\u65E0\u5361\u724C\u4E5F\u80FD\u8D85\u795E(\u793E\u533A)",
      confidence: "high"
    },
    {
      id: "danxiaofen",
      name: "\u86CB\u5C0F\u7C89",
      cls: "\u5C04\u624B",
      skills: { passive: "\u7C89\u8272\u98CE\u66B4", s1: "\u7206\u70B8\u7BAD", s2: "\u98D3\u98CE\u4E4B\u529B", ult: "\u6D41\u661F\u96E8" },
      tags: ["\u8FDC\u7A0B", "\u7206\u70B8\u7BAD"],
      powerCurve: [48, 68, 80],
      engage: 3,
      cc: 4,
      burst: 8,
      sustain: 3,
      mobility: 5,
      notes: "\u7206\u70B8\u7BADAOE\u5C04\u624B",
      confidence: "high"
    },
    // ═══ 坦克 ═══
    {
      id: "muxien",
      name: "\u5927\u796D\u53F8\u6728\u897F\u6069",
      cls: "\u5766\u514B",
      skills: { passive: "\u51A5\u6C99\u62A4\u4F53", s1: "\u51A5\u6C99\u98CE\u66B4", s2: "\u7EF7\u5E26\u53D1\u5C04", ult: "\u6B7B\u8005\u65B0\u751F" },
      tags: ["\u5766\u514B", "\u590D\u6D3B", "\u63A7\u573A"],
      powerCurve: [66, 78, 74],
      engage: 8,
      cc: 8,
      burst: 4,
      sustain: 9,
      mobility: 5,
      notes: '2026H2\u516C\u8BA4\u8D85\u6A21"\u8F6E\u6905"\uFF0C\u6B7B\u8005\u65B0\u751F\u590D\u6D3B+\u7EF7\u5E26\u62C9\u4EBA\uFF1BBP\u5FC5ban\u5019\u9009',
      confidence: "high"
    },
    {
      id: "yuanyuanzi",
      name: "\u5706\u5706\u5B50",
      cls: "\u5766\u514B",
      skills: { passive: "\u7CEF\u7C73\u56E2", s1: "\u7CEF\u7CEF\u6572\u51FB", s2: "\u5706\u5706\u7A81\u8FDB", s3: "\u5F39\u5F39\u6C64\u5706", ult: "\u751C\u751C\u8865\u7ED9" },
      tags: ["\u6CD5\u5766", "\u7EED\u822A", "\u7A81\u8FDB"],
      powerCurve: [62, 74, 76],
      engage: 7,
      cc: 6,
      burst: 5,
      sustain: 8,
      mobility: 6,
      notes: '\u5B98\u65B9"\u6CD5\u7CFB\u7EED\u822A\u578B\u5766\u514B"\uFF0C\u6CD5\u5766\u5F00\u521B\u4F53\u578B\u6253\u6CD5(\u793E\u533A)',
      confidence: "high"
    },
    {
      id: "jiangshiboshi",
      name: "\u50F5\u5C38\u535A\u58EB",
      cls: "\u5766\u514B",
      skills: { passive: "\u50F5\u5C38\u56E0\u5B50", s1: "\u836F\u5242\u6295\u63B7", s2: "\u6F5C\u80FD\u7206\u53D1", ult: "\u5C38\u6F6E" },
      tags: ["\u5766\u514B", "\u836F\u5242"],
      powerCurve: [64, 74, 70],
      engage: 7,
      cc: 6,
      burst: 5,
      sustain: 8,
      mobility: 4,
      notes: '\u5B98\u65B9\u63D0\u793A"\u751F\u547D\u9AD8\u9632\u5FA1\u4F4E"\uFF1B\u4E07\u8840\u50F5\u5C38(\u793E\u533A)\uFF1B\u4E00\u78B0\u5C31\u6CA1=\u8106\u76AE\u6D41\u6D3E',
      confidence: "high"
    },
    {
      id: "limaodali",
      name: "\u72F8\u732B\u5927\u529B",
      cls: "\u5766\u514B",
      skills: { passive: "\u5DE5\u7A0B\u5B66", s1: "\u5B89\u5168\u5E3D\u62A4\u76FE", s2: "\u6B64\u8DEF\u4E0D\u901A", s3: "\u7D27\u6025\u51FA\u51FB", ult: "\u8DEF\u969C" },
      tags: ["\u5766\u8F85", "\u62A4\u76FE", "\u8DEF\u969C"],
      powerCurve: [60, 72, 72],
      engage: 7,
      cc: 7,
      burst: 4,
      sustain: 7,
      mobility: 5,
      notes: '\u5B98\u65B9"\u5766\u8F85\u53CC\u5B9A\u4F4D"\uFF0C\u8DEF\u969C\u5206\u5272\u6218\u573A',
      confidence: "high"
    },
    {
      id: "shixinxiong",
      name: "\u5931\u5FC3\u718A",
      cls: "\u5766\u514B",
      skills: { passive: "\u5931\u5FC3", s1: "\u81EA\u6211\u6CBB\u6108", s2: "\u5931\u5FC3\u94A9\u7D22", s3: "\u5931\u5FC3\u54ED\u6CE3", ult: "\u7D22\u8981\u62E5\u62B1" },
      tags: ["\u5766\u514B", "\u94A9\u7D22", "\u6CD5\u4F24"],
      powerCurve: [62, 74, 74],
      engage: 8,
      cc: 8,
      burst: 5,
      sustain: 8,
      mobility: 4,
      notes: '\u6CD5\u4F24+\u6700\u5927\u751F\u547Dscaling\uFF1B\u94A9\u7D22\u5148\u624B\uFF1B\u793E\u533A"\u6253\u4E0D\u560E\u7684\u5931\u5FC3\u718A"\u51FA\u88C5',
      confidence: "high"
    },
    // ═══ 刺客 ═══
    {
      id: "zhuyue",
      name: "\u51B7\u9762\u5343\u91D1\u7AF9\u6708",
      cls: "\u523A\u5BA2",
      skills: { passive: "\u51B7\u9762", s1: "\u5434\u94A9\u96EA\u660E", s2: "\u4E8B\u4E86\u62C2\u8863", ult: "\u98D2\u6C93\u6D41\u661F" },
      tags: ["\u8FD1\u6218", "\u523A\u5BA2", "\u7206\u53D1"],
      powerCurve: [58, 76, 78],
      engage: 9,
      cc: 3,
      burst: 9,
      sustain: 2,
      mobility: 9,
      notes: '\u5B98\u65B9"\u8FD1\u6218\u523A\u5BA2"\uFF0C\u98D2\u6C93\u6D41\u661F\u591A\u6BB5\u4F4D\u79FB',
      confidence: "high"
    },
    {
      id: "haisai",
      name: "\u4E27\u5FC3\u62A4\u58EB\u6D77\u745F",
      cls: "\u523A\u5BA2",
      skills: { passive: "\u4E27\u5FC3", s1: "\u4EAB\u7528\u75DB\u82E6", s2: "\u75DB\u695A\u5C04\u7EBF", s3: "\u75DB\u695A\u6CE8\u5C04", ult: "\u75DB\u695A\u9886\u57DF" },
      tags: ["\u8FDC\u7A0B", "\u8FFD\u51FB\u523A\u5BA2"],
      powerCurve: [56, 74, 78],
      engage: 8,
      cc: 4,
      burst: 8,
      sustain: 4,
      mobility: 8,
      notes: '\u5B98\u65B9"\u8FDC\u7A0B\u8FFD\u51FB\u523A\u5BA2"',
      confidence: "high"
    },
    {
      id: "danxiaohei",
      name: "\u86CB\u5C0F\u9ED1",
      cls: "\u523A\u5BA2",
      skills: { passive: "\u591C\u884C", s1: "\u9690\u8EAB", s2: "\u6295\u63B7\u54B8\u9C7C", s3: "\u5927\u54B8\u9C7C\u62CD\u51FB", ult: "\u60CA\u5413\u7BB1" },
      tags: ["\u8FD1\u6218", "\u9690\u8EAB", "\u79D2\u6740"],
      powerCurve: [60, 76, 74],
      engage: 9,
      cc: 4,
      burst: 9,
      sustain: 2,
      mobility: 8,
      notes: '\u9690\u8EAB\u5207\u5165\uFF1B2025-02-27\u53F2\u8BD7\u7EA7\u524A\u5F31(\u4E0E\u86CB\u5C0F\u86C7)\uFF1B\u793E\u533A"\u8DF3\u9690\u77AC\u7206"',
      confidence: "high"
    },
    // ═══ 辅助 ═══
    {
      id: "danxiaolv",
      name: "\u86CB\u5C0F\u7EFF",
      cls: "\u8F85\u52A9",
      skills: { passive: "\u5171\u751F", s1: "\u4F11\u606F\u4E00\u4E0B", s2: "\u53D8\u5F62\u672F", ult: "\u7231\u5FC3\u53D1\u5C04" },
      tags: ["\u8F85\u52A9", "\u9644\u8EAB", "\u6CBB\u7597"],
      powerCurve: [50, 70, 74],
      engage: 2,
      cc: 5,
      burst: 3,
      sustain: 9,
      mobility: 6,
      notes: '\u9644\u8EAB+10/15/20/25\u53CC\u653B\uFF1B\u9644\u8EAB\u671F\u65E0\u654C\uFF1B\u793E\u533A"\u6700\u5F3A\u50DA\u673A"/"\u5E38\u9A7BT0\u4F46\u4E00\u534A\u4EBA\u73A9\u4E0D\u61C2"',
      confidence: "high"
    },
    {
      id: "zizaixiong",
      name: "\u4ED4\u4ED4\u718A",
      cls: "\u8F85\u52A9",
      skills: { passive: "\u793C\u7269\u76D2", s1: "\u60CA\u559C\u793C\u7269", s2: "\u6B22\u4E50\u6D3E\u5BF9", ult: "\u7231\u7684\u62B1\u62B1" },
      tags: ["\u8F85\u52A9", "\u4FDD\u4EBA"],
      powerCurve: [48, 68, 72],
      engage: 3,
      cc: 6,
      burst: 4,
      sustain: 9,
      mobility: 5,
      notes: "\u4FDD\u4EBA\u8F85\u52A9\uFF1B\u7EA2\u7EFF\u84DD\u793C\u7269\u968F\u673A\u6548\u679C",
      confidence: "high"
    },
    {
      id: "duoduo",
      name: "\u5C0F\u8C61\u54C6\u54C6",
      cls: "\u8F85\u52A9",
      skills: { passive: "\u9A6C\u620F\u56E2", s1: "\u6D6E\u7A7A\u6CE1\u6CE1", s2: "\u60B2\u4F24\u9A6C\u620F", ult: "\u66B4\u98CE\u5438\u5165" },
      tags: ["\u8F85\u52A9", "\u8F6F\u63A7"],
      powerCurve: [48, 68, 72],
      engage: 4,
      cc: 8,
      burst: 3,
      sustain: 8,
      mobility: 5,
      notes: '\u5B98\u65B9"\u8F6F\u63A7\u652F\u63F4\u8F85\u52A9"',
      confidence: "high"
    },
    {
      id: "wanglun",
      name: "\u53E4\u98CE\u5C0F\u751F\u6C6A\u4F26",
      cls: "\u8F85\u52A9",
      skills: { passive: "\u8BD7\u610F", s1: "\u4E00\u63B7\u5343\u91D1", s2: "\u91D1\u732A\u8D50\u798F", ult: "\u6843\u82B1\u6F6D\u6C34" },
      tags: ["\u8F85\u52A9", "\u7ECF\u6D4E"],
      powerCurve: [46, 66, 70],
      engage: 3,
      cc: 5,
      burst: 3,
      sustain: 8,
      mobility: 5,
      notes: "\u91D1\u732A\u8D50\u798F\u7ED9\u91D1\u5E01\u589E\u76CA",
      confidence: "high"
    },
    {
      id: "heiquan",
      name: "\u9ED1\u62F3\u74E6\u683C\u7EB3",
      cls: "\u8F85\u52A9",
      skills: { passive: "\u94A2\u94C1\u610F\u5FD7", s1: "\u94C1\u62F3", s2: "\u91CD\u62F3", ult: "\u62F3\u738B\u964D\u4E34" },
      tags: ["\u8F85\u52A9", "\u8F6C\u653B", "\u62F3\u7CFB"],
      powerCurve: [58, 74, 76],
      engage: 8,
      cc: 5,
      burst: 8,
      sustain: 6,
      mobility: 6,
      notes: '\u751F\u547D\u8F6C\u7269\u653B\uFF1B"\u7EA2\u7EFF\u706F"\u7EC4\u5408\u6210\u5458(\u4E0E\u86CB\u5C0F\u7EA2)\uFF1B\u793E\u533A\u7EA2\u7EFF\u706F\u53CC\u6392"\u65E0\u6CD5\u65E0\u5929"',
      confidence: "high"
    },
    // ═══ 特殊 ═══
    {
      id: "bao posushi",
      name: "\u7206\u7834\u5E08\u82CF",
      cls: "\u5C04\u624B",
      skills: { passive: "\u7206\u7834", s1: "\u88C5\u586B", s2: "\u70B9\u5C04", ult: "\u7EC8\u6781\u7206\u7834" },
      tags: ["\u8FDC\u7A0B", "\u7206\u7834"],
      powerCurve: [52, 72, 80],
      engage: 4,
      cc: 4,
      burst: 8,
      sustain: 4,
      mobility: 5,
      notes: "2026-09-19\u4E0A\u7EBF\uFF1B\u5B98\u65B9\u6280\u80FD\u7A3F\u660E\u786E\uFF1B\u804C\u4E1A\u5B9A\u4F4D\u5B98\u65B9\u672A\u6807\u6CE8(\u6682\u5F52\u5C04\u624B)",
      confidence: "medium"
    },
    {
      id: "dunbao",
      name: "\u888B\u9F20\u561F\u5B9D",
      cls: "\u5766\u514B",
      skills: { passive: "\u80B2\u513F\u888B", s1: "\u62F3\u51FB", s2: "\u8098\u51FB", ult: "\u888B\u9F20\u51B2\u62F3" },
      tags: ["\u8FD1\u6218", "\u62F3\u7CFB"],
      powerCurve: [60, 74, 72],
      engage: 8,
      cc: 5,
      burst: 8,
      sustain: 6,
      mobility: 7,
      notes: "\u53CC\u9632\u6210\u957F2.7\u21922.4\u524A\u5F31\uFF1B\u4E24\u62F3\u77AC\u79D2(\u793E\u533A)\uFF1B\u767E\u5206\u767E\u66B4\u51FB+\u65E0\u9650\u62A4\u76FE\u6D41\u6D3E",
      confidence: "medium"
    },
    {
      id: "tunxingzhe",
      name: "\u541E\u661F\u8005",
      cls: "\u7279\u6B8A",
      skills: { passive: "\u541E\u566C", s1: "\u661F\u8F89", s2: "\u541E\u661F", ult: "\u661F\u8FB0\u9668\u843D" },
      tags: ["\u9650\u65F6", "Boss"],
      powerCurve: [70, 80, 80],
      engage: 7,
      cc: 6,
      burst: 9,
      sustain: 7,
      mobility: 6,
      notes: "2026\u5468\u5E74\u5E86\u9650\u65F6Boss\u89D2\u8272\uFF1B7/16\u524A\u5F31\u8840\u9632",
      confidence: "medium"
    }
  ];
  var byId = Object.fromEntries(HEROES.map((h) => [h.id, h]));
  var byName = Object.fromEntries(HEROES.map((h) => [h.name, h]));
  var CLASSES = ["\u6218\u58EB", "\u6CD5\u5E08", "\u5C04\u624B", "\u5766\u514B", "\u523A\u5BA2", "\u8F85\u52A9"];

  // algo/data/cards.mjs
  var CARDS = [
    // ═══ 装备卡：2026-11-05 批次 ═══
    {
      id: "fanghuomianmsha",
      name: "\u9632\u62A4\u9762\u7EB1",
      type: "\u88C5\u5907",
      archetype: "mage",
      version: "2026-11-05",
      mode: "both",
      stats: { sp: 15, hp: 300 },
      passive: "\u83B7\u5F97(5+\u7B49\u7EA7/3+\u6CD5\u653B\xD710%)\u7684\u7269\u9632\u4E0E\u6CD5\u9632",
      effect: { defFromSP: true }
    },
    {
      id: "shenupiansu",
      name: "\u80BE\u4E0A\u817A\u7D20\u5047\u7259",
      type: "\u88C5\u5907",
      archetype: "bruiser",
      version: "2026-11-05",
      mode: "both",
      stats: { ap: 25, as: 25, hp: 150 },
      passive: "\u751F\u547D<40%\u65F62\u79D250%\u7269\u7406\u5438\u8840\uFF0CCD45s",
      effect: { emergencyLs: 50, triggerHp: 40, cd: 45 }
    },
    {
      id: "kangzhenwaigu",
      name: "\u6297\u9707\u5916\u9AA8\u9ABC",
      type: "\u88C5\u5907",
      archetype: "tank",
      version: "2026-11-05",
      mode: "both",
      stats: { hp: 175, ad: 45 },
      passive: "\u53D7\u5230\u666E\u653B\u66B4\u51FB\u4F24\u5BB3-30%",
      effect: { antiCrit: 30 }
    },
    {
      id: "rerzuantou",
      name: "\u70ED\u7194\u94BB\u5934",
      version: "2026-11-05",
      type: "\u88C5\u5907",
      archetype: "bruiser",
      mode: "both",
      stats: { hp: 150, ap: 30, cdr: 10, pen: 30 },
      passive: "\u2014"
    },
    {
      id: "duohunzhilian",
      name: "\u593A\u9B42\u4E4B\u9570",
      type: "\u88C5\u5907",
      archetype: "bruiser",
      version: "2026-11-05",
      mode: "both",
      stats: { hp: 200, ap: 20, cdr: 5 },
      passive: "\u666E\u653B\u989D\u5916(20+4\xD7\u7B49\u7EA7+50%\u7269\u653B)\u4F24\u5BB3\u5E76\u56DE\u590D(120%\u7269\u653B+10%\u5DF2\u635F\u751F\u547D)\uFF0CCD8s",
      effect: { onHitExtra: 0.5, sustain: true }
    },
    {
      id: "zhesheengling",
      name: "\u6298\u5C04\u68F1\u955C",
      type: "\u88C5\u5907",
      archetype: "marksman",
      version: "2026-11-05",
      mode: "both",
      stats: { ap: 25, as: 50 },
      passive: "\u666E\u653B25%\u6982\u7387\u5F39\u5C04\u5149\u675F\u6700\u591A6\u6B21(8\u7C73)\uFF0C\u6BCF\u8DF360+3\xD7\u7B49\u7EA7\u6CD5\u4F24\uFF0CCD3s",
      effect: { chain: 6, autoAmp: true }
    },
    // ═══ 装备卡：2026-01-15 批次 ═══
    {
      id: "maichongguangqiu",
      name: "\u8109\u51B2\u5149\u7403",
      type: "\u88C5\u5907",
      archetype: "mage",
      version: "2026-01-15",
      mode: "both",
      stats: { sp: 30, cdr: 10 },
      passive: "\u6280\u80FD\u547D\u4E2D\u21926\u7C73\u5185(55+10%\u6CD5\u653B)\u6CD5\u4F24\uFF0CCD12s",
      effect: { skillAmp: 0.1 }
    },
    {
      id: "liziGuangren",
      name: "\u79BB\u5B50\u5149\u5203",
      type: "\u88C5\u5907",
      archetype: "mage",
      version: "2026-01-15",
      mode: "both",
      stats: { sp: 20, cdr: 10, as: 30 },
      passive: "\u666E\u653B\u9644\u5E26(10+20%\u6CD5\u653B)\u6CD5\u4F24",
      effect: { autoAmp: 0.2 }
    },
    {
      id: "gongzhenqieqi",
      name: "\u5171\u632F\u5207\u5272\u5668",
      type: "\u88C5\u5907",
      archetype: "marksman",
      version: "2026-01-15",
      mode: "both",
      stats: { ap: 15, sp: 15, as: 15 },
      passive: "\u666E\u653B\u53E05%\u653B\u901F\xD75\u5C42\u2192\u6EE1\u5C42+10%\u79FB\u901F\u5E76\u666E\u653B\u989D\u5916(10%\u7269\u653B+10%\u6CD5\u653B)\u6CD5\u4F24",
      effect: { stackAs: true, autoAmp: 0.1 }
    },
    // ═══ 装备卡：2026-01-22 ═══
    {
      id: "ananquangnang",
      name: "\u5B89\u5168\u6C14\u56CA",
      type: "\u88C5\u5907",
      archetype: "tank",
      version: "2026-04-29",
      mode: "both",
      stats: { hp: 250, regen: 20 },
      passive: "\u8D34\u8FD1\u654C\u4EBA2s\u5F3A\u5316\u666E\u653B(50+5%\u6700\u5927\u751F\u547D)\u4F24\u5BB3\u5E76\u56DE25%\u8BE5\u4F24\u5BB3\u751F\u547D\uFF0CCD6s",
      effect: { pctHpDmg: 5, engageHeal: true }
    },
    {
      id: "taihongjiake",
      name: "\u949B\u5408\u5939\u514B",
      type: "\u88C5\u5907",
      archetype: "tank",
      version: "2026-01-22",
      mode: "both",
      stats: { ad: 25, hp: 200, rd: 25 },
      passive: "\u6218\u6597\u4E2D\u6BCF\u79D2+5%\u53CC\u9632\u81F3+20%",
      effect: { rampDef: 20 }
    },
    {
      id: "jiujuxiang",
      name: "\u6025\u6551\u7BB1",
      type: "\u88C5\u5907",
      archetype: "support",
      version: "2026-01-22",
      mode: "both",
      stats: { sp: 25, cdr: 10, heal: 20 },
      passive: "\u5BF9<40%\u751F\u547D\u76EE\u6807\u6CBB\u7597\u518D+20%",
      effect: { executeHeal: 20 }
    },
    {
      id: "dongnengtiebi",
      name: "\u52A8\u80FD\u94C1\u81C2",
      type: "\u88C5\u5907",
      archetype: "bruiser",
      version: "2026-01-22",
      mode: "both",
      stats: { ap: 30, cdr: 10 },
      passive: "\u6280\u80FD\u540E\u4E0B\u6B21\u666E\u653B+70%\u7269\u653B\uFF0CCD1.5s",
      effect: { skillThenAuto: 0.7 }
    },
    {
      id: "chaoziguangpao",
      name: "\u8D85\u8F7D\u5149\u70AE",
      type: "\u88C5\u5907",
      archetype: "mage",
      version: "2026-01-22",
      mode: "both",
      stats: { sp: 25, as: 15, cdr: 10 },
      passive: "\u6280\u80FD\u540E\u4E0B\u6B21\u666E\u653B(30+60%\u6CD5\u653B)\u6CD5\u4F24+\u79FB\u901F10% 3s\uFF0CCD1.5s",
      effect: { skillThenAuto: 0.6 }
    },
    {
      id: "nengliangzhuanhanyi",
      name: "\u80FD\u91CF\u8F6C\u5316\u4EEA",
      type: "\u88C5\u5907",
      archetype: "tank",
      version: "2026-01-22",
      mode: "both",
      stats: { sp: 15, hp: 250 },
      passive: "\u6BCF20\u989D\u5916\u751F\u547D\u21921\u6CD5\u653B",
      effect: { hpToSp: 0.05 }
    },
    // ═══ 装备卡：历史调整（现行数值） ═══
    {
      id: "yueqianbishou",
      name: "\u8DC3\u8FC1\u5315\u9996",
      type: "\u88C5\u5907",
      archetype: "assassin",
      version: "2025-09-26",
      mode: "both",
      stats: { ap: 25, cdr: 15 },
      passive: "\u2014"
    },
    {
      id: "nianyazheshoujia",
      name: "\u78BE\u538B\u8005\u624B\u7532",
      type: "\u88C5\u5907",
      archetype: "tank",
      version: "\u793E\u533A\u9AD8\u9891(\u8BED\u6599)",
      mode: "arena",
      stats: { hp: 200, ad: 25, cdr: 10 },
      passive: "\u8BED\u6599\u9AD8\u9891\uFF1A\u5BF9\u6700\u5927\u751F\u547D\u503C\u4F4E\u4E8E\u4F60\u7684\u654C\u4EBA\u9020\u6210\u989D\u5916\u4F24\u5BB3(\u793E\u533A\u53E3\u5F84)"
    },
    {
      id: "hukexinyi",
      name: "\u62A4\u58F3\u5FC3\u8863",
      type: "\u88C5\u5907",
      archetype: "tank",
      version: "\u8BED\u6599\u5B9E\u8BC1(OCR\u5E27+\u8BC4\u8BBA)",
      mode: "arena",
      stats: { hp: 220, ad: 20, rd: 20 },
      passive: "\u8BED\u6599\u9AD8\u9891\u5766\u514B\u88C5\uFF08\u9ED1\u62F3/\u5766\u514B\u5171\u8BC6\u51FA\u88C5\u6210\u5458\uFF09"
    },
    {
      id: "anheijiezhi",
      name: "\u6697\u9ED1\u6212\u6307",
      type: "\u88C5\u5907",
      archetype: "assassin",
      version: "\u8BED\u6599\u5B9E\u8BC1(\u8BC4\u8BBA)",
      mode: "arena",
      stats: { ap: 20, pen: 15 },
      passive: "\u8BED\u6599\u9AD8\u9891\uFF08\u9ED1\u62F3\u5171\u8BC6\u51FA\u88C5\u6210\u5458\uFF09"
    },
    {
      id: "yaobai",
      name: "\u6447\u6446\u6B65",
      type: "\u529F\u80FD",
      quality: ["\u7D2B"],
      archetype: "utility",
      version: "\u8BED\u6599\u5B9E\u8BC1(\u8BC4\u8BBA)",
      mode: "arena",
      stats: { ms: 15 },
      passive: "\u8BED\u6599\u9AD8\u9891\u4F4D\u79FB\u7C7B\u529F\u80FD\u5361\uFF08\u9ED1\u62F3\u5171\u8BC6\u51FA\u88C5\u6210\u5458\uFF09",
      effect: { mobility: 1 }
    },
    {
      id: "daiciianke",
      name: "\u5E26\u523A\u5C16\u58F3",
      type: "\u88C5\u5907",
      archetype: "tank",
      version: "\u8BED\u6599\u5B9E\u8BC1(\u8BC4\u8BBA)",
      mode: "arena",
      stats: { ad: 30, hp: 150 },
      passive: '\u8BED\u6599\u9AD8\u9891\uFF08\u86CB\u5C0F\u9EC4\u5171\u8BC6\u51FA\u88C5"\u5E26\u523A\u5C16\u58F3"\uFF09',
      effect: { thorns: true }
    },
    {
      id: "cuokongfeidao",
      name: "\u63AA\u7A7A\u98DE\u5200",
      type: "\u88C5\u5907",
      archetype: "marksman",
      version: "\u8BED\u6599\u5B9E\u8BC1(OCR\u5E27)",
      mode: "arena",
      stats: { ap: 20, as: 20 },
      passive: 'OCR\u5E27\u5B9E\u8BC1\u5361\u540D\uFF08\u7591\u4E3A"\u63AA\u7A7A/\u63A0\u7A7A"\u98DE\u5200\u7CFB\uFF09'
    },
    {
      id: "zhixietailun",
      name: "\u667A\u68B0\u6DA1\u8F6E",
      type: "\u88C5\u5907",
      archetype: "bruiser",
      version: "2025-09-26",
      mode: "both",
      stats: { ap: 20, crit: 20 },
      passive: "\u7269\u7406\u66B4\u51FB"
    },
    {
      id: "chaozaironglu",
      name: "\u8D85\u8F7D\u7194\u7089",
      type: "\u88C5\u5907",
      archetype: "mage",
      version: "2025-09-26",
      mode: "both",
      stats: { sp: 30, cdr: 15 },
      passive: "\u6CD5\u672F\u8F93\u51FA"
    },
    {
      id: "gongmingzhanjia",
      name: "\u5171\u9E23\u6218\u7532",
      type: "\u88C5\u5907",
      archetype: "tank",
      version: "2025-09-26",
      mode: "both",
      stats: { hp: 250, ad: 30, cdr: 5, ls: 12 },
      passive: "\u5438\u8840"
    },
    {
      id: "zengfulichang",
      name: "\u589E\u5E45\u529B\u573A\u62AB\u98CE",
      type: "\u88C5\u5907",
      archetype: "mage",
      version: "2025-09-26",
      mode: "both",
      stats: { hp: 200, rd: 25, cdr: 10 },
      passive: "\u6CD5\u6297+\u51B7\u5374"
    },
    {
      id: "suixingong",
      name: "\u788E\u661F\u5341\u5B57\u5F13",
      type: "\u88C5\u5907",
      archetype: "marksman",
      version: "2025-04-24",
      mode: "both",
      stats: { pen: 35 },
      passive: "\u7269\u7406\u56FA\u5B9A\u7A7F\u900F\uFF1B\u666E\u653B\u51CF\u759740% 3s",
      effect: { antiHeal: 40 }
    },
    {
      id: "iekongfeidao",
      name: "\u730E\u7A7A\u98DE\u5200",
      type: "\u88C5\u5907",
      archetype: "marksman",
      version: "2025-04-24",
      mode: "both",
      stats: { ap: 25 },
      passive: "\u76EE\u6807\u6BCF\u635F5%\u751F\u547D\u666E\u653B\u989D\u59163\u70B9",
      effect: { pctTargetMissingHp: 3 }
    },
    {
      id: "maichongfasheqi",
      name: "\u8109\u51B2\u53D1\u5C04\u5668",
      type: "\u88C5\u5907",
      archetype: "mage",
      version: "2025-04-24",
      mode: "both",
      stats: { mpen: 25 },
      passive: "\u6CD5\u672F\u7A7F\u900F"
    },
    {
      id: "liayingqiangnu",
      name: "\u730E\u5F71\u5F3A\u5F29",
      type: "\u88C5\u5907",
      archetype: "marksman",
      version: "2025-04-17",
      mode: "both",
      stats: { ap: 20 },
      passive: "\u666E\u653B\u5BF9<50%\u751F\u547D\u654C\u4EBA+40\u7269\u4F24",
      effect: { execute: 40 }
    },
    {
      id: "zhicaizhihuan",
      name: "\u5236\u88C1\u6307\u73AF",
      type: "\u88C5\u5907",
      archetype: "utility",
      version: "2025-04-17",
      mode: "both",
      stats: {},
      passive: "\u6BCF6s\u4E0B\u6B21\u666E\u653B\u96443s30%\u51CF\u901F",
      effect: { slow: 30 }
    },
    {
      id: "chirechangpao",
      name: "\u7099\u70ED\u957F\u888D",
      type: "\u88C5\u5907",
      archetype: "tank",
      version: "2026-04-29",
      mode: "both",
      stats: { hp: 250, rd: 35 },
      passive: "\u6BCF\u79D22%\u6700\u5927\u751F\u547D\u9B54\u6CD5\u4F24\u5BB3\uFF08\u8303\u56F4\u968F\u4F53\u578B+50%\uFF09",
      effect: { pctHpBurn: 2 }
    },
    {
      id: "jiangwendoupen",
      name: "\u964D\u6E29\u6597\u7BF7",
      type: "\u88C5\u5907",
      archetype: "mage",
      version: "2025-02-27",
      mode: "both",
      stats: { rd: 35 },
      passive: "\u6CD5\u9632"
    },
    {
      id: "bingxinzhengjia",
      name: "\u51B0\u5FC3\u6218\u7532",
      type: "\u88C5\u5907",
      archetype: "tank",
      version: "2025-02-27",
      mode: "both",
      stats: { hp: 250, ad: 30 },
      passive: "\u5BD2\u51B0\u51B2\u51FB\u6CE2\uFF08\u5927\u4E71\u6597+150%\uFF09",
      effect: { slowAoE: true }
    },
    {
      id: "handizhongfu",
      name: "\u64BC\u5730\u91CD\u65A7",
      type: "\u88C5\u5907",
      archetype: "bruiser",
      version: "2025-02-27",
      mode: "both",
      stats: { ap: 10 },
      passive: "\u2014"
    },
    {
      id: "chaocaozhonguan",
      name: "\u7834\u58F3\u9524",
      type: "\u88C5\u5907",
      archetype: "bruiser",
      version: "2025-02-27",
      mode: "both",
      stats: { hp: 100 },
      passive: "\u2014"
    },
    {
      id: "chaonengdangong",
      name: "\u8D85\u80FD\u5F39\u5F13",
      type: "\u88C5\u5907",
      archetype: "marksman",
      version: "2025-02-27",
      mode: "both",
      stats: { ap: 50 },
      passive: "\u9AD8\u7269\u7406\u653B\u51FB"
    },
    {
      id: "diancipao",
      name: "\u7535\u78C1\u70AE",
      type: "\u88C5\u5907",
      archetype: "mage",
      version: "2025-02-27",
      mode: "both",
      stats: { sp: 30, mcrit: 25 },
      passive: "\u6CD5\u672F\u66B4\u51FB"
    },
    {
      id: "fantanmajia",
      name: "\u53CD\u5F39\u9A6C\u7532",
      type: "\u88C5\u5907",
      archetype: "tank",
      version: "2025-04-24",
      mode: "both",
      stats: { ad: 30 },
      passive: "\u53CD\u5F39\u6539\u7269\u7406\u4F24\u5BB3\uFF08\u53EF\u88AB\u7269\u9632\u51CF\u514D\uFF09",
      effect: { thorns: true }
    },
    {
      id: "nianjiuxinshou",
      name: "\u62A4\u4F53\u80CC\u5FC3",
      type: "\u88C5\u5907",
      archetype: "tank",
      version: "2025-02-27",
      mode: "brawl",
      tierItem: 3,
      stats: { hp: 350 },
      passive: "\u2014",
      price: 1200
    },
    {
      id: "huoliweiwei",
      name: "\u6D3B\u529B\u536B\u8863",
      type: "\u88C5\u5907",
      archetype: "tank",
      version: "2025-02-27",
      mode: "brawl",
      tierItem: 3,
      stats: { hp: 250, regen: 2.5 },
      passive: "\u6BCF8\u79D22.5%\u56DE\u590D",
      price: 2750
    },
    {
      id: "jiqurenren",
      name: "\u6C72\u53D6\u4E4B\u5203",
      type: "\u88C5\u5907",
      archetype: "bruiser",
      version: "2025-02-27",
      mode: "brawl",
      tierItem: 3,
      stats: { ap: 30, ls: 12 },
      passive: "\u7269\u7406\u5438\u8840",
      price: 2850
    },
    {
      id: "chuanganjieshou",
      name: "\u4F20\u611F\u63A5\u6536\u5668",
      type: "\u88C5\u5907",
      archetype: "mage",
      version: "2025-02-27",
      mode: "brawl",
      tierItem: 3,
      stats: { sp: 25, mls: 12 },
      passive: "\u6CD5\u672F\u5438\u8840",
      price: 2550
    },
    // ═══ 经济卡（2026-09-29 限时返场） ═══
    {
      id: "zichandahuang",
      name: "\u8D44\u4EA7\u5927\u4EA8",
      type: "\u529F\u80FD",
      quality: ["\u84DD", "\u7D2B", "\u81F3\u81FB"],
      archetype: "utility",
      version: "2026-09-29",
      mode: "arena",
      stats: { gold: 7 },
      passive: "\u6BCF\u56DE\u5408+4/7/10\u91D1"
    },
    {
      id: "caiyingungun",
      name: "\u8D22\u6E90\u6EDA\u6EDA",
      type: "\u529F\u80FD",
      quality: ["\u84DD", "\u7D2B", "\u81F3\u81FB"],
      archetype: "utility",
      version: "2026-09-29",
      mode: "arena",
      stats: { goldPct: 40 },
      passive: "\u6BCF\u56DE\u5408+\u5F53\u524D\u91D1\u5E0130%/40%/50%"
    },
    {
      id: "kaihongbao",
      name: "\u5F00\u7EA2\u5305",
      type: "\u529F\u80FD",
      quality: ["\u84DD", "\u7D2B"],
      archetype: "utility",
      version: "2026-09-29",
      mode: "arena",
      stats: { gold: 20 },
      passive: "\u968F\u673A10-26/20-46\u91D1"
    },
    {
      id: "bafanglaicai",
      name: "\u516B\u65B9\u6765\u8D22",
      type: "\u529F\u80FD",
      quality: ["\u81F3\u81FB"],
      archetype: "bruiser",
      version: "2026-09-29",
      mode: "arena",
      stats: { gold: 1, ms: 25 },
      passive: "\u4F24\u5BB3\u9644(45+30%\u7269\u653B+24%\u6CD5\u653B)\u6CD5\u4F24+1\u91D1+25%\u79FB\u901F1.5s CD8s",
      effect: { skillAmp: 0.3 }
    },
    {
      id: "yingcaoshen",
      name: "\u8FCE\u8D22\u795E",
      type: "\u529F\u80FD",
      quality: ["\u84DD"],
      archetype: "support",
      version: "2026-09-29",
      mode: "arena",
      stats: { gold: 15 },
      passive: "\u5168\u545810\u91D1+\u81EA\u5DF115\u91D1"
    },
    // ═══ 功能卡：2026-01-15 批次 ═══
    {
      id: "monenghudun",
      name: "\u9B54\u80FD\u62A4\u76FE",
      type: "\u529F\u80FD",
      quality: ["\u7D2B", "\u84DD"],
      archetype: "mage",
      version: "2026-01-15",
      mode: "arena",
      stats: { shield: 110 },
      passive: "(110/70 + 200%/150%\u6CD5\u653B)\u62A4\u76FE",
      effect: { shieldSpPct: 200 }
    },
    {
      id: "jiangweidaji",
      name: "\u964D\u7EF4\u6253\u51FB",
      type: "\u529F\u80FD",
      quality: ["\u81F3\u81FB"],
      archetype: "assassin",
      version: "2026-01-15",
      mode: "arena",
      stats: {},
      passive: "\u7B49\u7EA7\u5DEE\xD74%\u589E\u4F24+\u5347\u7EA7\u91D1\u5E01\u51CF\u534A",
      effect: { levelGapDmg: 4 }
    },
    {
      id: "zhongjidiedai",
      name: "\u7EC8\u6781\u8FED\u4EE3",
      type: "\u529F\u80FD",
      quality: ["\u81F3\u81FB", "\u7D2B"],
      archetype: "utility",
      version: "2026-01-15",
      mode: "arena",
      stats: {},
      passive: "\u5347\u7EA7\u5C5E\u6027\xD71.5/1.25",
      effect: { levelAmp: 1.5 }
    },
    {
      id: "bubaichuangqi",
      name: "\u4E0D\u8D25\u4F20\u5947",
      type: "\u529F\u80FD",
      quality: ["\u81F3\u81FB"],
      archetype: "tank",
      version: "2026-01-15",
      mode: "arena",
      stats: {},
      passive: "\u81F4\u6B7B\u65F61s\u514D\u4F24+\u56DE10%\u751F\u547D/\u56DE\u5408",
      effect: { surviveDeath: true }
    },
    {
      id: "eyouebao",
      name: "\u6076\u6709\u6076\u62A5",
      type: "\u529F\u80FD",
      quality: ["\u7D2B", "\u84DD"],
      archetype: "tank",
      version: "2026-01-15",
      mode: "arena",
      stats: {},
      passive: "30%/20% \u53CD\u5236",
      effect: { thorns: 30 }
    },
    {
      id: "shenfushouzhe",
      name: "\u795E\u7B26\u6536\u96C6\u8005",
      type: "\u529F\u80FD",
      quality: ["\u81F3\u81FB", "\u7D2B"],
      archetype: "utility",
      version: "2026-01-15",
      mode: "arena",
      stats: {},
      passive: "\u83B7\u5F97\u5168/\u4E00\u4E2A\u989D\u5916\u795E\u7B26",
      effect: { objectiveAmp: true }
    },
    {
      id: "weiwoduzun",
      name: "\u552F\u6211\u72EC\u5C0A",
      type: "\u529F\u80FD",
      quality: ["\u81F3\u81FB"],
      archetype: "assassin",
      version: "2026-01-15",
      mode: "arena",
      stats: { ap: 50, sp: 50, ls: 15, ms: 10, hp: 500 },
      passive: "12/6\u51FB\u6740\u540E\u89E6\u53D1",
      effect: { snowball: true }
    },
    {
      id: "chilizhendan",
      name: "\u65A5\u529B\u9707\u8361",
      type: "\u529F\u80FD",
      quality: ["\u84DD"],
      archetype: "tank",
      version: "2026-01-15",
      mode: "arena",
      stats: {},
      passive: "50%\u751F\u547D\u65F6\u51FB\u90006m+30%\u51CF\u901F2s",
      effect: { knockback: 30 }
    },
    {
      id: "xietongxinbiao",
      name: "\u534F\u540C\u4FE1\u6807",
      type: "\u529F\u80FD",
      quality: ["\u7D2B"],
      archetype: "support",
      version: "2026-01-15",
      mode: "arena",
      stats: {},
      passive: "\u6807\u8BB0\u2192\u961F\u53CB\u4F24\u5BB3\u9644(\u7B49\u7EA7\xD75+0.4\u6CD5\u653B)\u6CD5\u4F24CD3s",
      effect: { teamAmp: true }
    },
    {
      id: "jujuhua",
      name: "\u6781\u5DE8\u5316",
      type: "\u529F\u80FD",
      quality: ["\u81F3\u81FB"],
      archetype: "tank",
      version: "2026-01-15",
      mode: "arena",
      stats: {},
      passive: "\u51FB\u6740+2%\u4F53\u578B+5%\u6700\u5927\u751F\u547D\uFF0C\u9635\u4EA1-60%\u5C42",
      effect: { snowballHp: true }
    },
    {
      id: "dongnengxunhuan",
      name: "\u52A8\u80FD\u5FAA\u73AF",
      type: "\u529F\u80FD",
      quality: ["\u81F3\u81FB"],
      archetype: "marksman",
      version: "2026-01-15",
      mode: "arena",
      stats: {},
      passive: "\u666E\u653B+3%\u79FB\u901F5s\u65E0\u9650\u53E0\uFF1B+\u603B\u79FB\u901F30%\u7684\u653B\u901F",
      effect: { infiniteStack: true }
    },
    {
      id: "wushuzhuanjing",
      name: "\u6B66\u672F\u4E13\u7CBE",
      type: "\u529F\u80FD",
      quality: ["\u7D2B", "\u84DD"],
      archetype: "bruiser",
      version: "2026-01-15",
      mode: "arena",
      stats: { ap: 30 },
      passive: "\u7269\u653B+35%/20%\u219230%"
    },
    {
      id: "mofazhuanjing",
      name: "\u9B54\u6CD5\u4E13\u7CBE",
      type: "\u529F\u80FD",
      quality: ["\u7D2B", "\u84DD"],
      archetype: "mage",
      version: "2026-01-15",
      mode: "arena",
      stats: { sp: 30 },
      passive: "\u6CD5\u653B+35%/20%\u219230%"
    },
    {
      id: "chaoananquangnang",
      name: "\u8D85\u5B89\u5168\u6C14\u56CA",
      type: "\u529F\u80FD",
      quality: ["\u7D2B"],
      archetype: "tank",
      version: "2026-01-15",
      mode: "arena",
      stats: {},
      passive: "\u6C14\u56CA\u5C42\u6570\xD73",
      effect: { cardAmp: "\u5B89\u5168\u6C14\u56CA" }
    },
    // ═══ 功能卡：2026-04-23 批次 ═══
    {
      id: "shijianyacosuoqi",
      name: "\u65F6\u95F4\u538B\u7F29\u5668",
      type: "\u529F\u80FD",
      quality: ["\u81F3\u81FB"],
      archetype: "utility",
      version: "2026-04-23",
      mode: "arena",
      stats: { cdr: 12 },
      passive: "\u6280\u80FD\u4F24\u5BB3-0.2s \u5168\u6280\u80FDCD",
      effect: { globalCdr: true }
    },
    {
      id: "jurenlieshou",
      name: "\u5DE8\u4EBA\u730E\u624B",
      type: "\u529F\u80FD",
      quality: ["\u81F3\u81FB"],
      archetype: "assassin",
      version: "2026-04-23",
      mode: "arena",
      stats: { ms: 20 },
      passive: "\u4F53\u578B-20%/\u79FB\u901F+20%/\u5BF9\u4F53\u578B\u5DEE\u589E\u4F2410-30%",
      effect: { antiTank: 30 }
    },
    {
      id: "shuangfajishen",
      name: "\u53CC\u53D1\u9F50\u5C04",
      type: "\u529F\u80FD",
      quality: ["\u7D2B"],
      archetype: "marksman",
      version: "2026-04-23",
      mode: "arena",
      stats: {},
      passive: "30%\u666E\u653B\u4F24\u5BB3\u526F\u76EE\u6807",
      effect: { multishot: 30 }
    },
    {
      id: "raosheishike",
      name: "\u9976\u820C\u65F6\u523B",
      type: "\u529F\u80FD",
      quality: ["\u81F3\u81FB"],
      archetype: "mage",
      version: "2026-04-23",
      mode: "arena",
      stats: {},
      passive: "15s\u6050\u60E7\u97F3\u7B26",
      effect: { fear: 15 },
      synergyHero: "\u9976\u820C\u8BD7\u4EBA"
    },
    {
      id: "taosuoxianjing",
      name: "\u5957\u7D22\u9677\u9631",
      type: "\u529F\u80FD",
      quality: ["\u84DD", "\u7D2B"],
      archetype: "utility",
      version: "2026-04-23",
      mode: "arena",
      stats: {},
      passive: "\u63A7\u5236+3%/5%\u6700\u5927\u751F\u547D\u56DE\u590D",
      effect: { cc: 3, healPct: 5 }
    },
    {
      id: "kaimanghe",
      name: "\u5F00\u76F2\u76D2",
      type: "\u529F\u80FD",
      quality: ["\u84DD"],
      archetype: "utility",
      version: "2026-04-23",
      mode: "arena",
      stats: {},
      passive: "3\u90091\u88C5\u5907",
      effect: { cardSearch: true }
    },
    {
      id: "chaopin guozai",
      name: "\u8D85\u9891\u8FC7\u8F7D",
      type: "\u529F\u80FD",
      quality: ["\u81F3\u81FB"],
      archetype: "marksman",
      version: "2026-04-23",
      mode: "arena",
      stats: { as: 10 },
      passive: "\u666E\u653B+10\u653B\u901F\u2192\u6EA2\u51FA\u8F6C\u653B\u51FB\u529B",
      effect: { asToAp: true }
    },
    {
      id: "shuangzhongzhuiji",
      name: "\u53CC\u91CD\u8FFD\u51FB",
      type: "\u529F\u80FD",
      quality: ["\u7D2B"],
      archetype: "bruiser",
      version: "2026-04-23",
      mode: "arena",
      stats: {},
      passive: "3s\u5F3A\u5316\u666E\u653B(30+150%\u7269\u653B)+\u8FFD\u52A0\u666E\u653B",
      effect: { autoEnhance: 1.5 }
    },
    {
      id: "zhuangxianggongzhen",
      name: "\u88C5\u7532\u5171\u632F",
      type: "\u529F\u80FD",
      quality: ["\u84DD", "\u7D2B", "\u81F3\u81FB"],
      archetype: "tank",
      version: "2026-04-23",
      mode: "arena",
      stats: { ad: 10, rd: 10 },
      passive: "\u53CC\u963210/18/25%\uFF0C\u6BCF\u70B9\u53CC\u9632+0.14/0.2/0.35%\u6CBB\u7597\u62A4\u76FE\u5F3A\u5EA6",
      effect: { defToHeal: true }
    },
    {
      id: "zheyuelichang",
      name: "\u6298\u8DC3\u529B\u573A",
      type: "\u529F\u80FD",
      quality: ["\u84DD", "\u7D2B", "\u81F3\u81FB"],
      archetype: "assassin",
      version: "2026-04-23",
      mode: "arena",
      stats: {},
      passive: "\u4F4D\u79FB\u540E\u62A4\u76FE5/8/10\xD7\u7B49\u7EA7+8/12/20%\u53CC\u653BCD3s",
      effect: { dashShield: true }
    },
    {
      id: "dongnengfanghu",
      name: "\u52A8\u80FD\u9632\u62A4",
      type: "\u529F\u80FD",
      quality: ["\u84DD", "\u7D2B", "\u81F3\u81FB"],
      archetype: "assassin",
      version: "2026-04-23",
      mode: "arena",
      stats: { ad: 16, rd: 16 },
      passive: "\u4F4D\u79FB\u540E\u53CC\u9632\xD75\u5C4212s",
      effect: { dashDef: true }
    },
    {
      id: "yingji zhuangjia",
      name: "\u5E94\u6FC0\u88C5\u7532",
      type: "\u529F\u80FD",
      quality: ["\u81F3\u81FB"],
      archetype: "tank",
      version: "2026-04-23",
      mode: "arena",
      stats: {},
      passive: "\u53D7\u51FB+5\u53CC\u96323s/20\u5C42",
      effect: { stackDef: 20 }
    },
    {
      id: "xiangweichongci",
      name: "\u76F8\u4F4D\u51B2\u523A",
      type: "\u529F\u80FD",
      quality: ["\u84DD", "\u7D2B", "\u81F3\u81FB"],
      archetype: "assassin",
      version: "2026-04-23",
      mode: "arena",
      stats: {},
      passive: "\u4F4D\u79FB\u540E\u53CC\u653B+\u7B49\u7EA7\xD71/2/3 3s CD8s",
      effect: { dashAmp: true }
    },
    // ═══ 功能卡：2026-11-05 批次 ═══
    {
      id: "bushaoxin",
      name: "\u4E0D\u70E7\u5FC3",
      type: "\u529F\u80FD",
      quality: ["\u7D2B"],
      archetype: "tank",
      version: "2026-11-05",
      mode: "arena",
      stats: {},
      passive: "\u53D7\u82F1\u96C4\u4F24\u5BB3\u7684\u635F\u5931\u751F\u547D3s\u5185\u56DE100% CD10s",
      effect: { delayedHeal: 100 }
    },
    {
      id: "liguiju",
      name: "\u7ACB\u89C4\u77E9",
      type: "\u529F\u80FD",
      quality: ["\u84DD"],
      archetype: "utility",
      version: "2026-11-05",
      mode: "arena",
      stats: {},
      passive: "\u4F24\u5BB3\u540E\u5176\u5BF9\u4F60-20% 4s",
      effect: { debuffEnemy: 20 }
    },
    {
      id: "shanshenbu",
      name: "\u95EA\u8EAB\u6B65",
      type: "\u529F\u80FD",
      quality: ["\u81F3\u81FB"],
      archetype: "assassin",
      version: "2026-11-05",
      mode: "arena",
      stats: {},
      passive: "\u4E09\u8FDE\u4F4D\u79FBCD40s",
      effect: { mobility: 3 }
    },
    {
      id: "langzaikiqiu",
      name: "\u6D6A\u4ED4\u8E22\u7403",
      type: "\u529F\u80FD",
      quality: ["\u7D2B"],
      archetype: "utility",
      version: "2026-11-05",
      mode: "arena",
      stats: {},
      passive: "\u4F4D\u79FB+\u8DB3\u7403\u4F24\u5BB3\u51FB\u9000CD25s",
      effect: { mobility: 1, knockback: true }
    },
    // ═══ 功能卡：端午系 2026-06-17 ═══
    {
      id: "shengshubihyou",
      name: "\u5723\u6811\u5E87\u4F51",
      type: "\u529F\u80FD",
      quality: ["\u7D2B"],
      archetype: "tank",
      version: "2026-06-17",
      mode: "arena",
      stats: {},
      passive: "<30%\u751F\u547D\u219250%\u6700\u5927\u751F\u547D\u62A4\u76FE+40%\u52A0\u901F+20%\u5168\u80FD\u5438\u88405s/\u56DE\u5408",
      effect: { emergencyShield: 50 }
    },
    {
      id: "duanwuan Kang",
      name: "\u7AEF\u5348\u5B89\u5EB7",
      type: "\u529F\u80FD",
      quality: ["\u7D2B"],
      archetype: "utility",
      version: "2026-06-17",
      mode: "arena",
      stats: {},
      passive: "\u514D\u63A72s CD20s",
      effect: { cleanse: true }
    },
    {
      id: "xiufuyinji",
      name: "\u4FEE\u590D\u5370\u8BB0",
      type: "\u529F\u80FD",
      quality: ["\u7D2B"],
      archetype: "support",
      version: "2026-07-03",
      mode: "arena",
      stats: {},
      passive: "\u795E\u7B2615s\uFF08\u6BCF\u5F20\u5370\u8BB0-5s\u81F330s\uFF09",
      effect: { objective: true }
    },
    {
      id: "lengqueyinji",
      name: "\u51B7\u5374\u5370\u8BB0",
      type: "\u529F\u80FD",
      quality: ["\u7D2B"],
      archetype: "utility",
      version: "2026-07-03",
      mode: "arena",
      stats: { cdr: 10 },
      passive: "\u795E\u7B26\u7CFB",
      effect: { objective: true }
    },
    {
      id: "nushuiyinji",
      name: "\u6012\u6C14\u5370\u8BB0",
      type: "\u529F\u80FD",
      quality: ["\u7D2B"],
      archetype: "bruiser",
      version: "2026-07-03",
      mode: "arena",
      stats: {},
      passive: "\u795E\u7B26\u7CFB",
      effect: { objective: true }
    },
    {
      id: "jurenshouyin",
      name: "\u5DE8\u4EBA\u5370\u8BB0",
      type: "\u529F\u80FD",
      quality: ["\u7D2B"],
      archetype: "tank",
      version: "2026-07-03",
      mode: "arena",
      stats: {},
      passive: "\u795E\u7B26\u7CFB",
      effect: { objective: true }
    },
    {
      id: "zhiyu huixiang",
      name: "\u6CBB\u6108\u56DE\u54CD",
      type: "\u529F\u80FD",
      quality: ["\u7D2B"],
      archetype: "support",
      version: "2026-06-17",
      mode: "arena",
      stats: { heal: 30 },
      passive: "\u7ED9\u961F\u53CB\u6CBB\u7597/\u62A4\u76FE\u65F6\u81EA\u83B730%"
    },
    {
      id: "zhiliaojuzhen",
      name: "\u6CBB\u7597\u77E9\u9635",
      type: "\u529F\u80FD",
      quality: ["\u7D2B"],
      archetype: "support",
      version: "2026-06-17",
      mode: "arena",
      stats: { heal: 10 },
      passive: "10%\u6CBB\u7597\u62A4\u76FE\u589E\u5F3A+\u4E3A\u6700\u6B8B\u8840\u961F\u53CB\u52A025%"
    },
    {
      id: "zaizaixiongdeliwu",
      name: "\u4ED4\u4ED4\u718A\u7684\u793C\u7269",
      type: "\u529F\u80FD",
      quality: ["\u7D2B"],
      archetype: "support",
      version: "2026-06-17",
      mode: "arena",
      stats: {},
      passive: "<30%\u751F\u547D\u88C5\u76D22s\u6BCF0.5s\u56DE5%\u514D\u4F24",
      effect: { emergencyBox: true },
      synergyHero: "\u4ED4\u4ED4\u718A"
    },
    {
      id: "shenmirenwu",
      name: "\u795E\u79D8\u4EFB\u52A1",
      type: "\u529F\u80FD",
      quality: ["\u7D2B"],
      archetype: "utility",
      version: "2026-06-17",
      mode: "arena",
      stats: {},
      passive: "2\u56DE\u5408\u51FB\u67403/6\u4E2A\u2192\u81F3\u81FB/\u7D2B\u5361\uFF1B\u7B2C7\u56DE\u5408\u540E\u4E0D\u51FA\u73B0",
      effect: { questAggro: true }
    },
    // ═══ 经典功能卡（社区高频，数值见历史调整） ═══
    {
      id: "qianfuzhe",
      name: "\u6F5C\u4F0F\u8005",
      type: "\u529F\u80FD",
      quality: ["\u7D2B", "\u84DD"],
      archetype: "assassin",
      version: "2025-06-12",
      mode: "arena",
      stats: { ms: 30 },
      passive: "\u9690\u8EAB\u5EF6\u957F+30%\u79FB\u901F"
    },
    {
      id: "jinjibixian",
      name: "\u7D27\u6025\u907F\u9669",
      type: "\u529F\u80FD",
      quality: ["\u7D2B", "\u84DD"],
      archetype: "tank",
      version: "2025-06-12",
      mode: "arena",
      stats: {},
      passive: "40%\u51CF\u4F24",
      effect: { damageReduction: 40 }
    },
    {
      id: "jijingqiji",
      name: "\u7CBE\u6E5B\u6280\u827A",
      type: "\u529F\u80FD",
      quality: ["\u7D2B"],
      archetype: "marksman",
      version: "2025-06-12",
      mode: "arena",
      stats: { crit: 15 },
      passive: "\u66B4\u51FB\u63D0\u9AD8"
    },
    {
      id: "fanpuqizhen",
      name: "\u8FD4\u749E\u5F52\u771F",
      type: "\u529F\u80FD",
      quality: ["\u7D2B"],
      archetype: "mage",
      version: "2025-06-12",
      mode: "arena",
      stats: { mcrit: 60 },
      passive: "+60%\u6CD5\u66B4\u5165\u6CD5\u5E08\u6C60"
    },
    {
      id: "qiqukouke",
      name: "\u5D0E\u5C96\u5916\u58F3",
      type: "\u529F\u80FD",
      quality: ["\u81F3\u81FB"],
      archetype: "tank",
      version: "2025-06-12",
      mode: "arena",
      stats: {},
      passive: "\u53CD\u4F2420%\u7269\u9632",
      effect: { thorns: 20 }
    },
    {
      id: "nengliangdashi",
      name: "\u80FD\u91CF\u5927\u5E08",
      type: "\u529F\u80FD",
      quality: ["\u7D2B"],
      archetype: "utility",
      version: "2025-06-12",
      mode: "arena",
      stats: {},
      passive: "\u51D1\u9F50100%\u80FD\u91CF",
      effect: { energy: true }
    },
    {
      id: "quntihudun",
      name: "\u7FA4\u4F53\u62A4\u76FE",
      type: "\u529F\u80FD",
      quality: ["\u7D2B", "\u84DD"],
      archetype: "support",
      version: "2025-06-12",
      mode: "arena",
      stats: { shield: 80 },
      passive: "15m\u7FA4\u4F53\u62A4\u76FE"
    },
    {
      id: "jibu",
      name: "\u75BE\u6B65",
      type: "\u529F\u80FD",
      quality: ["\u7D2B"],
      archetype: "utility",
      version: "2025-06-12",
      mode: "arena",
      stats: { ms: 20 },
      passive: "15m\u52A0\u901F"
    },
    {
      id: "nuyi",
      name: "\u6012\u610F",
      type: "\u529F\u80FD",
      quality: ["\u7D2B"],
      archetype: "bruiser",
      version: "2025-06-12",
      mode: "arena",
      stats: { ap: 15 },
      passive: "15m\u589E\u76CA"
    },
    {
      id: "dianchixilie",
      name: "\u7535\u6C60\u7CFB\u5217(\u80FD\u91CF\u7535\u6C60)",
      type: "\u529F\u80FD",
      quality: ["\u7D2B", "\u84DD"],
      archetype: "mage",
      version: "2025-06-12",
      mode: "arena",
      stats: {},
      passive: "\u6BCF\u5757\u7535\u6C6020%\u6982\u7387\u8D85\u8F7D5s+30%\u589E\u4F24",
      effect: { battery: true }
    },
    {
      id: "shengjibobochong",
      name: "\u751F\u673A\u52C3\u52C3",
      type: "\u529F\u80FD",
      quality: ["\u7D2B", "\u84DD"],
      archetype: "tank",
      version: "2025-04-17",
      mode: "arena",
      stats: { regen: 15 },
      passive: "\u56FA\u5B9A\u56DE\u590D+\u5C11\u91CF\u767E\u5206\u6BD4"
    },
    {
      id: "jingangbuhuai",
      name: "\u91D1\u521A\u4E0D\u574F",
      type: "\u529F\u80FD",
      quality: ["\u7D2B", "\u84DD"],
      archetype: "tank",
      version: "2025-04-17",
      mode: "arena",
      stats: {},
      passive: "\u56FA\u5B9A-8%\u4F24\u5BB3",
      effect: { damageReduction: 8 }
    },
    {
      id: "weilidaijia",
      name: "\u5A01\u529B\u4EE3\u4EF7",
      type: "\u529F\u80FD",
      quality: ["\u7D2B"],
      archetype: "assassin",
      version: "2025-04-17",
      mode: "arena",
      stats: { dmgAmp: 20 },
      passive: "\u56FA\u5B9A+15%\u53D7\u4F24",
      effect: { glassCannon: true }
    },
    {
      id: "gongjifumo",
      name: "\u653B\u51FB\u9644\u9B54",
      type: "\u529F\u80FD",
      quality: ["\u7D2B", "\u84DD"],
      archetype: "utility",
      version: "2025-04-17",
      mode: "arena",
      stats: { dmgAmp: 10 },
      passive: "\u6309\u53CC\u653B\u8F83\u9AD8\u503C"
    },
    {
      id: "jianrenqiyuan",
      name: "\u575A\u97E7\u8D77\u6E90",
      type: "\u529F\u80FD",
      quality: ["\u7D2B"],
      archetype: "tank",
      version: "2026-02-26",
      mode: "arena",
      stats: { hp: 45 },
      passive: "\u6BCF\u56DE\u5408\u63D0\u5347\u751F\u547D\uFF0855\u219245\uFF09"
    },
    {
      id: "jiejieegao",
      name: "\u8282\u8282\u9AD8",
      type: "\u529F\u80FD",
      quality: ["\u7D2B"],
      archetype: "utility",
      version: "2026-02-26",
      mode: "arena",
      stats: {},
      passive: "\u6210\u957F\uFF0880\u219265\uFF09"
    },
    {
      id: "liangduantiao",
      name: "\u4E8C\u6BB5\u8DF3",
      type: "\u529F\u80FD",
      quality: ["\u84DD"],
      archetype: "utility",
      version: "2026-02-26",
      mode: "arena",
      stats: {},
      passive: "\u673A\u52A8"
    },
    {
      id: "jingquegedang",
      name: "\u7CBE\u786E\u683C\u6321",
      type: "\u529F\u80FD",
      quality: ["\u7D2B"],
      archetype: "tank",
      version: "2026-02-26",
      mode: "arena",
      stats: {},
      passive: "\u683C\u6321",
      effect: { block: true }
    },
    {
      id: "nuhuozhongshao",
      name: "\u6012\u706B\u4E2D\u70E7",
      type: "\u529F\u80FD",
      quality: ["\u7D2B"],
      archetype: "bruiser",
      version: "2026-02-26",
      mode: "arena",
      stats: { dmgAmp: 12 },
      passive: "\u589E\u4F24"
    },
    {
      id: "bulundwenyun",
      name: "\u4E0D\u7A33\u5B9A\u6655\u7729",
      type: "\u529F\u80FD",
      quality: ["\u81F3\u81FB"],
      archetype: "utility",
      version: "2026-02-26",
      mode: "arena",
      stats: {},
      passive: "1.5s\u6655\u7729/8s",
      effect: { stun: 1.5 }
    },
    {
      id: "lianhuofanying",
      name: "\u8FDE\u9501\u53CD\u5E94",
      type: "\u529F\u80FD",
      quality: ["\u81F3\u81FB"],
      archetype: "mage",
      version: "2026-04-29",
      mode: "arena",
      stats: {},
      passive: "\u89E6\u53D1\u95F4\u96941s\uFF08\u539F0.6s\uFF09",
      effect: { chainReact: true }
    },
    {
      id: "nengnainengda",
      name: "\u80FD\u5976\u80FD\u6253",
      type: "\u529F\u80FD",
      quality: ["\u7D2B"],
      archetype: "support",
      version: "2026-04-29",
      mode: "arena",
      stats: { heal: 32 },
      passive: "20%/32%/50%\u6CBB\u7597\u91CF\u8F6C\u771F\u4F24"
    },
    {
      id: "miaodedaba zhang",
      name: "\u54AA\u7684\u5927\u5DF4\u638C",
      type: "\u529F\u80FD",
      quality: ["\u7D2B"],
      archetype: "assassin",
      version: "2026-04-29",
      mode: "arena",
      stats: {},
      passive: "\u65A9\u67405+0.015\xD7\u989D\u5916\u6700\u5927\u751F\u547D",
      effect: { execute: 15 }
    },
    {
      id: "maomaoquan",
      name: "\u732B\u732B\u62F3",
      type: "\u529F\u80FD",
      quality: ["\u7D2B"],
      archetype: "bruiser",
      version: "2026-04-29",
      mode: "arena",
      stats: {},
      passive: "\u771F\u5B9E\u4F24\u5BB3 CD1s",
      effect: { trueDmg: true }
    },
    {
      id: "chongqihuixiang",
      name: "\u91CD\u542F\u56DE\u54CD",
      type: "\u529F\u80FD",
      quality: ["\u7D2B"],
      archetype: "utility",
      version: "2026-04-29",
      mode: "arena",
      stats: { cdr: 12 },
      passive: "\u9002\u914D\uFF1A\u86CB\u5C0F\u9EC4/\u5931\u5FC3\u718A/\u6781\u5149\u5973\u795E/\u523A\u732C\u7EF7\u7EF7/\u888B\u9F20\u561F\u5B9D/\u50F5\u5C38\u535A\u58EB/\u73AB\u7470\u9A91\u58EB/\u592A\u5976/\u6728\u897F\u6069/\u4E03\u5A03/\u5706\u5706\u5B50",
      effect: { cdReset: true },
      synergyHero: "\u9002\u914D\u82F1\u96C4\u89C1passive"
    },
    {
      id: "longzhongxiemu",
      name: "\u9686\u91CD\u8C22\u5E55",
      type: "\u529F\u80FD",
      quality: ["\u7D2B"],
      archetype: "assassin",
      version: "2026-04-29",
      mode: "arena",
      stats: {},
      passive: "\u8303\u56F4+100%",
      effect: { aoeFinish: true }
    }
  ];
  var SUMMONERS = [
    { id: "tiaobu", name: "\u8DF3\u6B65", cd: 30, effect: "\u4F4D\u79FB", tags: ["\u673A\u52A8"] },
    { id: "jixing", name: "\u75BE\u884C", cd: 20, effect: "30%\u79FB\u901F 6s", tags: ["\u673A\u52A8"] },
    { id: "zhiliao", name: "\u6CBB\u7597", cd: 40, effect: "\u56DE\u590D", tags: ["\u7EED\u822A"] },
    { id: "leifa", name: "\u96F7\u7F5A", cd: 35, effect: "\u4F24\u5BB3", tags: ["\u7206\u53D1"] },
    { id: "xuruo", name: "\u865A\u5F31", cd: 30, effect: "\u654C\u51CF\u4F24-60%/\u51CF\u901F50% 30s", tags: ["debuff"] },
    { id: "ganrao", name: "\u5E72\u6270", cd: 30, effect: "\u5E72\u6270", tags: ["\u63A7\u5236"] },
    { id: "hudun", name: "\u62A4\u76FE", cd: 40, effect: "\u62A4\u76FE", tags: ["\u751F\u5B58"] },
    { id: "wudi", name: "\u65E0\u654C", cd: 60, effect: "2.5s\u65E0\u654C", tags: ["\u751F\u5B58"] },
    { id: "jiekong", name: "\u89E3\u63A7", cd: 40, effect: "\u89E3\u9664\u63A7\u5236", tags: ["\u751F\u5B58"] }
  ];
  var cardById = Object.fromEntries(CARDS.map((c) => [c.id, c]));
  var cardByName = Object.fromEntries(CARDS.map((c) => [c.name, c]));
  function resolveCard(name) {
    if (!name) return null;
    if (cardByName[name]) return cardByName[name];
    return CARDS.find((c) => c.name.includes(name) || name.includes(c.name)) || null;
  }

  // algo/data/affinity.mjs
  var AFFINITY = {
    \u86CB\u5C0F\u7EA2: { scales: { ap: 1.3, hp: 0.6, as: 0.5 }, special: { \u7834\u5200\u5F0F: "\u5F3A\u5316\u666E\u653B\u6D41", need: ["pen", "crit"] }, prefer: ["\u593A\u9B42\u4E4B\u9570", "\u70ED\u7194\u94BB\u5934", "\u52A8\u80FD\u94C1\u81C2", "\u80BE\u4E0A\u817A\u7D20\u5047\u7259", "\u6B66\u672F\u4E13\u7CBE"] },
    \u86CB\u5C0F\u9EC4: { scales: { ap: 1.1, hp: 0.7, cdr: 0.6 }, special: { \u65CB\u98CE\u65A9: "\u7AD9\u64B8AOE", need: ["cdr", "hp"] }, prefer: ["\u5171\u9E23\u6218\u7532", "\u51B0\u5FC3\u6218\u7532", "\u91CD\u542F\u56DE\u54CD", "\u949B\u5408\u5939\u514B"] },
    \u6DD8\u6C14\u4E38\u5B50: { scales: { ap: 1, hp: 0.8 }, prefer: ["\u5171\u9E23\u6218\u7532", "\u5B89\u5168\u6C14\u56CA", "\u575A\u97E7\u8D77\u6E90"] },
    \u5143\u6C14\u4E38\u5B50: { scales: { ap: 1.4, crit: 0.8 }, special: { \u9E21\u817F\u5168\u5792\u6253: "\u5168\u6E38\u620F\u6700\u9AD8\u500D\u7387\u7EDD\u62DB", need: ["ap", "cdr"] }, prefer: ["\u593A\u9B42\u4E4B\u9570", "\u6B66\u672F\u4E13\u7CBE", "\u70ED\u7194\u94BB\u5934", "\u667A\u68B0\u6DA1\u8F6E"] },
    \u73AB\u7470\u9A91\u58EB: { scales: { ap: 1.2, as: 0.9, hp: 0.5 }, special: { \u73AB\u7470\u8FDE\u523A: "\u56DE\u884050%", need: ["as", "ls"] }, prefer: ["\u6298\u5C04\u68F1\u955C", "\u5171\u632F\u5207\u5272\u5668", "\u80BE\u4E0A\u817A\u7D20\u5047\u7259", "\u6C72\u53D6\u4E4B\u5203"] },
    \u5B81\u7EA2\u591C: { scales: { ap: 1.2, hp: 0.7 }, special: { \u5251\u9E23: "\u5F3A\u5316\u666E\u653B\u7CFB\u65701.3", \u5347\u9F99: "\u7A33\u5B9A\u51FB\u98DE", need: ["pen", "cdr"] }, prefer: ["\u52A8\u80FD\u94C1\u81C2", "\u593A\u9B42\u4E4B\u9570", "\u70ED\u7194\u94BB\u5934", "\u53CC\u91CD\u8FFD\u51FB"] },
    \u9B54\u9B3C\u86CB: { scales: { ap: 1.3, hp: 0.7, cdr: 0.5 }, special: { \u51B2\u950B: "\u53D7\u4F24-30%", \u8FC7\u80A9\u6454: "\u6295\u6280", need: ["pen", "ap"] }, prefer: ["\u70ED\u7194\u94BB\u5934", "\u593A\u9B42\u4E4B\u9570", "\u80BE\u4E0A\u817A\u7D20\u5047\u7259", "\u6B66\u672F\u4E13\u7CBE", "\u53CC\u91CD\u8FFD\u51FB"] },
    \u54B8\u9C7C\u86CB: { scales: { ap: 1.2, as: 0.8 }, special: { \u54B8\u9C7C\u4E09\u5200: "\u6700\u591A\u4E09\u5200", need: ["as", "crit"] }, prefer: ["\u6298\u5C04\u68F1\u955C", "\u5171\u632F\u5207\u5272\u5668", "\u8D85\u9891\u8FC7\u8F7D", "\u667A\u68B0\u6DA1\u8F6E"] },
    \u53CC\u9762\u6559\u5E08\u6797\u91CE: { scales: { ap: 1.25, sp: 0.6, as: 0.7, cdr: 0.5 }, special: { \u6A2A\u626B\u5168\u573A: "\u9AD8\u500D\u7387AOE", need: ["pen", "cdr"] }, prefer: ["\u70ED\u7194\u94BB\u5934", "\u65F6\u95F4\u538B\u7F29\u5668", "\u53CC\u91CD\u8FFD\u51FB", "\u52A8\u80FD\u94C1\u81C2"] },
    \u6668\u66E6\u9A91\u58EB\u857E\u5A1C: { scales: { ap: 1.1, hp: 0.8, heal: 0.6 }, special: { \u5723\u5149\u5E87\u4F51: "\u6CBB\u7597+\u7269\u653B\u53CC\u4FEE", need: ["cdr", "hp"] }, prefer: ["\u6025\u6551\u7BB1", "\u5171\u9E23\u6218\u7532", "\u88C5\u7532\u5171\u632F", "\u949B\u5408\u5939\u514B"] },
    \u5C0F\u706B\u82D7\u71C3\u71C3: { scales: { sp: 1.3, hp: 0.4 }, special: { \u7206\u71C3: "+5%\u76EE\u6807\u6700\u5927\u751F\u547D", need: ["cdr", "mpen"] }, prefer: ["\u8D85\u8F7D\u7194\u7089", "\u8109\u51B2\u5149\u7403", "\u7535\u78C1\u70AE", "\u8FD4\u749E\u5F52\u771F", "\u6298\u8DC3\u529B\u573A"] },
    \u5200\u76FE\u72D7: { scales: { ap: 1, hp: 1, def: 0.8 }, special: { \u770B\u7834: "\u683C\u6321\u53CD\u51FB\u94FE", need: ["hp", "def"] }, prefer: ["\u949B\u5408\u5939\u514B", "\u5171\u9E23\u6218\u7532", "\u51B0\u5FC3\u6218\u7532", "\u53CD\u5F39\u9A6C\u7532", "\u6297\u9707\u5916\u9AA8\u9ABC"] },
    \u86CB\u5C0F\u84DD: { scales: { sp: 1.35 }, special: { \u6D1E\u5BDF: "\u88AB\u52A8\u6CD5\u7A7F10%+1.5%/\u7EA7", need: ["mpen", "mcrit"] }, prefer: ["\u8109\u51B2\u53D1\u5C04\u5668", "\u7535\u78C1\u70AE", "\u8D85\u8F7D\u7194\u7089", "\u8109\u51B2\u5149\u7403", "\u9B54\u6CD5\u4E13\u7CBE"] },
    \u6E38\u6E38\u767D\u67F3\u4ED9: { scales: { sp: 1.2 }, special: { \u7F1A\u7075: "\u63A7\u5236", need: ["cdr"] }, prefer: ["\u8D85\u8F7D\u7194\u7089", "\u964D\u6E29\u6597\u7BF7", "\u589E\u5E45\u529B\u573A\u62AB\u98CE"] },
    \u96F7\u9706\u592A\u5976: { scales: { sp: 1.2, cdr: 0.7 }, special: { \u9B45\u529B\u96F7\u4E91: "\u6301\u7EED\u70AE\u53F0", need: ["cdr", "mpen"] }, prefer: ["\u8D85\u8F7D\u7194\u7089", "\u8109\u51B2\u53D1\u5C04\u5668", "\u65F6\u95F4\u538B\u7F29\u5668", "\u589E\u5E45\u529B\u573A\u62AB\u98CE"] },
    \u753B\u4E2D\u5C11\u5973\u683C\u857E: { scales: { sp: 1.3 }, special: { \u73CD\u73E0\u5370\u8BB0: "\u6EE1\u5C42\u7206\u53D1140%", need: ["cdr", "mpen"] }, prefer: ["\u8D85\u8F7D\u7194\u7089", "\u8109\u51B2\u5149\u7403", "\u79BB\u5B50\u5149\u5203", "\u9B54\u6CD5\u4E13\u7CBE"] },
    \u4E3D\u8299\u5361: { scales: { sp: 1.3, as: 0.4 }, special: { \u5965\u80FD\u5370\u8BB0: "+35%\u79FB\u901F", need: ["mpen", "cdr"] }, prefer: ["\u8D85\u8F7D\u7194\u7089", "\u79BB\u5B50\u5149\u5203", "\u7535\u78C1\u70AE", "\u8109\u51B2\u5149\u7403"] },
    \u6781\u5149\u5973\u795E\u5178\u4F0A: { scales: { sp: 1.25 }, special: { \u6781\u5730\u98CE\u96EA: "\u8303\u56F4\u51CF\u901F", \u6781\u5149\u7206\u53D1: "1.5\u7CFB\u6570", need: ["mpen", "cdr"] }, prefer: ["\u8D85\u8F7D\u7194\u7089", "\u8109\u51B2\u53D1\u5C04\u5668", "\u589E\u5E45\u529B\u573A\u62AB\u98CE", "\u65F6\u95F4\u538B\u7F29\u5668"] },
    \u4ED3\u9F20\u7C73\u4ED4: { scales: { sp: 1.15, ms: 0.7 }, special: { \u843D\u7B14\u751F\u82B1: "20m\u6D88\u8017", need: ["mpen"] }, prefer: ["\u8D85\u8F7D\u7194\u7089", "\u964D\u6E29\u6597\u7BF7", "\u52A8\u80FD\u9632\u62A4", "\u6298\u8DC3\u529B\u573A"] },
    \u523A\u732C\u7EF7\u7EF7: { scales: { sp: 1.1, mls: 0.8 }, special: { \u5316\u8EAB\u5E7D\u7075: "\u6CD5\u5438", need: ["mpen", "cdr"] }, prefer: ["\u4F20\u611F\u63A5\u6536\u5668", "\u8D85\u8F7D\u7194\u7089", "\u589E\u5E45\u529B\u573A\u62AB\u98CE"] },
    \u9976\u820C\u8BD7\u4EBA: { scales: { sp: 1.1, hp: 0.9 }, special: { \u8BF4\u5531\u9886\u57DF: "\u534A\u8089\u6CD5\u6838", need: ["cdr", "hp"] }, prefer: ["\u5171\u9E23\u6218\u7532", "\u8D85\u8F7D\u7194\u7089", "\u949B\u5408\u5939\u514B", "\u9976\u820C\u65F6\u523B", "\u88C5\u7532\u5171\u632F"] },
    \u5C0F\u592A\u9633\u8475\u8475: { scales: { ap: 0.6, sp: 1.1 }, special: { \u70BD\u7130\u5149\u675F: "\u53CC\u4FEE", need: ["mpen", "range"] }, prefer: ["\u8D85\u8F7D\u7194\u7089", "\u8109\u51B2\u53D1\u5C04\u5668", "\u53CC\u53D1\u9F50\u5C04", "\u964D\u6E29\u6597\u7BF7"] },
    \u529D\u5B66\u5C0F\u5B50: { scales: { ap: 1.25, pen: 0.8 }, special: { \u5FAA\u5E8F\u6E10\u8FDB: "\u88AB\u52A8\u7269\u7A7F\u6210\u957F", need: ["pen", "crit"] }, prefer: ["\u788E\u661F\u5341\u5B57\u5F13", "\u8D85\u80FD\u5F39\u5F13", "\u730E\u7A7A\u98DE\u5200", "\u730E\u5F71\u5F3A\u5F29", "\u53CC\u53D1\u9F50\u5C04"] },
    DongDong\u7F8A: { scales: { ap: 1.2, as: 0.7 }, special: { DongDong\u5F39\u5E55: "\u538B\u5236", need: ["as", "crit"] }, prefer: ["\u6298\u5C04\u68F1\u955C", "\u8D85\u80FD\u5F39\u5F13", "\u5171\u632F\u5207\u5272\u5668", "\u53CC\u53D1\u9F50\u5C04"] },
    \u7476\u5149\u661F\u661F\u9A6C: { scales: { ap: 0.8, sp: 1.1, as: 0.7 }, special: { \u5929\u9A6C\u964D\u4E34: "\u6210\u957F\u578B", need: ["mpen", "as"] }, prefer: ["\u8D85\u8F7D\u7194\u7089", "\u79BB\u5B50\u5149\u5203", "\u53CC\u53D1\u9F50\u5C04", "\u8109\u51B2\u53D1\u5C04\u5668"] },
    \u4ED9\u4EBA\u638C\u4E18\u4E18: { scales: { ap: 1.2, as: 0.8 }, special: { \u5206\u6563\u9556: "20m AOE", \u5FEB\u901F\u6295\u63B7: "25m", need: ["pen", "as"] }, prefer: ["\u788E\u661F\u5341\u5B57\u5F13", "\u8D85\u80FD\u5F39\u5F13", "\u6298\u5C04\u68F1\u955C", "\u730E\u7A7A\u98DE\u5200"] },
    \u86CB\u5C0F\u7C89: { scales: { ap: 1.25, as: 0.7 }, special: { \u98D3\u98CE\u4E4B\u529B: "\u666E\u653B\u5F3A\u5316", need: ["as", "crit"] }, prefer: ["\u8D85\u80FD\u5F39\u5F13", "\u6298\u5C04\u68F1\u955C", "\u5171\u632F\u5207\u5272\u5668", "\u53CC\u53D1\u9F50\u5C04"] },
    \u7206\u7834\u5E08\u82CF: { scales: { ap: 1.15, sp: 0.9 }, special: { \u7EC8\u6781\u7206\u7834: "\u7206\u53D1", need: ["pen", "cdr"] }, prefer: ["\u788E\u661F\u5341\u5B57\u5F13", "\u70ED\u7194\u94BB\u5934", "\u8D85\u8F7D\u7194\u7089"] },
    \u5927\u796D\u53F8\u6728\u897F\u6069: { scales: { sp: 0.9, hp: 1.3, def: 0.9 }, special: { \u6B7B\u8005\u65B0\u751F: "\u590D\u6D3B", \u7EF7\u5E26\u53D1\u5C04: "\u62C9\u4EBA", need: ["hp", "cdr"] }, prefer: ["\u5171\u9E23\u6218\u7532", "\u949B\u5408\u5939\u514B", "\u6781\u5DE8\u5316", "\u88C5\u7532\u5171\u632F", "\u9B54\u80FD\u62A4\u76FE", "\u9632\u62A4\u9762\u7EB1"] },
    \u5706\u5706\u5B50: { scales: { sp: 1, hp: 1.3 }, special: { \u7CEF\u7CEF\u6572\u51FB: "+3%\u6700\u5927\u751F\u547D\u4F24\u5BB3", need: ["hp", "cdr"] }, prefer: ["\u80FD\u91CF\u8F6C\u5316\u4EEA", "\u5171\u9E23\u6218\u7532", "\u5B89\u5168\u6C14\u56CA", "\u6781\u5DE8\u5316", "\u88C5\u7532\u5171\u632F"] },
    \u50F5\u5C38\u535A\u58EB: { scales: { hp: 1.35, sp: 0.7 }, special: { \u6F5C\u80FD\u7206\u53D1: "\u5DF2\u635F\u751F\u547D\u56DE\u8840", \u50F5\u5C38\u56E0\u5B50: "+\u81EA\u8EAB5%\u6700\u5927\u751F\u547D", need: ["hp"] }, prefer: ["\u5171\u9E23\u6218\u7532", "\u949B\u5408\u5939\u514B", "\u6781\u5DE8\u5316", "\u53CD\u5F39\u9A6C\u7532", "\u7834\u58F3\u9524"] },
    \u72F8\u732B\u5927\u529B: { scales: { hp: 1.2, def: 0.8 }, special: { \u5B89\u5168\u5E3D: "15%\u6700\u5927\u751F\u547D\u62A4\u76FE", \u7D27\u6025\u51FA\u51FB: "\u51FB\u98DE", need: ["hp", "cdr"] }, prefer: ["\u5171\u9E23\u6218\u7532", "\u88C5\u7532\u5171\u632F", "\u949B\u5408\u5939\u514B", "\u51B0\u5FC3\u6218\u7532"] },
    \u5931\u5FC3\u718A: { scales: { sp: 1.05, hp: 1.25 }, special: { \u7D22\u8981\u62E5\u62B1: "+1.25%\u6700\u5927\u751F\u547D", \u5931\u5FC3\u54ED\u6CE3: "+0.2%\u6700\u5927\u751F\u547D", need: ["hp", "cdr"] }, prefer: ["\u80FD\u91CF\u8F6C\u5316\u4EEA", "\u5171\u9E23\u6218\u7532", "\u6781\u5DE8\u5316", "\u5723\u6811\u5E87\u4F51", "\u4E0D\u70E7\u5FC3"] },
    \u888B\u9F20\u561F\u5B9D: { scales: { ap: 1.1, hp: 1 }, special: { \u62F3\u80DC\u65F6\u523B: "12s\u589E\u76CA", need: ["cdr", "hp"] }, prefer: ["\u5171\u9E23\u6218\u7532", "\u70ED\u7194\u94BB\u5934", "\u91CD\u542F\u56DE\u54CD", "\u949B\u5408\u5939\u514B"] },
    \u51B7\u9762\u5343\u91D1\u7AF9\u6708: { scales: { ap: 1.4, crit: 0.9, as: 0.6 }, special: { \u98D2\u6C93\u6D41\u661F: "\u84C4\u529B\u62A4\u76FE", \u5434\u94A9\u96EA\u660E: "\u6210\u957F12", need: ["pen", "crit"] }, prefer: ["\u8DC3\u8FC1\u5315\u9996", "\u70ED\u7194\u94BB\u5934", "\u667A\u68B0\u6DA1\u8F6E", "\u6298\u8DC3\u529B\u573A", "\u76F8\u4F4D\u51B2\u523A", "\u5DE8\u4EBA\u730E\u624B"] },
    \u4E27\u5FC3\u62A4\u58EB\u6D77\u745F: { scales: { ap: 1.2, sp: 0.6 }, special: { \u4EAB\u7528\u75DB\u82E6: "\u8840\u8FF9\u79FB\u901F50%+\u6D41\u8840\u56DE\u590D", \u75DB\u695A\u6CE8\u5C04: "3\u5C42\u5F15\u7206", need: ["cdr", "ls"] }, prefer: ["\u8DC3\u8FC1\u5315\u9996", "\u6C72\u53D6\u4E4B\u5203", "\u730E\u7A7A\u98DE\u5200", "\u76F8\u4F4D\u51B2\u523A"] },
    \u86CB\u5C0F\u9ED1: { scales: { ap: 1.45, crit: 0.9 }, special: { \u5927\u54B8\u9C7C\u62CD\u51FB: "40+155%\u7269\u653B", \u9690\u8EAB: "\u5207\u5165", need: ["crit", "pen"] }, prefer: ["\u8DC3\u8FC1\u5315\u9996", "\u667A\u68B0\u6DA1\u8F6E", "\u788E\u661F\u5341\u5B57\u5F13", "\u6F5C\u4F0F\u8005", "\u6298\u8DC3\u529B\u573A", "\u5DE8\u4EBA\u730E\u624B"] },
    \u86CB\u5C0F\u7EFF: { scales: { sp: 1, heal: 1, hp: 0.6 }, special: { \u9644\u8EAB: "\u53CC\u653B+25/\u56DE\u8840", need: ["cdr", "heal"] }, prefer: ["\u6025\u6551\u7BB1", "\u6CBB\u6108\u56DE\u54CD", "\u6CBB\u7597\u77E9\u9635", "\u9632\u62A4\u9762\u7EB1", "\u9B54\u80FD\u62A4\u76FE", "\u4ED4\u4ED4\u718A\u7684\u793C\u7269"] },
    \u4ED4\u4ED4\u718A: { scales: { hp: 1, heal: 0.9 }, special: { \u7231\u7684\u62B1\u62B1: "\u9632\u5FA1", \u60CA\u559C\u793C\u7269: "\u4E09\u8272\u589E\u76CA", need: ["hp", "cdr"] }, prefer: ["\u5171\u9E23\u6218\u7532", "\u88C5\u7532\u5171\u632F", "\u4ED4\u4ED4\u718A\u7684\u793C\u7269", "\u6CBB\u7597\u77E9\u9635", "\u7FA4\u4F53\u62A4\u76FE"] },
    \u5C0F\u8C61\u54C6\u54C6: { scales: { sp: 0.8, heal: 0.8 }, special: { \u6D6E\u7A7A\u6CE1\u6CE1: "\u8F6F\u63A7", need: ["cdr"] }, prefer: ["\u6025\u6551\u7BB1", "\u6CBB\u6108\u56DE\u54CD", "\u589E\u5E45\u529B\u573A\u62AB\u98CE", "\u7FA4\u4F53\u62A4\u76FE"] },
    \u53E4\u98CE\u5C0F\u751F\u6C6A\u4F26: { scales: { sp: 0.9, as: 0.6 }, special: { \u91D1\u732A\u8D50\u798F: "\u62A4\u76FE", \u4E00\u63B7\u5343\u91D1: "\u91D1\u5E01", need: ["cdr", "gold"] }, prefer: ["\u8D44\u4EA7\u5927\u4EA8", "\u8D22\u6E90\u6EDA\u6EDA", "\u6025\u6551\u7BB1", "\u9632\u62A4\u9762\u7EB1"] },
    \u9ED1\u62F3\u74E6\u683C\u7EB3: { scales: { hp: 1.3, ap: 1.1 }, special: { \u94A2\u94C1\u610F\u5FD7: "\u989D\u5916\u751F\u547D\u2194\u7269\u653B\u8F6C\u5316", need: ["hp"] }, prefer: ["\u5171\u9E23\u6218\u7532", "\u6781\u5DE8\u5316", "\u949B\u5408\u5939\u514B", "\u80FD\u91CF\u8F6C\u5316\u4EEA", "\u70ED\u7194\u94BB\u5934"] },
    \u541E\u661F\u8005: { scales: { hp: 1.2, ap: 1.1, sp: 0.8 }, prefer: ["\u5171\u9E23\u6218\u7532", "\u6781\u5DE8\u5316"] }
  };
  var CLASS_NEEDS = {
    \u6218\u58EB: { damage: 1, physical: 0.9, durability: 0.7, mobility: 0.5, cooldown: 0.5, sustain: 0.6, cc: 0.4 },
    \u6CD5\u5E08: { damage: 1, magic: 0.95, durability: 0.5, mobility: 0.4, cooldown: 0.7, sustain: 0.35, cc: 0.5 },
    \u5C04\u624B: { damage: 1, physical: 0.9, durability: 0.55, mobility: 0.5, cooldown: 0.5, sustain: 0.4, cc: 0.35 },
    \u5766\u514B: { damage: 0.55, durability: 1.15, mobility: 0.5, cooldown: 0.55, sustain: 0.9, cc: 0.75 },
    \u523A\u5BA2: { damage: 1.1, physical: 0.95, durability: 0.4, mobility: 0.95, cooldown: 0.65, sustain: 0.3, cc: 0.45 },
    \u8F85\u52A9: { damage: 0.45, durability: 0.8, mobility: 0.6, cooldown: 0.75, sustain: 1.05, cc: 0.7 },
    \u7279\u6B8A: { damage: 0.8, durability: 0.8 }
  };
  var CARD_ATTR_TO_NEED = {
    ap: ["damage", "physical"],
    sp: ["damage", "magic"],
    hp: ["durability", "sustain"],
    ad: ["durability"],
    rd: ["durability"],
    as: ["damage", "physical"],
    cdr: ["cooldown", "damage"],
    pen: ["damage", "physical"],
    mpen: ["damage", "magic"],
    crit: ["damage", "physical"],
    mcrit: ["damage", "magic"],
    ls: ["sustain"],
    mls: ["sustain"],
    heal: ["sustain"],
    shield: ["durability"],
    regen: ["sustain"],
    gold: ["economy"],
    ms: ["mobility"],
    def: ["durability"],
    dmgAmp: ["damage"]
  };

  // algo/state.mjs
  var DEFAULT_STATE = {
    mode: "arena",
    // arena | brawl | mad（疯狂超燃）
    round: 1,
    // 竞技场选卡回合 1..10+
    timeSec: 0,
    // 对局已进行秒数
    level: 1,
    // 疯狂超燃等级
    gold: 0,
    // 大乱斗金币 / 竞技场金币
    hpPct: 100,
    // 自身生命百分比
    alliesHpPct: [100],
    // 队友生命百分比
    hero: null,
    // 我方英雄名
    allies: [],
    // 队友英雄名
    enemies: [],
    // 敌方英雄名
    owned: [],
    // 已持有卡牌名
    offers: [],
    // 当前可选卡牌名
    kills: 0,
    deaths: 0,
    assists: 0,
    myUltReady: true,
    mySkills: {},
    // 技能冷却（秒），{} = 未知
    enemyUltReady: {},
    // 敌方绝招是否可用
    zonePhase: 0,
    // 竞技场缩圈阶段 0=外圈 1=中圈 2=最后安全区
    objectives: { talismanSpawnSec: null, barrelCharged: false, boxMonsterUp: false },
    // 神符/炮车/宝箱怪
    towers: { myT1: true, myT2: true, enemyT1: true, enemyT2: true, enemyBaseHP: 100 },
    // brawl
    minionWaveSec: 0,
    buffActive: { damage: 0, def: 0, speed: 0 },
    // 神符增益剩余秒
    economyPressure: 0,
    // 0-1，落后经济程度
    EloBand: "peak"
    // low | mid | high | peak（用于职业习惯权重）
  };
  function makeState(patch = {}) {
    const s = { ...DEFAULT_STATE, ...patch };
    s.alliesHpPct = [...patch.alliesHpPct || DEFAULT_STATE.alliesHpPct];
    s.owned = [...patch.owned || []];
    s.offers = [...patch.offers || []];
    s.enemies = [...patch.enemies || []];
    s.allies = [...patch.allies || []];
    return s;
  }
  function derive(state) {
    const d = {};
    d.round = state.round;
    d.phase = state.mode === "arena" ? state.round <= 2 ? "prep" : state.round <= 5 ? "early" : state.round <= 8 ? "mid" : "late" : state.timeSec < 120 ? "laning" : state.timeSec < 360 ? "mid" : "late";
    d.levelFactor = 1 + (state.level - 1) * 0.12;
    d.hpRatio = state.hpPct / 100;
    d.minAllyHp = Math.min(...state.alliesHpPct);
    d.behindHp = state.alliesHpPct.filter((x) => x < 50).length;
    d.kdDiff = state.kills - state.deaths;
    d.snowball = d.kdDiff >= 3 ? 1 : d.kdDiff <= -3 ? -1 : 0;
    d.zoneUrgency = state.mode === "arena" ? state.zonePhase / 2 : 0;
    return d;
  }

  // algo/data/generated.mjs
  var MINED_HERO_STATS = [{ "name": "\u86CB\u5C0F\u84DD", "mentions": 2381, "weighted": 111009.4, "videos": 150, "senti": { "\u5F3A": 12495, "\u5F31": 340, "\u524A": 1338, "Buff": 4791 }, "tiers": [{ "weight": 176 }], "classGuess": [{ "cls": "\u6CD5\u5E08", "weight": 1613 }, { "cls": "\u523A\u5BA2", "weight": 906 }, { "cls": "\u5C04\u624B", "weight": 874 }, { "cls": "\u8F85\u52A9", "weight": 759 }, { "cls": "\u8089\u76FE", "weight": 624 }, { "cls": "\u5766\u514B", "weight": 445 }] }, { "name": "\u86CB\u5C0F\u9ED1", "mentions": 2308, "weighted": 108245.9, "videos": 168, "senti": { "\u5F3A": 14398, "\u5F31": 201, "\u524A": 2741, "Buff": 2531 }, "tiers": [{ "weight": 126 }], "classGuess": [{ "cls": "\u523A\u5BA2", "weight": 1410 }, { "cls": "\u8F85\u52A9", "weight": 805 }, { "cls": "\u5C04\u624B", "weight": 665 }, { "cls": "\u8089\u76FE", "weight": 404 }, { "cls": "\u5766\u514B", "weight": 384 }, { "cls": "\u6218\u58EB", "weight": 342 }, { "cls": "\u6CD5\u5E08", "weight": 268 }] }, { "name": "\u9B54\u9B3C\u86CB", "mentions": 1591, "weighted": 76375.6, "videos": 141, "senti": { "\u5F3A": 8364, "\u5F31": 472, "\u524A": 425, "Buff": 3093 }, "tiers": [{ "weight": 838 }], "classGuess": [{ "cls": "\u8089\u76FE", "weight": 869 }, { "cls": "\u5766\u514B", "weight": 791 }, { "cls": "\u5C04\u624B", "weight": 569 }, { "cls": "\u8F85\u52A9", "weight": 439 }, { "cls": "\u523A\u5BA2", "weight": 264 }, { "cls": "\u6CD5\u5E08", "weight": 243 }, { "cls": "\u6218\u58EB", "weight": 111 }] }, { "name": "\u86CB\u5C0F\u7C89", "mentions": 1308, "weighted": 59839.1, "videos": 125, "senti": { "\u5F3A": 9219, "\u5F31": 340, "\u524A": 839, "Buff": 2811 }, "tiers": [], "classGuess": [{ "cls": "\u5C04\u624B", "weight": 1238 }, { "cls": "\u8F85\u52A9", "weight": 350 }, { "cls": "\u523A\u5BA2", "weight": 332 }, { "cls": "\u8089\u76FE", "weight": 250 }, { "cls": "\u5766\u514B", "weight": 250 }, { "cls": "\u6CD5\u5E08", "weight": 125 }, { "cls": "\u6218\u58EB", "weight": 39 }] }, { "name": "\u86CB\u5C0F\u9EC4", "mentions": 1105, "weighted": 59787.1, "videos": 131, "senti": { "\u5F3A": 6869, "\u5F31": 466, "\u524A": 814, "Buff": 2823 }, "tiers": [], "classGuess": [{ "cls": "\u8F85\u52A9", "weight": 547 }, { "cls": "\u5C04\u624B", "weight": 322 }, { "cls": "\u6218\u58EB", "weight": 319 }, { "cls": "\u8089\u76FE", "weight": 288 }, { "cls": "\u5766\u514B", "weight": 212 }, { "cls": "\u6CD5\u5E08", "weight": 69 }, { "cls": "\u523A\u5BA2", "weight": 21 }] }, { "name": "\u86CB\u5C0F\u7EFF", "mentions": 1139, "weighted": 58952.8, "videos": 118, "senti": { "\u5F3A": 10643, "\u5F31": 440, "\u524A": 2040, "Buff": 2125 }, "tiers": [{ "weight": 198 }], "classGuess": [{ "cls": "\u8F85\u52A9", "weight": 1667 }, { "cls": "\u5C04\u624B", "weight": 616 }, { "cls": "\u5766\u514B", "weight": 281 }, { "cls": "\u8089\u76FE", "weight": 254 }, { "cls": "\u6CD5\u5E08", "weight": 156 }, { "cls": "\u523A\u5BA2", "weight": 131 }, { "cls": "\u6218\u58EB", "weight": 114 }] }, { "name": "\u9976\u820C\u8BD7\u4EBA", "mentions": 724, "weighted": 41538.3, "videos": 94, "senti": { "\u5F3A": 7621, "\u5F31": 440, "\u524A": 986, "Buff": 2082 }, "tiers": [], "classGuess": [{ "cls": "\u8F85\u52A9", "weight": 473 }, { "cls": "\u5C04\u624B", "weight": 470 }, { "cls": "\u6CD5\u5E08", "weight": 453 }, { "cls": "\u8089\u76FE", "weight": 103 }, { "cls": "\u5766\u514B", "weight": 62 }] }, { "name": "\u9ED1\u62F3\u74E6\u683C\u7EB3", "mentions": 650, "weighted": 39915.6, "videos": 75, "senti": { "\u5F3A": 6211, "\u5F31": 396, "\u524A": 1829, "Buff": 791 }, "tiers": [], "classGuess": [{ "cls": "\u6218\u58EB", "weight": 889 }, { "cls": "\u5C04\u624B", "weight": 723 }, { "cls": "\u6CD5\u5E08", "weight": 205 }, { "cls": "\u8089\u76FE", "weight": 117 }] }, { "name": "\u86CB\u5C0F\u7EA2", "mentions": 831, "weighted": 36160.9, "videos": 134, "senti": { "\u5F3A": 5984, "\u5F31": 264, "\u524A": 950, "Buff": 1414 }, "tiers": [{ "weight": 7 }], "classGuess": [{ "cls": "\u5C04\u624B", "weight": 563 }, { "cls": "\u6CD5\u5E08", "weight": 516 }, { "cls": "\u8F85\u52A9", "weight": 467 }, { "cls": "\u6218\u58EB", "weight": 463 }, { "cls": "\u8089\u76FE", "weight": 42 }, { "cls": "\u523A\u5BA2", "weight": 7 }] }, { "name": "\u5931\u5FC3\u718A", "mentions": 544, "weighted": 26166.5, "videos": 85, "senti": { "\u5F3A": 2539, "\u5F31": 338, "\u524A": 518, "Buff": 2081 }, "tiers": [{ "weight": 854 }], "classGuess": [{ "cls": "\u8F85\u52A9", "weight": 1090 }, { "cls": "\u5C04\u624B", "weight": 256 }, { "cls": "\u6218\u58EB", "weight": 32 }, { "cls": "\u523A\u5BA2", "weight": 22 }, { "cls": "\u5766\u514B", "weight": 19 }, { "cls": "\u8089\u76FE", "weight": 15 }, { "cls": "\u6CD5\u5766", "weight": 14 }, { "cls": "\u6CD5\u5E08", "weight": 7 }] }, { "name": "\u50F5\u5C38\u535A\u58EB", "mentions": 320, "weighted": 21689.4, "videos": 56, "senti": { "\u5F3A": 2775, "\u5F31": 416, "\u524A": 604, "Buff": 1393 }, "tiers": [{ "weight": 125 }], "classGuess": [{ "cls": "\u5766\u514B", "weight": 195 }, { "cls": "\u8F85\u52A9", "weight": 89 }, { "cls": "\u8089\u76FE", "weight": 85 }, { "cls": "\u5C04\u624B", "weight": 85 }] }, { "name": "\u96F7\u9706\u592A\u5976", "mentions": 257, "weighted": 16173.4, "videos": 46, "senti": { "\u5F3A": 3050, "\u5F31": 86, "\u524A": 174, "Buff": 510 }, "tiers": [], "classGuess": [{ "cls": "\u5766\u514B", "weight": 192 }, { "cls": "\u6CD5\u5E08", "weight": 172 }, { "cls": "\u8089\u76FE", "weight": 94 }, { "cls": "\u6CD5\u5766", "weight": 15 }, { "cls": "\u5C04\u624B", "weight": 9 }] }, { "name": "\u4ED4\u4ED4\u718A", "mentions": 334, "weighted": 14932.2, "videos": 87, "senti": { "\u5F3A": 2089, "\u5F31": 168, "\u524A": 280, "Buff": 588 }, "tiers": [{ "weight": 283 }], "classGuess": [{ "cls": "\u5C04\u624B", "weight": 392 }, { "cls": "\u8F85\u52A9", "weight": 289 }, { "cls": "\u6CD5\u5E08", "weight": 138 }, { "cls": "\u5766\u514B", "weight": 99 }, { "cls": "\u8089\u76FE", "weight": 26 }] }, { "name": "\u51B7\u9762\u5343\u91D1\u7AF9\u6708", "mentions": 149, "weighted": 8775.3, "videos": 65, "senti": { "\u5F3A": 1715, "\u5F31": 136, "\u524A": 400, "Buff": 195 }, "tiers": [], "classGuess": [{ "cls": "\u523A\u5BA2", "weight": 296 }, { "cls": "\u5C04\u624B", "weight": 246 }, { "cls": "\u6CD5\u5E08", "weight": 170 }] }, { "name": "\u5927\u796D\u53F8\u6728\u897F\u6069", "mentions": 132, "weighted": 8253.6, "videos": 35, "senti": { "\u5F3A": 1578, "\u5F31": 167, "\u524A": 726, "Buff": 167 }, "tiers": [], "classGuess": [{ "cls": "\u8089\u76FE", "weight": 449 }, { "cls": "\u5766\u514B", "weight": 12 }, { "cls": "\u5C04\u624B", "weight": 7 }] }, { "name": "\u5B81\u7EA2\u591C", "mentions": 133, "weighted": 7872.4, "videos": 42, "senti": { "\u5F3A": 2348, "\u5F31": 167, "\u524A": 198, "Buff": 1014 }, "tiers": [{ "weight": 17 }], "classGuess": [{ "cls": "\u8089\u76FE", "weight": 167 }, { "cls": "\u5C04\u624B", "weight": 85 }, { "cls": "\u6CD5\u5E08", "weight": 36 }, { "cls": "\u6218\u58EB", "weight": 31 }, { "cls": "\u523A\u5BA2", "weight": 30 }, { "cls": "\u8F85\u52A9", "weight": 19 }] }, { "name": "\u53E4\u98CE\u5C0F\u751F\u6C6A\u4F26", "mentions": 80, "weighted": 6265.1, "videos": 16, "senti": { "\u5F3A": 885, "\u5F31": 0, "\u524A": 0, "Buff": 0 }, "tiers": [], "classGuess": [{ "cls": "\u8F85\u52A9", "weight": 270 }, { "cls": "\u6CD5\u5E08", "weight": 24 }] }, { "name": "\u53CC\u9762\u6559\u5E08\u6797\u91CE", "mentions": 70, "weighted": 4680.2, "videos": 22, "senti": { "\u5F3A": 918, "\u5F31": 0, "\u524A": 45, "Buff": 28 }, "tiers": [{ "weight": 182 }], "classGuess": [{ "cls": "\u5C04\u624B", "weight": 195 }] }, { "name": "\u73AB\u7470\u9A91\u58EB", "mentions": 68, "weighted": 4139.2, "videos": 36, "senti": { "\u5F3A": 363, "\u5F31": 175, "\u524A": 195, "Buff": 0 }, "tiers": [], "classGuess": [{ "cls": "\u6CD5\u5E08", "weight": 110 }, { "cls": "\u523A\u5BA2", "weight": 31 }, { "cls": "\u5C04\u624B", "weight": 7 }] }, { "name": "\u6E38\u6E38\u767D\u67F3\u4ED9", "mentions": 61, "weighted": 3808.2, "videos": 19, "senti": { "\u5F3A": 850, "\u5F31": 0, "\u524A": 7, "Buff": 0 }, "tiers": [], "classGuess": [{ "cls": "\u6CD5\u5E08", "weight": 196 }, { "cls": "\u8F85\u52A9", "weight": 20 }] }, { "name": "\u72F8\u732B\u5927\u529B", "mentions": 55, "weighted": 3409.5, "videos": 21, "senti": { "\u5F3A": 220, "\u5F31": 0, "\u524A": 0, "Buff": 125 }, "tiers": [], "classGuess": [{ "cls": "\u8F85\u52A9", "weight": 108 }] }, { "name": "\u4ED9\u4EBA\u638C\u4E18\u4E18", "mentions": 53, "weighted": 3335.6, "videos": 23, "senti": { "\u5F3A": 118, "\u5F31": 0, "\u524A": 83, "Buff": 266 }, "tiers": [], "classGuess": [{ "cls": "\u523A\u5BA2", "weight": 7 }] }, { "name": "\u4E27\u5FC3\u62A4\u58EB\u6D77\u745F", "mentions": 31, "weighted": 2631.7, "videos": 13, "senti": { "\u5F3A": 920, "\u5F31": 0, "\u524A": 169, "Buff": 413 }, "tiers": [], "classGuess": [] }, { "name": "\u5C0F\u592A\u9633\u8475\u8475", "mentions": 56, "weighted": 2536.9, "videos": 27, "senti": { "\u5F3A": 232, "\u5F31": 86, "\u524A": 0, "Buff": 0 }, "tiers": [], "classGuess": [{ "cls": "\u5C04\u624B", "weight": 178 }, { "cls": "\u5766\u514B", "weight": 125 }, { "cls": "\u6218\u58EB", "weight": 7 }] }, { "name": "\u5143\u6C14\u4E38\u5B50", "mentions": 44, "weighted": 2307, "videos": 19, "senti": { "\u5F3A": 168, "\u5F31": 0, "\u524A": 0, "Buff": 25 }, "tiers": [{ "weight": 84 }], "classGuess": [{ "cls": "\u6218\u58EB", "weight": 84 }, { "cls": "\u6CD5\u5E08", "weight": 50 }] }, { "name": "\u529D\u5B66\u5C0F\u5B50", "mentions": 53, "weighted": 1915.3, "videos": 33, "senti": { "\u5F3A": 140, "\u5F31": 0, "\u524A": 0, "Buff": 82 }, "tiers": [{ "weight": 85 }], "classGuess": [{ "cls": "\u5C04\u624B", "weight": 382 }] }, { "name": "\u6DD8\u6C14\u4E38\u5B50", "mentions": 54, "weighted": 1882.7, "videos": 29, "senti": { "\u5F3A": 68, "\u5F31": 0, "\u524A": 84, "Buff": 0 }, "tiers": [], "classGuess": [{ "cls": "\u523A\u5BA2", "weight": 31 }, { "cls": "\u6218\u58EB", "weight": 10 }] }, { "name": "\u753B\u4E2D\u5C11\u5973\u683C\u857E", "mentions": 31, "weighted": 1879.3, "videos": 19, "senti": { "\u5F3A": 988, "\u5F31": 0, "\u524A": 127, "Buff": 431 }, "tiers": [], "classGuess": [{ "cls": "\u6CD5\u5E08", "weight": 221 }, { "cls": "\u6218\u58EB", "weight": 113 }, { "cls": "\u523A\u5BA2", "weight": 26 }] }, { "name": "\u54B8\u9C7C\u86CB", "mentions": 45, "weighted": 1854.3, "videos": 16, "senti": { "\u5F3A": 112, "\u5F31": 0, "\u524A": 21, "Buff": 0 }, "tiers": [], "classGuess": [] }, { "name": "\u523A\u732C\u7EF7\u7EF7", "mentions": 38, "weighted": 1524.9, "videos": 21, "senti": { "\u5F3A": 137, "\u5F31": 0, "\u524A": 72, "Buff": 195 }, "tiers": [], "classGuess": [{ "cls": "\u5C04\u624B", "weight": 7 }] }, { "name": "\u5C0F\u8C61\u54C6\u54C6", "mentions": 35, "weighted": 1340.3, "videos": 20, "senti": { "\u5F3A": 243, "\u5F31": 100, "\u524A": 23, "Buff": 0 }, "tiers": [], "classGuess": [{ "cls": "\u8F85\u52A9", "weight": 154 }] }, { "name": "\u7206\u7834\u5E08\u82CF", "mentions": 31, "weighted": 1060.4, "videos": 27, "senti": { "\u5F3A": 127, "\u5F31": 50, "\u524A": 0, "Buff": 0 }, "tiers": [{ "weight": 33 }], "classGuess": [{ "cls": "\u8F85\u52A9", "weight": 128 }, { "cls": "\u5C04\u624B", "weight": 33 }] }, { "name": "\u5200\u76FE\u72D7", "mentions": 17, "weighted": 986.7, "videos": 14, "senti": { "\u5F3A": 254, "\u5F31": 88, "\u524A": 28, "Buff": 0 }, "tiers": [], "classGuess": [{ "cls": "\u6218\u58EB", "weight": 166 }] }, { "name": "\u888B\u9F20\u561F\u5B9D", "mentions": 18, "weighted": 967.6, "videos": 16, "senti": { "\u5F3A": 137, "\u5F31": 0, "\u524A": 23, "Buff": 134 }, "tiers": [], "classGuess": [] }, { "name": "\u6781\u5149\u5973\u795E\u5178\u4F0A", "mentions": 14, "weighted": 830.5, "videos": 8, "senti": { "\u5F3A": 0, "\u5F31": 0, "\u524A": 0, "Buff": 0 }, "tiers": [], "classGuess": [] }, { "name": "\u4E3D\u8299\u5361", "mentions": 13, "weighted": 723.9, "videos": 10, "senti": { "\u5F3A": 207, "\u5F31": 23, "\u524A": 0, "Buff": 125 }, "tiers": [], "classGuess": [{ "cls": "\u6CD5\u5E08", "weight": 112 }] }, { "name": "DongDong\u7F8A", "mentions": 7, "weighted": 721.6, "videos": 7, "senti": { "\u5F3A": 228, "\u5F31": 0, "\u524A": 0, "Buff": 177 }, "tiers": [], "classGuess": [{ "cls": "\u5C04\u624B", "weight": 177 }, { "cls": "\u523A\u5BA2", "weight": 51 }] }, { "name": "\u5706\u5706\u5B50", "mentions": 11, "weighted": 607.1, "videos": 10, "senti": { "\u5F3A": 77, "\u5F31": 0, "\u524A": 0, "Buff": 181 }, "tiers": [], "classGuess": [{ "cls": "\u6CD5\u5766", "weight": 116 }, { "cls": "\u5766\u514B", "weight": 38 }] }, { "name": "\u6668\u66E6\u9A91\u58EB\u857E\u5A1C", "mentions": 9, "weighted": 593.7, "videos": 7, "senti": { "\u5F3A": 685, "\u5F31": 0, "\u524A": 0, "Buff": 0 }, "tiers": [], "classGuess": [] }, { "name": "\u541E\u661F\u8005", "mentions": 5, "weighted": 445.9, "videos": 5, "senti": { "\u5F3A": 446, "\u5F31": 0, "\u524A": 0, "Buff": 0 }, "tiers": [], "classGuess": [{ "cls": "\u5766\u514B", "weight": 31 }] }, { "name": "\u4ED3\u9F20\u7C73\u4ED4", "mentions": 16, "weighted": 412.2, "videos": 9, "senti": { "\u5F3A": 0, "\u5F31": 0, "\u524A": 0, "Buff": 0 }, "tiers": [], "classGuess": [{ "cls": "\u6CD5\u5E08", "weight": 53 }, { "cls": "\u5C04\u624B", "weight": 7 }] }, { "name": "\u5C0F\u706B\u82D7\u71C3\u71C3", "mentions": 4, "weighted": 327.1, "videos": 4, "senti": { "\u5F3A": 0, "\u5F31": 0, "\u524A": 0, "Buff": 0 }, "tiers": [], "classGuess": [] }, { "name": "\u7476\u5149\u661F\u661F\u9A6C", "mentions": 5, "weighted": 246, "videos": 5, "senti": { "\u5F3A": 0, "\u5F31": 0, "\u524A": 0, "Buff": 0 }, "tiers": [], "classGuess": [] }];
  var MINED_CARD_STATS = [{ "name": "\u751F\u673A\u52C3\u52C3", "mentions": 161, "weighted": 1223, "videos": 50, "values": { "regen_pct": { "mean": 5, "n": 2, "samples": [{ "val": 2, "src": "danmaku", "bvid": "BV19r421b7NN", "ctx": "\u751F\u673A\u52C3\u52C3\u4E5F\u5206\u9AD8\u4F4E\u4E00\u7EA7\u3002\u6700\u4F4E\u7EA7\u53EA\u80FD\u56DE\u590D2%\u3002\u6700\u9AD8\u7EA7\u7684\u5C31\u80FD\u56DE\u590D8%\u3002" }, { "val": 8, "src": "danmaku", "bvid": "BV19r421b7NN", "ctx": "\u751F\u673A\u52C3\u52C3\u4E5F\u5206\u9AD8\u4F4E\u4E00\u7EA7\u3002\u6700\u4F4E\u7EA7\u53EA\u80FD\u56DE\u590D2%\u3002\u6700\u9AD8\u7EA7\u7684\u5C31\u80FD\u56DE\u590D8%\u3002" }] } } }, { "name": "\u91D1\u521A\u4E0D\u574F", "mentions": 50, "weighted": 346.7, "videos": 24, "values": {} }, { "name": "\u62A4\u58F3\u5FC3\u8863", "mentions": 26, "weighted": 334.4, "videos": 13, "values": { "ap_flat": { "mean": 20, "n": 2, "samples": [{ "val": 20, "src": "ocr", "bvid": "BV1RFSUBnETq", "ctx": "\u62A4\u58F3\u5FC3\u8863\u63AA\u7A7A\u98DE\u5200\n\u9B54\u9B3C\u86CB\u7269\u653B+20,\uFF0C\u51B7\u7F29\u751F\u547D+250\uFF0C\u51B7\u5374\u7F16\u51CF\u7269\u653B+20\uFF0C\u7269\u7A7F+25\uFF0C\n+109%\uFF0C\u7269\u7A7F+30%+15%\uFF0C\u6700\u5927\u751F\u547D\u503C\u51B7\u7F29+" }, { "val": 20, "src": "ocr", "bvid": "BV1RFSUBnETq", "ctx": "\u62A4\u58F3\u5FC3\u8863\u63AA\u7A7A\u98DE\u5200\n\u9B54\u9B3C\u86CB\u7269\u653B+20,\uFF0C\u51B7\u7F29\u751F\u547D+250\uFF0C\u51B7\u5374\u7F16\u51CF\u7269\u653B+20\uFF0C\u7269\u7A7F+25\uFF0C\n+109%\uFF0C\u7269\u7A7F+30%+15%\uFF0C\u6700\u5927\u751F\u547D\u503C\u51B7\u7F29+" }] }, "hp_flat": { "mean": 225, "n": 2, "samples": [{ "val": 250, "src": "ocr", "bvid": "BV1RFSUBnETq", "ctx": "\u62A4\u58F3\u5FC3\u8863\u63AA\u7A7A\u98DE\u5200\n\u9B54\u9B3C\u86CB\u7269\u653B+20,\uFF0C\u51B7\u7F29\u751F\u547D+250\uFF0C\u51B7\u5374\u7F16\u51CF\u7269\u653B+20\uFF0C\u7269\u7A7F+25\uFF0C\n+109%\uFF0C\u7269\u7A7F+30%+15%\uFF0C\u6700\u5927\u751F\u547D\u503C\u51B7\u7F29+" }, { "val": 200, "src": "ocr", "bvid": "BV1RFSUBnETq", "ctx": "\u62A4\u58F3\u5FC3\u8863\u63AA\u7A7A\u98DE\u5200\n\u9B54\u9B3C\u86CB\u7269\u653B+20,\uFF0C\u51B7\u7F29\u751F\u547D+250\uFF0C\u51B7\u5374\u7F16\u51CF\u7269\u653B+20\uFF0C\u7269\u7A7F+25\uFF0C\n+109%\uFF0C\u7269\u7A7F+30%+15%\uFF0C\u6700\u5927\u751F\u547D\u503C\u51B7\u7F29+" }] }, "pen_flat": { "mean": 25, "n": 1, "samples": [{ "val": 25, "src": "ocr", "bvid": "BV1RFSUBnETq", "ctx": "\u62A4\u58F3\u5FC3\u8863\u63AA\u7A7A\u98DE\u5200\n\u9B54\u9B3C\u86CB\u7269\u653B+20,\uFF0C\u51B7\u7F29\u751F\u547D+250\uFF0C\u51B7\u5374\u7F16\u51CF\u7269\u653B+20\uFF0C\u7269\u7A7F+25\uFF0C\n+109%\uFF0C\u7269\u7A7F+30%+15%\uFF0C\u6700\u5927\u751F\u547D\u503C\u51B7\u7F29+" }] }, "pen_pct": { "mean": 30, "n": 1, "samples": [{ "val": 30, "src": "ocr", "bvid": "BV1RFSUBnETq", "ctx": "\u62A4\u58F3\u5FC3\u8863\u63AA\u7A7A\u98DE\u5200\n\u9B54\u9B3C\u86CB\u7269\u653B+20,\uFF0C\u51B7\u7F29\u751F\u547D+250\uFF0C\u51B7\u5374\u7F16\u51CF\u7269\u653B+20\uFF0C\u7269\u7A7F+25\uFF0C\n+109%\uFF0C\u7269\u7A7F+30%+15%\uFF0C\u6700\u5927\u751F\u547D\u503C\u51B7\u7F29+" }] }, "cdr_pct": { "mean": 10, "n": 1, "samples": [{ "val": 10, "src": "ocr", "bvid": "BV1RFSUBnETq", "ctx": "\u62A4\u58F3\u5FC3\u8863\u63AA\u7A7A\u98DE\u5200\n\u9B54\u9B3C\u86CB\u7269\u653B+20,\uFF0C\u51B7\u7F29\u751F\u547D+250\uFF0C\u51B7\u5374\u7F16\u51CF\u7269\u653B+20\uFF0C\u7269\u7A7F+25\uFF0C\n+109%\uFF0C\u7269\u7A7F+30%+15%\uFF0C\u6700\u5927\u751F\u547D\u503C\u51B7\u7F29+" }] } } }, { "name": "\u5A01\u529B\u4EE3\u4EF7", "mentions": 42, "weighted": 329.2, "videos": 24, "values": {} }, { "name": "\u795E\u7B26\u6536\u96C6\u8005", "mentions": 83, "weighted": 290.8, "videos": 13, "values": { "cdr_flat": { "mean": 60, "n": 2, "samples": [{ "val": 60, "src": "comment", "bvid": "BV1tk8c6tEvC", "ctx": "\u795E\u7B26\u6536\u96C6\u8005\u201D \u54C1\u8D28:\u7D2B\u6216\u81F3\u81FB \u8FBE\u6210\u6761\u4EF6:\u5355\u5C40\u5185\u7D2F\u8BA1\u83B7\u5F9712\u6B21\u795E\u7B26\u589E\u76CA \u5361\u724C\u6548\u679C:\u66FF\u4EE3\u4F60\u7684\u8D85\u71C3\u6280\u4E3A\u8D85\u795E\u7B26\u6536\u96C6\u8005 \u51B7\u537460\u79D2\uFF0C\u4F7F\u7528\u540E\u53EF\u968F\u673A\u83B7\u5F973" }, { "val": 60, "src": "comment", "bvid": "BV1tk8c6tEvC", "ctx": "\u795E\u7B26\u6536\u96C6\u8005 \u51B7\u537460\u79D2\uFF0C\u4F7F\u7528\u540E\u53EF\u968F\u673A\u83B7\u5F973\uFF5E4\u4E2A\u795E\u7B26\u6548\u679C \u81F3\u81FB\u5361\u724C\u60C5\u51B5\u4E0B3~4\u4E2A \u7D2B\u8272\u5361\u724C\u60C5\u51B5\u4E0B2~3\u4E2A" }] } } }, { "name": "\u6F5C\u4F0F\u8005", "mentions": 34, "weighted": 287.4, "videos": 22, "values": {} }, { "name": "\u575A\u97E7\u8D77\u6E90", "mentions": 33, "weighted": 280.3, "videos": 16, "values": {} }, { "name": "\u8D85\u80FD\u5F39\u5F13", "mentions": 35, "weighted": 254.9, "videos": 19, "values": {} }, { "name": "\u8FDE\u9501\u53CD\u5E94", "mentions": 23, "weighted": 220.3, "videos": 10, "values": { "regen_pct": { "mean": 8, "n": 1, "samples": [{ "val": 8, "src": "ocr", "bvid": "BV14HZNYjER8", "ctx": "\u8FDE\u9501\u53CD\u5E94\u9AD8\u9EA6\u51EF\u6B4C\u5F8B\u52A8\u8FBE\u4EBA\n\u4F60\u7684\u666E\u653B\u547D\u4E2D\u654C\u65B9\u89D2\u51FB\u6740\u654C\u65B9\u89D2\u8272\u65F6\u56DE\u590D\u6BCF\u6B21\u8DF3\u8DC3\u540E\u83B7\u5F973\u79D2\u52A0\n\u8272\u65F6\u4F1A\u4F7F\u4F60\u7684\u6240\u6709\u628020%\u6700\u5927\u751F\u547D\u503C\uFF0C\u52A9\u901F\u6548\u679C\uFF0C\u79FB\u901F\u63D0\u9AD8\n" }] } } }, { "name": "\u91CD\u542F\u56DE\u54CD", "mentions": 23, "weighted": 170, "videos": 12, "values": {} }, { "name": "\u7535\u78C1\u70AE", "mentions": 12, "weighted": 133.1, "videos": 7, "values": {} }, { "name": "\u75BE\u6B65", "mentions": 16, "weighted": 127.2, "videos": 5, "values": {} }, { "name": "\u80FD\u91CF\u8F6C\u5316\u4EEA", "mentions": 10, "weighted": 108.8, "videos": 8, "values": {} }, { "name": "\u7834\u58F3\u9524", "mentions": 10, "weighted": 108.2, "videos": 6, "values": {} }, { "name": "\u6697\u9ED1\u6212\u6307", "mentions": 10, "weighted": 90.9, "videos": 6, "values": {} }, { "name": "\u4F20\u611F\u63A5\u6536\u5668", "mentions": 8, "weighted": 83.3, "videos": 8, "values": {} }, { "name": "\u78BE\u538B\u8005\u624B\u7532", "mentions": 9, "weighted": 80.8, "videos": 4, "values": {} }, { "name": "\u80FD\u5976\u80FD\u6253", "mentions": 9, "weighted": 80, "videos": 6, "values": {} }, { "name": "\u52A8\u80FD\u94C1\u81C2", "mentions": 9, "weighted": 79.8, "videos": 6, "values": {} }, { "name": "\u964D\u6E29\u6597\u7BF7", "mentions": 10, "weighted": 79.6, "videos": 6, "values": {} }, { "name": "\u51B0\u5FC3\u6218\u7532", "mentions": 10, "weighted": 77.9, "videos": 4, "values": { "crit_flat": { "mean": 1, "n": 1, "samples": [{ "val": 1, "src": "danmaku", "bvid": "BV1seW5zfEBD", "ctx": "\u51B0\u5FC3\u6218\u7532\uFF0C\u6280\u80FD3\u70B9\u4F24\u5BB3\uFF0C\u751A\u81F3\u66B4\u51FB1\u70B9" }] } } }, { "name": "\u7CBE\u6E5B\u6280\u827A", "mentions": 9, "weighted": 73.8, "videos": 6, "values": {} }, { "name": "\u4E8C\u6BB5\u8DF3", "mentions": 10, "weighted": 72.4, "videos": 7, "values": {} }, { "name": "\u5B89\u5168\u6C14\u56CA", "mentions": 11, "weighted": 72, "videos": 6, "values": {} }, { "name": "\u964D\u7EF4\u6253\u51FB", "mentions": 12, "weighted": 71.1, "videos": 5, "values": {} }, { "name": "\u730E\u5F71\u5F3A\u5F29", "mentions": 9, "weighted": 65.5, "videos": 8, "values": {} }, { "name": "\u8109\u51B2\u53D1\u5C04\u5668", "mentions": 2, "weighted": 63.2, "videos": 1, "values": {} }, { "name": "\u653B\u51FB\u9644\u9B54", "mentions": 8, "weighted": 61.6, "videos": 6, "values": {} }, { "name": "\u6025\u6551\u7BB1", "mentions": 2, "weighted": 59.1, "videos": 1, "values": {} }, { "name": "\u53CD\u5F39\u9A6C\u7532", "mentions": 7, "weighted": 57, "videos": 6, "values": {} }, { "name": "\u8FD4\u749E\u5F52\u771F", "mentions": 4, "weighted": 55.4, "videos": 2, "values": {} }, { "name": "\u732B\u732B\u62F3", "mentions": 8, "weighted": 50.3, "videos": 5, "values": {} }, { "name": "\u6C72\u53D6\u4E4B\u5203", "mentions": 10, "weighted": 47.5, "videos": 8, "values": {} }, { "name": "\u5E26\u523A\u5C16\u58F3", "mentions": 5, "weighted": 44.5, "videos": 5, "values": {} }, { "name": "\u52A8\u80FD\u5FAA\u73AF", "mentions": 4, "weighted": 42.3, "videos": 3, "values": {} }, { "name": "\u6781\u5DE8\u5316", "mentions": 6, "weighted": 38.6, "videos": 4, "values": {} }, { "name": "\u8DC3\u8FC1\u5315\u9996", "mentions": 3, "weighted": 37.1, "videos": 3, "values": {} }, { "name": "\u6012\u610F", "mentions": 6, "weighted": 30.4, "videos": 4, "values": {} }, { "name": "\u4E0D\u7A33\u5B9A\u6655\u7729", "mentions": 2, "weighted": 27.6, "videos": 2, "values": {} }, { "name": "\u6447\u6446\u6B65", "mentions": 2, "weighted": 27.6, "videos": 2, "values": {} }, { "name": "\u8282\u8282\u9AD8", "mentions": 3, "weighted": 23.6, "videos": 2, "values": {} }, { "name": "\u54AA\u7684\u5927\u5DF4\u638C", "mentions": 7, "weighted": 23.3, "videos": 1, "values": {} }, { "name": "\u730E\u7A7A\u98DE\u5200", "mentions": 3, "weighted": 23.2, "videos": 3, "values": {} }, { "name": "\u80FD\u91CF\u5927\u5E08", "mentions": 4, "weighted": 22.5, "videos": 3, "values": {} }, { "name": "\u5DE8\u4EBA\u730E\u624B", "mentions": 4, "weighted": 22.5, "videos": 2, "values": {} }, { "name": "\u8D85\u8F7D\u7194\u7089", "mentions": 3, "weighted": 21.5, "videos": 2, "values": {} }, { "name": "\u5F00\u76F2\u76D2", "mentions": 4, "weighted": 19.8, "videos": 2, "values": {} }, { "name": "\u788E\u661F\u5341\u5B57\u5F13", "mentions": 3, "weighted": 18, "videos": 3, "values": {} }, { "name": "\u95EA\u8EAB\u6B65", "mentions": 3, "weighted": 17.4, "videos": 3, "values": {} }, { "name": "\u5236\u88C1\u6307\u73AF", "mentions": 4, "weighted": 17.2, "videos": 1, "values": {} }, { "name": "\u8D85\u5B89\u5168\u6C14\u56CA", "mentions": 3, "weighted": 15.4, "videos": 3, "values": {} }, { "name": "\u4E0D\u70E7\u5FC3", "mentions": 2, "weighted": 14, "videos": 2, "values": {} }, { "name": "\u63AA\u7A7A\u98DE\u5200", "mentions": 1, "weighted": 12.1, "videos": 1, "values": { "ap_flat": { "mean": 20, "n": 2, "samples": [{ "val": 20, "src": "ocr", "bvid": "BV1RFSUBnETq", "ctx": "\u63AA\u7A7A\u98DE\u5200\n\u9B54\u9B3C\u86CB\u7269\u653B+20,\uFF0C\u51B7\u7F29\u751F\u547D+250\uFF0C\u51B7\u5374\u7F16\u51CF\u7269\u653B+20\uFF0C\u7269\u7A7F+25\uFF0C\n+109%\uFF0C\u7269\u7A7F+30%+15%\uFF0C\u6700\u5927\u751F\u547D\u503C\u51B7\u7F29+10%\uFF0C" }, { "val": 20, "src": "ocr", "bvid": "BV1RFSUBnETq", "ctx": "\u63AA\u7A7A\u98DE\u5200\n\u9B54\u9B3C\u86CB\u7269\u653B+20,\uFF0C\u51B7\u7F29\u751F\u547D+250\uFF0C\u51B7\u5374\u7F16\u51CF\u7269\u653B+20\uFF0C\u7269\u7A7F+25\uFF0C\n+109%\uFF0C\u7269\u7A7F+30%+15%\uFF0C\u6700\u5927\u751F\u547D\u503C\u51B7\u7F29+10%\uFF0C" }] }, "hp_flat": { "mean": 225, "n": 2, "samples": [{ "val": 250, "src": "ocr", "bvid": "BV1RFSUBnETq", "ctx": "\u63AA\u7A7A\u98DE\u5200\n\u9B54\u9B3C\u86CB\u7269\u653B+20,\uFF0C\u51B7\u7F29\u751F\u547D+250\uFF0C\u51B7\u5374\u7F16\u51CF\u7269\u653B+20\uFF0C\u7269\u7A7F+25\uFF0C\n+109%\uFF0C\u7269\u7A7F+30%+15%\uFF0C\u6700\u5927\u751F\u547D\u503C\u51B7\u7F29+10%\uFF0C" }, { "val": 200, "src": "ocr", "bvid": "BV1RFSUBnETq", "ctx": "\u63AA\u7A7A\u98DE\u5200\n\u9B54\u9B3C\u86CB\u7269\u653B+20,\uFF0C\u51B7\u7F29\u751F\u547D+250\uFF0C\u51B7\u5374\u7F16\u51CF\u7269\u653B+20\uFF0C\u7269\u7A7F+25\uFF0C\n+109%\uFF0C\u7269\u7A7F+30%+15%\uFF0C\u6700\u5927\u751F\u547D\u503C\u51B7\u7F29+10%\uFF0C" }] }, "pen_flat": { "mean": 25, "n": 1, "samples": [{ "val": 25, "src": "ocr", "bvid": "BV1RFSUBnETq", "ctx": "\u63AA\u7A7A\u98DE\u5200\n\u9B54\u9B3C\u86CB\u7269\u653B+20,\uFF0C\u51B7\u7F29\u751F\u547D+250\uFF0C\u51B7\u5374\u7F16\u51CF\u7269\u653B+20\uFF0C\u7269\u7A7F+25\uFF0C\n+109%\uFF0C\u7269\u7A7F+30%+15%\uFF0C\u6700\u5927\u751F\u547D\u503C\u51B7\u7F29+10%\uFF0C" }] }, "pen_pct": { "mean": 30, "n": 1, "samples": [{ "val": 30, "src": "ocr", "bvid": "BV1RFSUBnETq", "ctx": "\u63AA\u7A7A\u98DE\u5200\n\u9B54\u9B3C\u86CB\u7269\u653B+20,\uFF0C\u51B7\u7F29\u751F\u547D+250\uFF0C\u51B7\u5374\u7F16\u51CF\u7269\u653B+20\uFF0C\u7269\u7A7F+25\uFF0C\n+109%\uFF0C\u7269\u7A7F+30%+15%\uFF0C\u6700\u5927\u751F\u547D\u503C\u51B7\u7F29+10%\uFF0C" }] }, "cdr_pct": { "mean": 10, "n": 1, "samples": [{ "val": 10, "src": "ocr", "bvid": "BV1RFSUBnETq", "ctx": "\u63AA\u7A7A\u98DE\u5200\n\u9B54\u9B3C\u86CB\u7269\u653B+20,\uFF0C\u51B7\u7F29\u751F\u547D+250\uFF0C\u51B7\u5374\u7F16\u51CF\u7269\u653B+20\uFF0C\u7269\u7A7F+25\uFF0C\n+109%\uFF0C\u7269\u7A7F+30%+15%\uFF0C\u6700\u5927\u751F\u547D\u503C\u51B7\u7F29+10%\uFF0C" }] }, "ad_flat": { "mean": 20, "n": 1, "samples": [{ "val": 20, "src": "ocr", "bvid": "BV1RFSUBnETq", "ctx": "\u63AA\u7A7A\u98DE\u5200\n\u9B54\u9B3C\u86CB\u7269\u653B+20,\uFF0C\u51B7\u7F29\u751F\u547D+250\uFF0C\u51B7\u5374\u7F16\u51CF\u7269\u653B+20\uFF0C\u7269\u7A7F+25\uFF0C\n+109%\uFF0C\u7269\u7A7F+30%+15%\uFF0C\u6700\u5927\u751F\u547D\u503C\u51B7\u7F29+10%\uFF0C" }] } } }, { "name": "\u6D3B\u529B\u536B\u8863", "mentions": 1, "weighted": 12, "videos": 1, "values": {} }, { "name": "\u5D0E\u5C96\u5916\u58F3", "mentions": 1, "weighted": 12, "videos": 1, "values": {} }, { "name": "\u6012\u706B\u4E2D\u70E7", "mentions": 1, "weighted": 12, "videos": 1, "values": { "ap_flat": { "mean": 200, "n": 1, "samples": [{ "val": 200, "src": "danmaku", "bvid": "BV1aMNUe8E9T", "ctx": "\u6012\u706B\u4E2D\u70E7300\u7269\u653B200\u6CD5\u653B" }] } } }, { "name": "\u8D22\u6E90\u6EDA\u6EDA", "mentions": 2, "weighted": 9.3, "videos": 2, "values": {} }, { "name": "\u7099\u70ED\u957F\u888D", "mentions": 3, "weighted": 8.7, "videos": 2, "values": {} }, { "name": "\u62A4\u4F53\u80CC\u5FC3", "mentions": 4, "weighted": 8.5, "videos": 4, "values": {} }, { "name": "\u552F\u6211\u72EC\u5C0A", "mentions": 1, "weighted": 7.7, "videos": 1, "values": {} }, { "name": "\u949B\u5408\u5939\u514B", "mentions": 1, "weighted": 7.7, "videos": 1, "values": {} }, { "name": "\u516B\u65B9\u6765\u8D22", "mentions": 1, "weighted": 7.7, "videos": 1, "values": {} }, { "name": "\u6D6A\u4ED4\u8E22\u7403", "mentions": 1, "weighted": 6.9, "videos": 1, "values": {} }, { "name": "\u9686\u91CD\u8C22\u5E55", "mentions": 2, "weighted": 6.1, "videos": 2, "values": {} }, { "name": "\u7AEF\u5348\u5B89\u5EB7", "mentions": 1, "weighted": 3.6, "videos": 1, "values": {} }, { "name": "\u667A\u68B0\u6DA1\u8F6E", "mentions": 1, "weighted": 3.5, "videos": 1, "values": {} }, { "name": "\u4E0D\u8D25\u4F20\u5947", "mentions": 1, "weighted": 3.5, "videos": 1, "values": {} }, { "name": "\u6076\u6709\u6076\u62A5", "mentions": 1, "weighted": 3.5, "videos": 1, "values": {} }, { "name": "\u53CC\u91CD\u8FFD\u51FB", "mentions": 1, "weighted": 3.3, "videos": 1, "values": {} }, { "name": "\u7D27\u6025\u907F\u9669", "mentions": 1, "weighted": 3.3, "videos": 1, "values": {} }, { "name": "\u79BB\u5B50\u5149\u5203", "mentions": 1, "weighted": 3.3, "videos": 1, "values": {} }, { "name": "\u8D85\u8F7D\u5149\u70AE", "mentions": 1, "weighted": 3.3, "videos": 1, "values": {} }, { "name": "\u7CBE\u786E\u683C\u6321", "mentions": 1, "weighted": 1.3, "videos": 1, "values": {} }, { "name": "\u64BC\u5730\u91CD\u65A7", "mentions": 1, "weighted": 1, "videos": 1, "values": {} }];
  var MINED_HERO_CARD = [{ "hero": "\u86CB\u5C0F\u84DD", "cards": [{ "card": "\u7535\u78C1\u70AE", "weight": 282.5 }, { "card": "\u62A4\u58F3\u5FC3\u8863", "weight": 244.1 }, { "card": "\u8FD4\u749E\u5F52\u771F", "weight": 236.5 }, { "card": "\u751F\u673A\u52C3\u52C3", "weight": 201.3 }, { "card": "\u4E8C\u6BB5\u8DF3", "weight": 78.7 }, { "card": "\u964D\u7EF4\u6253\u51FB", "weight": 76.1 }, { "card": "\u80FD\u91CF\u8F6C\u5316\u4EEA", "weight": 60 }, { "card": "\u8D85\u80FD\u5F39\u5F13", "weight": 48.5 }, { "card": "\u6F5C\u4F0F\u8005", "weight": 48.3 }, { "card": "\u52A8\u80FD\u94C1\u81C2", "weight": 36.4 }, { "card": "\u91CD\u542F\u56DE\u54CD", "weight": 26.6 }, { "card": "\u4F20\u611F\u63A5\u6536\u5668", "weight": 25.4 }, { "card": "\u575A\u97E7\u8D77\u6E90", "weight": 24.3 }, { "card": "\u53CD\u5F39\u9A6C\u7532", "weight": 24 }, { "card": "\u8282\u8282\u9AD8", "weight": 19.2 }, { "card": "\u91D1\u521A\u4E0D\u574F", "weight": 17.9 }, { "card": "\u5A01\u529B\u4EE3\u4EF7", "weight": 17.3 }, { "card": "\u75BE\u6B65", "weight": 17.1 }, { "card": "\u6C72\u53D6\u4E4B\u5203", "weight": 12.1 }, { "card": "\u8D85\u8F7D\u7194\u7089", "weight": 12 }] }, { "hero": "\u86CB\u5C0F\u9ED1", "cards": [{ "card": "\u62A4\u58F3\u5FC3\u8863", "weight": 178.8 }, { "card": "\u751F\u673A\u52C3\u52C3", "weight": 112.1 }, { "card": "\u8D85\u80FD\u5F39\u5F13", "weight": 72.2 }, { "card": "\u52A8\u80FD\u94C1\u81C2", "weight": 41.6 }, { "card": "\u6F5C\u4F0F\u8005", "weight": 24.7 }, { "card": "\u7535\u78C1\u70AE", "weight": 20 }, { "card": "\u575A\u97E7\u8D77\u6E90", "weight": 19.9 }, { "card": "\u5A01\u529B\u4EE3\u4EF7", "weight": 19.5 }, { "card": "\u6697\u9ED1\u6212\u6307", "weight": 19.2 }, { "card": "\u80FD\u5976\u80FD\u6253", "weight": 15.6 }, { "card": "\u552F\u6211\u72EC\u5C0A", "weight": 7.7 }, { "card": "\u795E\u7B26\u6536\u96C6\u8005", "weight": 7.7 }, { "card": "\u6C72\u53D6\u4E4B\u5203", "weight": 3 }, { "card": "\u91D1\u521A\u4E0D\u574F", "weight": 2.8 }] }, { "hero": "\u9ED1\u62F3\u74E6\u683C\u7EB3", "cards": [{ "card": "\u751F\u673A\u52C3\u52C3", "weight": 262.7 }, { "card": "\u91D1\u521A\u4E0D\u574F", "weight": 93.7 }, { "card": "\u7834\u58F3\u9524", "weight": 93.7 }, { "card": "\u6697\u9ED1\u6212\u6307", "weight": 81.5 }, { "card": "\u62A4\u58F3\u5FC3\u8863", "weight": 78 }, { "card": "\u6F5C\u4F0F\u8005", "weight": 66.3 }, { "card": "\u6447\u6446\u6B65", "weight": 46.8 }, { "card": "\u730E\u5F71\u5F3A\u5F29", "weight": 46.8 }, { "card": "\u51B0\u5FC3\u6218\u7532", "weight": 46.8 }, { "card": "\u7CBE\u6E5B\u6280\u827A", "weight": 20.4 }, { "card": "\u5B89\u5168\u6C14\u56CA", "weight": 12 }, { "card": "\u795E\u7B26\u6536\u96C6\u8005", "weight": 11.6 }, { "card": "\u5A01\u529B\u4EE3\u4EF7", "weight": 1 }] }, { "hero": "\u9B54\u9B3C\u86CB", "cards": [{ "card": "\u62A4\u58F3\u5FC3\u8863", "weight": 125.5 }, { "card": "\u751F\u673A\u52C3\u52C3", "weight": 97.9 }, { "card": "\u8D85\u80FD\u5F39\u5F13", "weight": 46.8 }, { "card": "\u53CD\u5F39\u9A6C\u7532", "weight": 24 }, { "card": "\u795E\u7B26\u6536\u96C6\u8005", "weight": 22.2 }, { "card": "\u63AA\u7A7A\u98DE\u5200", "weight": 18.2 }, { "card": "\u575A\u97E7\u8D77\u6E90", "weight": 17.7 }, { "card": "\u51B0\u5FC3\u6218\u7532", "weight": 12.1 }, { "card": "\u78BE\u538B\u8005\u624B\u7532", "weight": 12.1 }, { "card": "\u5236\u88C1\u6307\u73AF", "weight": 7.5 }, { "card": "\u91D1\u521A\u4E0D\u574F", "weight": 3.3 }, { "card": "\u7D27\u6025\u907F\u9669", "weight": 3.3 }] }, { "hero": "\u86CB\u5C0F\u9EC4", "cards": [{ "card": "\u751F\u673A\u52C3\u52C3", "weight": 311.9 }, { "card": "\u575A\u97E7\u8D77\u6E90", "weight": 93.1 }, { "card": "\u62A4\u58F3\u5FC3\u8863", "weight": 87.6 }, { "card": "\u91D1\u521A\u4E0D\u574F", "weight": 47.4 }, { "card": "\u5E26\u523A\u5C16\u58F3", "weight": 39.3 }, { "card": "\u80FD\u91CF\u8F6C\u5316\u4EEA", "weight": 35.4 }, { "card": "\u795E\u7B26\u6536\u96C6\u8005", "weight": 34.8 }, { "card": "\u91CD\u542F\u56DE\u54CD", "weight": 33.2 }, { "card": "\u8D85\u80FD\u5F39\u5F13", "weight": 25.6 }, { "card": "\u6F5C\u4F0F\u8005", "weight": 12 }, { "card": "\u53CD\u5F39\u9A6C\u7532", "weight": 12 }] }, { "hero": "\u86CB\u5C0F\u7C89", "cards": [{ "card": "\u8D85\u80FD\u5F39\u5F13", "weight": 180 }, { "card": "\u62A4\u58F3\u5FC3\u8863", "weight": 115.4 }, { "card": "\u52A8\u80FD\u94C1\u81C2", "weight": 48.4 }, { "card": "\u8FDE\u9501\u53CD\u5E94", "weight": 36 }, { "card": "\u6F5C\u4F0F\u8005", "weight": 34.1 }, { "card": "\u80FD\u5976\u80FD\u6253", "weight": 15.6 }, { "card": "\u6C72\u53D6\u4E4B\u5203", "weight": 14.8 }, { "card": "\u5236\u88C1\u6307\u73AF", "weight": 7.5 }, { "card": "\u5A01\u529B\u4EE3\u4EF7", "weight": 3 }] }, { "hero": "\u5931\u5FC3\u718A", "cards": [{ "card": "\u575A\u97E7\u8D77\u6E90", "weight": 76.9 }, { "card": "\u78BE\u538B\u8005\u624B\u7532", "weight": 19.2 }, { "card": "\u91D1\u521A\u4E0D\u574F", "weight": 15.6 }, { "card": "\u91CD\u542F\u56DE\u54CD", "weight": 12 }, { "card": "\u732B\u732B\u62F3", "weight": 12 }, { "card": "\u80FD\u91CF\u8F6C\u5316\u4EEA", "weight": 3.5 }, { "card": "\u5B89\u5168\u6C14\u56CA", "weight": 2.7 }, { "card": "\u751F\u673A\u52C3\u52C3", "weight": 2 }] }, { "hero": "\u9976\u820C\u8BD7\u4EBA", "cards": [{ "card": "\u6F5C\u4F0F\u8005", "weight": 65.6 }, { "card": "\u75BE\u6B65", "weight": 51.4 }, { "card": "\u62A4\u58F3\u5FC3\u8863", "weight": 36.4 }, { "card": "\u80FD\u5976\u80FD\u6253", "weight": 24 }, { "card": "\u751F\u673A\u52C3\u52C3", "weight": 15.3 }, { "card": "\u8FDE\u9501\u53CD\u5E94", "weight": 12 }, { "card": "\u5A01\u529B\u4EE3\u4EF7", "weight": 12 }] }, { "hero": "\u86CB\u5C0F\u7EFF", "cards": [{ "card": "\u6025\u6551\u7BB1", "weight": 177.3 }, { "card": "\u751F\u673A\u52C3\u52C3", "weight": 131.6 }, { "card": "\u6F5C\u4F0F\u8005", "weight": 24 }, { "card": "\u8D85\u80FD\u5F39\u5F13", "weight": 15.6 }, { "card": "\u5A01\u529B\u4EE3\u4EF7", "weight": 12 }, { "card": "\u91D1\u521A\u4E0D\u574F", "weight": 10.3 }, { "card": "\u80FD\u91CF\u8F6C\u5316\u4EEA", "weight": 1 }] }, { "hero": "\u7206\u7834\u5E08\u82CF", "cards": [{ "card": "\u751F\u673A\u52C3\u52C3", "weight": 20 }, { "card": "\u575A\u97E7\u8D77\u6E90", "weight": 17.7 }, { "card": "\u91D1\u521A\u4E0D\u574F", "weight": 17.7 }, { "card": "\u62A4\u58F3\u5FC3\u8863", "weight": 17.7 }, { "card": "\u80FD\u91CF\u8F6C\u5316\u4EEA", "weight": 17.7 }, { "card": "\u5E26\u523A\u5C16\u58F3", "weight": 17.7 }, { "card": "\u62A4\u4F53\u80CC\u5FC3", "weight": 2.3 }] }, { "hero": "\u73AB\u7470\u9A91\u58EB", "cards": [{ "card": "\u8D85\u80FD\u5F39\u5F13", "weight": 17.7 }, { "card": "\u6C72\u53D6\u4E4B\u5203", "weight": 17.7 }, { "card": "\u7834\u58F3\u9524", "weight": 17.7 }, { "card": "\u751F\u673A\u52C3\u52C3", "weight": 12 }, { "card": "\u8FDE\u9501\u53CD\u5E94", "weight": 12 }] }, { "hero": "\u4ED4\u4ED4\u718A", "cards": [{ "card": "\u6F5C\u4F0F\u8005", "weight": 61.6 }, { "card": "\u80FD\u5976\u80FD\u6253", "weight": 50.2 }, { "card": "\u751F\u673A\u52C3\u52C3", "weight": 15.5 }, { "card": "\u91CD\u542F\u56DE\u54CD", "weight": 2.7 }] }, { "hero": "\u51B7\u9762\u5343\u91D1\u7AF9\u6708", "cards": [{ "card": "\u8FD4\u749E\u5F52\u771F", "weight": 24 }, { "card": "\u7535\u78C1\u70AE", "weight": 24 }, { "card": "\u6F5C\u4F0F\u8005", "weight": 19 }] }, { "hero": "\u96F7\u9706\u592A\u5976", "cards": [{ "card": "\u751F\u673A\u52C3\u52C3", "weight": 22.4 }, { "card": "\u4E0D\u7A33\u5B9A\u6655\u7729", "weight": 15.6 }, { "card": "\u80FD\u91CF\u5927\u5E08", "weight": 12 }] }, { "hero": "\u5927\u796D\u53F8\u6728\u897F\u6069", "cards": [{ "card": "\u6F5C\u4F0F\u8005", "weight": 24 }, { "card": "\u80FD\u5976\u80FD\u6253", "weight": 12 }, { "card": "\u751F\u673A\u52C3\u52C3", "weight": 2.8 }] }, { "hero": "\u86CB\u5C0F\u7EA2", "cards": [{ "card": "\u8282\u8282\u9AD8", "weight": 38.4 }, { "card": "\u6F5C\u4F0F\u8005", "weight": 29.7 }, { "card": "\u5A01\u529B\u4EE3\u4EF7", "weight": 5.2 }] }, { "hero": "\u50F5\u5C38\u535A\u58EB", "cards": [{ "card": "\u7834\u58F3\u9524", "weight": 20.4 }, { "card": "\u5A01\u529B\u4EE3\u4EF7", "weight": 12 }, { "card": "\u78BE\u538B\u8005\u624B\u7532", "weight": 1 }] }, { "hero": "\u4ED9\u4EBA\u638C\u4E18\u4E18", "cards": [{ "card": "\u62A4\u58F3\u5FC3\u8863", "weight": 36.4 }, { "card": "\u751F\u673A\u52C3\u52C3", "weight": 31.2 }] }, { "hero": "\u888B\u9F20\u561F\u5B9D", "cards": [{ "card": "\u62A4\u4F53\u80CC\u5FC3", "weight": 2.3 }, { "card": "\u751F\u673A\u52C3\u52C3", "weight": 2.3 }] }, { "hero": "\u53E4\u98CE\u5C0F\u751F\u6C6A\u4F26", "cards": [{ "card": "\u964D\u7EF4\u6253\u51FB", "weight": 28.7 }, { "card": "\u8D22\u6E90\u6EDA\u6EDA", "weight": 4.6 }] }, { "hero": "\u6E38\u6E38\u767D\u67F3\u4ED9", "cards": [{ "card": "\u91CD\u542F\u56DE\u54CD", "weight": 15.6 }] }, { "hero": "\u5C0F\u8C61\u54C6\u54C6", "cards": [{ "card": "\u5A01\u529B\u4EE3\u4EF7", "weight": 3 }] }, { "hero": "\u5200\u76FE\u72D7", "cards": [{ "card": "\u795E\u7B26\u6536\u96C6\u8005", "weight": 6.7 }] }, { "hero": "\u7476\u5149\u661F\u661F\u9A6C", "cards": [{ "card": "\u964D\u7EF4\u6253\u51FB", "weight": 3.5 }] }, { "hero": "\u72F8\u732B\u5927\u529B", "cards": [{ "card": "\u751F\u673A\u52C3\u52C3", "weight": 12 }] }, { "hero": "\u753B\u4E2D\u5C11\u5973\u683C\u857E", "cards": [{ "card": "\u751F\u673A\u52C3\u52C3", "weight": 20.4 }] }, { "hero": "\u53CC\u9762\u6559\u5E08\u6797\u91CE", "cards": [{ "card": "\u8D85\u80FD\u5F39\u5F13", "weight": 12 }] }, { "hero": "\u6DD8\u6C14\u4E38\u5B50", "cards": [{ "card": "\u8FDE\u9501\u53CD\u5E94", "weight": 12 }] }, { "hero": "\u54B8\u9C7C\u86CB", "cards": [{ "card": "\u751F\u673A\u52C3\u52C3", "weight": 12 }] }];
  var MINED_COMBOS = [{ "hero": "_\u901A\u7528", "combos": [{ "seq": "\u8DF3\u6B65\u2192\u4E8C\u6280\u80FD", "weight": 15.6, "ctx": "\u6211\u5728\u7B49\u4E00\u4E2A\u5F39\u677F\u52A0\u8DF3\u6B65\u7136\u540E\u4E8C\u6280\u80FD\u52A0\u666E\u653B\u79D2\u52071\u4E2Ac\u7684\u4EBA\u2026\u2026[\u5C0F\u5C0F\u732B\u70E7_\u806A\u660E]", "source": "comment", "bvid": "BV1TbCBBFEiG" }, { "seq": "\u8DF3\u6B65\u2192\u5927\u62DB", "weight": 12, "ctx": "\u8DF3\u6B65\u63A5\u5927\u62DB", "source": "danmaku", "bvid": "BV1KiuqzoExC" }, { "seq": "\u4E00\u6280\u80FD\u2192\u4E8C\u6280\u80FD", "weight": 3.7, "ctx": "\u5012\u662F\u5168\u70B9\u79FB\u901F \u7136\u540E\u5F00\u4E00\u6280\u80FD \u5F00\u4E8C\u6280\u80FD\u53D8\u5927\u8FD0\u5450 ", "source": "danmaku", "bvid": "BV11J4m1578M" }, { "seq": "\u4E8C\u6280\u80FD\u2192\u8DF3\u6B65", "weight": 1, "ctx": "\u4ED9\u4EBA\u638C\u4E8C\u6280\u80FD\u63A5\u8DF3\u6B65\u76F4\u63A5\u98DE\u4F60\u8138\u4E0A\u3002", "source": "danmaku", "bvid": "BV14HZNYjER8" }] }, { "hero": "\u9B54\u9B3C\u86CB", "combos": [{ "seq": "\u51B2\u950B\u2192\u8FC7\u80A9\u6454", "weight": 29.5, "ctx": "\u8BC4\u8BBA\u533A\u5206\u4EAB\u4E00\u4E9B\u6211\u5173\u4E8E\u52B3\u5927\u7684\u53D1\u73B0\uFF1A 1.\u52B3\u5927\u70AE\u62F3\u84C4\u529B\u671F\u95F4\u6709\u9738\u4F53\uFF0C0.5\u79D2\u84C4\u529B\u5B8C\u540E\u5C31\u6CA1\u4E86 2.\u52B3\u5927\u51B2\u950B\u8854\u63A5\u8FC7\u80A9\u6454\u4E4B\u524D\u7684\u786E\u53EF\u4EE5\uFF0C\u4F46\u662F\u73B0\u5728\u6BD4\u4E4B\u524D\u80FD\u63D0\u524D\u8854\u63A5\uFF0C\u5BF9\u4E8E\u534A\u8089\u534A\u8F93\u51FA\u52B3\u5927\u53CC\u4EBA\u6A21\u5F0F\u7528\u8DF3\u6B65\u5207C\u8FD8\u662F\u5F88\u4E0D\u9519\u7684\uFF08\u4EB2", "source": "comment", "bvid": "BV1Pd3ZznEsZ" }, { "seq": "\u8DF3\u6B65\u2192\u5927\u62DB", "weight": 4.4, "ctx": "\u9B54\u9B3C\u86CB\u548C\u5C0F\u9EC4 \u5C0F\u9EC4\u76F4\u63A5\u4E00\u4E2A\u8DF3\u6B65\u63A5\u5927\u62DB\u9B54\u9B3C\u5E26\u5728\u63A5\u8DF3\u6B65\u8DDF\u4E0A \u76F4\u63A5\u79D2\u6740\u5BF9\u9762", "source": "comment", "bvid": "BV167RTBxEtD" }] }, { "hero": "\u86CB\u5C0F\u84DD", "combos": [{ "seq": "\u6EDA\u52A8\u2192\u8DF3\u6B65", "weight": 12, "ctx": "\u6211\u56DB\u6392\u5B8C\u5168\u8F93\u51FA\u6821\u7687\u5E26\u8DF3\u6B65\u6EDA\u52A8\u63A5\u8DF3\u6B65\u53EF\u4EE5\u76F4\u63A5\u8D8A\u534A\u4E2A\u5730\u56FE\uFF0C\u4E00\u4E2A\u4E8C\u6280\u80FD\u79D2\u4E00\u4E2A\u5C0F\u84DD\uFF0C\u56E0\u4E3A\u6211\u6821\u9EC4\u505A\u5168\u8F93\u51FA\u4F24\u5BB3\u6700\u9AD8\u7684\u65F6\u5019\u67092100\u7684\u66B4\u51FB\uFF0C\u8FD9\u91CC\u52A0\u4E86\u7D2B\u5361", "source": "danmaku", "bvid": "BV1btKNzcEGB" }, { "seq": "\u5927\u62DB\u2192\u4E8C\u6280\u80FD", "weight": 2.6, "ctx": "\u5C0F\u84DD\uFF1A\u5927\u62DB\u63A5\u4E8C\u6280\u80FD\uFF0C\u79D2\u6740", "source": "danmaku", "bvid": "BV1FU421f7KS" }] }, { "hero": "\u5B81\u7EA2\u591C", "combos": [{ "seq": "\u51B2\u950B\u2192\u8FC7\u80A9\u6454", "weight": 24, "ctx": "1] \u86CB\u4ED4\u6B63\u5927\u7684\u8815\u52A8: \u5B81\u7EA2\u591C\u8FD9\u6CE2\u52A0\u5F3A\uFF0C\u770B\u4F3C\u63A7\u5236\u591A\u4E86\uFF0C\u5B9E\u9645\u4E0A\u624B\u611F\u4E0A\u5DEE\u7684\u4E00\u6279\uFF0C\u5347\u9F99\u5224\u5B9A\u53D8\u5F97\u66F4\u8FF7\u4E86\uFF0C\u8D34\u8138\u7D22\u654C\u6253\u4E0D\u4E2D\u4EBA\uFF0C\u8BB2\u771F\u7684\u771F\u4E0D\u5982\u4EE5\u524D\u7684\u5B81\u7EA2\u591C\u624B\u611F\u597D\uFF0C\u4E0D\u4FE1\u7684\u81EA\u5DF1\u53BB\u73A9\u73A9\u5C31\n  [28] \u5728\u73A9\u5730\u7A96\u79C0\u7684Jerr", "source": "meta", "bvid": "BV1Pd3ZznEsZ" }] }, { "hero": "\u9ED1\u62F3\u74E6\u683C\u7EB3", "combos": [{ "seq": "\u4E00\u6280\u80FD\u2192\u5927\u62DB", "weight": 15.6, "ctx": "50%\u4EE5\u4E0A\u7684\u4EBA\u6765\u8BF4\uFF0C\u888B\u9F20\u5176\u5B9E\u548C\u9ED1\u62F3\u662F\u6709\u4E00\u6218\u4E4B\u529B\u7684\uFF0C\u529F\u80FD\u5361\u9009\u91D1\u521A\u4E0D\u574F\u3001\u7D2B\u5F69\u751F\u673A\u52C3\u52C3\uFF0C\u6447\u6446\u6B65\uFF0C\u5C5E\u6027\u5361\u9009\u730E\u5F71\u5F3A\u5F29\u3001\u62A4\u58F3\u5FC3\u8863\u3001\u6697\u9ED1\u6212\u6307\u3001\u7834\u58F3\u9524\u53EF\u4EE5\u914D\u5408\u961F\u53CB\u6765\u6253\u9ED1\u62F3\uFF0C\u53C8\u6709\u4F24\u5BB3\uFF0C\u53C8\u6709\u51B7\u5374\uFF0C\u53C8\u6709\u56DE\u590D\uFF0C\u53C8\u6709\u8089\u9E21\u817F\u8282\u6EE1", "source": "comment", "bvid": "BV1WymZBsE1z" }] }, { "hero": "\u4ED4\u4ED4\u718A", "combos": [{ "seq": "\u9690\u8EAB\u2192\u666E\u653B", "weight": 2.3, "ctx": "\u6211\u4E0D\u77E5\u9053\u62BD\u4E86\u4EC0\u4E48\u5361\u724C\uFF0C\u4E00\u4E2A\u9690\u8EAB\u518D\u666E\u653B\u76F4\u63A5\u79D2\u4E86\u4ED4\u4ED4\u718A\uFF01", "source": "danmaku", "bvid": "BV1s7mdYdE2R" }] }];
  var MINED_HABITS = [{ "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u74E6\u683C\u7EB3", "ctx": "\u7ED9\u8BC4\u8BBA\u533A\u7684\u5C0F\u86CB\u7CD5\u4EEC\u63D0\u9192\u4E00\u4E0B\uFF1A \u4E0D\u8981\u8BF4\u81EA\u5DF1\u62FF\u67D0\u67D0\u89D2\u8272\u6253\u8D25\u4E86\u74E6\u683C\u7EB3\u5C31\u8BF4\u74E6\u683C\u7EB3\u6CA1\u6709\u67D0\u67D0\u5F3A\uFF0C\u50CF\u8FD9\u79CD\u89D2\u8272\u5F3A\u5EA6\u6392\u884C\u699C\u662F\u4E00\u5F8B\u4E0D\u770B\u73A9\u5BB6\u4E2A\u4EBA\u5B9E\u529B\u7684\uFF0C\u56E0\u4E3A\u6BCF\u4E2A\u4EBA\u6240\u64C5\u957F\u7684\u82F1\u96C4\u90FD\u4E0D\u4E00\u6837\uFF0C\u4E0D\u64C5\u957F\u7684\u82F1\u96C4\u4E5F\u4E0D\u4E00\u6837\uFF0C\u81EA\u7136\u7684\u5728\u6709\u5173\u82F1\u96C4\u5F3A\u5EA6\u7684\u7406\u89E3\u4E0A\u4E5F\u4F1A\u6709\u6240\u4E0D\u540C\uFF08\u9664\u4E86", "source": "comment", "bvid": "BV1WymZBsE1z", "like": 207, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u6CD5\u9152\u9986\u9AD8\u4F4E\u5DEE\uFF0C\u8FD9\u65B9\u9762\u9B54\u8B66\u6BD4\u8F83\u5403\u4E8F \u51A5\u86C7T1\uFF0C\u867D\u7136\u6BD4\u9B54\u8B66\u66F4\u52A0\u8D70\u5730\uFF0C\u4F46\u5F3A\u5927\u7684\u5B88\u5C38\u548C\u4E09\u7EA7\u540E\u76D6\u4E16\u8FFD\u51FB\u80FD\u529B\u6709\u4E0D\u9519\u7684\u5F25\u8865\u3002\u7F3A\u61BE\u662F\u53E0\u706B\u4E0D\u5229\u4E8E\u53CC\u6253\u548C\u6CA1\u4F4D\u79FB\uFF0C\u524D\u671F\u7565\u7262\uFF0C\u5728\u540E\u671F\u53D1\u6325\u8FD8\u4E0D\u9519\u3002\u8FD8\u6709\u4E00\u70B9\u662F\u51A5\u86C7\u5F88\u514B\u5236\u8239\u957F\uFF0C\u4E0D\u8BBA\u81EA\u4FDD\u548C\u4FDD\u4EBA\u90FD\u662F\uFF0C\u6CA1\u540E\u6447\u5927\u4EBA\u5413\u54ED\u4E86\u3002\u672C\u4EBA\u73A9\u8239\u957F\u4EB2\u8EAB\u4F53\u9A8C\uFF0C\u54EA\u6015\u4E00\u76F4", "source": "comment", "bvid": "BV1pBUxBAENo", "like": 170, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "BP", "match": "\u7981\u7528", "hero": null, "ctx": "\u6311\u6218\u8D5B\u5E26\u827E\u6BD4\u5BF9\u51B3\u6709\u70B9\u4E0D\u516C\u5E73\u4E86\uFF0C\u6C2A\u91D1\u827E\u6BD4\u8D44\u8D28\u548C\u6280\u80FD\u5F3A\u5EA6\u6BD4\u666E\u901A\u7684\u9AD8\u4E86\u597D\u591A\uFF0C\u800C\u4E14\u6C2A\u91D1\u73A9\u5BB6\u83B7\u5F97\u8D44\u6E90\u975E\u5E38\u5BB9\u6613\uFF0C\u666E\u901A\u73A9\u5BB6\u53EA\u80FD\u9760\u8FD0\u6C14\u52C9\u5F3A\u6253\uFF0C\u5C31\u7B97\u7981\u7528\u6C2A\u91D1\u827E\u6BD4\u4E5F\u6709\u6C2A\u91D1\u9053\u5177\u548C\u6C2A\u91D1\u7B49\u7EA7\u538B\u5236\u4E4B\u7C7B\u7684\uFF0C\u4F46\u51E1\u6765\u4E00\u4E2A\u6C2A\u91D1\u5237\u7EA7\u8D1D\u96F7\u5854\u5E26\u4E94\u52A0\u4E8C\u5957\u88C5\u6216\u8005\u8DC3\u8FC1\u6C2A\u7B49\u7EA7\u4E94\u52A0\u4E00\u5957\u7AE0\u9C7C\u666E\u901A\u73A9\u5BB6\u6839\u672C\u6D3B\u4E0D\u4E86", "source": "comment", "bvid": "BV1jfrkYZEcz", "like": 122, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u5BB3\u8F83\u9AD8\uFF0C\u6280\u80FD\u51B7\u5374\u5FEB\uFF0C\u653B\u901F\u8F83\u5FEB \u7F3A\u70B9: \u8840\u91CF\u8F83\u8106\uFF0C\u5C04\u7A0B\u8F83\u77ED\uFF0C\u6280\u80FD\u65E0\u8FFD\u8E2A\u80FD\u529B\uFF0C\u4E0D\u5BB9\u6613\uFF0C\u547D\u4E2D \u6781\u5149\u5973\u795E\u4F18\u7F3A\u70B9\u603B\u7ED3\uFF1A\u6280\u80FD\u51B7\u5374\u5FEB\uFF0C\u63A7\u5236\u80FD\u529B\u6781\u5F3A \u7F3A\u70B9\uFF1A\u524D\u671F\u8F83\u5F31\uFF0C\u8EAB\u677F\u8F83\u8106\uFF0C\u6781\u5176\u5BB9\u6613\u88AB\u8FDC\u7A0B\u62C9\u626F\u6B7B \u3010\u5361\u724C\u53CA\u51FA\u88C5\u63A8\u8350\u3011 \u4ED9\u4EBA\u638C\u7403\u7403\u5361\u724C\u63A8\u8350 \u84C4\u529B\u91CD\u51FB/\u5A01\u529B\u4EE3\u4EF7 \u7A7F\u9488\u5F15\u7EBF/\u66B4\u51FB\u4E13\u5BB6", "source": "comment", "bvid": "BV13H4y1w7VK", "like": 108, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u4ED9\u4EBA\u638C\u4E18\u4E18", "ctx": "/\u65E0\u9650\u56DE\u8840\u6D41\u5C0F\u9EC4 \u6781\u5149\u5973\u795E\u89D2\u8272\u514B\u5236 \u5C0F\u84DD/\u5C0F\u7C89/\u4ED9\u4EBA\u638C\u79CB\u79CB/\u5C0F\u7EFF \u3010\u6280\u5DE7\u53CA\u6218\u6597\u603B\u7ED3\u3011 \u5207\u52FF\u8DDF\u6781\u5149\u5973\u795E\u8FD1\u8EAB\u5BB9\u6613\u88AB\u65E0\u9650\u63A7\uFF0C\u5EFA\u8BAE\u8FDC\u7A0B\u8DDF\u4ED6\u8FDC\u7A0B\u62C9\u626F\uFF0C\u4E0D\u8981\u8BA9\u4ED6\u8FD1\u8EAB \u4ED9\u4EBA\u638C\u4E18\u4E18\u7684\u64CD\u4F5C\u96BE\u5EA6\u6709\u70B9\u9AD8\uFF0C\u5EFA\u8BAE\u5148\u4E0A\u624B\u5C0F\u7C89\u4E4B\u540E\u518D\u5C1D\u8BD5\uFF0C", "source": "comment", "bvid": "BV13H4y1w7VK", "like": 108, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u9B54\u9B3C\u86CB", "ctx": "\uFF0C\u80FD\u62C9\u626F\uFF0C\u5F3A\uFF0C\u4F46\u53D1\u53D1\u7A7A\u6389T2\uFF09 T1\uFF08\u4E0D\u9519\uFF09\uFF1A\u9B54\u9B3C\u86CB\uFF08\u4F24\u9AD8\uFF0C\u6709\u63A7\uFF0C\u6709\u8840\uFF0C\u6709\u4F4D\u79FB\uFF0C\u4E09\u4F53\u4EBA\uFF09 \u5C0F\u7C89\uFF08\u9AD8\u4F24\uFF0C\u80FD\u63A2\u8349\uFF0C\u80FD\u8FFD\u51FB\uFF09 T2\uFF08\u4E00\u822C\uFF09\uFF1A\u5C0F\u9ED1\uFF08\u524D\u671F\u53C8\u8106\u53C8\u522E\uFF0C\u540E\u671FT1\uFF0C\u592A\u6613\u88AB\u53CD\u4E86\uFF09 \u5C0F\u9EC4\uFF08\u4F24\u5BB3\u4E0D\u9AD8\uFF0C\u80FD\u6297\u4E00\u70B9\uFF0C\u80FD\u5207\u540E\uFF09 T3\uFF08\u5F31\u52BF\uFF09\uFF1A\u5C0F\u7EFF\uFF08\u6CA1\u5927\u771F\u5E9F\uFF09 \u914D\u961F\uFF1A T0.", "source": "comment", "bvid": "BV1EC411r71Z", "like": 108, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Majority", "match": "\u5F88\u591A\u4EBA", "hero": "\u5B81\u7EA2\u591C", "ctx": "\u53EA\u80FD\u8BF4\u6392\u884C\u6709\u65F6\u5019\u4E5F\u5F97\u5168\u9762\u4E9B\uFF0C\u5728\u770B\u4E86\u90A3\u4E48\u591A\u5B81\u7EA2\u591C\u51FA\u88C5\u6559\u5B66\u8FD8\u6709\u6392\u540D\u540E\u5F88\u591A\u4EBA\u5C31\u662F\u4E0D\u7BA1\u4EFB\u4F55\u5B9E\u9645\u60C5\u51B5\u5C31\u89C9\u5F97\u81EA\u5DF1\u65E0\u654C\u4E86\uFF0C\u53C8\u5B66\u4EC0\u4E48\u65E0\u9650\u6C89\u9ED8\u6D41\u53C8\u5B66\u7206\u4F24\u6D41\u7684\uFF0C\u4EE5\u4E3A\u81EA\u5DF1\u53EF\u4EE5\u50CF\u522B\u4EBA\u4E00\u6837\u76F4\u63A5\u78BE\u538B\u4EFB\u4F55\u4EBA\uFF0C\u5B9E\u9645\u662F\u770B\u4E0D\u597D\u65F6\u673A\u600E\u4E48\u4E0A\uFF0C\u4E5F\u6839\u672C\u4E0D\u4F1A\u624B\u901F\u5FEB\u7684\u8FDE\u62DB\u4EE5\u53CA\u6709\u610F\u8BC6\u6027\u7684\u9884\u5224\uFF0C\u8FDE\u9E21\u5757\u59B9\u9E21\u5757\u59D0\u90FD", "source": "comment", "bvid": "BV1WqNaeiEQh", "like": 102, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u5C0F\u7EFF", "ctx": "2\u6280\u80FD\u5403\u4E2A\u8840\u5305+\u666E\u653B\uFF0C\u8FD1\u6218\u7684\u5C31\u62C9\u8DDD\u79BB\u7528\u666E\u653B\uFF0C\u5403\u573A\u4E0A\u7684\u8840\u5305\uFF0C\u81EA\u5DF1\u7684\u4E8C\u6280\u80FD\u548C\u4E13\u6B66\u7ED9\u7684\u4E09\u6280\u80FD\u53EF\u56DE\u8840\u4E00\u76F4\u8865\uFF0C\u8FD8\u53EF\u4EE5\u65F6\u4E0D\u65F6\u6253\u4E00\u6CE2\u8F93\u51FA\uFF0C\u800C\u4E14\u6709\u4E24\u4E2A\u4E2A\u5361\u6211\u8BB0\u5F97\u662F\u53EF\u4EE5\u4E00\u6280\u80FD\u4F7F\u7528\u5230\u961F\u53CB\u8EAB\u4E0A\u7684\u65F6\u5019\u8303\u56F4\u7F13\u901F\u6216\u7206\u70B8\uFF0C\u53EF\u4EE5\u5728\u961F\u53CB\u6297\u4F24\u7684\u65F6\u5019\u7528\uFF0C\u611F\u89C9\u5C0F\u7EFF\u5176\u5B9E\u610F\u8BC6\u53EF\u4EE5\u7684\u8BDD\uFF0C\u6BD4\u8F83\u96BE\u6253\u7684\u662F\u5C0F\u7C89\uFF0C", "source": "comment", "bvid": "BV1EC411r71Z", "like": 85, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u9ED1\u62F3", "ctx": "\u4E3B\u64AD\u4E3B\u64AD\u6211\u8FD8\u5269\u4E2A\u7EC6\u80DE\u80FD\u73A9\u9ED1\u62F3\u5417", "source": "comment", "bvid": "BV1WymZBsE1z", "like": 55, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u9ED1\u62F3", "ctx": "\u4E3B\u64AD\u4E3B\u64AD\u6211\u8FD8\u5269\u4E2A\u7EC6\u80DE\u80FD\u73A9\u9ED1\u62F3\u5417", "source": "comment", "bvid": "BV1WymZBsE1z", "like": 55, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u4ED4\u4ED4\u718A", "ctx": "\u672C\u4EBA\u4E0A\u8D5B\u5B63\u4F20\u5947\u767E\u661F\uFF0C\u5C0F\u592A\u9633\u7ED9\u9AD8\u4E86\uFF0C\u5E73\u5747T1\uFF0C\u867D\u7136\u4E0A\u9650\u9AD8\u4FDD\u547D\u5F3A\uFF0C\u524D\u671F\u4F24\u5BB3\u592A\u4F4E\uFF0C\u7B2C\u4E94\u56DE\u5408\u4E4B\u524D\u57FA\u672C\u67E5\u65E0\u6B64\u4EBA\uFF0C\u8981\u662F\u84DD\u7D2B\u5361\u5C40\u7B2C\u4E03\u56DE\u5408\u4E4B\u524D\u90FD\u6BD4\u4E0D\u4E0A\u5176\u4ED6\u5C04\u624B\u3002\u4ED9\u4EBA\u638C\u9635\u5BB9\u9002\u914D\u5EA6\u5F88\u9AD8\uFF0C\u53EF\u4EE5\u5355\u6302\uFF08\u4E0D\u9700\u8981\u4ED4\u4ED4\u718A\uFF09\uFF0C\u800C\u4E14\u524D\u671F\u975E\u5E38\u5F3A\uFF0C\u6709t0.5\u3002\u5C0F\u7C89\u548C\u7F8A\u5730\u4F4D\u76F8\u8FD1\uFF0C\u5728\u6709\u4ED4\u4ED4\u718A\u7684\u961F\u4F0D\u91CC\u7F8At", "source": "comment", "bvid": "BV1V52oBAETh", "like": 49, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u4ED4\u4ED4\u718A", "ctx": "\u547D\u5F3A\uFF0C\u524D\u671F\u4F24\u5BB3\u592A\u4F4E\uFF0C\u7B2C\u4E94\u56DE\u5408\u4E4B\u524D\u57FA\u672C\u67E5\u65E0\u6B64\u4EBA\uFF0C\u8981\u662F\u84DD\u7D2B\u5361\u5C40\u7B2C\u4E03\u56DE\u5408\u4E4B\u524D\u90FD\u6BD4\u4E0D\u4E0A\u5176\u4ED6\u5C04\u624B\u3002\u4ED9\u4EBA\u638C\u9635\u5BB9\u9002\u914D\u5EA6\u5F88\u9AD8\uFF0C\u53EF\u4EE5\u5355\u6302\uFF08\u4E0D\u9700\u8981\u4ED4\u4ED4\u718A\uFF09\uFF0C\u800C\u4E14\u524D\u671F\u975E\u5E38\u5F3A\uFF0C\u6709t0.5\u3002\u5C0F\u7C89\u548C\u7F8A\u5730\u4F4D\u76F8\u8FD1\uFF0C\u5728\u6709\u4ED4\u4ED4\u718A\u7684\u961F\u4F0D\u91CC\u7F8At0\u5C0F\u7C89t0.5\u3002\u529D\u5B66\u592A\u5403\u624B\u6CD5\u4E86\uFF0C\u6211\u7D2B\u6807\u529D\u5B66\u4F9D\u7136\u5BF9\u547D\u4E2D\u7387\u4E0D", "source": "comment", "bvid": "BV1V52oBAETh", "like": 49, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u9ED1", "ctx": "\u5F00\u5C40\u5927\u4EA815\u91D1\u4E0D\u8981\u62C9\u7B49\u7EA7\uFF0C\u5347\u4E00\u7EA7\u6709\u5927\u5C31\u884C\uFF0C\u5347\u7EA7\u7ED9\u7684\u6570\u503C\u5F88\u5C11\u8FD8\u4E0D\u5982\u5B58\u52303\u56DE\u5408\u5237\u4E00\u5F20\u597D\u7684buff\u5361\uFF0C\u50CF\u5C0F\u9ED1\u9976\u820C\u8FD9\u79CD\u6709\u4E13\u5C5E\u8DDF\u6CA1\u4E13\u5C5E\u5C31\u662F\u4E24\u4E2A\u4F53\u9A8C\u7684\u4E00\u5B9A\u4E0D\u8981\u5168\u5347\u7B49\u7EA7", "source": "comment", "bvid": "BV13H4y1w7VK", "like": 33, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u9ED1", "ctx": "\u5C40\u5927\u4EA815\u91D1\u4E0D\u8981\u62C9\u7B49\u7EA7\uFF0C\u5347\u4E00\u7EA7\u6709\u5927\u5C31\u884C\uFF0C\u5347\u7EA7\u7ED9\u7684\u6570\u503C\u5F88\u5C11\u8FD8\u4E0D\u5982\u5B58\u52303\u56DE\u5408\u5237\u4E00\u5F20\u597D\u7684buff\u5361\uFF0C\u50CF\u5C0F\u9ED1\u9976\u820C\u8FD9\u79CD\u6709\u4E13\u5C5E\u8DDF\u6CA1\u4E13\u5C5E\u5C31\u662F\u4E24\u4E2A\u4F53\u9A8C\u7684\u4E00\u5B9A\u4E0D\u8981\u5168\u5347\u7B49\u7EA7", "source": "comment", "bvid": "BV13H4y1w7VK", "like": 33, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Majority", "match": "\u5927\u90E8\u5206", "hero": "\u52B3\u5927", "ctx": "\u662F\u5F88\u4E0D\u9519\u7684\uFF08\u4EB2\u6D4B\uFF0C\u4F46\u9700\u8981\u4E00\u4E9B\u64CD\u4F5C\uFF09 3.\u52B3\u5927\u5347\u7EA7\u589E\u52A0\u4F53\u79EF\u548C\u751F\u547D\u503C\uFF0C\u4F46\u4E0D\u589E\u52A0\u8D28\u91CF\uFF0C\u4E0D\u7136\u4F60\u731C\u67D0\u8F86\u9EC4\u8272\u7684\u5927\u8FD0\u80FD\u521B\u98DE\u52B3\u5927\uFF1F 4.\u52B3\u5927\u8FC7\u80A9\u6454\u9501\u4E0D\u5230\u654C\u4EBA\u5927\u90E8\u5206\u539F\u56E0\u53EF\u80FD\u662F\u654C\u4EBA\u5904\u4E8E\u9738\u4F53\u72B6\u6001\uFF08\u5188\u6613\u8FD9\u5C31\u662F\u4F60\u76F4\u63A5\u9501\u5B9A\u4E0D\u5230\u654C\u4EBA\u7684\u7406\u7531\u5417\uFF1F\u8FC7\u80A9\u6454\u6CA1\u6709\u4F24\u5BB3\u5417\uFF1F\u56DE\u7B54\u6211\uFF01\uFF09 5.\u5931\u5FC3\u80FD\uFF08\u718A\uFF09\u5927", "source": "comment", "bvid": "BV1Pd3ZznEsZ", "like": 28, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Majority", "match": "\u591A\u6570", "hero": "\u52B3\u5927", "ctx": "\u8FC7\u80A9\u6454\u6CA1\u6709\u4F24\u5BB3\u5417\uFF1F\u56DE\u7B54\u6211\uFF01\uFF09 5.\u5931\u5FC3\u80FD\uFF08\u718A\uFF09\u5927\u62DB\u6210\u529F\u9501\u5B9A\u654C\u4EBA\u5E76\u9020\u6210\u4F24\u5BB3\u4E0E\u63A7\u5236\u7684\u65F6\u5019\u52B3\u5927\u8FC7\u80A9\u6454\u62FD\u4E0D\u4E0B\u6765\u4E86\uFF08\u5188\u6613\u4F60\u7ED9\u6211\u51FA\u6765\u89E3\u91CA\u89E3\u91CA\uFF1F\uFF09 6.\u5927\u591A\u6570\u4EBA\u5E94\u8BE5\u90FD\u77E5\u9053\uFF0C\u52B3\u5927\u4F53\u79EF\u589E\u52A0\u4E0D\u4F1A\u589E\u52A0\u6280\u80FD\u7684\u653B\u51FB\u8DDD\u79BB\u4E0E\u4F4D\u79FB \uFF08\u6709\u8BEF\u8BF7\u6307\u6B63\u6216\u8865\u5145\uFF09", "source": "comment", "bvid": "BV1Pd3ZznEsZ", "like": 28, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4E00\u5B9A\u8981", "hero": "\u5C0F\u7EFF", "ctx": "\u4E2A\u4EBA\u6709\u4E2A\u642D\u914D\uFF1A\u7C89+\u84DD+\u9ED1+\u7EFF \u7C89\u60F3\u529E\u6CD5\u5237\u5F69\u5149\u51CF\u5927\u62DBCD\u7684\u90A3\u5F20\u5361\uFF08\u53EB\u4EC0\u4E48\u5FD8\u4E86\uFF09 \u84DD\u5EFA\u8BAE\u5806\u4E00\u70B9\u8840\uFF0C\u89D2\u8272\u4E13\u5C5E\u5361\uFF08\u5982\u679C\u6709\uFF09\u5EFA\u8BAE\u53CC\u91CD\u6CE2\u6CE2\u6216\u591A\u91CD\u5149\u8C31 \u9ED1\u4E00\u5B9A\u8981\u5237\u98D8\u4E4E\u4E0D\u5B9A\u548C\u84C4\u529B\u91CD\u51FB\uFF08\u4E00\u5B9A\u5F69\u5149\uFF09\uFF08\u8FD9\u4FE9\u914D\u5408\u7279\u522B\u6076\u5FC3\uFF09 \u7EFF\u4E3B\u653BCD\u3001\u8840\u91CF\uFF0C\u4F24\u5BB3\u9002\u5F53\u52A0\uFF0C\u6709\u6025\u6551\u7BB1\u6216\u6BB5\u6CE2\u5E72\u6270\u5668\u66F4\u597D\uFF08\u5F53\u7136", "source": "comment", "bvid": "BV1ZS411P7E4", "like": 28, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u6548\u7387\u73B0\u5728\u53C8\u6709\u4E00\u4E2A\u65B0\u4E13\u5C5E\u82B1\u6D12\u4E86[\u7B11\u54ED] \u82B1\u6D12\u6709\u51B7\u5374\u6709\u56DE\u590D\uFF0C\u62FF\u4E86\u82B1\u6D12\u524D\u671F\u6839\u672C\u6B7B\u4E0D\u6389\uFF0C\u540E\u671F\u53E0\u6EE1\u51B7\u5374\u548C\u6CBB\u7597\u589E\u5F3A\u9644\u5E26\u4E00\u4E2A\u4E00\u53F7\u7535\u6C60\uFF0C\u5C31\u7B97\u4E0D\u53E0\u8089\u4E5F\u6B7B\u4E0D\u4E86[\u8FA3\u773C\u775B] \u8FD9\u4E2A\u80AF\u5B9A\u6539\u524A\uFF0C\u4E0D\u524AT-1\u4E86\u90FD[OK]", "source": "comment", "bvid": "BV1Y7rUB8ECh", "like": 25, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u9ED1\u62F3", "ctx": "\u51FB\u9000 \u8FD9\u4E2A\u4E8C\u56DE\u4E00\u7684\u9B54\u9B3C\u8FDE\u62DB \u53EF\u4EE5\u8BA9\u5BF9\u9762 \u4ECE\u5730\u56FE\u53E6\u4E00\u5934 \u76F4\u63A5\u88AB\u649E\u5230\u53E6\u4E00\u5934 \u9ED1\u62F3\u76F4\u63A5\u5403\u6EE1\u6BD2\u5708\u4F24\u5BB3 \u7136\u540E\u6700\u540E\u6297\u6BD2 \u5168\u51FA\u6297\u6027\u5927\u8089\u9B54\u9B3C\u76F4\u63A5\u968F\u4FBF\u8D62 \u9B54\u9B3C\u524D\u671F\u4E0D\u8981\u548C\u9ED1\u62F3\u6253 \u4FDD\u5B58\u8840\u91CF \u540E\u671F\u6297\u6BD2 \u5708\u5C0F\u7684\u65F6\u5019\u628A\u654C\u4EBA\u63A8\u8FDB\u6BD2\u91CC \u4E5F\u662F\u9B54\u9B3C\u6700\u6CA1\u6728\u7684\u6253\u6CD5", "source": "comment", "bvid": "BV1WymZBsE1z", "like": 18, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u9ED1\u62F3", "ctx": " \u8FD9\u4E2A\u4E8C\u56DE\u4E00\u7684\u9B54\u9B3C\u8FDE\u62DB \u53EF\u4EE5\u8BA9\u5BF9\u9762 \u4ECE\u5730\u56FE\u53E6\u4E00\u5934 \u76F4\u63A5\u88AB\u649E\u5230\u53E6\u4E00\u5934 \u9ED1\u62F3\u76F4\u63A5\u5403\u6EE1\u6BD2\u5708\u4F24\u5BB3 \u7136\u540E\u6700\u540E\u6297\u6BD2 \u5168\u51FA\u6297\u6027\u5927\u8089\u9B54\u9B3C\u76F4\u63A5\u968F\u4FBF\u8D62 \u9B54\u9B3C\u524D\u671F\u4E0D\u8981\u548C\u9ED1\u62F3\u6253 \u4FDD\u5B58\u8840\u91CF \u540E\u671F\u6297\u6BD2 \u5708\u5C0F\u7684\u65F6\u5019\u628A\u654C\u4EBA\u63A8\u8FDB\u6BD2\u91CC \u4E5F\u662F\u9B54\u9B3C\u6700\u6CA1\u6728\u7684\u6253\u6CD5", "source": "comment", "bvid": "BV1WymZBsE1z", "like": 18, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "BP", "match": "\u4F18\u5148\u9009", "hero": null, "ctx": ":\u5982\u679C\u4F60\u81EA\u5DF1\u662F\u846B\u82A6\u5A03\u7684\u8BDD\uFF0C\u53EF\u4EE5\u8BA9\u961F\u53CB\u9009\u70B9\u6709\u8089\u7684\u89D2\u8272\u4FDD\u62A4\u4F60\u3002\u9047\u5230\u6B8B\u8840\u4F18\u5148\u6293\uFF0C\u4E0D\u8981\u7559\u3002\u5F00\u56E2\u7684\u65F6\u5019\u4E0D\u8981\u5148\u653E\u5927\uFF0C\u5EFA\u8BAE\u5148\u653E\u70B9\u4E00\u4E8C\u6280\u80FD\u53E0\u4F24\u5BB3\u518D\u5F00\u5927\u3002\u5361\u724C\u4F18\u5148\u9009\u524D\u671F\u5F3A\u7684\uFF0C\u5BB9\u6613\u53D1\u80B2\u7684\uFF0C\u76EE\u524D\u6211\u4E5F\u4E0D\u77E5\u9053\u8FD9\u4E2A\u662F\u666E\u4F24\u7C7B\u89D2\u8272\u8FD8\u662F\u9760\u6280\u80FD\u6253\u4F24\u5BB3\u3002\u5982\u679C\u662F\u9760\u6280\u80FD\u6253\u4F24\u5BB3\u7684\u8BDD\uFF0C\u6392\u9664\u730E\u5947\u98DE\u5203\uFF0C\u72FC\u7259\u68D2", "source": "comment", "bvid": "BV1TbCBBFEiG", "like": 16, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\uFF0C\u8FD9\u4E2A\u5E94\u8BE5\u6CA1\u6709\u4EBA\u53CD\u5BF9\u3002 \u5927\u62DB\u6CA1\u5565\u7528\uFF0C\u4F24\u5BB3\u4F4E\uFF0C\u800C\u4E14\u8DD1\u9177\u5F88\u7B80\u5355\uFF0C\u53EA\u9700\u8981\u8DF3\u4E09\u4E0B\u5C31\u8FC7\u53BB\u4E86\u3002\u8FD9\u4E2A\u4E0D\u505A\u8BE6\u7EC6\u4ECB\u7ECD\uFF0C\u53CD\u6B63\u6CA1\u4EC0\u4E48\u7528\u3002 \u7F3A\u70B9:\u5C5E\u4E8E\u540E\u671F\u5F3A\u7684\u89D2\u8272\u3002\u524D\u671F\u4F46\u51E1\u88AB\u538B\u5236\uFF0C\u540E\u671F\u5C31\u7AD9\u4E0D\u8D77\u6765\u4E86\u3002\u5E76\u4E14\u4F1A\u88AB\u53CC\u8089\u514B\u5236\uFF0C\u56E0\u4E3A\u672C\u8EAB\u6CA1\u6709\u4EC0\u4E48\u4F4D\u79FB\u5BB9\u6613\u88AB\u5077\u3002 \u4F18\u70B9:\u514B\u5236\u53CC\u653B\u578B\u89D2\u8272\uFF0C\u5728\u8FD9\u4E2A\u8D85\u7136\u5C5E\u4E8E", "source": "comment", "bvid": "BV1TbCBBFEiG", "like": 16, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u4F60\u81EA\u5DF1\u662F\u846B\u82A6\u5A03\u7684\u8BDD\uFF0C\u53EF\u4EE5\u8BA9\u961F\u53CB\u9009\u70B9\u6709\u8089\u7684\u89D2\u8272\u4FDD\u62A4\u4F60\u3002\u9047\u5230\u6B8B\u8840\u4F18\u5148\u6293\uFF0C\u4E0D\u8981\u7559\u3002\u5F00\u56E2\u7684\u65F6\u5019\u4E0D\u8981\u5148\u653E\u5927\uFF0C\u5EFA\u8BAE\u5148\u653E\u70B9\u4E00\u4E8C\u6280\u80FD\u53E0\u4F24\u5BB3\u518D\u5F00\u5927\u3002\u5361\u724C\u4F18\u5148\u9009\u524D\u671F\u5F3A\u7684\uFF0C\u5BB9\u6613\u53D1\u80B2\u7684\uFF0C\u76EE\u524D\u6211\u4E5F\u4E0D\u77E5\u9053\u8FD9\u4E2A\u662F\u666E\u4F24\u7C7B\u89D2\u8272\u8FD8\u662F\u9760\u6280\u80FD\u6253\u4F24\u5BB3\u3002\u5982\u679C\u662F\u9760\u6280\u80FD\u6253\u4F24\u5BB3\u7684\u8BDD\uFF0C\u6392\u9664\u730E\u5947\u98DE\u5203\uFF0C\u72FC\u7259\u68D2\uFF0C\u5DE8\u4EBA", "source": "comment", "bvid": "BV1TbCBBFEiG", "like": 16, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u5C0F\u9ED1", "ctx": "\u4E3B\u64AD\uFF0C\u4E3B\u64AD\uFF0C\u4E3A\u4EC0\u4E48\u6211\u6709 \u8170\u5E26\uFF0C\u6301\u4E45\u7206\u53D1\uFF0C\u589E\u5927\u836F\u5242\u8303\u56F4\uFF0C\u751F\u673A\u52C3\u52C3 \u5374\u88AB\u5C0F\u9ED1\u4E00\u68D2\u5B50\u7ED9\u79D2\u4E86\u5440\uFF1F\uFF1F\uFF1F\uFF1F\uFF1F\uFF1F", "source": "comment", "bvid": "BV1PH62Y2EaN", "like": 12, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u5C0F\u9ED1", "ctx": "\u4E3B\u64AD\uFF0C\u4E3B\u64AD\uFF0C\u4E3A\u4EC0\u4E48\u6211\u6709 \u8170\u5E26\uFF0C\u6301\u4E45\u7206\u53D1\uFF0C\u589E\u5927\u836F\u5242\u8303\u56F4\uFF0C\u751F\u673A\u52C3\u52C3 \u5374\u88AB\u5C0F\u9ED1\u4E00\u68D2\u5B50\u7ED9\u79D2\u4E86\u5440\uFF1F\uFF1F\uFF1F\uFF1F\uFF1F\uFF1F", "source": "comment", "bvid": "BV1PH62Y2EaN", "like": 12, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u5C0F\u7EFF", "ctx": "\u662F\u89D2\u8272\u4E13\u6B66\u5361\uFF0C\u4F46\u662F\u53EF\u4EE5\u53EA\u62FF\u9644\u8EAB\u961F\u53CB\u56DE\u8840\u90A3\u5F20\uFF0C\u5C0F\u7EFF\u5F88\u5403\u5361\u7684\u5C5E\u6027\uFF0C\u5361\u597D\u5C31\u662F\u9006\u5929\u4E00\u6253\u4E8C\u8FB9\u6253\u8FB9\u56DE\u522B\u4EBA\u524A\u4E0D\u52A8\uFF0C\u5361\u70C2\u5C31\u662F\u8F93\u51FA\u4F4E\u8840\u91CF\u8584\u56DE\u4E0D\u4E86\u8840\u7684\u70AE\u7070\uFF0C\u5F00\u5C40\u524D\u671F\u63A8\u8350\u9644\u8EAB\u5728\u961F\u53CB\u8EAB\u4E0A\u6253\u8F85\u52A9\uFF08\u9ED1/\u84DD\u9664\u5916\uFF09\u6254\u53D8\u5F62\u672F\u63A7\u5236\u52A0\u8BA9\u7231\u5FC3\u6253\u654C\u4EBA\u5C3D\u91CF\u8BA9\u961F\u53CB\u5403\u5230\u8840\u5305\uFF0C\u70B9\u4E86\u4E13\u6B66\u5361\u4E00\u6280\u80FD\u4E5F\u53EF\u4EE5\u8BA9\u961F\u53CB\u56DE\u8840", "source": "comment", "bvid": "BV1EC411r71Z", "like": 11, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4F18\u5148", "hero": "\u5C0F\u7EFF", "ctx": "\u4E13\u73A9\u5C0F\u7EFF\uFF0C\u8FD9\u91CC\u8BF4\u4E00\u4E0B\u81EA\u5DF1\u7684\u601D\u8DEF\u5427\uFF0C\u9996\u5148\u6218\u672F\u662F\u7EAF\u8089\u5766\u514B\uFF0C\u6709\u52A0\u8840\u91CF\u548C\u56DE\u8840\u91CF\u7684\u5361\u724C\u90FD\u62FF\uFF0C\u4F18\u5148\u56DE\u8840\u5361\uFF0C\u5C24\u5176\u662F\u653E\u6280\u80FD\u52A0\u6700\u5927\u751F\u547D\u503C\u548C\u53D8\u5927\u5361\uFF0C\u5176\u6B21\u662F\u89D2\u8272\u4E13\u6B66\u5361\uFF0C\u4F46\u662F\u53EF\u4EE5\u53EA\u62FF\u9644\u8EAB\u961F\u53CB\u56DE\u8840\u90A3\u5F20\uFF0C\u5C0F\u7EFF\u5F88\u5403\u5361\u7684\u5C5E\u6027\uFF0C\u5361\u597D\u5C31\u662F\u9006\u5929\u4E00\u6253\u4E8C\u8FB9\u6253\u8FB9\u56DE\u522B\u4EBA\u524A\u4E0D\u52A8\uFF0C\u5361\u70C2\u5C31\u662F\u8F93\u51FA\u4F4E\u8840\u91CF\u8584\u56DE\u4E0D\u4E86\u8840", "source": "comment", "bvid": "BV1EC411r71Z", "like": 11, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Majority", "match": "\u57FA\u672C\u90FD", "hero": "\u5C0F\u9ED1", "ctx": "\u5C0F\u9ED1\u548C\u5176\u4ED6T0.5\u76F8\u6BD4\u5F3A\u5EA6\u6709\u70B9\u4F4E\u4E86\u3002\u5766\u514B\u57FA\u672C\u90FD\u80FD\u5207\u540E\u5C0F\u9ED1\u6CA1\u4EC0\u4E48\u5C31\u4E1A\u7A7A\u95F4", "source": "comment", "bvid": "BV1CG3yzGEVJ", "like": 10, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "BP", "match": "ban\u4F4D", "hero": null, "ctx": "\u54B1\u8FD8\u662F\u52A0\u4E2Aban\u4F4D\u5427", "source": "comment", "bvid": "BV1KiuqzoExC", "like": 10, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u50F5\u5C38\u535A\u58EB", "ctx": "\u8005T0.5\u9047\u5230\u5C0F\u7EA2\u5B81\u7EA2\u53F6\u8FD9\u79CD\u89D2\u8272\u53EF\u4EE5\u7528\u4E00\u6280\u80FD\u62C9\u8D70\u554A\uFF0C\u51B5\u4E14\u4ED6\u4E0D\u662F\u8FD8\u6709\u8DF3\u6B65\u5417\uFF1F\u5C0F\u9EC4\u649E\u8FC7\u6765\u53EF\u4EE5\u7528\u8DF3\u6B65\u5F80\u53CD\u65B9\u5411\u8D70\uFF0C\u5927\u8FD0\u4E5F\u662F\u4E00\u6837\u554A\uFF0C\u6211\u89C9\u5F97\u5C0F\u4EBA\u53EA\u8981\u540E\u671F\u524D\u671F\u641E\u5F97\u597D\uFF0C\u540E\u671F\u4F24\u5BB3\u968F\u968F\u4FBF\u4FBF\u90FD\u662F\u7834\u767E\u7684\uFF0C\u6211\u89C9\u5F97\u7684\u786E\u5F88\u5F3A\u7684\u5440\uFF0C\u9664\u975E\u9047\u5230\u5927\u796D\u53F8\u3002\u50F5\u5C38\u535A\u58EB\uFF0C\u554A\u5478\uFF0C\u9664\u975E\u9047\u5230\u50F5\u5C38\u6559\u6388\u3002\u50F5\u5C38\u535A\u58EB\uFF0C", "source": "comment", "bvid": "BV1KiuqzoExC", "like": 10, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Majority", "match": "\u5927\u5BB6\u90FD", "hero": "\u9ED1\u62F3", "ctx": "\u5982\u679C\u88AB\u9ED1\u62F3\u62D6\u8FDB\u53BB\u7684\u662F\u523A\u732C\u5623\u5623\u2026\uFF08\u523A\u732C\u5623\u5623\u88AB\u4F60\u5927\u5BB6\u90FD\u5728\u4E00\u5E74\u524D\u5DEE\u4E0D\u591A\u5C31\u88AB\u5927\u9057\u5FD8\uFF09", "source": "comment", "bvid": "BV1MumpBaEZt", "like": 9, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u50F5\u5C38\u535A\u58EB", "ctx": "\u6559\u6388\u8BF7\u7559\u610F\uFF01\u4E0D\u8981\u51FA\u84B8\u6C7D\u94C1\u94FE\uFF01\uFF01\uFF01\u4E0D\u8981\u51FA\u84B8\u6C7D\u94C1\u94FE\uFF01\uFF01\uFF01\u4E0D\u8981\u51FA\u84B8\u6C7D\u94C1\u94FE\uFF01\uFF01\uFF01\u91CD\u8981\u7684\u4E8B\u60C5\u8BF4\u4E09\u904D\uFF01\uFF01\uFF01\u5F00\u542F\u5927\u62DB\u540E\u4E0D\u4F1A\u89E6\u53D1\u84B8\u6C7D\u94C1\u94FE\u88AB\u52A8\uFF01\uFF01\uFF01\u4ECA\u665A\u6211\u4F1A12\u70B9\u53D1\u89C6\u9891\u603B\u7ED3\u50F5\u5C38\u535A\u58EBbug\uFF01\uFF01\uFF01", "source": "comment", "bvid": "BV1PH62Y2EaN", "like": 7, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u50F5\u5C38\u535A\u58EB", "ctx": "\u6559\u6388\u8BF7\u7559\u610F\uFF01\u4E0D\u8981\u51FA\u84B8\u6C7D\u94C1\u94FE\uFF01\uFF01\uFF01\u4E0D\u8981\u51FA\u84B8\u6C7D\u94C1\u94FE\uFF01\uFF01\uFF01\u4E0D\u8981\u51FA\u84B8\u6C7D\u94C1\u94FE\uFF01\uFF01\uFF01\u91CD\u8981\u7684\u4E8B\u60C5\u8BF4\u4E09\u904D\uFF01\uFF01\uFF01\u5F00\u542F\u5927\u62DB\u540E\u4E0D\u4F1A\u89E6\u53D1\u84B8\u6C7D\u94C1\u94FE\u88AB\u52A8\uFF01\uFF01\uFF01\u4ECA\u665A\u6211\u4F1A12\u70B9\u53D1\u89C6\u9891\u603B\u7ED3\u50F5\u5C38\u535A\u58EBbug\uFF01\uFF01\uFF01", "source": "comment", "bvid": "BV1PH62Y2EaN", "like": 7, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u50F5\u5C38\u535A\u58EB", "ctx": "\u6559\u6388\u8BF7\u7559\u610F\uFF01\u4E0D\u8981\u51FA\u84B8\u6C7D\u94C1\u94FE\uFF01\uFF01\uFF01\u4E0D\u8981\u51FA\u84B8\u6C7D\u94C1\u94FE\uFF01\uFF01\uFF01\u4E0D\u8981\u51FA\u84B8\u6C7D\u94C1\u94FE\uFF01\uFF01\uFF01\u91CD\u8981\u7684\u4E8B\u60C5\u8BF4\u4E09\u904D\uFF01\uFF01\uFF01\u5F00\u542F\u5927\u62DB\u540E\u4E0D\u4F1A\u89E6\u53D1\u84B8\u6C7D\u94C1\u94FE\u88AB\u52A8\uFF01\uFF01\uFF01\u4ECA\u665A\u6211\u4F1A12\u70B9\u53D1\u89C6\u9891\u603B\u7ED3\u50F5\u5C38\u535A\u58EBbug\uFF01\uFF01\uFF01", "source": "comment", "bvid": "BV1PH62Y2EaN", "like": 7, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u86CB\u5C0F\u9EC4", "ctx": "\u8981\u4E0D\u8981\u8BA9\u3010\u5927\u8FD0\u5C0F\u9EC4\u3011\u53BB\u8DDF\u66FE\u7ECF\u7684\u3010\u65E0\u9650\u6EDA\u52A8\u751F\u673A\u52C3\u52C3\u86CB\u5C0F\u9EC4\u3011\u6BD4\u4E00\u4E0B\uFF1F", "source": "comment", "bvid": "BV1Pd3ZznEsZ", "like": 7, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Majority", "match": "\u5927\u5BB6\u90FD", "hero": "\u5C0F\u7EA2", "ctx": "\u6781\u5927\u5A01\u80C1\uFF0C\u72F8\u732B\u7EAF\u5C5E\u5750\u7262\uFF0C\u718A\u8C61\u8F85\u52A9\u6548\u679C\u4E0D\u9AD8\u4E0D\u4F4E \u6781\u5149t2\uFF0C\u4ED9\u4EBA\u638Ct1.5\uFF0C\u523A\u732Ct1.5\uFF0C\u4ED3\u9F20t1 \u6781\u5149\u771F\u7684\u4E0D\u7A81\u51FA\uFF0C\u4ED9\u4EBA\u638C\u73B0\u7248\u672C\u4E0D\u9519\uFF0C\u523A\u732C\u4E3B\u8981\u662F\u5927\u5BB6\u90FD\u4F1A\u8EB2\u5927\u62DB\u4E86\uFF0C\u4ED3\u9F20\u673A\u52A8\u6027\u5F3A\u4E0D\u6613\u5207\u6389 \u5B81\u7EA2\u4E00\u5BB6\u548C\u5C0F\u86C7 \u888B\u9F20\uFF0C\u5B81\u7EA2\uFF0C\u73AB\u7470\uFF0C\u5C0F\u7EA2\uFF0C\u5168\u4F53t0\u5230t0.5\u4E4B\u95F4\uFF0C\u5373\u4F7F\u524A\u5F31\u597D\u51E0\u6B21\u4E5F", "source": "comment", "bvid": "BV1aMNUe8E9T", "like": 7, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u5C0F\u84DD", "ctx": "\u6211\u53CD\u6B63\u89C9\u5F97\u5C0F\u84DD\u4E0D\u8D85\u6807\uFF0C\u524D\u671F\u5F31\u7684\u8FDE\u8F6F\u8F85\u90FD\u6253\u4E0D\u8FC7", "source": "comment", "bvid": "BV1s2RzBdEHy", "like": 7, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u5C0F\u9ED1", "ctx": "\uFF08\u9664\u4E86\u961F\u53CB\u5F00\u5C40\u5927\u9000\u957F\u5F97\u8DDF\u4E2A\u4EBA\u673A\u4F3C\u7684\uFF09 \u4E2A\u4EBA\u6392\u884C\u7684\u8BDD\u2026\u2026 \u5C0F\u84DDT0\uFF08\u6709\u64CD\u4F5C\u5C31T0\uFF0C\u5982\u679C\u73A9\u4E0D\u597D\u7684\u8BDD\u76F4\u63A5\u5C31\u662FP\u7528\u6CA1\u6709\uFF09 \u5C0F\u9ED1\u548C\u9B54\u9B3C\u5E94\u8BE5\u662FT1\uFF08\u5C0F\u7C89\u524D\u671F\u7F3A\u8F93\u51FA\uFF0C\u800C\u4E14\u5361\u724C\u4E0D\u4E00\u5B9A\u968F\u673A\u5230\u5F69\u8272\u7684\uFF0C\u597D\u51E0\u628A\u90FD\u6CA1\u6709\u5F69\u8272\u7684\u5361\u724C\uFF0C\u5C0F\u7C89\u4E3B\u8981\u9760\u5F69\u8272\u89D2\u8272\u4E13\u5C5E\u5361\u6253\u4F24\u5BB3\uFF09 T2\u5C0F\u7C89\u5C0F\u9EC4 T3\u5C0F\u7EFF", "source": "comment", "bvid": "BV1EC411r71Z", "like": 6, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u56FD\u670D", "hero": "\u5C0F\u84DD", "ctx": "\u4F60\u73A9\u8D85\u71C3\u65F6Be like: \u{1F4A7} \u{1F345} \u{1F35E} \u{1F95A} \u2191\u4F60 \u4F60\uFF1A\u80FD\u4E0D\u80FD\u8BA9\u6211\u73A9\u4E00\u4E0B\u5C0F\u84DD \u{1F4A7}\uFF1A\u6211\u53EF\u662F\u56FD\u670D\u5927\u4F6C\uFF0C\u4F60\u8FD9\u4E2A\u5E26\u5C0F\u9EC4\uFF0C\u6211\u80FD\u79D23000\u4E2A\u3002 \u7ED3\u7B97\uFF1A\u{1F4A7} 0 12 3 \u{1F95A} 3 8 6", "source": "comment", "bvid": "BV1HWewz5EN6", "like": 6, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u5C0F\u9ED1", "ctx": "\u5C0F\u9ED1\u771F\u7684\u4E0D\u81F3\u4E8E \u4E00\u9760\u7EDD\u6D3B\u4E8C\u9760\u8FD0\u6C14 \u968F\u5361\u4E0D\u597D\u7684\u8BDD\u524D\u671F\u6CA1\u7206\u53D1\u540E\u671F\u88AB\u4ED3\u9F20\u6E9C\u7740\u8DD1[\u7B11\u54ED]\u672C\u4EBA\u5E38\u73A92\u4EBA\u573A \u5728\u4EBA\u6570\u76F8\u5BF9\u8F83\u5C11\u7684\u60C5\u51B5\u5C0F\u9ED1\u53D1\u6325\u4E0D\u5230\u6218\u573A\u5077\u88AD\u4F18\u52BF \u4F464\u4EBA\u573A\u4EBA\u591A\u540E\u9ED1\u7684\u4F18\u52BF\u4E5F\u53D1\u6325\u8D77\u6765\u4E86 \u57282\u4EBA\u5C40\u53EA\u80FD\u6392T2\u4E2D\u4E0B\u6E38[\u7B11\u54ED]", "source": "comment", "bvid": "BV1aMNUe8E9T", "like": 6, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u9B54\u9B3C\u86CB", "ctx": "\u60F3\u548C\u5927\u5BB6\u8BF4\uFF0C\u5728\u8FD9\u4E2A\u5FEB\u898110w\u7C89\uFF08\u5927\u5BB6\u770B\u5230\u7684\u662F\u56DB\u820D\u4E94\u5165\u540E\u768410w\uFF0C\u5B9E\u9645\u4E0A\u53EA\u670999600\uFF09\u7684\u9636\u6BB5\u548C\u5927\u5BB6\u804A\u4E00\u804A...... \u4E0B\u671F\u60F3\u770B\u54EA\u4F4D\u82F1\u96C4\u8BF7\u4E00\u5B9A\u8BB0\u5F97\u6295\u7968\uFF01\uFF01\u72D7\u86CB\u6839\u636E\u51E0\u5929\u5185\u6570\u636E\u6765\u51B3\u5B9A\u4E0B\u671F\u82F1\u96C4\u4EBA\u9009\uFF01\uFF01\uFF01 \u3010\u672C\u671F\u95EE\u7B54\u9898\u3011\u5F00\u653E\u5F0F\u56DE\u7B54\uFF1A\u4ECE\u4E09\u4F4D\u4EBA\u9009\uFF08\u5C0F\u9EC4\uFF0C\u9B54\u9B3C\u86CB\uFF0C\u5C0F\u9ED1\uFF09\u4E2D\u9009\u4E00", "source": "comment", "bvid": "BV1ceZ2YJEn3", "like": 64, "author": "\u5927\u7B52\u6728\u72D7\u86CBGODER", "auth": 7.687954636546729 }, { "kind": "Directive", "match": "\u4E00\u5B9A\u8981", "hero": "\u9B54\u9B3C\u86CB", "ctx": "\u72D7\u86CB\u6839\u636E\u51E0\u5929\u5185\u6570\u636E\u6765\u51B3\u5B9A\u4E0B\u671F\u82F1\u96C4\u4EBA\u9009\uFF01\uFF01\uFF01 \u3010\u672C\u671F\u95EE\u7B54\u9898\u3011\u5F00\u653E\u5F0F\u56DE\u7B54\uFF1A\u4ECE\u4E09\u4F4D\u4EBA\u9009\uFF08\u5C0F\u9EC4\uFF0C\u9B54\u9B3C\u86CB\uFF0C\u5C0F\u9ED1\uFF09\u4E2D\u9009\u4E00\u4F4D\u82F1\u96C4\u8FDB\u884C\u5F3A\u5316\u5361\u724C\u8BBE\u8BA1\uFF0C\u7B54\u9898\u683C\u5F0F\u4E00\u5B9A\u8981\u5199\u4E0A\u3010\u89E3\uFF1A\u3011\uFF01\uFF01\uFF01", "source": "comment", "bvid": "BV1ceZ2YJEn3", "like": 64, "author": "\u5927\u7B52\u6728\u72D7\u86CBGODER", "auth": 7.687954636546729 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u84DD", "ctx": "\u6559\u6388\uFF0C\u6211\u8BA4\u4E3A\u5C0F\u84DD\u6700\u597D\u7684\u73A9\u6CD5\u5C31\u662F\u4E0D\u8981\u5355\u8D70\u62FF\u4E2A\u76DB\u5927\u5F00\u573A\u5C31\u5DEE\u4E0D\u591A\u540E\u671F\u53EF\u4EE5\u79D2\u4E86\uFF0C\u6211\u80FD\u7ED9\u5C0F\u84DDT1.5\u7684\u5F3A\u5EA6", "source": "comment", "bvid": "BV11gKVzyELm", "like": 5, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u80AF\u5B9A\u5C31\u662F\u8FD9\u4E2A\u89D2\u8272\u521A\u51FA\u524D\u671F\u7528\u7838\u91D1\u86CB\u5708\u4E00\u6CE2\uFF0C\u7136\u540E\u518D\u53D8\u6210\u9177\u4E50\u5E01\u4E70\u518D\u76F4\u63A5\u5927\u524A\u5F31", "source": "comment", "bvid": "BV1MumpBaEZt", "like": 4, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u5C0F\u9ED1", "ctx": "\u4E3B\u64AD\u4E3B\u64AD\uFF0C\u5C0F\u9ED1\u73A9\u8D77\u6765\u786E\u5B9E\u5F88\u723D\uFF0C\u4E5F\u5F88\u5F3A\u3002\u4F46\u8FD8\u662F\u592A\u5403\u64CD\u4F5C\u4E86\uFF0C\u6709\u6CA1\u6709\u4E00\u79CD\u7B80\u5355\u800C\u53C8\u5F3A\u52BF\u514D\u8D39\u7684\u89D2\u8272\u5462\uFF1F", "source": "comment", "bvid": "BV1aMNUe8E9T", "like": 4, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u5C0F\u9ED1", "ctx": "\u4E3B\u64AD\u4E3B\u64AD\uFF0C\u5C0F\u9ED1\u73A9\u8D77\u6765\u786E\u5B9E\u5F88\u723D\uFF0C\u4E5F\u5F88\u5F3A\u3002\u4F46\u8FD8\u662F\u592A\u5403\u64CD\u4F5C\u4E86\uFF0C\u6709\u6CA1\u6709\u4E00\u79CD\u7B80\u5355\u800C\u53C8\u5F3A\u52BF\u514D\u8D39\u7684\u89D2\u8272\u5462\uFF1F", "source": "comment", "bvid": "BV1aMNUe8E9T", "like": 4, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Majority", "match": "\u591A\u6570", "hero": "\u5C0F\u7C89", "ctx": "\u5C0F\u7C89\u5E94\u8BE5\u5728T1\u5230T0.5\u5DE6\u53F3\u5427\uFF0C\u534A\u8089\u88C5\u52B3\u5927\u6740\u4E0D\u4E86\uFF0C\u8FD8\u4F1A\u53CD\u6740\u5404\u5927\u5766\u514B\uFF0C\u4E09\u91CD\u6295\u5C04+\u7CBE\u51C6\u7206\u7834\u751A\u81F3\u53EF\u4EE5\u6253\u8FD1\u6218\u3002\uFF08\u8FD9\u91CC\u8BF4\u4E2A\u5927\u591A\u6570\u4EBA\u4E0D\u77E5\u9053\u7684\u673A\u5236\uFF1A\u5C0F\u7C89\u7684\u7206\u70B8\u7BAD\u6253\u5230\u969C\u788D\u7269\u540E\u662F\u8303\u56F4\u7206\u70B8\uFF0C\u6240\u4EE5\u5BF9\u9762\u5728\u5899\u4F53\u6216\u8FB9\u754C\u65F6\u6211\u4EEC\u5C04\u4E0D\u5230\u53EF\u4EE5\u5C04\u5BF9\u9762\u65C1\u8FB9\u7684\u5899\u4F53\u6216\u8FB9\u754C\u70B8\u6B7B\u5BF9\u9762\uFF09", "source": "comment", "bvid": "BV1aMNUe8E9T", "like": 4, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "BP", "match": "\u5FC5\u9009", "hero": "\u5C0F\u9ED1", "ctx": "\u84DD\u5B5D\u5B50\u73A9\u5C0F\u84DD\u65F6\uFF1A \u770B\u6211\u5F00\u5C40\u76F4\u63A5\u79D2\u9501\u5C0F\u84DD\u7ED9\u5BF9\u9762\u8F70\u6210\u54E8\u5B50\u{1F608}\u{1F608}\u{1F608} \uFF08\u56DE\u5408\u5931\u8D25\uFF01\uFF09 666\u5BF9\u9762\u5F00\u6302\u4E86\u5427\u{1F631}\u6211\u53BB\u662F\u6CD5\u5E08\u5FC5\u9009\u7684\u53CD\u5E94\u5806\uFF0C\u770B\u6211\u76F4\u63A5\u7ED9\u5BF9\u9762\u79D2\u6740\u{1F923}\u{1F923}\u{1F923} \uFF08\u84DD \u7EA2 VS \u7EA2 \u9ED1\uFF09 \u770B\u6211\u76F4\u63A5\u4E00\u70AE\u8F70\u6B7B\u5BF9\u9762\u{1F60D}\u{1F60D}\u{1F60D}666\u5BF9\u9762\u5F00\u6302\u4E86\uFF0C\u600E\u4E48\u53D8\u6210\u6EDA\u6728\u4E86\u{1F631}666", "source": "comment", "bvid": "BV1s2RzBdEHy", "like": 4, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "BP", "match": "\u7981\u7528", "hero": "\u52B3\u5927", "ctx": "\u9664\u53D8\u5F62\u548C\u538B\u5236\uFF09 \u53CC\u62F3\u51FA\u51FB\uFF08\u5F69\uFF09\uFF1A\u52B3\u5927\u70AE\u62F3\u5C06\u4E0D\u518D\u9644\u5E26\u51FB\u98DE\uFF0C\u4F46\u6539\u4E3A\u4E00\u62F3\u6253\u5B8C\u540E\uFF0C\u7B49\u5F850.5s\u5C06\u518D\u6253\u51FA\u4E00\u62F3\u3002\u4E14\u70AE\u62F3\u9644\u5E261s\u7729\u6655 \u7EC4\u5408\u6280\uFF08\u7D2B\uFF09\uFF1A\u52B3\u5927\u5C06\u7981\u7528\u5927\u62DB\uFF0C\u4F46\u8FC7\u80A9\u6454\u540E\u5C06\u81EA\u52A8\u7784\u51C6\u76EE\u6807\u5E76\u6253\u51FA\u4E00\u8BB0\u70AE\u62F3 \u5065\u58EE\u79D8\u8BC0\uFF08\u7D2B\uFF09\uFF1A\u52B3\u5927\u6BCF\u53471\u7EA7\u5C06\u989D\u5916\u589E\u52A01%\u4F53\u79EF\u53CA\u751F\u547D\u3002\u540C\u65F6\u73B0\u5728\u7B49\u7EA7\u52A01", "source": "comment", "bvid": "BV14MbHzbEC9", "like": 32, "author": "\u5927\u7B52\u6728\u72D7\u86CBGODER", "auth": 7.687954636546729 }, { "kind": "Directive", "match": "\u4F18\u5148", "hero": "\u5931\u5FC3\u718A", "ctx": "\u672C\u4EBA\u5931\u5FC3\u718A\u4FE1\u4EF0\u73A9\u5BB6 \u4E0A\u7248\u672C\u5931\u7EFF\u6253\u5C04\u624B\u80FD\u9760\u6280\u80FD\u4F18\u5148\u7EA7\u6253\u8D62 \u81EA\u4ECE\u6728\u4E43\u4F0A\u51FA\u6765\u5931\u5FC3\u5F3A\u5EA6\u5C31\u8DCC\u5230\u8C37\u5E95\u4E86\uFF0C\u73B0\u5728\u8FDB\u653B\u6CA1\u4F24\u5BB3\uFF0C\u4FDD\u4EBA\u53EA\u80FD\u5355\u4F53\u63A7\u5236\u3002\u52FE\u4E2D\u4E86\u53CD\u800C\u5E2E\u5BF9\u9762\u5F00\u56E2\u3002\u6211\u7684\u5931\u5FC3\u718A\u554A[\u5927\u54ED][\u5927\u54ED]", "source": "comment", "bvid": "BV1CG3yzGEVJ", "like": 3, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "BP", "match": "\u4E00\u9009", "hero": "\u8001\u5927", "ctx": "\u843D\u70B9\u6700\u8FD1\u7684\u5E73\u9762\u4E0A\u6269\u6563\uFF0C\u4F46\u662F\u90E8\u5206\u5730\u56FE\u7684\u5899\u6BD4\u8F83\u4F4E\uFF0C\u6254\u5230\u5899\u5934\u4E0A\u4F9D\u65E7\u53EF\u4EE5\u51ED\u501F\u9006\u5929\u9AD8\u5EA6\u5224\u5B9A\u505A\u5230\u65E0\u6CD5\u88AB\u53CD\u5236\uFF0C\u751A\u81F3\u66F4\u80DC\u4E00\u7B79 \u805A\u80FD\u70AE\u5728\u5927\u90E8\u5206\u65F6\u95F4\u90FD\u4E0D\u662F\u66B4\u51FB\u7B2C\u4E00\u9009 \u6CD5\u4F24\u5F3A\u5EA6\u7531\u4E8E\u65B0\u7684\u88C5\u5907\u5361\u6574\u4F53\u6027\u63D0\u5347 \u8001\u5927\u4E00\u6280\u80FD\u62E5\u6709\u50F5\u76F4\u514D\u75AB \u51CF\u7597\u662F\u4E2A\u597D\u4E1C\u897F\uFF0C\u800C\u4E14\u60F3\u5927\u5E45\u524A\u5F31\u5BF9\u9762\u6CBB\u7597\u5E76\u4E0D\u7B97\u592A\u96BE \u8001\u5927\u6454", "source": "comment", "bvid": "BV1HWewz5EN6", "like": 3, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Majority", "match": "\u5927\u90E8\u5206", "hero": "\u8001\u5927", "ctx": "\u80FD\u7684\u673A\u5236\u88AB\u6539\u6210\u4E86\u53EA\u80FD\u5728\u843D\u70B9\u6700\u8FD1\u7684\u5E73\u9762\u4E0A\u6269\u6563\uFF0C\u4F46\u662F\u90E8\u5206\u5730\u56FE\u7684\u5899\u6BD4\u8F83\u4F4E\uFF0C\u6254\u5230\u5899\u5934\u4E0A\u4F9D\u65E7\u53EF\u4EE5\u51ED\u501F\u9006\u5929\u9AD8\u5EA6\u5224\u5B9A\u505A\u5230\u65E0\u6CD5\u88AB\u53CD\u5236\uFF0C\u751A\u81F3\u66F4\u80DC\u4E00\u7B79 \u805A\u80FD\u70AE\u5728\u5927\u90E8\u5206\u65F6\u95F4\u90FD\u4E0D\u662F\u66B4\u51FB\u7B2C\u4E00\u9009 \u6CD5\u4F24\u5F3A\u5EA6\u7531\u4E8E\u65B0\u7684\u88C5\u5907\u5361\u6574\u4F53\u6027\u63D0\u5347 \u8001\u5927\u4E00\u6280\u80FD\u62E5\u6709\u50F5\u76F4\u514D\u75AB \u51CF\u7597\u662F\u4E2A\u597D\u4E1C\u897F\uFF0C\u800C\u4E14\u60F3\u5927\u5E45\u524A\u5F31\u5BF9\u9762", "source": "comment", "bvid": "BV1HWewz5EN6", "like": 3, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u84DD", "ctx": "\u6240\u4EE51,000,000\u8981\u4E0D\u8981cos\u5C0F\u84DD", "source": "comment", "bvid": "BV1HWewz5EN6", "like": 3, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u5BB6\u86CB\u4EEC\uFF0C\u5148\u522B\u8BF4\u5C0F\u4E11\u5F3A\u5EA6\u9AD8\uFF0C\u5C0F\u4E11\u8FD9\u4E2A\u524D\u671F\u62FF\u5200\u8282\u594F\u5F88\u6162\uFF0C\u81EA\u5DF1\u6709\u5B9E\u529B\u4E0D\u4EE3\u8868\u8FD9\u4E2A\u89D2\u8272\u5F3A\uFF0C\u73A9\u5F97\u8212\u670D\uFF0C\u624B\u611F\u597D\uFF0C\u90A3\u5E94\u8BE5\u662F\u81EA\u5DF1\u5B9E\u529B\u5F3A\u3002", "source": "comment", "bvid": "BV1KfrMBgECS", "like": 3, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u5B81\u7EA2\u591C", "ctx": "\uFF0C\u961F\u53CB\u597D\u52FE\u8FC7\u6765\u5B81\u7EA2\u591C\uFF0C\u73AB\u7470\u90FD\u80FD\u968F\u4FBF\u79D2\uFF0C\u961F\u53CB\u4E0D\u597D\uFF0C\u5C0F\u84DD\u90FD\u6253\u4E0D\u6B7B\uFF0C\u56E0\u4E3A\u5931\u5FC3\u718A\u7684\u5927\u62DB\u73B0\u5728\u6CA1\u6709\u57FA\u7840\u503C\u4E86\uFF0C\u8FD8\u6709bug\uFF0C1000\u8840\u7ED3\u679C\u6253\u4EBA\u4E00\u4E0B\u53EA\u67098\u70B9\uFF0C\u524D\u671F\u7262\u7684\u5F88\uFF0C\u5361\u8FD8\u5F88\u6742\uFF0C\u4EC0\u4E48\u65F6\u5019\u628A\u5927\u62DB\u6CD5\u5F3A\u52A0\u56DE\u6765\uFF0C\u53E0\u6CD5\u5F3A\u5927\u62DB\u522E\u75E7\uFF0C\u4F24\u5BB35\u70B9\u6216\u80056\u70B9\uFF0C\u53E0\u8089\u7684\u8BDD\u94A9\u5B50\u548C\u4E8C\u6280\u80FD\u4F24\u5BB3\u611F\u4EBA\uFF0C\u8FD8\u6709\u4E8C\u6280", "source": "comment", "bvid": "BV1WqNaeiEQh", "like": 3, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Majority", "match": "\u5F88\u591A\u4EBA", "hero": "\u7AF9\u6708", "ctx": "2025\u5E7412\u67085\u65E5\uFF0C\u9ED1\u62F3\u767B\u5F55\u8D85\u71C3\u3002\u56E0\u4E3A\u51ED\u501F\u72EC\u7279\u7684\u5207c\u65B9\u5F0F\u548C\u5206\u5272\u6218\u573A\u80FD\u529B\uFF0C\u4F7F\u5F97\u4E00\u4E0A\u7EBF\u5C31\u906D\u5230\u4E86\u5F88\u591A\u4EBA\u7684\u559C\u7231\uFF0C\u6210\u4E3A\u4E86\u540E\u6392\u8106\u76AE\u7684\u68A6\u4E00\u822C\u7684\u5B58\u5728\uFF0C\u4E00\u5EA6\u9738\u699C\u4E86\u51E0\u4E2A\u8D5B\u5B63\u7684\u5929\u738B\uFF0C\u53EF\u8C13\u662F\u62F3\u6253\u7EA2\u7EFF\u811A\u8E22\u7AF9\u6708\u3002\u7136\u800C\u597D\u666F\u4E0D\u957F\uFF0C\u65E0\u6CD5\u53CD\u5236\u7684\u9501\u5B9A\u5927\u62DB\u548C\u4E0D\u5403\u4F24\u5BB3\u7684\u683C\u6321\u88AB\u540E\u6392\u73A9\u5BB6\u4EEC\u7FA4\u4F53\u653B\u4E4B\uFF0C\u5E26\u8D77", "source": "comment", "bvid": "BV1WymZBsE1z", "like": 3, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4E00\u5B9A\u8981", "hero": "\u5C0F\u7EA2", "ctx": "\u52A8\u3002\u6253\u4E0D\u51FA\u7684\u4E5F\u8DD1\u8D70\u5C31\u53EF\u4EE5\u3002\u800C\u4E14\u4E09\u5206\u4E4B\u4E8C\u7684\u82F1\u96C4\u8981\u4E48\u76F4\u63A5\u628A\u98DE\u5929\u62C9\u4E0B\u6765\uFF0C\u8981\u4E48\u53EF\u4EE5\u5728\u5929\u4E0A\u9020\u6210\u4F24\u5BB3\uFF08\u672C\u4EBA\u5C0F\u7EA2\u73A9\u5BB6\uFF0C\u6253\u592A\u9633\u51FA\u6280\u5DE7\u4E86\uFF09\u6700\u540E\u8BF4\u4E00\u4E0B\u5BF9\u9762\u6709\u592A\u9633\u4E00\u5B9A\u8981\u5148\u6253\uFF01\uFF01\uFF01\u4E0D\u7136\u4E2D\u540E\u573A\u666E\u653B\u7529\u4E5F\u7529\u4E0D\u6389\uFF01\uFF01\uFF01", "source": "comment", "bvid": "BV1btKNzcEGB", "like": 3, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Majority", "match": "\u57FA\u672C\u90FD", "hero": "\u5C0F\u9ED1", "ctx": "\u7EAF\u7EAF\u91CE\u699C\u73B0\u5728\u7684\u4EBA\u57FA\u672C\u90FD\u80FD\u770B\u89C1\u5C0F\u9ED1\u5BB9\u9519\u7387\u8FD8\u8001\u4F4E\u6DF7\u5B50\u4E5F\u5F88\u591A\u8FD8\u7279\u522B\u5403\u64CD\u4F5C\u5C0F\u9ED1\u9876\u591A\u6392\u5230T2\u9876\u5C16[\u7B11\u54ED]", "source": "comment", "bvid": "BV1fz9cYCEi5", "like": 3, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u86CB\u5C0F\u9EC4", "ctx": "\u5077\u5077\u544A\u8BC9\u4F60\u4EEC\uFF1A\u8D85\u7136\u5927\u4E71\u6597\u8FD9\u4E2A\u6A21\u5F0F\u662F\u53EF\u4EE5\u51FA\u91CD\u590D\u88C5\u5907\u7684[doge]\u73A9\u9B54\u9B3C\u86CB\u5C0F\u9EC4\u51FA\u56DB\u4EF6\u62A4\u58F3\u5FC3\u8863\u4E0D\u8981\u592A\u723D[doge]", "source": "comment", "bvid": "BV1qeHLeHEf1", "like": 29, "author": "\u5927\u7B52\u6728\u72D7\u86CBGODER", "auth": 7.687954636546729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u523A\u732C\u72B9\u5982\u51B0\u5DDD\u65F6\u4EE3\u4FBF\u88AB\u585E\u5230\u51B0\u7BB1\u5C01\u5370\u5230\u73B0\u5728\uFF0C\u6211\u4E2A\u4EBA\u624B\u611F\u633A\u597D\u7684\uFF0C\u4F46\u771F\u7684\u5F88\u5C11\u6709\u4EBA\u73A9\uFF0C\u73A9\u7684\u65F6\u5019\u8FD8\u8001\u88AB\u9A82\uFF0C\u95EE\u524D\u671F\u4E3A\u4EC0\u4E48\u6CA1\u4F24\u5BB3\uFF0C\u4E0D\u52A0\u8840\u5728\u5E72\u561B\uFF0C\u771F\u7684\u54ED\u6B7B[\u5927\u54ED][\u5927\u54ED][\u5927\u54ED]", "source": "comment", "bvid": "BV1CG3yzGEVJ", "like": 2, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Majority", "match": "\u57FA\u672C\u90FD", "hero": "\u5C0F\u9EC4", "ctx": "\u5C0F\u9EC4\u86CB\u5F88\u725B\u7684\uFF0C\u53EA\u8981\u4FDD\u6301\u8840\u91CF\uFF0C\u518D\u628A\u4F24\u5BB3\u5F80\u4E0A\u63D0\u4E00\u70B9\uFF0C\u57FA\u672C\u90FD\u80FD\u593A\u51A0\uFF0C\u6EDA\u52A8\u4F1A\u5237\u65B0\u4E00\u4E8C\u6280\u80FD\uFF0C\u57FA\u672C\u4E00\u5957\u8FDE\u62DB\u4E0B\u6765\uFF0C\u76F4\u63A5\u5E26\u8D70\u4E86", "source": "comment", "bvid": "BV1EC411r71Z", "like": 2, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4E00\u5B9A\u8981", "hero": "\u5C0F\u9ED1", "ctx": "\u6211\u4E4B\u524D\u6709\u4E00\u6B21\u73A9\u72F8\u732B\u6CA1\u62FF\u5230\u6697\u9ED1\u6212\u6307\uFF0C\u8865\u4E86\u4E00\u5F20\u5F39\u5F13\uFF0C\u90A3\u4E00\u56DE\u5408\u53D1\u73B0\u6211\u4E00\u5957\u8FDE\u62DB\u628A\u5BF9\u9762\u5C0F\u9ED1\u6253\u897F\u4E86[\u601D\u8003][\u601D\u8003][\u601D\u8003]\u4ECE\u90A3\u65F6\u5019\u6211\u5C31\u77E5\u9053\u4E86\u72F8\u732B\u4E0D\u4E00\u5B9A\u8981\u51FA\u6EE1\u51B7\u786E[\u60CA\u559C][\u60CA\u559C][\u60CA\u559C]", "source": "comment", "bvid": "BV1WqNaeiEQh", "like": 2, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u5C0F\u9EC4", "ctx": "\u673A\u52C3\u52C3\uFF1F\u5C31\u7B97\u84DD\u8272\u51B7\u5374\u88C5\u4E5F\u975E\u5E38\u9002\u5408\u5C0F\u9EC4\uFF0C\u5F69\u8272\u5C31\u76F4\u63A5\u65E0\u654C\uFF0C\u4E24\u79D2\u56DE\u4E00\u767E\u591A\uFF0C\u53CC\u4EBA\u6A21\u5F0F\u53EF\u4EE5\u8BF4\u57FA\u672C\u65E0\u654C\uFF0C\u6211\u89C9\u5F97\u7F3A\u70B9\u5C31\u662F\u6BD4\u8F83\u4F9D\u8D56\u4E13\u5C5E\uFF0C\u4E0D\u7136\u6570\u503C\u57FA\u672C\u8C08\u4E0D\u4E0A\uFF0C\u524D\u671F\u666E\u653B15\u70B9\u4F24\u5BB3[\u5FAE\u7B11]\uFF0C\u5251\u6C14\u66F4\u662F\u6253\u4E0D\u5230\u4EBA\uFF0C\u6253\u5230\u4EBA\u4E5F\u624D50\u70B9[\u5FAE\u7B11]\u5148\u522B\u8BF4\u6211\u8FD9\u7ED3\u679C\u4E0D\u51C6\u786E\uFF0C\u6211\u4F20\u5947\u5B97\u5E08\u5C0F\u9EC4[\u5403\u74DC]", "source": "comment", "bvid": "BV1WqNaeiEQh", "like": 2, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u7EFF", "ctx": "\u7262\u9EC4\u54EA\u91CC\u5F31\u4E86\uFF0C\u5E26\u4E2A\u5C0F\u7EFF\u53CC\u96F7\u7F5A\uFF0C\u4E0D\u8981\u76F4\u63A5\u53BB\u4EBA\u7FA4\u91CC\u627E\u6253\uFF0C\u76F4\u63A5\u627E\u843D\u5355\u7684\u89C1\u4EBA\u5C31\u6EDA\uFF0C\u4E24\u4E2A\u96F7\u7F5A\u52A0\u53D8\u5F62\u672F\u8C01\u4E0D\u6B7B\uFF1F\u800C\u4E14\u8FD8\u514B\u5236\u67D0\u6CE5\u9CC5\uFF0C\u600E\u4E48\u8BF4\u4E5F\u662FT1\u7EA7\u522B\uFF0C\u4E13\u5C5E\u968F\u4FBF\u6765\u4E00\u4E2A\uFF08\u9664\u4E86\u9F99\u5377\u65CB\u98CE\u65A9\uFF09\u90FD\u662F\u7279\u522B\u5F3A\u7684\u5B58\u5728\uFF0C\u4F60\u53EA\u8981\u5728\u6EDA\u52A8\u7ED3\u675F\u524D\u4E0D\u8981\u8D2A\u8F93\u51FA\u7ACB\u5373\u9003\u79BB\u6218\u573A\uFF0C\u57FA", "source": "comment", "bvid": "BV1WqNaeiEQh", "like": 2, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u9EC4", "ctx": "\u89C1\u4EBA\u5C31\u6EDA\uFF0C\u4E24\u4E2A\u96F7\u7F5A\u52A0\u53D8\u5F62\u672F\u8C01\u4E0D\u6B7B\uFF1F\u800C\u4E14\u8FD8\u514B\u5236\u67D0\u6CE5\u9CC5\uFF0C\u600E\u4E48\u8BF4\u4E5F\u662FT1\u7EA7\u522B\uFF0C\u4E13\u5C5E\u968F\u4FBF\u6765\u4E00\u4E2A\uFF08\u9664\u4E86\u9F99\u5377\u65CB\u98CE\u65A9\uFF09\u90FD\u662F\u7279\u522B\u5F3A\u7684\u5B58\u5728\uFF0C\u4F60\u53EA\u8981\u5728\u6EDA\u52A8\u7ED3\u675F\u524D\u4E0D\u8981\u8D2A\u8F93\u51FA\u7ACB\u5373\u9003\u79BB\u6218\u573A\uFF0C\u57FA\u672C\u4E0A\u5927\u62DB30%\u514D\u4F24\u6CA1\u4EBA\u6253\u5F97\u52A8\u4F60\uFF0C\u800C\u4E14\u96BE\u9053\u5FD8\u4E86\u751F\u673A\u52C3\u52C3\uFF1F\u5C31\u7B97\u84DD\u8272\u51B7\u5374\u88C5\u4E5F\u975E\u5E38\u9002\u5408\u5C0F\u9EC4\uFF0C\u5F69\u8272\u5C31\u76F4\u63A5", "source": "comment", "bvid": "BV1WqNaeiEQh", "like": 2, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u9ED1\u62F3", "ctx": "\u9ED1\u62F3\u7684\u4E00\u6280\u80FD\u548C\u5927\u62DB\u4F1A\u5403\u6EE1\u7684\u9976\u820C\u7684\u4F24\u5BB3\u3002\u4E3B\u64AD\uFF0C\u4E3B\u64AD\uFF0C\u4F60\u53EF\u4EE5\u6D4B\u8BD5\u4E00\u4E0B\u73A9\u9976\u820C\u6253\u9ED1\u62F3\uFF0C\u6211\u5DF2\u7ECF\u73A9\u9976\u820C\u8FDE\u8D62\u4E09\u573A\u4E86", "source": "comment", "bvid": "BV1WymZBsE1z", "like": 2, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u9ED1\u62F3", "ctx": "\u9ED1\u62F3\u7684\u4E00\u6280\u80FD\u548C\u5927\u62DB\u4F1A\u5403\u6EE1\u7684\u9976\u820C\u7684\u4F24\u5BB3\u3002\u4E3B\u64AD\uFF0C\u4E3B\u64AD\uFF0C\u4F60\u53EF\u4EE5\u6D4B\u8BD5\u4E00\u4E0B\u73A9\u9976\u820C\u6253\u9ED1\u62F3\uFF0C\u6211\u5DF2\u7ECF\u73A9\u9976\u820C\u8FDE\u8D62\u4E09\u573A\u4E86", "source": "comment", "bvid": "BV1WymZBsE1z", "like": 2, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u7EFF", "ctx": "\u5C0F\u7EFF\u4E00\u6253\u56DB\u53EF\u66FE\u89C1\u8FC7\uFF0CCD\u4E00\u79D2\uFF0C\u547D\u4E2D\u518D\u51CF\u4E00\u79D2\uFF0C\u4E8C\u6280\u80FD\u4E0D\u8981\u94B1\u7684\u5F80\u5916\u6254[\u6ED1\u7A3D]", "source": "comment", "bvid": "BV1ZS411P7E4", "like": 2, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Majority", "match": "\u5927\u90E8\u5206", "hero": "\u9976\u820C", "ctx": "150\u4F24\u5BB3\u7EF0\u7EF0\u6709\u4F59\u7684\u9762\u677F\u3002\u672C\u8EAB\u4E00\u6280\u80FD\u500D\u7387\u9AD8\u5728\u4E8C\u7EA7\u6218\u91CC\u975E\u5E38\u597D\u7528\uFF0C\u4E09\u6280\u80FD\u53EF\u4EE5\u5361\u5730\u5757\u6216\u8005\u9632\u7A81\u51FB\u3002\u672C\u4F53\u5177\u5907\u4E00\u5B9A\u5F00\u56E2\u80FD\u529B\u548C\u653B\u51FB\u80FD\u529B\u3002\u72F8\u732B\u771F\u7684\u5F88\u514B\u5E02\u9762\u4E0A\u5927\u90E8\u5206\u4E09\u4F53\u4EBA\u3002\u6700\u514B\u5236\u7684\u662F\u9976\u820C\uFF0C\u4E09\u4E2A\u6280\u80FD\u90FD\u80FD\u8BA9\u9976\u820C\u514B\u6210\u5C0F\u4E11\u3002\u5982\u679C\u4F60\u6709\u5F02\u8BAE\u7684\u8BDD\u53EF\u4EE5\u81EA\u5DF1\u8BD5\u8BD5\uFF0C\u53CD\u6B63\u6211\u5DF2\u7ECF\u5728\u723D\u4E86", "source": "comment", "bvid": "BV1aMNUe8E9T", "like": 2, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Majority", "match": "\u57FA\u672C\u90FD", "hero": "\u5C0F\u9ED1", "ctx": "\u6559\u6388\u53D1\u665A\u4E86\uFF0C\u5C0F\u84DD\u5DF2\u7ECF\u4FEE\u4E86\uFF0C\u8FD8\u6709\u73B0\u5728\u5C0F\u9ED1\u7684\u624B\u611F\u5F88\u53F2\uFF0C\u4EE5\u53CA\u4E00\u5806\u5361\u6697\u6539\uFF0C\u800C\u4E14\u57FA\u672C\u90FD\u662F\u524A\u5F31[\u8FA3\u773C\u775B]", "source": "comment", "bvid": "BV1p6421f7j6", "like": 2, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u9ED1\u62F3", "ctx": "\u4E3B\u64AD\u4E3B\u64AD\u6211\u5C31\u5269\u683C\u8C03\u4E86\u6211\u80FD\u73A9\u9ED1\u62F3\u5417", "source": "comment", "bvid": "BV1uhm2BvEDS", "like": 2, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u9ED1\u62F3", "ctx": "\u4E3B\u64AD\u4E3B\u64AD\u6211\u5C31\u5269\u683C\u8C03\u4E86\u6211\u80FD\u73A9\u9ED1\u62F3\u5417", "source": "comment", "bvid": "BV1uhm2BvEDS", "like": 2, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u5C0F\u84DD", "ctx": "\u7684\u5F88\u96BE\u53D7\uFF0C\u4F46\u662F\u8DF3\u6B65\u7684\u901F\u5EA6\u5F88\u96BE\u5207\u8FDC\u8DDD\u79BB\u8106\u76AE\u6BD4\u5982\u5C0F\u84DD\u800C\u4E14\u901F\u5EA6\u4E5F\u4E0D\u5982\u75BE\u6B65\u6D41\uFF0C\u5BB9\u6613\u88AB\u53CD\u5E94\uFF0C\u6240\u4EE5\u6211\u5EFA\u8BAE\u73A9\u9E21\u5757\u7684\u65F6\u5019\u7B49\u8C61\u7684\u6CE1\u6CE1\u7528\u5B8C\u4E86\u4E4B\u540E\u518D\u51FA\u53BB\u5207\u8106\u76AE\u6216\u8005\u524D\u671F\u5148\u8EB2\u8349\u4E1B\uFF0C\u7B49\u4ED6\u4EEC\u7684\u524D\u6392\u538B\u8FC7\u6765\u518D\u51FA\u53BB\u5207\u540E\u6392\uFF0C\u9047\u5230\u9976\u820C\u8C61\u771F\u7684\u4E0D\u80FD\u731B\u51B2\uFF0C\u53E6\u5916\u5176\u5B9E\u6211\u89C9\u5F97\u84C4\u529B\u91CD\u51FB\u5237\u5230\u8138\u4E0A\u5982\u679C\u6709\u522B\u7684\u597D\u5361\u5C31\u4E0D\u8981", "source": "comment", "bvid": "BV1en7uzrEHv", "like": 16, "author": "\u5927\u7B52\u6728\u72D7\u86CBGODER", "auth": 7.687954636546729 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u84DD", "ctx": "\u5B8C\u4E86\u4E4B\u540E\u518D\u51FA\u53BB\u5207\u8106\u76AE\u6216\u8005\u524D\u671F\u5148\u8EB2\u8349\u4E1B\uFF0C\u7B49\u4ED6\u4EEC\u7684\u524D\u6392\u538B\u8FC7\u6765\u518D\u51FA\u53BB\u5207\u540E\u6392\uFF0C\u9047\u5230\u9976\u820C\u8C61\u771F\u7684\u4E0D\u80FD\u731B\u51B2\uFF0C\u53E6\u5916\u5176\u5B9E\u6211\u89C9\u5F97\u84C4\u529B\u91CD\u51FB\u5237\u5230\u8138\u4E0A\u5982\u679C\u6709\u522B\u7684\u597D\u5361\u5C31\u4E0D\u8981\u62FF\u4E86\uFF0C\u56E0\u4E3A\u62FF\u4E86\u84C4\u529B\u91CD\u51FB\u60F3\u8981\u5F88\u597D\u7684\u653B\u51FB\u53CD\u9988\u8840\u91CF\u5C31\u4F1A\u6BD4\u8F83\u4F4E\uFF0C\u5BF9\u4E8E\u73B0\u5728\u7684\u5F3A\u52BF\u5C04\u624B\u4ED9\u4EBA\u638C\u5C0F\u7C89\u592A\u9633\u6216\u8005\u5C0F\u84DD\u90FD\u6709\u6CA1\u6253\u5230\u4EBA\u5C31\u6709\u88AB\u79D2", "source": "comment", "bvid": "BV1en7uzrEHv", "like": 16, "author": "\u5927\u7B52\u6728\u72D7\u86CBGODER", "auth": 7.687954636546729 }, { "kind": "Majority", "match": "\u5F88\u591A\u4EBA", "hero": "\u9976\u820C", "ctx": "\u4E0A\u5230\u4E86\u7EA2\u6807\uFF0C\u5E76\u4E14\u5341\u51E0\u5C40\u90FD\u9047\u4E0D\u5230\u540C\u884C\u6216\u8005\u4E13\u514B\uFF0C\u8BF4\u5B9E\u8BDD\uFF0C\u521A\u5F00\u59CB\u73A9\u9E21\u5757\u7684\u65F6\u5019\uFF0C\u6CA1\u6709\u4EC0\u4E48\u4EBA\u73A9\u8C61\uFF0C\u5207\u8106\u76AE\u7684\u8DEF\u4E0A\u5341\u5206\u987A\u5229\uFF0C\u4F46\u662F\u540E\u6765\u56E0\u4E3A\u9E21\u5757\u7684\u4E00\u6280\u80FD\u4F18\u5316\uFF0C\u5F88\u591A\u4EBA\u56E0\u4E3A\u5979\u7684\u8D85\u8DD1\u73A9\u6CD5\u5165\u4E86\u5751\uFF0C\u4E3A\u4E86\u5E94\u5BF9\u8FD9\u79CD\u60C5\u51B5\u5C31\u6709\u5F88\u591A\u4EBA\u5F00\u59CB\u73A9\u8C61\uFF0C\u8C61\u8FD9\u4E2A\u82F1\u96C4\u6211\u89C9\u5F97\u5BF9\u4E8E\u9E21\u5757\u771F\u7684\u662F\u5B8C\u514B\uFF0C\u7279\u522B\u662F\u5F53\u8C61\u5B8C\u5168\u4FDD\u8106", "source": "comment", "bvid": "BV1en7uzrEHv", "like": 16, "author": "\u5927\u7B52\u6728\u72D7\u86CBGODER", "auth": 7.687954636546729 }, { "kind": "Majority", "match": "\u5F88\u591A\u4EBA", "hero": "\u9976\u820C", "ctx": "\uFF0C\u521A\u5F00\u59CB\u73A9\u9E21\u5757\u7684\u65F6\u5019\uFF0C\u6CA1\u6709\u4EC0\u4E48\u4EBA\u73A9\u8C61\uFF0C\u5207\u8106\u76AE\u7684\u8DEF\u4E0A\u5341\u5206\u987A\u5229\uFF0C\u4F46\u662F\u540E\u6765\u56E0\u4E3A\u9E21\u5757\u7684\u4E00\u6280\u80FD\u4F18\u5316\uFF0C\u5F88\u591A\u4EBA\u56E0\u4E3A\u5979\u7684\u8D85\u8DD1\u73A9\u6CD5\u5165\u4E86\u5751\uFF0C\u4E3A\u4E86\u5E94\u5BF9\u8FD9\u79CD\u60C5\u51B5\u5C31\u6709\u5F88\u591A\u4EBA\u5F00\u59CB\u73A9\u8C61\uFF0C\u8C61\u8FD9\u4E2A\u82F1\u96C4\u6211\u89C9\u5F97\u5BF9\u4E8E\u9E21\u5757\u771F\u7684\u662F\u5B8C\u514B\uFF0C\u7279\u522B\u662F\u5F53\u8C61\u5B8C\u5168\u4FDD\u8106\u76AE\u7684\u65F6\u5019\uFF0C\u5B83\u7684\u63A7\u5236\u52A0\u4E0A\u522B\u7684\u89D2\u8272\u7684\u8F93\u51FA\u4F1A\u5BFC\u81F4\u9E21\u5757\u5728\u5207", "source": "comment", "bvid": "BV1en7uzrEHv", "like": 16, "author": "\u5927\u7B52\u6728\u72D7\u86CBGODER", "auth": 7.687954636546729 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u9ED1", "ctx": "\u54C8\u54C8\u54C8\uFF0C\u6211\u8E0F\u9A6C\u53C8\u6765\u4E86[doge_\u91D1\u7B8D][doge_\u91D1\u7B8D]\u4E3B\u64AD\u7684\u8BB8\u613F\u5E01\u6211\u5C31\u4E0D\u8981\uFF0C\u8FD9\u73A9\u610F\u513F\u4E0D\u5C31\u662F\u5A31\u4E50\u561B \u4F5C\u4E3A\u7B11\u563F\u7B11\u70C2\u8001\u73A9\u5BB6 \u5FC5\u987B\u505A\u5C0F\u9ED1\uFF01\uFF01\uFF01\u7136\u540E\u518D\u7262\u5927[\u5472\u7259][\u5472\u7259] \u6211\u5148\u505A\u4E2A\u5C0F\u9ED1\u5361\u724C\u5F00\u5F00\u5473 \u5C0F\u9ED1\u73B0\u5728\u505A\u795E.\u7CFB\u5217\u4F1A\u4E0D\u4F1A\u592A\u65E9\uFF1F \u6240\u4EE5\u6211\u5148\u4E0D\u5F04\u795E.\u7CFB\u5217\u4E86 \u540D\u79F0:\u88C2\u53D8\u60CA\u5413 ", "source": "comment", "bvid": "BV1ceZ2YJEn3", "like": 10, "author": "\u5927\u7B52\u6728\u72D7\u86CBGODER", "auth": 7.687954636546729 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u5C0F\u9ED1", "ctx": "\u54C8\u54C8\u54C8\uFF0C\u6211\u8E0F\u9A6C\u53C8\u6765\u4E86[doge_\u91D1\u7B8D][doge_\u91D1\u7B8D]\u4E3B\u64AD\u7684\u8BB8\u613F\u5E01\u6211\u5C31\u4E0D\u8981\uFF0C\u8FD9\u73A9\u610F\u513F\u4E0D\u5C31\u662F\u5A31\u4E50\u561B \u4F5C\u4E3A\u7B11\u563F\u7B11\u70C2\u8001\u73A9\u5BB6 \u5FC5\u987B\u505A\u5C0F\u9ED1\uFF01\uFF01\uFF01\u7136\u540E\u518D\u7262\u5927[\u5472\u7259][\u5472\u7259] \u6211\u5148\u505A\u4E2A\u5C0F\u9ED1\u5361\u724C\u5F00\u5F00\u5473 \u5C0F\u9ED1\u73B0\u5728\u505A\u795E.\u7CFB\u5217\u4F1A\u4E0D\u4F1A\u592A\u65E9\uFF1F \u6240\u4EE5\u6211\u5148\u4E0D\u5F04\u795E.\u7CFB\u5217\u4E86 \u540D\u79F0:\u88C2\u53D8\u60CA", "source": "comment", "bvid": "BV1ceZ2YJEn3", "like": 10, "author": "\u5927\u7B52\u6728\u72D7\u86CBGODER", "auth": 7.687954636546729 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u5C0F\u9ED1", "ctx": "\u7136\u540E\u518D\u7262\u5927[\u5472\u7259][\u5472\u7259] \u6211\u5148\u505A\u4E2A\u5C0F\u9ED1\u5361\u724C\u5F00\u5F00\u5473 \u5C0F\u9ED1\u73B0\u5728\u505A\u795E.\u7CFB\u5217\u4F1A\u4E0D\u4F1A\u592A\u65E9\uFF1F \u6240\u4EE5\u6211\u5148\u4E0D\u5F04\u795E.\u7CFB\u5217\u4E86 \u540D\u79F0:\u88C2\u53D8\u60CA\u5413 \u7B49\u7EA7:\u7D2B\u5361\uFF08\u8981\u662F\u4E3B\u64AD\u89C9\u5F97\u592A\u5F3A\u53EF\u4EE5\u80FD\u6210\u5F69\u5361\uFF09 \u4F5C\u7528:\u5C0F\u9ED1\u671D\u522B\u4EBA\u653E\u7BB1\u7684\u65F6\u5019\uFF0C\u5F88\u5BB9\u6613\u4F1A\u88AB\u80CC\u540E\u5077\u88AD\uFF0C\u592A\u53EF\u601C\u4E86\uFF0C\u6240\u4EE5\u6211\u5C31\u5236\u4F5C\u51FA\u4E86\u8FD9\u5F20\u5361\u724C[\u9634\u9669] ", "source": "comment", "bvid": "BV1ceZ2YJEn3", "like": 10, "author": "\u5927\u7B52\u6728\u72D7\u86CBGODER", "auth": 7.687954636546729 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u84DD", "ctx": "\u8BF4\u5C0F\u84DD\u5F31\u5427\uFF0C\u5237\u5230\u56DB\u5E7B\u795E\u4E00\u70AE\u4E00\u4E2A\u5766\u514B\uFF0C\u5C0F\u84DD\u7684\u4F4D\u7F6E\u633A\u5C34\u5C2C\u7684\uFF0C\u5982\u679C\u662F\u8089\u88C5\u7684\u8BDD\uFF0C\u5BF9\u9762\u73A9\u4F24\u5BB3\u7684\u5C0F\u84DD\uFF0C\u76F4\u63A5\u628A\u6211\u79D2\uFF0C\u5982\u679C\u6211\u73A9\u4F24\u5BB3\u7684\u8BDD\uFF0C\u5237\u4E0D\u5230\u597D\u5361\u88AB\u79D2\u{1F62D}\uFF0C\u4E0D\u8981\u6C42\u52A0\u7684\u591A\u5F3A\uFF0C\u53EA\u8981\u6C42\u8C03\u56DE\u5F3A\u5EA6\u{1F62D}\u{1F62D}\u{1F62D}\u{1F62D}", "source": "comment", "bvid": "BV11gKVzyELm", "like": 1, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u592A\u5976\u56E2", "ctx": "\u4E3B\u64AD\u4E3B\u64AD\uFF0C\u4F60\u7684\u592A\u5976\u56E2\u592A\u5403\u592A\u5403\u64CD\u4F5C\u4E86\uFF0C\u6709\u6CA1\u6709\u66F4\u597D\uFF1F", "source": "comment", "bvid": "BV19ursYMEXx", "like": 1, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u592A\u5976\u56E2", "ctx": "\u4E3B\u64AD\u4E3B\u64AD\uFF0C\u4F60\u7684\u592A\u5976\u56E2\u592A\u5403\u592A\u5403\u64CD\u4F5C\u4E86\uFF0C\u6709\u6CA1\u6709\u66F4\u597D\uFF1F", "source": "comment", "bvid": "BV19ursYMEXx", "like": 1, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u4ED4\u4ED4\u718A", "ctx": "\u65AD\u5BFC\u81F4\u6218\u7565\u4EF7\u503C\u9510\u51CF - \u{1F9DF}\u4ED4\u4ED4\u718A\u6CA6\u4E3AT3\u57AB\u5E95\uFF0C\u62B1\u4EBA\u5931\u8BEF\u7387\u8FC7\u9AD8\u4E14\u751F\u5B58\u80FD\u529B\u5012\u9000\u660E\u663E - \u{1F418}\u5C0F\u8C61\u591A\u591A\u5750\u7A33T0.5\u738B\u5EA7\uFF0C\u6CE1\u6CE1\u8FFD\u8E2A+\u63A7\u5236\u94FE\u4F53\u7CFB\u582A\u79F0\u524D\u671F\u65E0\u654C\u7684\u5B58\u5728 --\u5185\u5BB9\u7531@AI\u89C6\u9891\u603B\u7ED3 \u751F\u6210\uFF0C\u4EC5\u4F9B\u53C2\u8003\u3010AI\u5DE5\u5177\u5173\u6CE8\u81EA\u53D6\u3011", "source": "comment", "bvid": "BV1CG3yzGEVJ", "like": 1, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "BP", "match": "\u5FC5\u9009", "hero": "\u9B54\u9B3C\u86CB", "ctx": "\u6253\uFF0C\u5C5E\u4E8E\u4E07\u91D1\u6CB9\uFF0C\u4E0D\u7BA1\u653E\u5728\u54EA\u4E2A\u961F\u4F0D\u91CC\u90FD\u5F88\u9002\u914D\uFF0C\u53EF\u4EE5\u7684\u8BDD\u518D\u9009\u4E2A\u6012\u6C14\u51B2\u5929 \u6700\u540E\u5C31\u662F\u6211\u6700\u559C\u6B22\u7684\u5168\u4F24\u4E86\uFF01\uFF01\uFF01\u51E0\u4E4E\u90FD\u9009\u653B\u51FB\u724C\uFF01\u84C4\u529B\u91CD\u51FB\uFF0C\u9739\u96F3\u65A7\uFF0C\u8D85\u80FD\u5F39\u5F13\u5FC5\u9009\uFF0C\u518D\u968F\u4FBF\u52A0\u70B9\u66B4\u51FB\u724C\uFF0C\u4E00\u62F3\u4E0B\u53BB\u52A0\u4E0A\u66B4\u51FB\u4F24\u5BB3\u80FD\u6709500\u591A\uFF01\uFF01\uFF01\u5982\u679C\u4F60\u9B54\u9B3C\u86CB\u4F1A\u6253\u53CC\u5200\uFF08\u62F3\uFF09\uFF0C\u4E24\u4E0B\u5C31\u662F\u4E00\u5343\uFF01\uFF01\uFF01\u5F53\u7136\u8FD9\u662F\u6211\u6CA1", "source": "comment", "bvid": "BV1EC411r71Z", "like": 1, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u9B54\u9B3C\u86CB", "ctx": "\u4E0D\u7BA1\u662F\u524D\u671F\u8FD8\u662F\u540E\u671F\uFF0C\u7EFF\u8089\u662F\u6700\u5F3A\u7684 \u642D\u914D\u4E2A\u4ED4\u4ED4\u718A\u6216\u8005\u50F5\u5C38\uFF0C\u57FA\u672C\u4E0A\u5C31\u80FD\u4E71\u6740 \u6211\u76EE\u524D\u6253\u4E8630\u591A\u628A\u96F6\u8D25\uFF08\u4E0D\u662F\u6211\u5439\uFF0C\u53D8\u5F62\u672F\u662F\u771F\u7684\u5F3A\uFF0C\u5343\u8840\u9B54\u9B3C\u86CB\u76F4\u63A5\u79D2", "source": "comment", "bvid": "BV1GDw8eME6j", "like": 1, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u73AB\u7470\u9A91\u58EB", "ctx": "\u542C\u5B8C\u540E\u7ACB\u523B\u53BB\u8BD5\u4E86\u4E00\u628A\uFF0C\u5BF9\u9762\u51FA\u534A\u8089\u7684\u73AB\u7470\u9A91\u58EB\uFF0C\u628A\u6211\u4EEC\u5BF9\u961F3\u4E2A\u4EBA\u7ED9\u5E72\u6389\u4E86\u3002\u6211\u56E0\u4E3A\u524D\u671F\u51FA\u70B9\u8089\uFF0C\u961F\u53CB\u53C8\u628A\u9A91\u58EB\u5927\u62DB\u7ED9\u625B\u4E86\uFF0C\u6CA1\u88AB\u5E72\u6389\u3002\u6211\u5C31\u4E00\u76F4\u5BF9\u5BF9\u9762\u8F70\u70B8\u3002\u786C\u751F\u751F\u628A\u4ED6\u4EEC\u8017s\u4E86\uFF0Cup\u4E3B\u7684\u8BB2\u89E3\u771F\u7684\u597D\u7528[\u661F\u661F\u773C][\u661F\u661F\u773C][\u661F\u661F\u773C][\u661F\u661F\u773C][\u661F\u661F\u773C][\u661F\u661F\u773C][\u661F\u661F\u773C]", "source": "comment", "bvid": "BV1GDw8eME6j", "like": 1, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u6D77\u745F", "ctx": "\u70B9\u3002\u4E11\u5B50\u54E5\uFF0C\u8FD9\u4E2A\u4E5F\u4E0D\u5EFA\u8BAE\u65B0\u624B\u53BB\u73A9\u3002\u56DB\u7EA7\u5EFA\u8BAE\u9009\u6781\u9650\u91CD\u542F\u30022v8\u6BD4\u8F83\u597D\uFF0C\u98CE\u5411\u548C\u6D77\u745F\u840C\u65B0\u5E94\u8BE5\u662F\u53EF\u4EE5\u4E0A\u624B\u7684\u3002\u6D77\u745F\u7684\u5200\u6C14\u6700\u957F\u3002\u98CE\u5411\u4ED6\u7684\u56DB\u7EA7\u624D\u597D\u73A9\u3002\u5EFA\u8BAE\u4E0D\u8981\u53BB\u73A92v8\uFF0C\u56E0\u4E3A5\u7EA7\u4ED6\u7684\u67DC\u5B50\u5C31\u6709\u9650\u5236\u4E86\u3002\u5C31\u51FA\u8FD9\u4E48\u591A\uFF0C\u7D2F\u6B7B\u4E86\u3002", "source": "comment", "bvid": "BV1KfrMBgECS", "like": 1, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Majority", "match": "\u5927\u90E8\u5206", "hero": "\u5C0F\u7EFF", "ctx": "\u6728\u4E43\u4F0A\u786E\u5B9E\u5927\u524A\u5F31\uFF0C\u4F46\u5B9E\u9645\u4E0A\u5F3A\u5EA6\u8FD8\u662F\u5F88\u9AD8\uFF0C\u7279\u522B\u662F\u53CC\u4EBA\uFF0C\u5E26\u4E2A\u5C0F\u7EFF\u5C31\u4E71\u6740\uFF0C\u53CD\u6B63\u6BD4\u7EA2\u7EFF\u5F3A[\u7B11\u54ED] \u6559\u6388\u4EE5\u540E\u8BC4\u8BBA\u5F3A\u5EA6\u80FD\u4E0D\u80FD\u5206\u6210\u53CC\u4EBA\u548C\u56DB\u4EBA\uFF0C\u6211\u770B\u6559\u6388\u7D20\u6750\u5927\u90E8\u5206\u90FD\u662F\u56DB\u4EBA\u7684\uFF0C\u53EF\u53CC\u4EBA\u60C5\u51B5\u5C31\u5927\u53D8\u4E86\uFF0C\u5C0F\u7C89\u53CC\u4EBA\u5F3A\u5EA6\u80FD\u6076\u5FC3\u6B7B\u4EBA[\u65E0\u8BED]", "source": "comment", "bvid": "BV1Pd3ZznEsZ", "like": 1, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u8001\u5927", "ctx": "\uFF0C\u4E8C\u8DDF\u968F\u4E00\u7ED3\u675F\uFF1B\u6709\u4E00\u5C42\uFF0C\u518D\u6253\uFF0C\u518D\u53E0\u4E00\u5C42\uFF0C\u4E00\u8DDF\u968F\u4E8C\u7ED3\u675F\uFF09\uFF1F\u7B2C\u4E09\uFF0C\u4E00\u4E9B\u7279\u6548\u6D41\uFF08\u5982\u5DE8\u4EBA\u624B\u5957\uFF0C\u75DB\u75DB\u75DB\uFF0C\u6CE2\u6BB5\u5E72\u6270\uFF0C\u5F69\u5361\u707C\u70E7\uFF0C\u53CD\u5F39\u7B49\uFF09\u4F1A\u4E0D\u4F1A\u5224\u5B9A\u4E3A\u6280\u80FD\uFF08\u8BB0\u5F97\u4EE5\u524D\u6709\u4EBA\u8BF4\u8FC7\uFF0C\u53CD\u5F39\u5F39\u53EF\u4EE5\u89E6\u53D1\u8001\u5927\u7684\u6012\u6C14\u51B2\u5929\uFF09\uFF1F\u7B2C\u56DB\uFF0C\u50F5\u5C38\u86CB\u6C38\u4E45\u5B58\u5728\uFF0C\u8FD8\u662F\u8DDF\u968F\u4E00\u5C40\uFF0C\u8FD8\u662F\u4E00\u76F4\u8DDF\u968F\uFF0C\u76F4\u5230\u6B7B\u4EA1\uFF1F", "source": "comment", "bvid": "BV1UL65Y8E4m", "like": 1, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u51B7\u786E\u5176\u5B9E\u6211\u5FC3\u4E2D\u5DF2\u7ECF\u70B8\u4E86\u6211\u6478\u4E0D\u5230\u4ED6\uFF0C\u9664\u975E\u6709\u751F\u673A\u52C3\u52C3\u8BA9\u6211\u6D3B\u5230\u7F29\u5708\u5927\u62DB\u547C\u98DE\u4ED6\uFF0C\u6700\u6700\u6700\u8BA8\u538C\u7684\u662F \u4E00\u6280\u80FD\u6253\u98DE\u63A5\u5927 \u888B\u9F20\u7528\u766B\u5B50\u62A4\u76FE\u786C\u625B\u6216\u4E00\u6280\u80FD\u95EA\u8D70\u7684\uFF0C\u5728\u524D\u671F\u7B2C\u4E8C\u56DE\u5408\u6CA1\u6709\u62FF\u5230\u51B7\u786E\u6211\u5927\u62DB21\u79D2\u4E00\u4E2A\u5F88\u8D35\u7684\u554A\u8279\uFF01[\u5927\u54ED][\u5927\u54ED][\u5927\u54ED]\uFF08\u867D\u7136\u6211\u4E5F\u73A9\u888B\u9F20\uFF09[\u5FAE\u7B11][\u5FAE\u7B11][\u5FAE\u7B11]", "source": "comment", "bvid": "BV1WqNaeiEQh", "like": 1, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u9ED1", "ctx": "\u5982\u679C\u6709\u73A9\u5C0F\u9ED1\uFF0C\u4F46\u662F\u4E4B\u524D\u6CA1\u73A9\u8FC7\u7684\u65B0\u624B\u73A9\u5BB6\uFF0C\u4ED6\u8BF4\u4E00\u4E0B\u54C8\uFF0C\u5C0F\u9ED1\u7684\u4E8C\u6280\u80FD\u9690\u8EAB\u662F\u4F1A\u5E26\u6765\u4E00\u4E2A\u5F3A\u5316\u666E\u653B\u7684\uFF0C\u8BB0\u4F4F\u54C8\uFF0C\u4E0D\u8981\u53EA\u5F53\u505A\u8D34\u8FD1\u8DDD\u79BB\u7684\u65B0\u624B\u73A9\u5BB6\uFF0C\u8BB0\u4F4F\u54C8\uFF0C\u8FD9\u4E2A\u5F88\u5173\u952E\uFF0C\u6211\u5F53\u65F6\u5C31\u56E0\u4E3A\u5E74\u5C11\u8F7B\u72C2\u800C\u5FD8\u8BB0\u4E86\u8FD9\u4E2A\u5F3A\u5316\u666E\u653B", "source": "comment", "bvid": "BV1ZS411P7E4", "like": 1, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u72F8\u732B\u5927\u529B", "ctx": "\u603B\u7ED3\u5C31\u662F\u5982\u679C\u6CA1\u6709\u4F1A\u914D\u5408\u7684\u961F\u53CB\u5343\u4E07\u4E0D\u8981\u73A9\u5931\u5FC3\u718A[\u7B11\u54ED]\u53EF\u4EE5\u8BF4\u57FA\u672C\u4E0A\u6CA1\u6709\u4F24\u5BB3\u4E3B\u8981\u90FD\u662F\u63A7\u5236\u53EF\u4EE5\u914D\u5408\u5C0F\u84DD\u8FD9\u79CD\u5927\u62DB\u505C\u7559\u65F6\u95F4\u957F\uFF0C\u4F24\u5BB3\u9AD8\u7684\u89D2\u8272[\u7B11\u54ED]\u4ED4\u4ED4\u718A\u53EF\u4EE5\u548C\u5C0F\u7EFF\u7EC4\u6210\u65E0\u9650\u56DE\u8840\u6D41\uFF0C\u6838\u5FC3\u5C31\u662F\u62FF\u4E00\u5F20\u6CBB\u7597\u4F1A\u7ED9\u8303\u56F4\u5185\u654C\u4EBA\u9020\u6210\u4F24\u5BB3\u7684\u5361[\u7B11\u54ED]\u72F8\u732B\u5927\u529B\u8FD9\u4E2A", "source": "comment", "bvid": "BV1ZS411P7E4", "like": 1, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Majority", "match": "\u5927\u90E8\u5206", "hero": "\u7476\u5149\u661F\u661F\u9A6C", "ctx": "\u51B7\u77E5\u8BC6 \u73B0\u5728\u6CA1\u4EBA\u73A9\u7476\u5149\u661F\u661F\u9A6C\u4E0A \u56E0\u4E3A\u8FD9\u4E2A\u89D2\u8272\u5145\u94B1\u6D3B\u52A8\u5DF2\u7ECF\u6CA1\u4E86 \u800C\u4E14\u53C8\u8D35 \u96F6\u6C2A\u73A9\u5BB6\u5927\u90E8\u5206\u90FD\u5728\u8D85\u71C3\u91CC\u9762 \u6240\u4EE5\u6CA1\u51E0\u4E2A\u4EBA\u5728\u73A9\u8FD9\u4E2A\u4E86", "source": "comment", "bvid": "BV1bTMU63Ea2", "like": 1, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u5C0F\u7C89", "ctx": "\u672C\u4EBA\u7EA2\u6807\u5C0F\u592A\u9633\uFF0C\u53EF\u4EE5\u548C\u5927\u5BB6\u8BF4\u8BF4\u81EA\u5DF1\u7684\u4F53\u4F1A\u4E86\uFF1A \u4E0D\u8981\u4EE5\u4E3A\u5C0F\u592A\u9633\u6539\u7248\u4EE5\u540E\u5C31\u5F88\u5F3A\u52BF\uFF0C\u5B9E\u9645\u4E0A\u9047\u5230\u5C0F\u7C89\u524D\u671F\u7167\u6837\u6253\u4E0D\u8FC7[\u7B11\u54ED]\u4F60\u5C31\u7B97\u5F00\u5F3A\u5316\u666E\u653B\uFF0C\u4E5F\u53EA\u80FD\u6253\u6389\u4ED63/4\u7684\u8840\u91CF\uFF08\u540E\u7FBF\u5C04\u65E5\uFF09 \u6709\u4E9B\u535A\u4E3B\u8BF4\u5C0F\u592A\u9633\u4F24\u5BB3\u540E\u671F\u5F88\u8D85\u6807\u2026\u62DC\u6258\u4ED6\u4EEC\u80FD\u4E0D\u80FD\u53BB\u771F\u6B63\u7684\u73A9\u4E00\u73A9\u5C0F\u592A\u9633\uFF1F\u6211\u627F\u8BA4\u5C0F\u592A\u9633\u540E\u671F\u4E00\u70AE\u80FD", "source": "comment", "bvid": "BV1btKNzcEGB", "like": 1, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u7C89", "ctx": "\u672C\u4EBA\u7EA2\u6807\u5C0F\u592A\u9633\uFF0C\u53EF\u4EE5\u548C\u5927\u5BB6\u8BF4\u8BF4\u81EA\u5DF1\u7684\u4F53\u4F1A\u4E86\uFF1A \u4E0D\u8981\u4EE5\u4E3A\u5C0F\u592A\u9633\u6539\u7248\u4EE5\u540E\u5C31\u5F88\u5F3A\u52BF\uFF0C\u5B9E\u9645\u4E0A\u9047\u5230\u5C0F\u7C89\u524D\u671F\u7167\u6837\u6253\u4E0D\u8FC7[\u7B11\u54ED]\u4F60\u5C31\u7B97\u5F00\u5F3A\u5316\u666E\u653B\uFF0C\u4E5F\u53EA\u80FD\u6253\u6389\u4ED63/4\u7684\u8840\u91CF\uFF08\u540E\u7FBF\u5C04\u65E5\uFF09 \u6709\u4E9B\u535A\u4E3B\u8BF4\u5C0F\u592A\u9633\u4F24\u5BB3\u540E\u671F\u5F88\u8D85\u6807\u2026\u62DC\u6258\u4ED6\u4EEC\u80FD\u4E0D\u80FD\u53BB\u771F\u6B63\u7684\u73A9\u4E00\u73A9\u5C0F\u592A\u9633\uFF1F\u6211\u627F\u8BA4\u5C0F", "source": "comment", "bvid": "BV1btKNzcEGB", "like": 1, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u771F\u7684\u5728\u540C\u5361\u724C\u60C5\u51B5\u4ED9\u4EBA\u638C\u4E0B\u5355\u6311\u5927\u90E8\u5206\u5C04\u624B\u90FD\u4F1A\u8F93\uFF0C\u524D\u671F\u8FD8\u597D\uFF0C\u540E\u671F\u6839\u672C\u6253\u4E0D\u8FC7\uFF0C\u6700\u591A\u4E00\u6362\u4E00", "source": "comment", "bvid": "BV1btKNzcEGB", "like": 1, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\uFF0C\u4E0D\u54032\u6BB5\u4F24\u5BB3\u548C\u63A7\u5236\uFF0C\u524A\u4E861\u6BB5\u5C31\u7B49\u4E8E\u5927\u524A\u4E86\uFF0C\u800C\u4E142\u6280\u80FD\u7206\u53D1\u4E5F\u4F4E\u4E86\uFF0C\u5168\u97601\u6280\u80FD\u6253\u4F24\u5BB3\uFF0C\u73B0\u5728\u66F4\u9700\u8981\u5806cd\u4E86\uFF0C\u5982\u679C\u961F\u53CB\u5DEE\u70B9\u5F88\u96BE\u6DF7\u5230\u88C5\u5907\u6210\u578B\uFF0C\u5F88\u5BB9\u6613\u524D\u671F\u88AB\u6309\u5230\u6B7B\uFF0C\u4E0D\u50CF\u4E4B\u524D\u90A3\u4E48\u6F47\u6D12\u4E86\uFF0C\u4E0D\u8FC7\u8FD8\u80FD\u73A9\u5C31\u662F\u4E86", "source": "comment", "bvid": "BV1fz9cYCEi5", "like": 1, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Majority", "match": "\u5927\u90E8\u5206", "hero": "\u4E3D\u8299\u5361", "ctx": "\u91CE\u6392\u5C0F\u84DD\u5927\u90E8\u5206\u6210\u5F3A\u5EA6\u5C31\u662F\u5728T0\u4E0ET10086\u5F98\u5F8A\u3002\u56E0\u4E3A\u592A\u5403\u5361\u724C\u9700\u8981\u542F\u52A8\u8D44\u91D1\uFF0C\u800C\u4E14\u4F60\u5FC5\u987B\u8981\u6253\u7684\u51C6\uFF0C\u4E0D\u7136\u7684\u8BDD\u5C31\u88AB\u961F\u53CB\u538B\u529B\u3002\u4F46\u6211\u89C9\u5F97\u4E3D\u8299\u5361\u5E94\u8BE5\u5728\u5C0F\u84DD\u4E0B\u9762\uFF0C\u4E00\u6280\u80FD\u98DE\u884C\u901F\u5EA6\u6162\u800C\u4E14\u4E0D\u80FD\u7A7F\u5899\uFF0C\u653E\u6280\u80FD\u524D\u6447\u6BD4\u5C0F\u84DD\u8FD8\u4E25\u91CD", "source": "comment", "bvid": "BV1s2RzBdEHy", "like": 1, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u5C0F\u84DD", "ctx": "\u4E3B\u64AD\u4E3B\u64AD\uFF0C\u4F60\u7814\u7A76\u7684\u5C0F\u84DD\u5361\u724C\u786E\u5B9E\u5F88\u5F3A\uFF0C\u4F46\u53EA\u52A0\u5F3A\u4E00\u4F4D\u7262\u89D2\u8272\u8FD8\u662F\u592A\u7247\u9762\u4E86\u3002\u6709\u6CA1\u6709\u5176\u4ED6\u7262\u89D2\u8272\u7684\u5361\u724C\u5462\uFF1F", "source": "comment", "bvid": "BV1aMN2eQEyg", "like": 9, "author": "\u5927\u7B52\u6728\u72D7\u86CBGODER", "auth": 7.687954636546729 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u5C0F\u84DD", "ctx": "\u4E3B\u64AD\u4E3B\u64AD\uFF0C\u4F60\u7814\u7A76\u7684\u5C0F\u84DD\u5361\u724C\u786E\u5B9E\u5F88\u5F3A\uFF0C\u4F46\u53EA\u52A0\u5F3A\u4E00\u4F4D\u7262\u89D2\u8272\u8FD8\u662F\u592A\u7247\u9762\u4E86\u3002\u6709\u6CA1\u6709\u5176\u4ED6\u7262\u89D2\u8272\u7684\u5361\u724C\u5462\uFF1F", "source": "comment", "bvid": "BV1aMN2eQEyg", "like": 9, "author": "\u5927\u7B52\u6728\u72D7\u86CBGODER", "auth": 7.687954636546729 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u84DD", "ctx": "\u7A7F\u900F\u4E13\u5BB6\u5C31\u4E0D\u8981\u505A\u6210\u4E13\u5C5E\u4E86\uFF0C\u76F4\u63A5\u52A0\u5230\u88AB\u52A8\u91CC\u5427\uFF0C\u5C0F\u84DD\u88AB\u52A8\u592A\u5F31\u4E86 \u4EBA\u6027\u5F31\u70B9\u7684\u521B\u610F\u548C\u6D41\u91CF\u53E0\u52A0\u548C\u7A7F\u900F\u4E13\u5BB6\u91CD\u5408\u4E86\uFF0C\u5EFA\u8BAE\u4E0D\u51FA\uFF0C\u4E14\u53CC\u4EBA\u592A\u8FC7\u6CA1\u7528\uFF0C\u5C0F\u84DD\u4E5F\u4E0D\u4E00\u5B9A\u6EDA\u7684\u8D77\u96EA\u7403\uFF0C\u7D2B\u5361\u5F88\u4E00\u822C \u5F31\u70B9\u6D1E\u5BDF\u548C\u4E00\u51FB\u8131\u79BB\u649E\u8F66\u4E86\uFF08\u867D\u7136\u6BD4\u5F69\u5361\u4E00\u51FB\u8131\u79BB\u5F3A", "source": "comment", "bvid": "BV1aMN2eQEyg", "like": 4, "author": "\u5927\u7B52\u6728\u72D7\u86CBGODER", "auth": 7.687954636546729 }, { "kind": "HighElo", "match": "\u56FD\u670D", "hero": "\u5C0F\u7EA2", "ctx": "\u56FD\u670D\u7262\u5E03\u73A9\u5C0F\u7EA2\u5DF2\u7ECF\u5F00\u59CB\u7B11\u4E86", "source": "comment", "bvid": "BV1qhNMepE7b", "like": 4, "author": "\u5927\u7B52\u6728\u72D7\u86CBGODER", "auth": 7.687954636546729 }, { "kind": "Majority", "match": "\u5927\u90E8\u5206", "hero": "\u5C0F\u84DD", "ctx": "\u611F\u89C9\u73B0\u5728\u5C0F\u84DD\u7684\u5927\u4F17\u73A9\u6CD5\u592A\u5355\u4E00\u5C40\u9650\u4E86\uFF0C\u5C0F\u84DD\u4F5C\u4E3A\u6D88\u8017\u6218\u6838\u5FC3\u662F\u4E0D\u53EF\u6216\u7F3A\u7684\uFF0C\u5927\u90E8\u5206\u961F\u4F0D\u90FD\u5FC5\u987B\u5E26\uFF0C\u4E00\u8FB9\u6709\u5C0F\u84DD\u4E00\u8FB9\u6CA1\u6709\u90A3\u6CA1\u6709\u7684\u90A3\u4E00\u8FB9\u53EA\u80FD\u72E0\u72E0\u51B2\u950B\uFF0C\u6253\u4E0D\u4E86\u6D88\u8017\u6218", "source": "danmaku", "bvid": "BV11gKVzyELm", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u4E2D\u671F", "hero": "\u5C0F\u84DD", "ctx": "\u4E0A\u97622\u7EA765\u7684\uFF0C\u5C0F\u84DD\u524D\u4E2D\u671F\u671F\u5361\u6B63\u5E38\u51E0\u4E4E\u662F\u4E00\u56DE\u5408\u4F24\u5BB3\u7FFB\u4E00\u500D", "source": "danmaku", "bvid": "BV11gKVzyELm", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u56FD\u670D", "hero": "\u9976\u820C", "ctx": "\u56FD\u670D\u9976\u820C\u542F\u52A8", "source": "danmaku", "bvid": "BV11gKVzyELm", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u56FD\u670D", "hero": "\u9976\u820C", "ctx": "\u56FD\u670D\u9976\u820C\u542F\u52A8", "source": "danmaku", "bvid": "BV11gKVzyELm", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u6CA1\u524D\u671F", "source": "danmaku", "bvid": "BV11gKVzyELm", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "BP", "match": "\u7981\u7528", "hero": null, "ctx": "\u6211\u561E\u4E2A\u7981\u7528\u6280\u80FD15\u79D2\u554A\u3002", "source": "danmaku", "bvid": "BV12sykBGE7L", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u56FD\u670D", "hero": "\u5C0F\u84DD", "ctx": "\u56FD\u670D\u5C0F\u84DD\u7533\u8BF7\u51FA\u6218", "source": "danmaku", "bvid": "BV13H4y1w7VK", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "BP", "match": "\u9996\u9009", "hero": "\u6DD8\u6C14\u4E38\u5B50", "ctx": "\u6DD8\u6C14\u4E38\u5B50\u7684\u4E8C\u6280\u80FD\u4E5F\u4E0D\u5403\u653B\u901F\uFF0C\u9047\u5230\u4E5F\u662F\u9996\u9009", "source": "danmaku", "bvid": "BV13H4y1w7VK", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "BP", "match": "\u7981\u7528", "hero": null, "ctx": "\u524D\u9762\u7684\u7981\u7528\u5927\u62DB\u4E0D\u80FD\u62FF\uFF0C2\u6280\u80FD\u6709bug\uFF0C\u4E0D\u5403\u51B7\u5374\u7F29\u51CF", "source": "danmaku", "bvid": "BV13H4y1w7VK", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u5C0F\u7EFF", "ctx": "\u6211\u4E0D\u77E5\u9053\u4E3A\u4EC0\u4E48\uFF0C\u4E0D\u662F\u6211\u6700\u540E\u51FA\u4E86\u4E2A\u7CBE\u6C14\u94C1\u83B2\u82B1\uFF0C\u6211\u6211\u8FD8\u771F\u6253\u4E0D\u52A8\u90A3\u4E2A\u5C0F\u7EFF\uFF0C\u8BB0\u5F97\u90A3\u4E2A\u5C0F\u7EFF\uFF0C\u82F1\u8BED\u5E94\u8BE5\u662F\u9009\u4E86\u5C0F\u5DE8\u4EBA\u548C\u7981\u6B62\u8DF3\u8DC3\uFF0C\u6839\u672C\u6253\u4E0D\u52A8", "source": "danmaku", "bvid": "BV13H4y1w7VK", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u50F5\u5C38\u535A\u58EB", "ctx": "\u50F5\u5C38\u535A\u58EB\u8FD9\u4E2A\u62A0\u56FE\u53EF\u4EE5\u5440\uFF0C\u611F\u89C9\u6BD4\u5176\u4ED6\u4E3B\u64AD\u8D28\u91CF\u597D\u591A\u4E86", "source": "danmaku", "bvid": "BV19ursYMEXx", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u50F5\u5C38\u535A\u58EB", "ctx": "0\u5206\u79CD\u524D\uFF1F\u50F5\u5C38\u535A\u58EB\u8FD9\u4E2A\u62A0\u56FE\u53EF\u4EE5\u5440\uFF0C\u611F\u89C9\u6BD4\u5176\u4ED6\u4E3B\u64AD\u8D28\u91CF\u597D\u591A\u4E86", "source": "danmaku", "bvid": "BV19ursYMEXx", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u524D\u671F\u5F31\u540E\u671F\u5F3A", "source": "danmaku", "bvid": "BV19ursYMEXx", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u6628\u5929\u665A\u4E0A\u6211\u6253\u524D\u671F\u5F31\uFF0C\u540E\u671F\u5F3A\u3002", "source": "danmaku", "bvid": "BV19ursYMEXx", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u6240\u4EE5\u6211\u524D\u671F\u70B9\u8840\u91CF\uFF0C\u540E\u671F\u70B9\u4F24\u5BB3", "source": "danmaku", "bvid": "BV19ursYMEXx", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u4ED4\u4ED4\u718A", "ctx": "\u4E3B\u64AD\u4E3B\u64AD\uFF0C\u6211\u662F\u4E00\u4E2A\u5C0Fup\uFF0C\u6211\u5F88\u652F\u6301\u4F60\uFF0C\u6211\u5DF2\u7ECF\u5173\u6CE8\u4F60\u4E86\uFF0C\u80FD\u4E0D\u80FD\u4E92\u5173\u4E00\u4E0B\uFF1F\u6211\u4E5F\u662F\u5C0F\u7EFF\u4ED4\u4ED4\u718A\u73A9\u5BB6", "source": "comment", "bvid": "BV1CG3yzGEVJ", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u4ED4\u4ED4\u718A", "ctx": "\u4E3B\u64AD\u4E3B\u64AD\uFF0C\u6211\u662F\u4E00\u4E2A\u5C0Fup\uFF0C\u6211\u5F88\u652F\u6301\u4F60\uFF0C\u6211\u5DF2\u7ECF\u5173\u6CE8\u4F60\u4E86\uFF0C\u80FD\u4E0D\u80FD\u4E92\u5173\u4E00\u4E0B\uFF1F\u6211\u4E5F\u662F\u5C0F\u7EFF\u4ED4\u4ED4\u718A\u73A9\u5BB6", "source": "comment", "bvid": "BV1CG3yzGEVJ", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4F18\u5148", "hero": "\u5C0F\u9EC4", "ctx": "\u5C31\u662F\u5927\u62DB\u4F18\u5148\u7EA7\u6CA1\u6709\u5C0F\u9EC4\u7684\u5927\u62DB\u9AD8 ", "source": "danmaku", "bvid": "BV1CG3yzGEVJ", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Majority", "match": "\u5927\u5BB6\u90FD", "hero": "\u5C0F\u84DD", "ctx": "\u73A9\u7684\u7B2C\u4E00\u5C40\u5C31\u662F\u5C0F\u84DD\u52A0\u5C0F\u7C89\uFF0C\u8FD8\u597D\u5927\u5BB6\u90FD\u4E0D\u592A\u719F\u7EC3\uFF0C\u90A3\u4E00\u5C40\u8D62\u4E86", "source": "danmaku", "bvid": "BV1EC411r71Z", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u56FD\u670D", "hero": "\u5C0F\u84DD", "ctx": "\u4E0D\u5361bug\u56FD\u670D\u5C0F\u84DD\u7533\u8BF7\u51FA\u6218\uFF0C\u4E24\u5C40\u76F4\u63A5\u5230\u56FD\u670D", "source": "danmaku", "bvid": "BV1EC411r71Z", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u56FD\u670D", "hero": "\u5C0F\u84DD", "ctx": "\u4E0D\u5361bug\u56FD\u670D\u5C0F\u84DD\u7533\u8BF7\u51FA\u6218\uFF0C\u4E24\u5C40\u76F4\u63A5\u5230\u56FD\u670D", "source": "danmaku", "bvid": "BV1EC411r71Z", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "BP", "match": "\u7981\u7528", "hero": null, "ctx": "\u7EC8\u4E8E\u77E5\u9053\u4E3A\u4EC0\u4E48\u540E\u6765\u5728\u5012\u8BA1\u65F6\u4E94\u79D2\u7684\u65F6\u5019\u52A0\u4E0A\u4E86\u7981\u7528\u6280\u80FD", "source": "danmaku", "bvid": "BV1EC411r71Z", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "BP", "match": "\u7981\u7528", "hero": null, "ctx": "\u7EC8\u4E8E\u77E5\u9053\u521A\u6BC5\u5728\u540E\u767D\u4E3A\u4EC0\u4E48\u5728\u6700\u540E5\u79D2\u52A0\u4E0A\u7684\u7981\u7528\u6280\u80FD", "source": "danmaku", "bvid": "BV1EC411r71Z", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u9EC4", "ctx": "\u4F60\u4EEC\u4E0D\u8981\u518D\u8BF4\u5F88\u725B\u4E86\uFF0C\u5C0F\u9EC4\u548C\u5C0F\u7EFF\u7684\u73A9\u6CD5\u90FD\u662F\u540E\u9762\u624D\u88AB\u5F00\u53D1\u51FA\u6765\u7684\uFF0C\u4E0D\u4F1A\u73A9\u7684\u4EBA\u771F\u7684\u62C9\u673A", "source": "danmaku", "bvid": "BV1EC411r71Z", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u7B49\u7EA7\u524D\u671F\u540E\u671F\u90FD\u51E0\u4E4E\u6CA1\u4EC0\u4E48\u7528\u7684 \u91CD\u8981\u7684\u662F\u914D\u5361", "source": "danmaku", "bvid": "BV1EC411r71Z", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Majority", "match": "\u57FA\u672C\u90FD", "hero": "\u5C0F\u9ED1", "ctx": "\u4E3B\u8981\u662F\u6700\u5F00\u59CB\u5C0F\u9ED1\u592A\u8106\u76AE\u4E86\u6211\u9047\u5230\u7684\u5BF9\u624B\u57FA\u672C\u90FD\u662F\u628A\u7532\u53E0\u5230\u602A\u7269\u7EA7\u522B\u7684\uFF0C\u6839\u672C\u521A\u4E0D\u8FC7\u3002", "source": "danmaku", "bvid": "BV1EC411r71Z", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u9ED1", "ctx": "\u5C0F\u9ED1\u662F\u523A\u5BA2\u4E3B\u6253\u4F24\u5BB3\u751F\u547D\u57FA\u672C\u4E0D\u8981\u70B9\u3002", "source": "danmaku", "bvid": "BV1EC411r71Z", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u5C0F\u7EFF", "ctx": "\u5C0F\u7EFF\u7684\u4E00\u6253\u4E8C\u975E\u5E38\u725B\u58C1\u53EA\u8981\u524D\u671F\u80FD\u628A\u522B\u4EBA\u524A\u5F31\u4E00\u70B9\u70B9\u5C31\u591F\u3002", "source": "danmaku", "bvid": "BV1EC411r71Z", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4E00\u5B9A\u8981", "hero": "\u5C0F\u9ED1", "ctx": "\u73A9\u5C0F\u9ED1\u4E00\u5B9A\u8981\u5207\u540E\u6392\u4E0D\u7136\u8FD9\u5BF9\u4F60\u6839\u672C\u6253\u4E0D\u8FC7\u8DD1\u90FD\u8DD1\u4E0D\u6389", "source": "danmaku", "bvid": "BV1EC411r71Z", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u5C0F\u9ED1", "ctx": "\u6211\u8BB0\u5F97\u6211\u597D\u53CB\u73A9\u5C0F\u9ED1\u86CB\u6253\u51FA2000\u4F24\u5BB3\uFF0C\u4E0D\u662F\u5047\u7684", "source": "danmaku", "bvid": "BV1EC411r71Z", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u56FD\u670D", "hero": "\u5C0F\u7EFF", "ctx": "\u56FD\u670D\u5C0F\u7EFF\u7533\u8BF7\u51FA\u6218", "source": "danmaku", "bvid": "BV1EC411r71Z", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u5C0F\u84DD", "ctx": "\u8BB0\u5F97\u62FF\u62A4\u58F3\u5FC3\u8863\uFF0C\u4E0D\u7136\u5230\u540E\u671F\u5C0F\u84DD\u4E00\u70AE\u4E0B\u53BB\u4F60\u5C31\u79D2\u4E86", "source": "danmaku", "bvid": "BV1EC411r71Z", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u5C0F\u9EC4", "ctx": "Up\u6709\u6CA1\u6709\u6F0F\u8BF4\u5440\uFF1F\u6211\u8BB0\u5F97\u5C0F\u9EC4\u4E5F\u53EF\u4EE5\u6253\u53CC\u5200\u3002", "source": "danmaku", "bvid": "BV1EC411r71Z", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u9B54\u9B3C\u86CB", "ctx": "\u6211\u662F\u4E3B\u73A9\u5C0F\u9ED1\uFF0C\u6211\u63A8\u8350\u9047\u5230\u9B54\u9B3C\u86CB\u5C3D\u91CF\u7528\u6295\u63B7\u54B8\u9C7C\uFF0C\u9B54\u9B3C\u86CB\u7A81\u523A\u5C31\u7528\u9690\u8EAB\uFF0C\u4E0D\u8981\u8DDF\u4ED6\u8FDB\u6218\u3002", "source": "danmaku", "bvid": "BV1EC411r71Z", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4E00\u5B9A\u8981", "hero": "\u5C0F\u9EC4", "ctx": "\u5C0F\u9EC4\u4E5F\u53EF\u4EE5\u6253\u4E09\u5200\uFF0C\u4F46\u4E00\u5B9A\u8981\u6CE8\u610F\u6325\u5251\u65B9\u5411", "source": "danmaku", "bvid": "BV1EC411r71Z", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Majority", "match": "\u5927\u90E8\u5206", "hero": "\u9B54\u9B3C\u86CB", "ctx": "\u786E\u5B9E\uFF0C\u6211\u73A9\u7684\u65F6\u5019\u5927\u90E8\u5206\u90FD\u662F\u9B54\u9B3C\u86CB\u8FFD\u7740\u5C0F\u9ED1\u6253", "source": "danmaku", "bvid": "BV1EC411r71Z", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u7EFF", "ctx": "\u4E0D\u8981\u9009\u5C0F\u7EFF\uFF0C\u4F1A\u88AB\u9A82\uFF0C\u4E0D\u8981\u95EE\u6211\u600E\u4E48\u77E5\u9053\u7684", "source": "danmaku", "bvid": "BV1EC411r71Z", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u7EFF", "ctx": "\u4E0D\u8981\u9009\u5C0F\u7EFF\uFF0C\u4F1A\u88AB\u9A82\uFF0C\u4E0D\u8981\u95EE\u6211\u600E\u4E48\u77E5\u9053\u7684", "source": "danmaku", "bvid": "BV1EC411r71Z", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u9EC4", "ctx": "\u5C0F\u9EC4\uFF0C\u5343\u4E07\u4E0D\u8981\u70B9\u653B\u51FB\uFF0C\u5982\u679C\u679C\u4F1A\u642D\u914D\u7684\u8BDD\uFF0C\u7EAF\u7EAF\u755C\u7272", "source": "danmaku", "bvid": "BV1EC411r71Z", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u56FD\u670D", "hero": "\u5C0F\u9ED1", "ctx": "\u6211\u56FD\u670D\u5C0F\u9ED1\uFF0C\u7136\u540E\u961F\u53CB\u975E\u8981\u9009\u5C0F\u7EFF\uFF0C\u6211\u9690\u8EAB\u76F8\u5F53\u4E8E\u6CA1\u9690\u8EAB\uFF0C\u773C\u529B\u518D\u4E0D\u597D\u7684\u4EBA\u90FD\u80FD\u770B\u51FA\u6765", "source": "danmaku", "bvid": "BV1EC411r71Z", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "BP", "match": "ban\u4F4D", "hero": null, "ctx": "\u4EC5\u6B21\u4E8E\u68B5\u8482\u4E9A\uFF0C\u662F\u56E0\u4E3A\u6709\u4E00\u4E2Aban\u4F4D", "source": "danmaku", "bvid": "BV1KfrMBgECS", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u5B69\u5B50\u4EEC\u7B49\u6211\u540E\u671F\u65E0\u9650\u8F66\uFF0C\u524D\u671F\u80FD\u4E0D\u80FD\u62FF\u5230\u5200\uFF1F\u4F60\u5148\u522B\u7BA1", "source": "danmaku", "bvid": "BV1KfrMBgECS", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u5C0F\u9ED1", "ctx": "\u4E3B\u64AD\uFF0C\u6211\u8DDF\u4F60\u8BF4\u5C0F\u9ED1\u5E94\u8BE5\u662FT0\u624D\u5BF9", "source": "danmaku", "bvid": "BV1KiuqzoExC", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u5DC5\u5CF0\u8D5B", "hero": "\u5C0F\u9ED1", "ctx": "\u5C0F\u9ED1\u4E3A\u4EC0\u4E48\u624B\u611F\u597D\uFF1F\u56E0\u4E3A\u4ED6\u6709\u5DC5\u5CF0\u8D5B\u4E0A\u5E38\u62FF\u7684\u54B8\u9C7C\u3002", "source": "danmaku", "bvid": "BV1KiuqzoExC", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u5927\u796D\u53F8", "ctx": "\u524D\u671F\u6CA1\u6709\u524A\u5F31\u7684\u65F6\u5019\uFF0C\u5927\u796D\u53F8\u771F\u7684\u4E00\u6311\u56DB", "source": "danmaku", "bvid": "BV1KiuqzoExC", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u5927\u540E\u671F", "hero": "\u8001\u5927", "ctx": "\u90A3\u662F\u4F60\u4EEC\u8001\u5927\u6CA1\u73A9\u597D\uFF0C\u8001\u5927\u540E\u671F\u7279\u522B\u597D\u73A9", "source": "danmaku", "bvid": "BV1KiuqzoExC", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u9E21\u5757\u59B9:\u6211\u524D\u671F\u662F\u65E0\u654C\u7684", "source": "danmaku", "bvid": "BV1KiuqzoExC", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u5C0F\u84DD", "ctx": "\u4E3B\u64AD\u6709\u70B9\u83DC\uFF0C\u5C0F\u84DD\u4E0D\u662F\u600E\u4E48\u73A9\u7684", "source": "danmaku", "bvid": "BV1KiuqzoExC", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u5927\u8C61\u524D\u671F\u592A\u65E0\u654C\u4E86", "source": "danmaku", "bvid": "BV1KiuqzoExC", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u8001\u5927", "ctx": "\u8001\u5927\u4E0D\u8981\u554A\uFF0C\u8001\u5927\u4E3A\u4EC0\u4E48\u4E0D\u52A0\u5F3A\uFF1F\u6211\u6068\u521A\u6BC5", "source": "danmaku", "bvid": "BV1KiuqzoExC", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u7AF9\u6708", "ctx": "\u8D85\u4EBA\u60F3\u4E0A\u5206\uFF0C\u8BB0\u5F97\u9009\u7AF9\u6708X", "source": "danmaku", "bvid": "BV1KiuqzoExC", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u4F60\u8BF4\u5565\uFF0C\u90A3\u4E3A\u5565\u6211\u524D\u671F\u560E\u560E\u4E71\u6740\uFF0C\u540E\u671F\u4E5F\u8981\u5F3A\u5EA6\u6709\u5F3A\u5EA6\uFF0C\u8981\u5766\u5EA6\u6709\u5766\u5EA6", "source": "danmaku", "bvid": "BV1KiuqzoExC", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u56FD\u670D", "hero": "\u5C0F\u84DD", "ctx": "\u6211\u611F\u89C9\u5C0F\u5170\u662F\u5728T0\u554A\uFF0C\u6211\u662F\u56FD\u670D\u5C0F\u84DD\u5929\u5929\u5728\u73A9\u5C0F\u84DD\uFF0C\u6211\u89C9\u5F97\u4ED6\u5F88\u5F3A\u554A", "source": "danmaku", "bvid": "BV1KiuqzoExC", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u56FD\u670D", "hero": "\u5C0F\u84DD", "ctx": "\u6211\u600E\u4E48\u611F\u89C9\u5C0F\u5170\u662F\u6700\u5F3A\u7684\u6CD5\u5E08\u554A\uFF0C\u6211\u662F\u56FD\u670D\u5C0F\u84DD\u5929\u5929\u5728\u73A9\u5C0F\u84DD\uFF0C\u6211\u89C9\u5F97\u4ED6\u5F88\u5F3A\u554A", "source": "danmaku", "bvid": "BV1KiuqzoExC", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u5B9E\u9645\u4E0A\u5C0F\u8C61\u524D\u671F\u7684\u786E\u65E0\u654C\uFF0C\u4F46\u540E\u671F\u7684\u8BDD\u4F24\u5BB3\u5C31\u4F1A\u6709\u70B9\u4E4F\u3002\u662F\u4F46\u662F\u961F\u53CB\u662F\u5931\u5FC3\u7403\u7684\u8BDD\u7B49\u4E8E\u7ED9\u5C0F\u8C61\u914D\u4E0A\u4E13\u6B66\u3002\u8FDE\u7EED\u7684\u9AD8\u9891\u4F24\u5BB36\u4E2A\u6CE1\u6CE1\u4E00\u77AC\u95F4\u7834\u88C2\u76F4\u63A5\u80FD\u79D2\u5766\u514B\u3002", "source": "danmaku", "bvid": "BV1KiuqzoExC", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u4ED6\u662F\u524D\u671F\u65E0\u654C\u3002", "source": "danmaku", "bvid": "BV1KiuqzoExC", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u8001\u5927", "ctx": "\u5C0F\u6768\u68AF\u5EA6\u7ED9\u9AD8\u4E86\u5440\uFF0C\u6211\u8BB0\u5F97\u4ED6\u597D\u50CF\u8FDE\u8001\u5927\u90FD\u6253\u4E0D\u8FC7", "source": "danmaku", "bvid": "BV1KiuqzoExC", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u8FD9\u73A9\u610F\u592A\u6076\u5FC3\u4E86\uFF0C\u524D\u671F\u4F24\u5BB3\u9AD8\uFF0C\u540E\u671F\u8D3C\u6076\u5FC3\uFF0C\u770B\u5230\u5C31\u96BE\u53D7", "source": "danmaku", "bvid": "BV1KiuqzoExC", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u5C0F\u9ED1", "ctx": "\u8FD8\u8BB0\u5F97\u4EE5\u524D\u7528\u5C0F\u84DD\u6253\u7A9D\u6293\u5230\u5C0F\u9ED1", "source": "danmaku", "bvid": "BV1KiuqzoExC", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u50F5\u5C38\u535A\u58EB", "ctx": "\u8FD8\u8BB0\u5F97\u4E4B\u524D\u50F5\u5C38\u535A\u58EB\u6CA1\u88AB\u524A\u7684\u65F6\u5019\uFF0C\u70B9\u70B9\u9632\u5FA1\u90A3\u56DE\u8840\u76F4\u63A5\u79BB\u8C31\uFF0C\u6839\u672C\u6253\u4E0D\u6B7B", "source": "danmaku", "bvid": "BV1KiuqzoExC", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u8001\u5927", "ctx": "\u90A3\u6211\u95EE\u4F60\u4E00\u4E0B\u4E3B\u64AD\uFF0C\u90A3\u4ED6\u80FD\u5F53\u8001\u5927\u90A3\u4E2A\u8FC7\u80A9\u6454\u5417\uFF1F", "source": "danmaku", "bvid": "BV1MumpBaEZt", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u5927\u540E\u671F", "hero": "\u592A\u5976", "ctx": "\u6240\u4EE5\u5440\u5305\u524A\u7684 \u9694\u58C1\u592A\u5976\u5927\u540E\u671F\u4E5F\u80FD\u4E00\u6253\u56DB", "source": "danmaku", "bvid": "BV1PH62Y2EaN", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u50F5\u5C38\u535A\u58EB", "ctx": "\u6709\u8C01\u8FD8\u8BB0\u5F97\u81EA\u9009\u5B9D\u7BB1\u91CC\u8FB9\u513F\u6709\u50F5\u5C38\u535A\u58EB\u7684", "source": "danmaku", "bvid": "BV1PH62Y2EaN", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u50F5\u5C38\u535A\u58EB", "ctx": "\u73B0\u5728\u6211\u4EEC\u7B11\u7684\u6709\u591A\u5F00\u5FC3\u3002\u770B\u5230\u4E3B\u64ADcos\u7684\u50F5\u5C38\u535A\u58EB\uFF0C\u6211\u4EEC\u5C31\u6709\u591A\u96BE\u8FC7", "source": "danmaku", "bvid": "BV1PH62Y2EaN", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4F18\u5148", "hero": "\u5931\u5FC3\u718A", "ctx": "\u524D\u9762\u7684\uFF0C\u5931\u5FC3\u718A\u662F\u5F3A\u63A7\uFF0C\u5224\u5B9A\u4F18\u5148\u7EA7\u80AF\u5B9A\u6BD4\u9738\u4F53\u8981\u9AD8\u554A", "source": "danmaku", "bvid": "BV1Pd3ZznEsZ", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Majority", "match": "\u5927\u90E8\u5206", "hero": "\u5C0F\u9EC4", "ctx": "\u6211\u5C0F\u9EC4\u5927\u90E8\u5206\u65F6\u95F4\u90FD\u5728\u73A9\u5B83\uFF0C\u5BFC\u81F4\u73B0\u5728\u554A\uFF0C\u597D\u51E0\u5468\u524D\u6211\u90FD\u8D85\u51E1\u5165\u5723\u4E86", "source": "danmaku", "bvid": "BV1Pd3ZznEsZ", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u52B3\u5927", "ctx": "\u4E3B\u64AD\u5C45\u7136\u8BF4\u52B3\u5927\u5F31\u6211\u8981\u53D6\u89C2\u4F60", "source": "danmaku", "bvid": "BV1Pd3ZznEsZ", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4F18\u5148", "hero": "\u5931\u5FC3\u718A", "ctx": "\u5931\u5FC3\u718A\u5927\u62DB\u4F18\u5148\u7EA7\u6700\u9AD8\u3002", "source": "danmaku", "bvid": "BV1Pd3ZznEsZ", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4E00\u5B9A\u8981", "hero": "\u6797\u91CE", "ctx": "\u5E0C\u671B\u6570\u503C\u4E00\u5B9A\u8981\u7ED9\u7684\u5F88\u4F4E\uFF0C\u6700\u597D\u8DDF\u90A3\u4E2A\u6797\u91CE\u4E00\u6837\u3002", "source": "danmaku", "bvid": "BV1TbCBBFEiG", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "BP", "match": "\u5FC5\u9009", "hero": null, "ctx": "\u529D\u5B66\u5FC5\u9009\u730E\u5F71\u5F3A\u5F29\uFF0C\u8D85\u6807\u7684\u5F88", "source": "danmaku", "bvid": "BV1V52oBAETh", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u72F8\u732B\u5927\u529B", "ctx": "\u4E3B\u64AD\u4E3B\u64AD\uFF0C\u4F60\u7684\u72F8\u732B\u5927\u529B\u786E\u5B9E\u5F88\u5F3A\uFF0C\u4F46\u8FD8\u662F\u592A\u5403\u64CD\u4F5C\u4E86\uFF0C\u6240\u4EE5\u8BF4\u521A\u6BC5\u8D76\u7D27\u52A0\u5F3A\u5427", "source": "danmaku", "bvid": "BV1WqNaeiEQh", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u72F8\u732B\u5927\u529B", "ctx": "\u4E3B\u64AD\u4E3B\u64AD\uFF0C\u4F60\u7684\u72F8\u732B\u5927\u529B\u786E\u5B9E\u5F88\u5F3A\uFF0C\u4F46\u8FD8\u662F\u592A\u5403\u64CD\u4F5C\u4E86\uFF0C\u6240\u4EE5\u8BF4\u521A\u6BC5\u8D76\u7D27\u52A0\u5F3A\u5427", "source": "danmaku", "bvid": "BV1WqNaeiEQh", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u9ED1", "ctx": "\u90A3\u662F\u4E0D\u662F\u6211\u5C0F\u9ED1\u8981\u524A\u4E86\uFF1F\u8FD9\u79CD\u4E8B\u60C5\u4E0D\u8981\u554A\uFF01", "source": "danmaku", "bvid": "BV1WqNaeiEQh", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u6B63\u73A9\u7B2C\u4E8C\u56DE\u5408\u5C31\u5F00\u59CB\u5F3A\u52BF\u4E86\uFF0C\u524D\u671F\u8FD8\u6CA1\u6709\u90A3\u4E48\u8089\u7684\u5766\u514B\u80FD\u88AB\u6253\u6389\u5927\u534A\u7BA1\u8840", "source": "danmaku", "bvid": "BV1WqNaeiEQh", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Majority", "match": "\u591A\u6570", "hero": "\u50F5\u5C38\u535A\u58EB", "ctx": "\u50F5\u5C38\u535A\u58EB\u4E0D\u7B97\u5F31\uFF0C\u53EA\u8981\u591A\u70B9\u70B9\u8840\u5C31\u6BD4\u8F83\u597D\u4E00\u4E9B\uFF0C\u4ED6\u5927\u62DB\u8FD8\u80FD\u52A0\u4E0A\u767E\u5206\u6BD4\u7684\u8840\u91CF\u4E0A\u9650\uFF0C\u8FD8\u6709\u5404\u79CD\u52A0\u6210\u7B97\u662F\u597D\u7684\u55EF\uFF0C\u81F3\u4E8E\u4E3A\u5565\u6CA1\u4EBA\u73A9\uFF0C\u4F30\u8BA1\u53EF\u80FD\u662F\u56E0\u4E3A\u5927\u591A\u6570\u4EBA\u8FD8\u4E0D\u77E5\u9053\u4ED6\u5230\u5E95\u8BE5\u600E\u4E48\u73A9\uFF0C\u6240\u4EE5\u8BF4\u7ECF\u5E38\u9009\u4E00\u4E9B\u9519\u7684\u52A0\u6210\u724C\u4E4B\u7C7B\uFF0C\u4EC5\u4E3A\u4E2A\u4EBA", "source": "danmaku", "bvid": "BV1WqNaeiEQh", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u8001\u5927", "ctx": "\u867D\u7136\u6211\u5FD8\u4E86\u600E\u4E48\u51FA\u88C5\u4E86\u4F46\u6211\u4E0A\u6B21\u8BB0\u5F97\u6211\u662F\u6253\u4E86\u4E2A\u5927\u6982\u4E24\u5343\u591A\u7684\u4F24\u5BB3\u6253\u8FD1\u6218\uFF0C\u628A\u8001\u5927\u6253\u534A\u8840", "source": "danmaku", "bvid": "BV1WqNaeiEQh", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Majority", "match": "\u591A\u6570", "hero": "\u50F5\u5C38\u535A\u58EB", "ctx": "\u6BD5\u7ADF\u50F5\u5C38\u535A\u58EB\u662F\u53CD\u6D3E\u89D2\u8272\uFF0C\u53EF\u80FD\u5927\u591A\u6570\u73A9\u5BB6\u4E0D\u662F\u5F88\u63A5\u53D7\uFF0C\u6240\u4EE5\u5C31\u4E0D\u613F\u610F\u53BB\u73A9\uFF0C\u4E5F\u53EF\u80FD\u662F\u6CA1\u6709", "source": "danmaku", "bvid": "BV1WqNaeiEQh", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u5C0F\u7EA2", "ctx": "\u4F60\u4EEC\u731C\u731C\u4E3A\u4EC0\u4E48\u5C0F\u7EA2\u7D20\u6750\u5168\u662F\u524D\u671F\u7684\uFF1F", "source": "danmaku", "bvid": "BV1WymZBsE1z", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u9ED1\u62F3", "ctx": "\u5E0C\u671B\u9ED1\u62F3\u4E0D\u8981\u88AB\u524A\u5F31", "source": "danmaku", "bvid": "BV1WymZBsE1z", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u9ED1\u62F3", "ctx": "\u4E0D\u8981\u524A\u5F31\u9ED1\u62F3\u3002\u5E76\u4E14\u52A0\u5F3A\u51B7\u95E8\u3002\u524A\u5F31\u6C2A\u91D1\u4E4B\u529B\u3002", "source": "danmaku", "bvid": "BV1WymZBsE1z", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u4E2D\u671F", "hero": null, "ctx": "\u73AB\u7470\u524D\u4E2D\u671F\u4E00\u4E2A\u5927\u62DB\u79D2\u4E86", "source": "danmaku", "bvid": "BV1WymZBsE1z", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u86CB\u5C0F\u7EFF", "ctx": "\u86CB\u5C0F\u7EFF\u8BF4\u6211\u524D\u671F\u662F\u65E0\u654C\u7684", "source": "danmaku", "bvid": "BV1Y7rUB8ECh", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Majority", "match": "\u57FA\u672C\u90FD", "hero": "\u5931\u5FC3\u718A", "ctx": "\u95EE\u9898\u662F\u6CA1\u52A0\u5F3A\u5230\u70B9\u4E0A\u554A\uFF0C\u6B63\u5E38\u7684\u7EDD\u6D3B\u5931\u5FC3\u718A\u57FA\u672C\u90FD\u80FD\u52FE\u7684\u5F88\u51C6\uFF0C\u9876\u591A\u63D0\u5347\u5BB9\u9519\uFF0C\u5F00\u5927\u7167\u6837\u88AB\u82B1\u5F0F\u6253\u65AD\u6709\u4EC0\u4E48\u7528\u554A", "source": "danmaku", "bvid": "BV1Y7rUB8ECh", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u5C0F\u7EFF", "ctx": "\u6211\u8BB0\u5F97\u6700\u5F00\u59CB\u5C0F\u7EFF\u597D\u50CF\u662F\u4E0A\u8EAB\u5C31\u4F1A\u7ED9\u81EA\u5DF1\u4E5F\u56DE\u4E00\u6B21", "source": "danmaku", "bvid": "BV1Y7rUB8ECh", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "BP", "match": "\u5FC5\u9009", "hero": null, "ctx": "\u62A4\u58F3\u5FC3\u8863\u4E0D\u662F\u5FC5\u9009\u5361\u5417\uFF1F", "source": "danmaku", "bvid": "BV1ZS411P7E4", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u9EC4", "ctx": "\u6CE8\uFF1A\u5C0F\u9EC4\u5F00\u5927\u4E0D\u8981\u78B0\u72F8\u732B\u7684\u5927\u62DB\uFF0C\u78B0\u5230\u4E86\u4E00\u79D22000\u591A", "source": "danmaku", "bvid": "BV1ZS411P7E4", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u5C0F\u9ED1", "ctx": "\u5C0F\u9ED1\u771F\u7684\u5F88\u5F3A\uFF0C\u50CF\u6211\u73A9\u5C0F\u9ED1\u524D\u671F\u88AB\u5176\u4ED6\u961F\u66B4\u6253\uFF0C\u540E\u671F\u6211\u76F4\u63A5\u89E6\u53D1\u4E24\u4E2A\u4E00\u592B\u5F53\u5173", "source": "danmaku", "bvid": "BV1ZS411P7E4", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u56FD\u670D", "hero": "\u5C0F\u84DD", "ctx": "\u6211\u662F\u56FD\u670D\u5C0F\u84DD", "source": "danmaku", "bvid": "BV1ZS411P7E4", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u5C0F\u84DD", "ctx": "\u8BB0\u5F97\u4EE5\u524D\u5C0F\u84DD1400\u591A\u8840\uFF0C\u6CA1\u66B4\u51FB\u7684\u4F24\u5BB3\u90FD\u6709228\uFF08\u6FC0\u5149\uFF09\u7ED3\u679C\u961F\u5185\u5168\u5458\u6302\u673A\uFF0C\u73A9\u4E2A\u5C41", "source": "danmaku", "bvid": "BV1ZS411P7E4", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u5C0F\u8C61\u73B0\u5728\u524D\u671F\u6839\u672C\u73A9\u4E0D\u4E86", "source": "danmaku", "bvid": "BV1ZS411P7E4", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u5C0F\u84DD", "ctx": "\u5C0F\u84DD\u6709\u4E00\u4E2A\u8D85\u6A21\u5361\uFF0C\u8D85\u8F7D\u7194\u7089\uFF0C\u524D\u671F\u642D\u914D\u6CE2\u6BB5\u5E72\u6270\u5668\u8F7B\u677E\u53E0\u523010\u5C42\uFF0C\u9886\u57DF\u4E00\u79D2100\u591A\u4F24\u5BB3\u4E0D\u662F\u5F00\u73A9\u7B11", "source": "danmaku", "bvid": "BV1ZS411P7E4", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4F18\u5148", "hero": "\u52B3\u5927", "ctx": "\u52B3\u5927\u7684\u8FC7\u80A9\u6454\u4F18\u5148\u7EA7\u7279\u522B\u9AD8\uFF0C\u53EA\u8981\u4E0D\u662F\u9738\u4F53\u57FA\u672C\u90FD\u53EF\u4EE5\u6293\u4F4F", "source": "danmaku", "bvid": "BV1aMNUe8E9T", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Majority", "match": "\u57FA\u672C\u90FD", "hero": "\u52B3\u5927", "ctx": "\u52B3\u5927\u7684\u8FC7\u80A9\u6454\u4F18\u5148\u7EA7\u7279\u522B\u9AD8\uFF0C\u53EA\u8981\u4E0D\u662F\u9738\u4F53\u57FA\u672C\u90FD\u53EF\u4EE5\u6293\u4F4F", "source": "danmaku", "bvid": "BV1aMNUe8E9T", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u56FD\u670D", "hero": "\u5C0F\u84DD", "ctx": "\u56FD\u670D\u5C0F\u84DD\u7533\u8BF7\u51FA\u6218\uFF01", "source": "danmaku", "bvid": "BV1aMNUe8E9T", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Majority", "match": "\u57FA\u672C\u90FD", "hero": "\u5C0F\u9ED1", "ctx": "\u6BCF\u6B21\u60F3\u73A9\u5C0F\u9ED1\uFF0C\u57FA\u672C\u90FD\u662F\u7D22\u53D6\u6C42\u60C5\u62A2", "source": "danmaku", "bvid": "BV1aMNUe8E9T", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u4E0D\u662F\u54E5\u4EEC\u513F\uFF0C\u6709\u8FD9\u4E48\u83DC\u5417\uFF1F\u6211\u524D\u671F\u6BCF\u5C40\u90FD\u8D62\u3002", "source": "danmaku", "bvid": "BV1aMNUe8E9T", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u56FD\u670D", "hero": "\u5C0F\u7EA2", "ctx": "\u6211\u56FD\u670D\u5C0F\u7EA2", "source": "danmaku", "bvid": "BV1aMNUe8E9T", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u4E3B\u8981\u662F\u524D\u671F\u4F24\u5BB3\u592A\u5750\u7262\u4E86\uFF0C\u540E\u671F\u8FD0\u6C14\u597D\uFF0C\u4F24\u5BB3\u7206\u53D1\u5F88\u9AD8\u7684\uFF0C\u4F46\u662F\u5F88\u5403\u5361\u724C\uFF0C\u4E14\u4E0D\u597D\u4E0A\u624B", "source": "danmaku", "bvid": "BV1aMNUe8E9T", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u7C89", "ctx": "\u4E0D\u8981\u554A\uFF0C\u6211\u7684\u5C0F\u7C89\uFF5E", "source": "danmaku", "bvid": "BV1aMNUe8E9T", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u9B54\u9B3C\u86CB", "ctx": "\u53EA\u662F\u524D\u671F\u4F24\u5BB3\u9AD8\uFF0C\u540E\u671F\u9B54\u9B3C\u86CB\u8840\u91CF\u8D85\u9AD8\uFF0C\u5C0F\u9ED1\u6253\u90FD\u6253\u4E0D\u52A8", "source": "danmaku", "bvid": "BV1aMNUe8E9T", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u73B0\u5728\u6709\u4E00\u4E2A\u65B0\u6625Buff.\u53EF\u4EE5\uFF0C\u5F00\u5C40\u7ED910\u4E2A\u91D1\u5E01\uFF0C\u7B49\u4E8E\u524D\u671F\u8C01\u90FD\u6709\u5927\u62DB\u6240\u4EE5\u8FD9\u6CE2\u9E21\u5757\u59B9\u4E5F\u662F\u88AB\u524A\u4E86", "source": "danmaku", "bvid": "BV1aMNUe8E9T", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u5C0F\u9ED1", "ctx": "\u5C0F\u9ED1\u6700\u9AD8\u6211\u8BB0\u5F97\u6709\u4EBA\u6253\u51FA\u4E86\u4E00\u4EBF\u4F24\u5BB3\uFF0C\u81EA\u7136\u4E0B\u9650\u5F88\u4F4E\uFF0C\u6709\u7684\u65F6\u5019\u53EA\u80FD\u6253\u51FA200\u591A\u4F24\u5BB3", "source": "danmaku", "bvid": "BV1aMNUe8E9T", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u56FD\u670D", "hero": "\u9976\u820C", "ctx": "\u56FD\u670D\u9976\u820C\u7533\u8BF7\u51FA\u6218", "source": "danmaku", "bvid": "BV1aMNUe8E9T", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u5931\u5FC3\u718A", "ctx": "\u6211\u8BB0\u5F97\u6211\u73A9\u5931\u5FC3\u718A\uFF0C\u786C\u625B\u4E86\u9976\u820C\u5F97\u4E00\u4E2A\u5927\u62DB\u8FD8\u6CA1\u6B7B", "source": "danmaku", "bvid": "BV1aMNUe8E9T", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u9976\u820C", "ctx": "\u5230\u65F6\u5019\u9976\u820C\u76F4\u63A5\u8BF4\uFF1A\uFF08\u4E0D\u592A\u8BB0\u5F97\u540D\u5B57\uFF0C\u4F5C\u7528\u5C31\u662F\u6280\u80FD\u53EF\u4EE5\u89E6\u53D1\u666E\u653B\u7279\u6548\uFF09\u548C\u5F69\u8272\u7684\u8FDE\u9501\u53CD\u5E94", "source": "danmaku", "bvid": "BV1aMNUe8E9T", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u524D\u671F\u65E0\u654C\u52A0\u4E00\u7EA7", "source": "danmaku", "bvid": "BV1aMNUe8E9T", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u56FD\u670D", "hero": "\u9976\u820C", "ctx": "\u56FD\u670D\u9976\u820C\u7533\u8BF7\u51FA\u6218", "source": "danmaku", "bvid": "BV1aMNUe8E9T", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u56FD\u670D", "hero": "\u8001\u5927", "ctx": "\u56FD\u670D\u524D\u5341\u8001\u5927\u7533\u8BF7\u51FA\u6218", "source": "danmaku", "bvid": "BV1aMNUe8E9T", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4E00\u5B9A\u8981", "hero": "\u5C0F\u9ED1", "ctx": "\u53F2\uFF1A\u8981\u4F4D\u79FB\u6CA1\u4F4D\u79FB\uFF0C\u8981\u8840\u91CF\u6CA1\u8840\u91CF\uFF0C\u8FD0\u6C14\u662F\u4E00\u5B9A\u8981\u6709\u7684\uFF0C\u9690\u8EAB\u662F\u80FD\u88AB\u770B\u89C1\u7684\uFF08\u67D0\u4E9B\u4E0D\u4F1A\u73A9\u7684\u5C0F\u9ED1\u73A9\u5BB6\u76F4\u63A5\u51B2\u5230\u5BF9\u9762\u5BB6\u9001\u6B7B\uFF0C\u7136\u540E\u8089\u662F\u4E0D\u51FA\u7684\uFF09", "source": "danmaku", "bvid": "BV1aMNUe8E9T", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u5C0F\u84DD", "ctx": "\u524D\u671F\u5C0F\u7EFF\u66B4\u6253\u5C0F\u84DD", "source": "danmaku", "bvid": "BV1aMNUe8E9T", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u8001\u5927", "ctx": "\u6CA1\u4E8B\uFF0C\u4E00\u65E6\u524D\u671F\u4E0D\u8FFD\u5C31\u6253\u7684\u8BDD\uFF0C\u90A3\u4E48\u8001\u5927\u53D1\u80B2\u8D77\u6765\uFF0C\u8FD9\u4E2A\u8FD8\u4E0D\u662F\u4E00\u4E2A\u8098\u673A\u5C31\u7ED9\u6389", "source": "danmaku", "bvid": "BV1bTMU63Ea2", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u6709\u4E00\u6B21\u524D\u671F\u6211\u7528\u5200\u5203\u72D7\u548C\u961F\u53CB\u597D\u4E0D\u5BB9\u6613\u624D\u63CD\u6B7B\u90A3\u9E21\u5757\u59B9", "source": "danmaku", "bvid": "BV1bTMU63Ea2", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u524D\u671F\u5C31\u80FD\u79D2\u4EBA", "source": "danmaku", "bvid": "BV1bTMU63Ea2", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u8001\u5927", "ctx": "\u8001\u5927\u524D\u671F\u7ED9\u8BA1\u5212\u88AB\u62C9\u626F\u9EBB\u4E86\u3002", "source": "danmaku", "bvid": "BV1bTMU63Ea2", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u804C\u4E1A", "hero": "\u5C0F\u9EC4", "ctx": "\u56E0\u4E3A\u5C0F\u9EC4\u5B9A\u4F4D\u66F4\u50CF\u5766\u514B\uFF0C\u800C\u4E14\u4ED6\u662F\u53CC\u804C\u4E1A", "source": "danmaku", "bvid": "BV1bTMU63Ea2", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u5C0F\u84DD", "ctx": "\u6211\u90FD\u73A9\u513F\u53CC\u4EBA\uFF0C\u5C0F\u84DD\u52A0\u5C0F\u7C89\uFF0C\u5C0F\u7C89\u524D\u671F\u4F18\u52BF\uFF0C\u5C0F\u84DD\u540E\u671F\u79D2\u4EBA\u6D41", "source": "danmaku", "bvid": "BV1btKNzcEGB", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u6211\u4EEC\u5F88\u8D85\u6807\u7684\uFF0C\u5F53\u7136\u662F\u4E0D\u4F1A\u88AB\u5176\u4ED6\u5C04\u624B\u5728\u524D\u671F\u7ED9\u6253\u5760\u673A\u7684", "source": "danmaku", "bvid": "BV1btKNzcEGB", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "BP", "match": "\u9996\u9009", "hero": "\u5C0F\u7C89", "ctx": "\u4ECE\u8D85\u7136\u521A\u5F00\u59CB\u7684\u65F6\u5019\u6211\u5C31\u73A9\u4E0A\u5C0F\u7C89\u4E86\uFF0C\u65E0\u8BBA\u662F\u4EC0\u4E48\u5C0F\u7C89\uFF0C\u90FD\u662F\u6211\u9996\u9009\uFF0C\u8FD9\u6CE2\u52A0\u5F3A\u6211\u4E5F\u662F\u975E\u5E38\u5F00\u5FC3\uFF0C\u597D\u5427\uFF0C\u4E4B\u524D\u666E\u653B\u6700\u9AD8100\u591A\uFF0C\u73B0\u5728\u81F3\u5C11280", "source": "danmaku", "bvid": "BV1dL9TYWES2", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u5C0F\u9ED1", "ctx": "\u5C0F\u9ED1:\u6211\u8BB0\u5F97\u6709\u4E2A\u4E1C\u897F\u53EB\u60CA\u5413\u76D2", "source": "danmaku", "bvid": "BV1dL9TYWES2", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Majority", "match": "\u57FA\u672C\u90FD", "hero": "\u6C6A\u4F26", "ctx": "\u6C6A\u4F26\u5C45\u7136\u514D\u8D39\uFF01\u4F46\u662F\u57FA\u672C\u90FD\u662F\u8FD0\u8425\u6D3B\u52A8\u2026\u2026", "source": "danmaku", "bvid": "BV1dT6bBrEDC", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u6C6A\u4F26", "ctx": "\u8FD9\u4E2A\u6C6A\u4F26\u6211\u518D\u4E5F\u4E0D\u8981\u4E86\u3002", "source": "danmaku", "bvid": "BV1dT6bBrEDC", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Majority", "match": "\u5927\u90E8\u5206", "hero": "\u5C0F\u9ED1", "ctx": "\u5C0F\u9ED1\u9690\u8EAB\u7684\u65F6\u5019\uFF0C\u5927\u90E8\u5206\u5927\u62DB\u90FD\u65E0\u6CD5\u9009\u4E2D", "source": "danmaku", "bvid": "BV1fz9cYCEi5", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u9ED1", "ctx": "\u5C0F\u9ED1\u4E0D\u8981\u524A\u592A\u60E8", "source": "danmaku", "bvid": "BV1fz9cYCEi5", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4F18\u5148", "hero": "\u5931\u5FC3\u718A", "ctx": "\u5B69\u5B50\u4EEC\uFF0C\u867D\u7136\u6211\u7684\u5927\u62DB\u4F18\u5148\u654C\u673A\uFF0C\u4F46\u662F\u6211\u53EF\u4EE5\u6253\u65AD\u5931\u5FC3\u718A\u7684\u5927\u62DB", "source": "danmaku", "bvid": "BV1fz9cYCEi5", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u5B69\u5B50\u4EEC\uFF0C\u6211\u524D\u671F\u4E00\u70B9\u90FD\u4E0D\u65E0\u654C", "source": "danmaku", "bvid": "BV1fz9cYCEi5", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u6211\u524D\u671F\u662F\u65E0\u654C\u7684\uFF01", "source": "danmaku", "bvid": "BV1fz9cYCEi5", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u5C0F\u7EFF", "ctx": "\u6211\u8BB0\u5F97\u6211\u8FD8\u7528\u5C0F\u7EFF\u76F4\u63A5\u8DF3\u6B65\u6251\u5230\u4E86\u6781\u5149\u5973\u795E\u8138\u4E0A\u7ED9\u6781\u5149\u5973\u795E\u6253\u6B7B\u4E86[doge]", "source": "comment", "bvid": "BV1p6421f7j6", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u5931\u5FC3\u718A", "ctx": " \u6211\u8BB0\u5F97\u4E4B\u524D\u6211\u5931\u5FC3\u718A\u5F00\u5927\u98DE\u5929\u8FC7\uFF0C\u597D\u50CF\u662F\u88AB\u70B8\u4E86\u4E00\u4E0B", "source": "danmaku", "bvid": "BV1p6421f7j6", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u4E11\u7687\u5403\u7B49\u7EA7\uFF0C\u4F1A\u73A9\u7684\u6C42\u751F\u524D\u671F\u57FA\u672C\u4E0D\u7ED9\u62FF\u666E\u901A\u5200\u53EA\u80FD\u7B49CD\uFF0C\u9047\u5230\u4F1A\u73A9\u7684\u5BB9\u6613\u88AB\u53CD\u5236", "source": "danmaku", "bvid": "BV1pBUxBAENo", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "BP", "match": "\u5FC5\u9009", "hero": null, "ctx": "\u4E8C\u7EA7\u6F6E\u6C50\u9501\u6253\u524D\u671F\uFF08\u89C6\u754C\u8327\u5FC5\u9009\uFF09\uFF0C\u6F6E\u6C50\u9501\u6709\u89C6\u754C\u8327\u51E0\u4E4E\u6CA1\u6709\u7528\u5904\uFF0C\u6240\u4EE5\u6253\u540E\u671F\u624D\u9009\u8367\u8367\u4F3C\u706B", "source": "danmaku", "bvid": "BV1pBUxBAENo", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u4E8C\u7EA7\u6F6E\u6C50\u9501\u6253\u524D\u671F\uFF08\u89C6\u754C\u8327\u5FC5\u9009\uFF09\uFF0C\u6F6E\u6C50\u9501\u6709\u89C6\u754C\u8327\u51E0\u4E4E\u6CA1\u6709\u7528\u5904\uFF0C\u6240\u4EE5\u6253\u540E\u671F\u624D\u9009\u8367\u8367\u4F3C\u706B", "source": "danmaku", "bvid": "BV1pBUxBAENo", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Majority", "match": "\u5927\u90E8\u5206", "hero": "\u9976\u820C", "ctx": "\u6211\u53BB\u4E0D\u5230t0\u554A\uFF0C\u9876\u591A0.5\uFF0C\u9976\u820C\u5927\u90E8\u5206\u5F3A\u5EA6\u6CA1\u4F4D\u79FB", "source": "danmaku", "bvid": "BV1s2RzBdEHy", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u7EA2", "ctx": "\u5982\u679C\u8BF4\u5BF9\u9762\u6709\u4E2A\u5C0F\u7EA2\uFF0C\u5E76\u4E14\u4ED6\u6CA1\u6709\u4E00\u76F4\u90FD\u6CA1\u6709\u4F7F\u7528\u8D85\u7136\u767B\u573A\uFF0C\u4E0D\u8981\u62C9\u4ED6\uFF0C\u5343\u4E07\u4E0D\u8981\u62C9\u4ED6\uFF0C\u5C31\u662F\u7B49\u7740\u4F60\u62C9\u4ED6\u5462", "source": "danmaku", "bvid": "BV1uhm2BvEDS", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u7EA2", "ctx": "\u5982\u679C\u8BF4\u5BF9\u9762\u6709\u4E2A\u5C0F\u7EA2\uFF0C\u5E76\u4E14\u4ED6\u6CA1\u6709\u4E00\u76F4\u90FD\u6CA1\u6709\u4F7F\u7528\u8D85\u7136\u767B\u573A\uFF0C\u4E0D\u8981\u62C9\u4ED6\uFF0C\u5343\u4E07\u4E0D\u8981\u62C9\u4ED6\uFF0C\u5C31\u662F\u7B49\u7740\u4F60\u62C9\u4ED6\u5462", "source": "danmaku", "bvid": "BV1uhm2BvEDS", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Directive", "match": "\u5343\u4E07\u522B", "hero": "\u9ED1\u62F3", "ctx": "\u8BB2\u4E2A\u51B7\u77E5\u8BC6 \u9ED1\u62F3\u62B1\u6454\u7684\u65F6\u5019\u6CA1\u6709\u65E0\u654C\uFF0C\u5343\u4E07\u522B\u6454\u5728\u4F60\u6B63\u9762\u4E14\u6B63\u5728\u5F00\u5927\u7684\u9976\u820D\uFF08\u522B\u95EE\u6211\u600E\u4E48\u77E5\u9053\u7684\uFF09", "source": "danmaku", "bvid": "BV1uhm2BvEDS", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u540E\u6094\u4E86\u524D\u671F\u751F\u547D\uFF0C\u540E\u671F\u653B\u51FB\u7B56\u7565\u3002", "source": "danmaku", "bvid": "BV1uhm2BvEDS", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "BP", "match": "\u9996\u9009", "hero": null, "ctx": "\u86CB\u4ED4\u6D3E\u5BF9\uFF1A\u793C\u6E29\u4F9D\u65E7T0\uFF1F\u8C01\u624D\u662F\u4E0A\u5206\u9996\u9009\uFF01\u60CA\u9B42\u7801\u59342v8\u6A21\u5F0F\uFF01\u73B0\u7248\u672C\u8FFD\u6355\u5F3A\u5EA6\u6392\u884C\uFF01", "source": "title", "bvid": "BV1pBUxBAENo", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "BP", "match": "\u9996\u9009", "hero": null, "ctx": "\u86CB\u4ED4\u6D3E\u5BF9\uFF1A\u4E94\u5927\u5C04\u624B\u8C01\u662F\u73B0\u7248\u672C\u4E0A\u5206\u9996\u9009\uFF1FT0\u5230T3\uFF01\u8D85\u71C3\u5C04\u624B\u5F3A\u5EA6\u6392\u884C\uFF01", "source": "title", "bvid": "BV1V52oBAETh", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u804C\u4E1A", "hero": "\u5927\u796D\u53F8", "ctx": "\u86CB\u4ED4\u6D3E\u5BF9\uFF1A\u8FD8\u6CA1\u5927\u796D\u53F8\u7684\u6D88\u606F\u5417\uFF1F\u8D85\u71C3\u65B0\u8D5B\u5B63\u5168\u804C\u4E1A\u5F3A\u5EA6\u6392\u884C\uFF01", "source": "title", "bvid": "BV1jh1BzvEgY", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "BP", "match": "\u62A2\u5148", "hero": "\u529D\u5B66\u5C0F\u5B50", "ctx": "\u86CB\u4ED4\u6D3E\u5BF9\uFF1A\u65E0\u9650\u6280\u80FD \u7A7F\u5899\u95EA\u73B0\uFF01\u8D85\u71C3\u65B0\u5C04\u624B\u82F1\u96C4\u529D\u5B66\u5C0F\u5B50 \u7A76\u7ADF\u5F3A\u5EA6\u5982\u4F55\uFF1F\u62A2\u5148\u4F53\u9A8C\uFF01", "source": "title", "bvid": "BV1hMdRYHEMz", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "HighElo", "match": "\u804C\u4E1A", "hero": "\u9B54\u9B3C\u86CB", "ctx": "\u86CB\u4ED4\u6D3E\u5BF9\uFF1A\u9B54\u9B3C\u86CB\u65B0\u8D5B\u5B63\u8FD8\u662FT3\uFF1F\u516D\u5927\u804C\u4E1A\u6700\u7EC8\u7BC7\uFF01\u8D85\u71C3\u5766\u514B\u68AF\u5EA6\u6392\u884C\uFF01", "source": "title", "bvid": "BV1WgBmBvEFq", "like": 0, "author": "\u50F5\u5C38\u6559\u6388-", "auth": 11.997713675642729 }, { "kind": "Majority", "match": "90%", "hero": "\u5C0F\u9ED1", "ctx": "\u60CA\u5413\u8FC7\u5EA6 \u54C1\u8D28\uFF1A\u7D2B\u8272 \u88AB\u5C0F\u9ED1\u5F3A\u5316\u666E\u653B\u51FB\u4E2D\u53E0\u4E0A\u4E00\u5C42\u3010\u60CA\u5413\u3011 \u4E0B\u4E00\u6B21\u6253\u6B64\u86CB\u7684\u65F6\u5019\u5C06\u5F3A\u5316\u81EA\u5DF1\u666E\u653B90% \u5916\u52A0\u51CF\u901F15% \u5F3A\u5316\u60CA\u5413 \u54C1\u8D28\uFF1A\u81F3\u81FB \u88AB\u60CA\u5413\u7BB1\u51FB\u4E2D\u7684\u86CB\u4ED4\u5C0F\u9ED1\u6253\u7684\u4F24\u5BB3\u52A0\u5F3A50% \u5E0C\u671B\u80FD\u4E0A\u89C6\u9891[\u7ED9\u5FC3\u5FC3]", "source": "comment", "bvid": "BV14MbHzbEC9", "like": 2, "author": "\u5927\u7B52\u6728\u72D7\u86CBGODER", "auth": 7.687954636546729 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u6D77\u745F", "ctx": "\u4E3B\u64AD\uFF0C\u6211\u60F3\u6295\u7A3F \u201C\u8C01\u4E5F\u522B\u60F3\u4F24\u5BB3\u6D77\u745F\u201D 1\u3001\u6BCF\u961F\u4E00\u4E2A\u9ED1\u62F3\uFF0C\u4E00\u4E2A\u6D77\u745F\uFF0C\u4E00\u4E2A\u77FF\u5DE5\uFF0C\u4E00\u4E2A\u5C0F\u7EFF 2\u3001\u9ED1\u62F3\u4E0D\u80FD\u653B\u51FB\u6D77\u745F\uFF08\u56E0\u4E3A\u6D77\u745F\u5931\u5FC6\u6240\u4EE5\u53EF\u4EE5\u653B\u51FB\u9ED1\u62F3\uFF09\uFF0C\u77FF\u5DE5\u53EA\u80FD\u7528\u5927\u62DB\uFF0C\u5C0F\u7EFF\u7981\u6B62\u666E\u653B 3\u3001\u5F53\u4E00\u961F\u7684\u6D77\u745F\u6B7B\u4EA1\u65F6\uFF0C\u6240\u6709\u961F", "source": "comment", "bvid": "BV1tk8c6tEvC", "like": 93, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u6D77\u745F", "ctx": "\u4E2A\u5C0F\u7EFF 2\u3001\u9ED1\u62F3\u4E0D\u80FD\u653B\u51FB\u6D77\u745F\uFF08\u56E0\u4E3A\u6D77\u745F\u5931\u5FC6\u6240\u4EE5\u53EF\u4EE5\u653B\u51FB\u9ED1\u62F3\uFF09\uFF0C\u77FF\u5DE5\u53EA\u80FD\u7528\u5927\u62DB\uFF0C\u5C0F\u7EFF\u7981\u6B62\u666E\u653B 3\u3001\u5F53\u4E00\u961F\u7684\u6D77\u745F\u6B7B\u4EA1\u65F6\uFF0C\u6240\u6709\u961F\u5458\u90FD\u6297\u6BD2 4\u3001\u5982\u679C\u4E3B\u64AD\u9009\u6211\uFF0C\u6211\u5C31\u7ED9\u4E3B\u64AD\u6295\u5341\u4E2A\u5E01 \u5E0C\u671B\u4E3B\u64AD\u80FD\u770B\u5230\u6211\u7684\u8BC4\u8BBA\uFF0C\u5927\u5BB6\u5982\u679C\u652F\u6301\u5C31\u628A\u6211\u9876\u4E0A\u53BB\uFF0C\u8C22\u8C22[\u5472\u7259][\u5472\u7259]", "source": "comment", "bvid": "BV1tk8c6tEvC", "like": 93, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u6D77\u745F", "ctx": "\u4E0D\u80FD\u653B\u51FB\u6D77\u745F\uFF08\u56E0\u4E3A\u6D77\u745F\u5931\u5FC6\u6240\u4EE5\u53EF\u4EE5\u653B\u51FB\u9ED1\u62F3\uFF09\uFF0C\u77FF\u5DE5\u53EA\u80FD\u7528\u5927\u62DB\uFF0C\u5C0F\u7EFF\u7981\u6B62\u666E\u653B 3\u3001\u5F53\u4E00\u961F\u7684\u6D77\u745F\u6B7B\u4EA1\u65F6\uFF0C\u6240\u6709\u961F\u5458\u90FD\u6297\u6BD2 4\u3001\u5982\u679C\u4E3B\u64AD\u9009\u6211\uFF0C\u6211\u5C31\u7ED9\u4E3B\u64AD\u6295\u5341\u4E2A\u5E01 \u5E0C\u671B\u4E3B\u64AD\u80FD\u770B\u5230\u6211\u7684\u8BC4\u8BBA\uFF0C\u5927\u5BB6\u5982\u679C\u652F\u6301\u5C31\u628A\u6211\u9876\u4E0A\u53BB\uFF0C\u8C22\u8C22[\u5472\u7259][\u5472\u7259]", "source": "comment", "bvid": "BV1tk8c6tEvC", "like": 93, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u6D77\u745F", "ctx": "\u6D77\u745F\u5931\u5FC6\u6240\u4EE5\u53EF\u4EE5\u653B\u51FB\u9ED1\u62F3\uFF09\uFF0C\u77FF\u5DE5\u53EA\u80FD\u7528\u5927\u62DB\uFF0C\u5C0F\u7EFF\u7981\u6B62\u666E\u653B 3\u3001\u5F53\u4E00\u961F\u7684\u6D77\u745F\u6B7B\u4EA1\u65F6\uFF0C\u6240\u6709\u961F\u5458\u90FD\u6297\u6BD2 4\u3001\u5982\u679C\u4E3B\u64AD\u9009\u6211\uFF0C\u6211\u5C31\u7ED9\u4E3B\u64AD\u6295\u5341\u4E2A\u5E01 \u5E0C\u671B\u4E3B\u64AD\u80FD\u770B\u5230\u6211\u7684\u8BC4\u8BBA\uFF0C\u5927\u5BB6\u5982\u679C\u652F\u6301\u5C31\u628A\u6211\u9876\u4E0A\u53BB\uFF0C\u8C22\u8C22[\u5472\u7259][\u5472\u7259]", "source": "comment", "bvid": "BV1tk8c6tEvC", "like": 93, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "Directive", "match": "\u4E00\u5B9A\u8981", "hero": "\u5931\u5FC3\u718A", "ctx": "\u4E0D\u7528\u5347\u7EA7\uFF0C\u7136\u540E\u5462\u540E\u9762\u518D\u6162\u6162\u5347\u7EA7\u5361\u724C\u5F88\u91CD\u8981\uFF0C\u7B49\u7EA7\u53EF\u4EE5\u5728\u6700\u540E\u51E0\u5C40\u5347\u6211\u8FD9\u4E2A\u51FA\u88C5\u4E0D\u7BA1\u6253\u5355\u5200\u8FD8\u662F\u53CC\u5200\u90FD\u53EF\u4EE5\u662F\u53CC\u5200\u7684\u8BDD\u66F4\u5BB9\u6613\u6253\u51FA\u7206\u53D1\u6027\u4F24\u5BB3\uFF0C\u7528\u6211\u8FD9\u4E2A\u51FA\u88C5\u4E00\u5B9A\u8981\u6709\u4E00\u4E2A\u63A7\u5236\u7684\uFF0C\u548C\u4E00\u4E2A\u8F85\u52A9\u7684\uFF0C\u53CC\u6392\u6211\u63A8\u8350\u7684\u961F\u53CB\uFF0C\u5C0F\u7EFF\uFF0C\u7ED5\u820C\uFF0C\u5C0F\u8C61\uFF0C\u5C0F\u9ED1\uFF0C\u72F8\u732B\uFF0C\u5C0F\u7EA2\uFF0C\u56DB\u6392\u6211\u63A8\u8350\uFF0C\u5C0F\u9C7C\uFF0C\u7ED5\u820C\uFF0C\u5C0F\u8C61\uFF0C\u5C0F", "source": "comment", "bvid": "BV1RFSUBnETq", "like": 4, "author": "\u5E78\u8FD0\u4E0D\u60F3\u5760\u673A", "auth": 6.069526431689976 }, { "kind": "Directive", "match": "\u4E00\u5B9A\u8981", "hero": "\u5931\u5FC3\u718A", "ctx": "\uFF0C\u53CC\u6392\u6211\u63A8\u8350\u7684\u961F\u53CB\uFF0C\u5C0F\u7EFF\uFF0C\u7ED5\u820C\uFF0C\u5C0F\u8C61\uFF0C\u5C0F\u9ED1\uFF0C\u72F8\u732B\uFF0C\u5C0F\u7EA2\uFF0C\u56DB\u6392\u6211\u63A8\u8350\uFF0C\u5C0F\u9C7C\uFF0C\u7ED5\u820C\uFF0C\u5C0F\u8C61\uFF0C\u5C0F\u9ED1\uFF0C\u72F8\u732B\uFF0C\u5C0F\u7EA2\uFF0C\u5C0F\u718A\uFF0C\u5931\u5FC3\u718A\uFF0C\u5C0F\u84DD\uFF0C\u5B81\u7EA2\u53F6\uFF0C\u53CD\u6B63\u89D2\u8272\u4E00\u5B9A\u8981\u6709\u63A7\u5236\uFF0C\u4E0D\u662F\u8106\u76AE\uFF0C\u6709\u4F4D\u79FB\u66F4\u597D\uFF0C\u6CA1\u4F4D\u79FB\u4E5F\u884C\uFF0C\u4E00\u5B9A\u8981\u6709\u8840\u80FD\u5F80\u524D\u9762\u625B\u4E00\u4E0B\uFF0C\u8F85\u52A9\u7684\u8BDD\u5C31\u770B\u8F85\u52A9\u7684\u914D\u5408\u5EA6\u3002\u5361\u724C\u7684\u8BDD\uFF0C\u55EF\uFF0C\u6211\u8BF4\u8FC7", "source": "comment", "bvid": "BV1RFSUBnETq", "like": 4, "author": "\u5E78\u8FD0\u4E0D\u60F3\u5760\u673A", "auth": 6.069526431689976 }, { "kind": "Directive", "match": "\u4E00\u5B9A\u8981", "hero": "\u9B54\u9B3C\u86CB", "ctx": "\uFF0C\u5C0F\u7EA2\uFF0C\u56DB\u6392\u6211\u63A8\u8350\uFF0C\u5C0F\u9C7C\uFF0C\u7ED5\u820C\uFF0C\u5C0F\u8C61\uFF0C\u5C0F\u9ED1\uFF0C\u72F8\u732B\uFF0C\u5C0F\u7EA2\uFF0C\u5C0F\u718A\uFF0C\u5931\u5FC3\u718A\uFF0C\u5C0F\u84DD\uFF0C\u5B81\u7EA2\u53F6\uFF0C\u53CD\u6B63\u89D2\u8272\u4E00\u5B9A\u8981\u6709\u63A7\u5236\uFF0C\u4E0D\u662F\u8106\u76AE\uFF0C\u6709\u4F4D\u79FB\u66F4\u597D\uFF0C\u6CA1\u4F4D\u79FB\u4E5F\u884C\uFF0C\u4E00\u5B9A\u8981\u6709\u8840\u80FD\u5F80\u524D\u9762\u625B\u4E00\u4E0B\uFF0C\u8F85\u52A9\u7684\u8BDD\u5C31\u770B\u8F85\u52A9\u7684\u914D\u5408\u5EA6\u3002\u5361\u724C\u7684\u8BDD\uFF0C\u55EF\uFF0C\u6211\u8BF4\u8FC7\u4E86\uFF0C\u4F46\u662F\u4E00\u5B9A\u8981\uFF0C\u52A0\u4F24\u5BB3\uFF0C\u63A7\u5236\uFF0C\u6709\u8089\uFF0C\u6709\u589E\u4F24\uFF0C\u8D85\u96BE", "source": "comment", "bvid": "BV1RFSUBnETq", "like": 4, "author": "\u5E78\u8FD0\u4E0D\u60F3\u5760\u673A", "auth": 6.069526431689976 }, { "kind": "Directive", "match": "\u4E00\u5B9A\u8981", "hero": "\u9B54\u9B3C\u86CB", "ctx": "\u53F6\uFF0C\u53CD\u6B63\u89D2\u8272\u4E00\u5B9A\u8981\u6709\u63A7\u5236\uFF0C\u4E0D\u662F\u8106\u76AE\uFF0C\u6709\u4F4D\u79FB\u66F4\u597D\uFF0C\u6CA1\u4F4D\u79FB\u4E5F\u884C\uFF0C\u4E00\u5B9A\u8981\u6709\u8840\u80FD\u5F80\u524D\u9762\u625B\u4E00\u4E0B\uFF0C\u8F85\u52A9\u7684\u8BDD\u5C31\u770B\u8F85\u52A9\u7684\u914D\u5408\u5EA6\u3002\u5361\u724C\u7684\u8BDD\uFF0C\u55EF\uFF0C\u6211\u8BF4\u8FC7\u4E86\uFF0C\u4F46\u662F\u4E00\u5B9A\u8981\uFF0C\u52A0\u4F24\u5BB3\uFF0C\u63A7\u5236\uFF0C\u6709\u8089\uFF0C\u6709\u589E\u4F24\uFF0C\u8D85\u96BE\u8BB0\u7684\u8BDD\uFF0C\u96F7\u6CD5\u5E72\u6270\u865A\u5F31\u8DF3\u6B65\uFF0C\u597D\u7684\u8FD9\u5C31\u662F\u6211\u9B54\u9B3C\u86CB\uFF0C\u8FD9\u4E2A\u51FA\u88C5\u548C\u73A9\u6CD5\u771F\u4E0D\u9519\uFF0C\u914D\u5408\u7684\u597D\u961F\u53CB", "source": "comment", "bvid": "BV1RFSUBnETq", "like": 4, "author": "\u5E78\u8FD0\u4E0D\u60F3\u5760\u673A", "auth": 6.069526431689976 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u8BC4\u4EF7 1.\u524D\u671F\u6CA1\u7528\u540E\u671F\u6709\u70B9\u7528\uFF0C\u4E5F\u5C31\u662F\u81EA\u5E26\u4E00\u5F20\u7D2B\u8272\u7A7F\u9488\u5F15\u7EBF\uFF087\u5206\uFF09 2.\u8BF4\u9519\u4E86\u5427\uFF0C\u662F2\u70B9\u6CD5\u5F3A\uFF0C\u76F8\u5F53\u4E8E\u780D\u4E86\u4E00\u534A\u7684\u529B\u91CF\u53E0\u52A0\uFF0C\u4E0D\u8FC7\u6709\u70B9\u5783\u573E\uFF086\u5206\uFF09\u5982\u679C\u662F10\u70B9\u6CD5\u5F3A\uFF08100\u5206\uFF09 3.\u6709\u70B9\u8D85\u6807\uFF0C\u76F8\u5F53\u4E8E\u5C0F\u76DB\u5927\uFF0C\u5F53\u7136\u4E5F\u786E\u5B9E\u5F88\u5F3A", "source": "comment", "bvid": "BV1aMN2eQEyg", "like": 1, "author": "\u5927\u7B52\u6728\u72D7\u86CBGODER", "auth": 7.687954636546729 }, { "kind": "BP", "match": "\u5FC5\u9009", "hero": null, "ctx": "\u6211\u8981\u6295\u7A3F\uFF08\u522B\u51D1\u4E94\u5C0F\u53EA\u4E4B\u529B\u4E0D\u4F1A\u7ED9\u8D85\u71C3\u4E4B\u529B\u7684\uFF09\uFF0C\u300A\u9AD8\u4F24\u9AD8\u6CF0\u5766\u86CB\u300B\u5FC5\u9009\u5361\uFF0C\u7075\u9B42\u5438\u53D6\u5065\u5EB7\u5438\u53D6\u7B49\u7EA7\u66B4\u51FB\u7B49\u7EA7\u7206\u4F24\uFF08\u56DB\u5C42\uFF09\u6CF0\u5766\u4E4B\u529B\u8FD1\u6218\u4E13\u5BB6\uFF0C\u4F24\u5BB3\u63D0\u5347\uFF0C\u66B4\u51FB\u63D0\u5347 \u51FB\u8D25boss\u540E\u9009\u90A3\u4E2A\u4E00\u7C73\u8303\u56F4\u5185\u53D7\u81EA\u5DF1\u751F\u547D\u503C1%\u7684\uFF0C\uFF08\u5FD8\u4E86\u540D\u5B57\uFF09\u8FD9\u5C31\u662F\u4E3B\u8981\u51FA\u88C5\u4E86\u60F3\u8981\u66F4\u5F3A\u5C31\u81EA\u9009", "source": "comment", "bvid": "BV1ceZ2YJEn3", "like": 1, "author": "\u5927\u7B52\u6728\u72D7\u86CBGODER", "auth": 7.687954636546729 }, { "kind": "BP", "match": "\u7981\u7528", "hero": null, "ctx": '\u963F\u739B\u7279\u62C9\u65AF\xB7\u5929\u7167 \u54C1\u9636\uFF1A\u5F69 \u6548\u679C\uFF1A\u5927\u62DB\u6253\u51FA\u540E\uFF0C\u56FE\u6848\u53D8\u6210\u4E00\u4E2A\u65CB\u8F6C\u7684\u8840\u8F6E\u773C\uFF0C\u8FDB\u53BB\u540E\u5C06\u65E0\u6CD5\u51FA\u53BB\uFF0C\u5E76\u4E14\u6BCF0.5\u79D2\u5BF9\u65B9\u5C06\u989D\u5916\u53D7\u5230\u6700\u5927\u751F\u547D\u503C2%\u7684\u4F24\u5BB3\uFF0C\u7981\u7528\u6240\u6709\u6280\u80FD\uFF0C\u5927\u62DB\u6BCF\u9020\u6210\u4E00\u6B21\u4F24\u5BB3\u4F1A\u56DE\u590D\u8FD9\u6B21\u4F24\u5BB375%\u7684\u8840\u4EAE\u3002 \u7279\u6B8A\u6548\u679C\uFF1A\u91CA\u653E\u540E0.1%\u7684\u6982\u7387\u79D2\u6740\u5BF9\u65B9\u6240\u6709\u4EBA\uFF0C\u4F1A\u53D1\u51FA"\u963F\u739B', "source": "comment", "bvid": "BV1ceZ2YJEn3", "like": 1, "author": "\u5927\u7B52\u6728\u72D7\u86CBGODER", "auth": 7.687954636546729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u5931\u5FC3\u718A", "ctx": "\u72D7\u86CB\u6211\u7ED9\u4F60\u8BF4\u3002\u65B0\u6A21\u5F0F\u5931\u5FC3\u718A\u7279\u522B\u5F3A\u3002\u53EA\u8981\u4F60\u73A9\u7684\u597D\uFF0C\u52FE\u51C6\u4EBA\u3002\u53EF\u4EE5\u8F7B\u677E\u628A\u5BF9\u9762\u62C9\u5230\u9632\u5FA1\u5854\u4E0B\u9762\u6328\u63CD\uFF0C\u524D\u671F\u7279\u522B\u6709\u7528\u3002\u800C\u4E14\u65B0\u6A21\u5F0F\u662F\u65E0\u9650\u590D\u6D3B\u5931\u5FC3\u718A\u914D\u5408\u8FD9\u4E2A\u6280\u5DE7\u80FD\u62A2\u5230\u975E\u5E38\u591A\u7684\u4EBA\u5934\u3002\u8840\u91CF\u8F7B\u677E\u78342000", "source": "comment", "bvid": "BV1qeHLeHEf1", "like": 1, "author": "\u5927\u7B52\u6728\u72D7\u86CBGODER", "auth": 7.687954636546729 }, { "kind": "HighElo", "match": "\u804C\u4E1A", "hero": "\u5C0F\u9ED1", "ctx": "\u6211\u8981\u6295\u7A3F\u300A\u804C\u4E1A\u98A0\u5012\u300B \u5C31\u6BD4\u5982\u5C0F\u84DD\u8FD9\u4E00\u7C7B\u7684\u6CD5\u5E08\u8981\u53BB\u5077\u5766\u514B \u5C0F\u9ED1\u8FD9\u4E00\u7C7B\u7684\u523A\u5BA2\u8981\u5728\u540E\u6392 \u8106\u76AE\u625B\u4F24\uFF0C\u5766\u514B\u6253\u4F24\u5BB3 \u5C04\u624B\u53EA\u6709\u8DDF\u4EBA\u8D34\u8FD1\u624D\u80FD\u6253 \u8FD1\u6218\u53EA\u80FD\u7528\u81EA\u5DF1\u7684\u8FDC\u7A0B\u6280\u80FD\uFF08\u6BD4\u5982\u5C0F\u9EC4\u7684\u4E00\u6280\u80FD\uFF09[doge]", "source": "comment", "bvid": "BV1micMz9EeX", "like": 19, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "BP", "match": "\u7981\u7528", "hero": null, "ctx": "\u6295\u7A3F \u77FF\u5DE5\u4FDD\u536B\u6218\uFF082v8\uFF09 \u516B\u4E2A\u4EBA\u5206\u4E3A\u56DB\u7EC4\u3002\u6BCF\u7EC4\u4E2D\u7684\u4E00\u4E2A\u4EBA\u4F5C\u4E3A\u77FF\u5DE5\uFF0C\u5269\u4E0B\u4E00\u4E2A\u4EBA\u4F5C\u4E3A\u4ED6\u7684\u4FDD\u9556\u6765\u4FDD\u62A4\u77FF\u5DE5\u3002\uFF08\u7981\u7528\uFF1A\u533B\u751F\uFF0C\u7BA1\u5BB6\uFF09 \u76D1\u7BA1\uFF1A\u4E0D\u53EF\u9009\u96F7\u8499\u5FB7\u3002\u5176\u4F59\u968F\u4FBF\u9009\u3002\u4E0D\u53EF\u4EE5\u6253\u77FF\u5DE5\u7684\u4FDD\u9556\u3002(\u5982\u679C\u6253\u4E86\u539F\u5730\u7F5A\u7AD95\u79D2\uFF09 \u5F00\u5C40\u67092\u5206\u949F\uFF0C\u6C42\u751F\u90FD\u5728\u5730\u4E0B\u5BA4\u76D1\u7BA1\uFF0C\u5728\u53E6\u5916\u4E00\u4E2A\u5730\u4E0B\u5BA4\u5206\u597D\u7EC4\u7EC7", "source": "comment", "bvid": "BV1NjeozBEd1", "like": 16, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "BP", "match": "\u5FC5\u9009", "hero": null, "ctx": "\u9006\u98CE\u5C40\u5FC5\u9009", "source": "danmaku", "bvid": "BV14MbHzbEC9", "like": 0, "author": "\u5927\u7B52\u6728\u72D7\u86CBGODER", "auth": 7.687954636546729 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u5C0F\u9EC4", "ctx": "\u90A3\u4F60\u4EEC\u8FD8\u8BB0\u5F97\u6211\u5417\uFF1F\u6211\u5C31\u662F\u4F60\u4EEC\u7684\u5C0F\u9EC4\u554A", "source": "danmaku", "bvid": "BV14MbHzbEC9", "like": 0, "author": "\u5927\u7B52\u6728\u72D7\u86CBGODER", "auth": 7.687954636546729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u800C\u4E14\u57FA\u672C\u4E0A\u524D\u671F\u6CA1\u5565\u7528\uFF0C\u540E\u671F\u90FD\u662F\u76F4\u63A5\u88AB\u79D2\u7684", "source": "danmaku", "bvid": "BV1aMN2eQEyg", "like": 0, "author": "\u5927\u7B52\u6728\u72D7\u86CBGODER", "auth": 7.687954636546729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u5C0F\u84DD", "ctx": "\u4E0D\u9519\uFF0C\u524D\u671F\u548C\u540E\u671F\u90FD\u662F\u4E0D\u9519\u7684\u8D44\u6E90\uFF0C\u4E5F\u5BB9\u6613\u62FF\uFF0C\u4F46\u5C0F\u84DD\u5BB9\u6613\u88AB\u79D2\uFF0C8\u5206", "source": "danmaku", "bvid": "BV1aMN2eQEyg", "like": 0, "author": "\u5927\u7B52\u6728\u72D7\u86CBGODER", "auth": 7.687954636546729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u53EF\u4EE5\uFF0C\u4F46\u4E0D\u9002\u5408\u524D\u671F\uFF0C\u4F46\u540E\u671F\u53EF\u89C2\uFF0C9\u5206", "source": "danmaku", "bvid": "BV1aMN2eQEyg", "like": 0, "author": "\u5927\u7B52\u6728\u72D7\u86CBGODER", "auth": 7.687954636546729 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u9ED1", "ctx": "\u5343\u4E07\u4E0D\u8981\u4E0A\u67B6\u3002(\u4E0D\u7136\u6211\u4EEC\u5C0F\u9ED1\u73A9\u5BB6\u8FD8\u600E\u4E48\u6D3B\uFF1F)", "source": "danmaku", "bvid": "BV1aMN2eQEyg", "like": 0, "author": "\u5927\u7B52\u6728\u72D7\u86CBGODER", "auth": 7.687954636546729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u524D\u671F6\uFF0C\u540E\u671F2", "source": "danmaku", "bvid": "BV1aMN2eQEyg", "like": 0, "author": "\u5927\u7B52\u6728\u72D7\u86CBGODER", "auth": 7.687954636546729 }, { "kind": "BP", "match": "\u5FC5\u9009", "hero": null, "ctx": "\u7EF7\u4E0D\u4F4F\u4E86\uFF0C\u6211\u89C1\u4E86\u8FD9\u4E24\u5F20\u5FC5\u9009\u3002", "source": "danmaku", "bvid": "BV1en7uzrEHv", "like": 0, "author": "\u5927\u7B52\u6728\u72D7\u86CBGODER", "auth": 7.687954636546729 }, { "kind": "BP", "match": "\u7981\u7528", "hero": null, "ctx": "\u5EFA\u8BAE\u5927\u5BB6\u5982\u679C\u770B\u5230\u811A\u8E1D\u6BC1\u706D\u8005\uFF0C\u4E00\u5B9A\u8981\u9009\uFF0C\u8FD9\u73A9\u610F\u666E\u653B\u7981\u7528\u8DF3\u8DC3\u975E\u5E38\u597D\u7528", "source": "danmaku", "bvid": "BV1en7uzrEHv", "like": 0, "author": "\u5927\u7B52\u6728\u72D7\u86CBGODER", "auth": 7.687954636546729 }, { "kind": "BP", "match": "\u5FC5\u9009", "hero": null, "ctx": "\u6211\u5FC5\u9009\u724C\u662F\u653B\u51FB\u9644\u9B54\u3002", "source": "danmaku", "bvid": "BV1en7uzrEHv", "like": 0, "author": "\u5927\u7B52\u6728\u72D7\u86CBGODER", "auth": 7.687954636546729 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u5C0F\u9ED1", "ctx": " \u98D8\u5FFD\u4E0D\u5B9A\u548C\u5C0F\u9ED1 :\u4F60\u8BF4\u4EC0\u4E48\u4E3B\u64AD", "source": "danmaku", "bvid": "BV1en7uzrEHv", "like": 0, "author": "\u5927\u7B52\u6728\u72D7\u86CBGODER", "auth": 7.687954636546729 }, { "kind": "Directive", "match": "\u4F18\u5148", "hero": "\u8001\u5927", "ctx": "\u53EA\u6709\u8001\u5927\u548C\u8D85\u6807\u86C7\u80FD\u7D2B\u83DC\u4ED6\u7684\u4E00\u6280\u80FD\uFF0C\u90A3\u5C31\u662F\u4EE3\u7801\u4F18\u5148\u7EA7\u3002", "source": "danmaku", "bvid": "BV1en7uzrEHv", "like": 0, "author": "\u5927\u7B52\u6728\u72D7\u86CBGODER", "auth": 7.687954636546729 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u5931\u5FC3\u718A", "ctx": "\u4E3B\u64AD\uFF0C\u4E3B\u64AD\uFF0C\u90A3\u6211\u8BF7\u95EE\uFF0C\u5728\u6211\u6B63\u5728\u84C4\u529B\u7684\u65F6\u5019\u5931\u5FC3\u718A\u4E00\u4E2A\u94A9\u5B50\u628A\u6211\u52FE\u8FC7\u53BB\uFF0C\u600E\u4E48\u529E\uFF1F", "source": "danmaku", "bvid": "BV1qhNMepE7b", "like": 0, "author": "\u5927\u7B52\u6728\u72D7\u86CBGODER", "auth": 7.687954636546729 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u5931\u5FC3\u718A", "ctx": "\u4E3B\u64AD\uFF0C\u4E3B\u64AD\uFF0C\u90A3\u6211\u8BF7\u95EE\uFF0C\u5728\u6211\u6B63\u5728\u84C4\u529B\u7684\u65F6\u5019\u5931\u5FC3\u718A\u4E00\u4E2A\u94A9\u5B50\u628A\u6211\u52FE\u8FC7\u53BB\uFF0C\u600E\u4E48\u529E\uFF1F", "source": "danmaku", "bvid": "BV1qhNMepE7b", "like": 0, "author": "\u5927\u7B52\u6728\u72D7\u86CBGODER", "auth": 7.687954636546729 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "AG\u8FD8\u662F\u592A\u5168\u9762\u4E86\uFF0C\u5927\u4F19\u90FD\u76EF\u7740AG\u7ECF\u6D4E\u5B66\uFF0C\u90FD\u5FEB\u5FD8\u4E86\u8FD9\u662F\u4E00\u652F\u65E9\u5C31\u4EE5\u624B\u6CD5\u6210\u540D\u7684\u961F\u4F0D\uFF0C\u5B66\u4F1A\u4E86\u8FD0\u8425\u62A2\u4E86\u524D\u671F\u4F18\u52BF\uFF0C\u597D\u4E86\uFF0C\u73B0\u5728\u5F00\u59CB\u516C\u5E73\u7684\u624B\u6CD5\u5BF9\u51B3\u5427[\u7B11\u54ED]", "source": "comment", "bvid": "BV1mzEkzhEAi", "like": 1566, "author": "\u79CB\u7A7A\u5EFA\u5927\u575D", "auth": 1.8075350280688531 }, { "kind": "HighElo", "match": "\u804C\u4E1A", "hero": "\u5927\u796D\u53F8", "ctx": "\u5404\u804C\u4E1A\u6700\u5F3A \u6218\u58EB\uFF1A\u5C0F\u7EA2 \u5C04\u624B\uFF1A\u5C40\u52BF\u9AD8\u529D\u5B66\u592A\u9633\uFF0C\u4F4E\u7684\u8BDD\u5C0F\u7C89\uFF0C\u5269\u7684\u4FE9\u901A\u7528\uFF08\u7F8A\u4E0D\u786E\u5B9A\uFF0C\u6CA1\u73A9\u8FC7\uFF09 \u6CD5\u5E08\uFF1A\u96BE\u8BF4 \u8F85\u52A9\uFF1A\u7EFF\u548C\u8C61\uFF08\u51C6\u786E\u6765\u8BF4\u90FD\u4E0D\u5F31\uFF09 \u5766\u514B\uFF1A\u9EC4\uFF0C\u5927\u796D\u53F8 \u6709\u9519\u8BEF\u53EF\u6307\u51FA\uFF0C\u522B\u9A82\u5C31\u884C[\u5472\u7259]", "source": "comment", "bvid": "BV1c6nAzLEko", "like": 8, "author": "97\u5C81\u7684\u61D2\u7F8A\u7F8A", "auth": 3.7312340942957296 }, { "kind": "BP", "match": "\u7981\u7528", "hero": null, "ctx": "\u963F\u8FEA\u80FD\u4E0D\u80FD\u51FA\u4E2A\u53EA\u80FD\u7528\u6210\u8BED\u5361\u724C\uFF0C\u6CA1\u62BD\u51FA\u5C31\u7981\u7528\u6280\u80FD\u7684\u8D85\u71C3\u89C6\u9891", "source": "comment", "bvid": "BV1tk8c6tEvC", "like": 11, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u628A\u628A\u524D\u671F\u52A3 \u56E2\u6218\u8FD9\u8FD8\u600E\u4E48\u6253 \u7B49\u4E00\u8BFA\u7834\u6653", "source": "comment", "bvid": "BV1mzEkzhEAi", "like": 894, "author": "\u79CB\u7A7A\u5EFA\u5927\u575D", "auth": 1.8075350280688531 }, { "kind": "HighElo", "match": "\u56FD\u670D", "hero": "\u9B54\u9B3C\u86CB", "ctx": "\u6295\u7A3F\u73A9\u6CD5:\u56FD\u670D\u767E\u5428\u738B \u8D85\u71C3\u7ADE\u6280\u573A \u89C4\u5219:\u4E09\u4EBA\u7EC4\u4E00\u961F\uFF0C\u53EA\u80FD\u4F7F\u7528\u9E21\u5757\u59B9\uFF0C\u9B54\u9B3C\u86CB\uFF0C\u5C0F\u9EC4\uFF0C\u9B54\u9B3C\u86CB\u548C\u9E21\u5757\u59B9\u53EA\u80FD\u4F7F\u7528\u4E00\u6280\u80FD\u548C\u8D85\u71C3\u6280\uFF0C\u5C0F\u9EC4\u53EA\u80FD\u7528\u5927\u62DB\u548C\u8D85\u71C3\u6280\u8840\u91CF\u5982\u679C\u8D85\u8FC73500\uFF0C\u4EE5\u4E0A\u89C4\u5219\u4F5C\u5E9F", "source": "comment", "bvid": "BV1micMz9EeX", "like": 8, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u5C0F\u84DD", "ctx": "\u524D\u671F\u961F\u53CB\u9009\u5C0F\u7C89\uFF0C\u54B1\u9009\u5C0F\u84DD\uFF0C\u524D\u671F\u8BA9\u961F\u53CB\u6253\uFF0C\u5C0F\u8C61\uFF0C\u540E\u671F\u628A\u4F24\u5BB3\u53E0\u4E0A\u53BB\uFF0C\u4E00\u62DB\u79D2\u5C0F\u8C61\uFF0C\u63A7\u5236\u7684\u8BDD\uFF0C\u90A3\u4F24\u5BB3\u662F\u771F\u7684\u4F4E\uFF0C\u6253\u4E86\u534A\u5929\uFF0C\u53EA\u6709\u5237\u5708\u7684\u65F6\u5019\u624D", "source": "comment", "bvid": "BV1hE42157Ae", "like": 9, "author": "\u50BB\u86CB\u5B50\u5976\u916A", "auth": 3.334594471932282 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u5C0F\u84DD", "ctx": "\u524D\u671F\u961F\u53CB\u9009\u5C0F\u7C89\uFF0C\u54B1\u9009\u5C0F\u84DD\uFF0C\u524D\u671F\u8BA9\u961F\u53CB\u6253\uFF0C\u5C0F\u8C61\uFF0C\u540E\u671F\u628A\u4F24\u5BB3\u53E0\u4E0A\u53BB\uFF0C\u4E00\u62DB\u79D2\u5C0F\u8C61\uFF0C\u63A7\u5236\u7684\u8BDD\uFF0C\u90A3\u4F24\u5BB3\u662F\u771F\u7684\u4F4E\uFF0C\u6253\u4E86\u534A\u5929\uFF0C\u53EA\u6709\u5237\u5708\u7684\u65F6\u5019\u624D", "source": "comment", "bvid": "BV1hE42157Ae", "like": 9, "author": "\u50BB\u86CB\u5B50\u5976\u916A", "auth": 3.334594471932282 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u86CB\u5C0F\u9ED1", "ctx": "\u4E0D\u4ED9\uFF0C\u6211\u529D\u4F60\u6700\u597D\u9009\uFF0C\u4F46\u5C0F\u9ED1\u5B8C\u4E86\u86CB\u5C0F\u9ED1\u3002\u4F46\u5C0F\u9ED1\u540E\u671F\u5982\u679C\u52A0\u8840\u7684\u8BDD\u975E\u5E38\u7684\u5F3A\u3002\u4E0D\u8981\u5361\uFF0C\u5C3D\u91CF\u90FD\u9009\u80FD\u52A0\u8840\u7684\u3002\u5982\u679C\u4E0D\u662F\u80FD\u52A0\u8840\u7684\uFF0C\u4F60\u5C31\u9009\u80FD\u52A0\u4F24\u5BB3\u7684\u3002\u771F\u7684\u5341\u5206\u725B\u903C\u5440\uFF0C\u6211\u8BD5\u8FC7\u8001\u5389\u5BB3\u4E86\u3002\u6709\u4E00\u6B21\u6211\u4E00\u54B8\u9C7C\u7ED9\u5BF9\u9762\u6253\u4E86\u534A\u7BA1\u8840\u3002\u4ED6\u67095\u4E2A\u9ED1\u6760\u3002\u5B8C\u4E86\uFF0C\u6211\u6574\u4E86\u4ED6\u4E24\u4E2A\u534A\u7684\u9ED1\u6760\u3002\u7136\u540E\u6211\u51E0\u4E2A\u6280\u80FD\u5C31\u7ED9\u4ED6\u6253", "source": "comment", "bvid": "BV1QS421d7ce", "like": 5, "author": "97\u5C81\u7684\u61D2\u7F8A\u7F8A", "auth": 3.7312340942957296 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u7C89", "ctx": "\u76F2\u731C\u7ED3\u5C40\uFF1A\u53CD\u6D3E\u664B\u5347\u51E4\u51F0\uFF0C\u5C0F\u7C89\u7B49\u4E00\u4F17\u4EBA\u62FC\u5C3D\u5168\u529B\u4ECD\u65E0\u6D4E\u4E8E\u4E8B\uFF0C\u5C31\u5728\u8FD9\u65F6\uFF08\u4E0D\u8981\u5C0F\u770B\u6211\u4EEC\u4E4B\u95F4\u7684\u53CB\u60C5\u548C\u7F81\u7ECA\u554A\u5582\uFF09\u4E3B\u89D2\u56E2\u4E00\u9F50\u53D1\u529B\uFF0C\u5973\u4E3B\u4E5D\u4E5D\u4E0A\u7684\u5370\u8BB0\u6563\u53D1\u51FA\u4E86\u5979\u539F\u6765\u7684\u8272\u5F69\uFF0C\u53CD\u6D3E\u62FC\u5C3D\u5168\u529B\u4ECD\u65E0\u6CD5\u6218\u80DC", "source": "comment", "bvid": "BV1xnZcYhE2a", "like": 19, "author": "\u9A91\u5E7F\u4E1C\u87D1\u8782\u4E0A\u5B66", "auth": 2.822625678774141 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u5C0F\u9ED1", "ctx": "\u8FD9\u91CC\u7ED9\u5927\u5BB6\u8BF4\u4E2A\u6B63\u4E8B\u513F\u54C8\uFF0C\u66FE\u7ECF\u6211\u5229\u7528\u6F5C\u4F0F\u8005\u5F00\u5C40\u7684\u9690\u8EAB\uFF0C\u4E00\u4E2A\u5E73a\u79D2\u6389\u4E86\u53E6\u4E00\u4E2A\u5C0F\u9ED1[\u5472\u7259][\u5472\u7259][\u5472\u7259]\uFF0C\u5982\u679C\u6211\u8BB0\u5F97\u6CA1\u9519\u7684\u8BDD\uFF0C\u5E94\u8BE5\u662F\u5728\u521A\u5F00\u59CB\u8FD9\u4E2A\u6A21\u5F0F\u7684\u65F6\u5019", "source": "comment", "bvid": "BV1QS421d7ce", "like": 4, "author": "97\u5C81\u7684\u61D2\u7F8A\u7F8A", "auth": 3.7312340942957296 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u5F88\u559C\u6B22\u6CFD\u6559\u7684\u4E00\u53E5\u8BDD\uFF0C\u6253ag\u4F60\u5F97\u76EF\u6B7B\u4E00\u8BFA\uFF0C\u4E0D\u7136\u4ED6\u540E\u671F\u80FD\u5728\u4F60\u8138\u4E0A\u8E66\u8FEA\uFF0C\u4F46\u5982\u679C\u4F60\u524D\u671F\u53EA\u76EF\u4E00\u8BFA\uFF0C\u90A3ag\u5176\u4ED6\u4EBA\u5C31\u80FD\u5728\u4F60\u8138\u4E0A\u8E66\u8FEA\uFF0C\u53EF\u5982\u679C\u4E0D\u6293\u5D29\u4E00\u8BFA\uFF0C\u4ED6\u5C31\u603B\u80FD\u5728\u4F60\u4E0D\u77E5\u4E0D\u89C9\u7684\u65F6\u5019\u638F\u51FA\u88C5\u5907\u6765\uFF0C\u7136\u540E\u8DF3\u5728\u4F60\u8138\u4E0A\u8E66\u8FEA[doge]", "source": "comment", "bvid": "BV1mzEkzhEAi", "like": 269, "author": "\u79CB\u7A7A\u5EFA\u5927\u575D", "auth": 1.8075350280688531 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u5BF9\u4E86\uFF0C\u91CD\u578B\u5766\u514B\u6211\u4E0D\u5EFA\u8BAE\u524D\u671F\u62FF\uFF0C\u9664\u975E\u4F60\u8840\u91CF\u53E0\u8D77\u6765\u4E86\uFF0C\u56E0\u4E3A\u91CD\u578B\u5766\u514B\u5927\u524D\u671F\u7684\u65F6\u5019\u6536\u76CA\u5F88\u4F4E", "source": "danmaku", "bvid": "BV1RFSUBnETq", "like": 0, "author": "\u5E78\u8FD0\u4E0D\u60F3\u5760\u673A", "auth": 6.069526431689976 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u5BF9\u4E86\uFF0C\u91CD\u578B\u5766\u514B\u6211\u4E0D\u5EFA\u8BAE\u524D\u671F\u62FF\uFF0C\u9664\u975E\u4F60\u8840\u91CF\u53E0\u8D77\u6765\u4E86\uFF0C\u56E0\u4E3A\u91CD\u578B\u5766\u514B\u5927\u524D\u671F\u7684\u65F6\u5019\u6536\u76CA\u5F88\u4F4E", "source": "danmaku", "bvid": "BV1RFSUBnETq", "like": 0, "author": "\u5E78\u8FD0\u4E0D\u60F3\u5760\u673A", "auth": 6.069526431689976 }, { "kind": "Majority", "match": "\u591A\u6570", "hero": "\u9976\u820C", "ctx": "\u4E0A\u5206\u5FC5\u770B\u9AD8\u7AEF\u5C40\u610F\u8BC6\u6559\u5B66\u8FD9\u91CC\u603B\u7ED3\u4E86\u4E00\u4E0B\u5927\u591A\u6570\u7684\u9635\u5BB9\u9976\u820C\u8BE5\u600E\u4E48\u6253", "source": "title", "bvid": "BV1QHWqzKE2M", "like": 0, "author": "\u8000\u8F9E_\u86CB\u4ED4\u6D3E\u5BF9", "auth": 6.045570461136163 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "kpl\u6700\u5177\u7EDF\u6CBB\u529B\u7684\u4E24\u4E2A\u738B\u671D\uFF0C\u5927\u7EA2\u548CE\u661F\u3002 E\u661F\u5F3A\u5728\u4F60\u62FF\u4ED6\u6CA1\u529E\u6CD5\uFF0C\u6781\u81F4\u7684\u8FDB\u653B\u8282\u594F\u548C\u624B\u6CD5\u538B\u5236\uFF1B \u5927\u7EA2\u5F3A\u5728\u4ED6\u603B\u62FF\u4F60\u6709\u529E\u6CD5\uFF0C\u65E0\u8BBA\u4F60\u524D\u671F\u505A\u51FA\u600E\u6837\u5B8C\u7F8E\u7684\u5E03\u7F6E\uFF0C\u5230\u4E86\u5341\u5206\u949F\u4ED6\u603B\u80FD\u627E\u5230\u6700\u4F18\u7684\u529E\u6CD5\u642C\u56DE\u6765\u3002", "source": "comment", "bvid": "BV1mzEkzhEAi", "like": 215, "author": "\u79CB\u7A7A\u5EFA\u5927\u575D", "auth": 1.8075350280688531 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u9B54\u9B3C\u86CB", "ctx": "\u56E0\u4E3A\u4EBA\u5BB6\u662F\u4E3B\u64AD\u90A3\u4E2A\u9B54\u9B3C\u86CB", "source": "comment", "bvid": "BV11J4m1578M", "like": 3, "author": "97\u5C81\u7684\u61D2\u7F8A\u7F8A", "auth": 3.7312340942957296 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u5E26\u5C0F\u7537\u867D\u7136\u662F\u8106\u76AE\u91CC\u7684\u8FD0\u6C14\u5F88\u5BB9\u6613\u62BD\u5230\u597D\u5361\uFF0C\u62BD\u5230\u597D\u5361\u7684\u5C0F\u4E38\u5B50\uFF0C\u524D\u671F\u65E0\u654C", "source": "comment", "bvid": "BV11J4m1578M", "like": 3, "author": "97\u5C81\u7684\u61D2\u7F8A\u7F8A", "auth": 3.7312340942957296 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u5C0F\u9EC4", "ctx": "\u4E3B\u64AD\u5C31\u662F\u6211 \u6211\u4EE5\u524D\u5C31\u662F\u73A9\u4EE5\u524D\u7684 \u90A3\u65F6\u5019\u6211\u5C31\u90A3\u4E2A\u5565\u7684\u554A \u8FD9\u4E2A \u6211\u5F53\u65F6\u90FD\u662F\u5F04\u7684\u4E1C\u897F \u5176\u5B9E\u6211\u5F53\u65F6\u5C31\u662F\u968F\u4FBF\u4E71 \u76F4\u63A5\u70B9\u5230\u4E86\u5C0F\u9EC4 \u63A5\u7740\u5462\u6211\u4ECA\u5929\u6BCF\u4E00\u628A\u90FD\u662F[\u7B11\u54ED][\u7B11\u54ED]", "source": "comment", "bvid": "BV11J4m1578M", "like": 3, "author": "97\u5C81\u7684\u61D2\u7F8A\u7F8A", "auth": 3.7312340942957296 }, { "kind": "Majority", "match": "\u57FA\u672C\u90FD", "hero": "\u5C0F\u9ED1", "ctx": "\u771F\u7684\u60F3\u4E0D\u5230\u8FD9\u4E1C\u897F\u9664\u4E86\u514B\u7B11\u70C2\u8FD8\u514B\u5565[\u7B11\u54ED]\u5C0F\u9ED1\u6709\u7BB1\u5B50\u53EF\u4EE5\u8865\uFF0C\u5176\u4ED6\u5E38\u7528\u89D2\u8272\u57FA\u672C\u90FD\u80FD\u63A5\u4E0A\u4F24\u5BB3\uFF0C\u5C31\u7B11\u70C2CD\u957F[doge]", "source": "comment", "bvid": "BV1Cy5sz8E7u", "like": 4, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u4ED4\u4ED4\u718A", "ctx": "\u4E3B\u64AD\u73A9\u8FD9\u4E2A \u89D2\u8272\uFF1A\u4ED4\u4ED4\u718A \u7528\u9A6C\u5E74\u5927\u5409\uFF0C\u5168\u90FD\u73A9\u5C0F\u718A", "source": "comment", "bvid": "BV1WFpJzeEu7", "like": 4, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "BP", "match": "\u7981\u7528", "hero": null, "ctx": "\u6295\u7A3F\uFF1A \u5168\u961F\u90FD\u9009\u91CE\u4EBA\u7981\u7528\u5927\u62DB\uFF0C\u8D85\u71C3\u6280", "source": "comment", "bvid": "BV1WFpJzeEu7", "like": 4, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "BP", "match": "\u7981\u7528", "hero": "\u4ED4\u4ED4\u718A", "ctx": "\uFF0C\u5176\u4ED6\u4EBA\u53BB\u6BD2\u5708\u6CE1\u6FA1\u3002\u5F00\u5C40\u6240\u6709\u4EBA\u53EA\u80FD\u7528\u8D85\u71C3\u6280\uFF0C\u79FB\u52A8\uFF0C\u8DF3\u8DC3\u3002\u540E\u9762\u51E0\u5C40\uFF0C\u4ED4\u4ED4\u718A\u62B1\u5230\u8C01\u8C01\u53EF\u4EE5\u4F7F\u7528\u6240\u6709\u6280\u80FD\uFF0C\u5176\u4ED6\u4EBA\u4F9D\u7136\u53EA\u80FD\u7528\u79FB\u52A8\uFF0C\u8D85\u71C3\u6280\u548C\u8DF3\u8DC3\u3002\u4ED4\u4ED4\u718A\u7981\u7528\u4E8C\u6280\u80FD\u3002\u5982\u679C\u6361\u5230\u51B7\u5374\u795E\u7B26\u53EF\u4EE5\u89E3\u9501\u4E00\u6280\u80FD\uFF0C\u4F24\u5BB3\u795E\u7B26\u89E3\u9501\u4E8C\u6280\u80FD\uFF0C\u56DE\u8840\u795E\u7B26\u89E3\u9501\u4E09\u6280\u80FD\uFF0C\u5269\u4E0B\u7684\u4E00\u4E2A\u795E\u7B26\u4E0D\u89E3\u9501\u6280\u80FD\u3002 \u6211\u7684\u86CB\u4ED4", "source": "comment", "bvid": "BV1micMz9EeX", "like": 4, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "HighElo", "match": "\u56FD\u670D", "hero": "\u4ED4\u4ED4\u718A", "ctx": "\u6295\u7A3F\uFF1A\u56FD\u670D\u4ED4\u4ED4 \u89C4\u5219\uFF1A\u6BCF\u961F\u9009\u62E9\u4E86\u4E00\u4E2A\u4ED4\u4ED4\u718A\u5176\u4ED6\u4EBA\u968F\u4FBF\uFF0C\u4ED4\u4ED4\u718A\u6B7B\u4EA1\uFF0C\u5176\u4ED6\u4EBA\u53BB\u6BD2\u5708\u6CE1\u6FA1\u3002\u5F00\u5C40\u6240\u6709\u4EBA\u53EA\u80FD\u7528\u8D85\u71C3\u6280\uFF0C\u79FB\u52A8\uFF0C\u8DF3\u8DC3\u3002\u540E\u9762\u51E0\u5C40\uFF0C\u4ED4\u4ED4\u718A\u62B1\u5230\u8C01\u8C01\u53EF\u4EE5\u4F7F\u7528\u6240\u6709\u6280\u80FD\uFF0C\u5176\u4ED6\u4EBA\u4F9D\u7136\u53EA\u80FD\u7528\u79FB\u52A8\uFF0C\u8D85\u71C3\u6280\u548C\u8DF3\u8DC3\u3002\u4ED4\u4ED4\u718A\u7981", "source": "comment", "bvid": "BV1micMz9EeX", "like": 4, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u5C0F\u7C89", "ctx": "\u76F4\u63A5\u4F7F\u7528\u4E24\u6BB5\uFF0C\u4F8B\u5982\u9ED1\u62F3\u7684\u4E8C\u6280\u80FD\uFF0C\u5C0F\u7C89\u7528\u666E\u653B\u76F4\u5230\u5927\u62DB\u7ED3\u675F\uFF08\u7531\u4E8E\u6211\u89C9\u5F97\u5C0F\u7C89\u6709\u70B9\u8D85\u6A21\uFF0C\u4E8E\u662F\u5C0F\u7C89\u7684\u5927\u62DB\u540E\u5BF9\u624B\u53EF\u4EE5\u6253\u4E24\u6B21\uFF09 Ok\uFF0C\u5DEE\u4E0D\u591A\u4E86 \u5982\u679C\u9009\u4E2D\u6211\u8BB0\u5F97\u9001\u6211\u60A0\u60E0\u5458 \u540D\u5B57\u548Cb\u7AD9\u7684\u540D\u5B57\u4E00\u6837[\u8E72\u8E72][\u8E72\u8E72][\u8E72\u8E72]", "source": "comment", "bvid": "BV12pAczTE3Q", "like": 3, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "HighElo", "match": "\u5DC5\u5CF0\u8D5B", "hero": "\u5C0F\u7EFF", "ctx": "\u73A9\u53CC\u4EBA\u7684\u5DC5\u5CF0\u8D5B(\u8D85\u71C3)\u6240\u6709\u4EBA\u90FD\u9009\u5C0F\u7EFF\u548C\u5C0F\u718A\u7684\u7EC4\u5408", "source": "comment", "bvid": "BV1WFpJzeEu7", "like": 3, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "Majority", "match": "\u4E3B\u6D41", "hero": "\u5C0F\u9ED1", "ctx": "\u7A81\u7136\u60F3\u5230\u4E00\u4E2A\u6709\u610F\u601D\u7684\u6765\u6295\u7A3F\u4E86[doge]\u6709\u95EE\u9898\u76F4\u63A5\u8BC4\u8BBA\u6211\u6211\u518D\u60F3\u60F3[\u4F01\u9E45\u8868\u60C5\u5305_\u601D\u8003] \u6BCF\u4E2A\u89D2\u8272\u5FC5\u987B\u548C\u4E3B\u6D41\u6253\u6CD5\u5B8C\u5168\u76F8\u53CD\uFF08\u5982\u5168\u8089\u5C0F\u84DD\u3001\u7EAF\u4F24\u5B50\u5B50\u80FD\uFF09\u4E0D\u80FD\u9009\u5C04\u624B\uFF0C\u8D85\u71C3\u6280\u4E5F\u4E0D\u80FD\u9009\u4E3B\u6D41\u7684\uFF08\u5982\u5C0F\u9ED1\u4E0D\u80FD\u5E26\u96F7\u7F5A\u548C\u8DF3\u6B65\uFF09[\u4F01\u9E45\u8868\u60C5\u5305_\u665A\u5B89]", "source": "comment", "bvid": "BV1pmU8BkEWG", "like": 3, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "Majority", "match": "\u4E3B\u6D41", "hero": "\u5C0F\u9ED1", "ctx": "[doge]\u6709\u95EE\u9898\u76F4\u63A5\u8BC4\u8BBA\u6211\u6211\u518D\u60F3\u60F3[\u4F01\u9E45\u8868\u60C5\u5305_\u601D\u8003] \u6BCF\u4E2A\u89D2\u8272\u5FC5\u987B\u548C\u4E3B\u6D41\u6253\u6CD5\u5B8C\u5168\u76F8\u53CD\uFF08\u5982\u5168\u8089\u5C0F\u84DD\u3001\u7EAF\u4F24\u5B50\u5B50\u80FD\uFF09\u4E0D\u80FD\u9009\u5C04\u624B\uFF0C\u8D85\u71C3\u6280\u4E5F\u4E0D\u80FD\u9009\u4E3B\u6D41\u7684\uFF08\u5982\u5C0F\u9ED1\u4E0D\u80FD\u5E26\u96F7\u7F5A\u548C\u8DF3\u6B65\uFF09[\u4F01\u9E45\u8868\u60C5\u5305_\u665A\u5B89]", "source": "comment", "bvid": "BV1pmU8BkEWG", "like": 3, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u9B54\u9B3C\u86CB", "ctx": "\u8FD9\u79CD\u7684\u514B\u5236\u662F\u9B54\u9B3C\u86CB\uFF0C\u6211\u89C1\u8FC7\u8FD9\u79CD\u7EC4\u5408\uFF0C\u6211\u5206\u4EAB\u4E00\u4E0B\u7ECF\u9A8C\u3002 \u961F\u53CB\u5F97\u662F\u5C0F\u9ED1 \u9996\u5148\u9B54\u9B3C\u86CB\u5148\u627E\u63A9\u4F53\uFF08\u4E0D\u8981\u8D34\u7740\u63A9\u4F53\uFF0C\u9632\u6B62\u5C0F\u7EFF\u7684\u53D8\u5F62\u672F\uFF09\uFF0C\u7B49\u5C0F\u7C89\u62C9\u8FDB\u7684\u65F6\u5019\u51B2\u523A\u62C9\u8FDB\u8DDD\u79BB\uFF1B\u5148\u8FC7\u80A9\u6454\u5F3A\u63A7\uFF0C\u56E0\u4E3A\u8FD9\u6837\u4F1A\u8BA9\u5C0F\u7EFF\u548C\u5C0F\u7C89\u5F3A\u5236\u89E3\u4F53\uFF0C\u63A5\u70AE\u62F3\u51FB\u9000\u5C0F\u7EFF/\u5C0F\u7C89\uFF0C\u5C0F\u9ED1\u53BB\u6253\u88AB\u9B54\u9B3C\u86CB\u51FB\u9000\u7684\u90A3\u4E2A\u86CB\uFF0C\u9B54\u9B3C\u5C31\u7EE7\u7EED", "source": "comment", "bvid": "BV1F4421w7EM", "like": 11, "author": "\u641E\u7B11\u5C0F\u756A\u8304", "auth": 2.6567687792660166 }, { "kind": "Directive", "match": "\u4E00\u5B9A\u8981", "hero": "\u9B54\u9B3C\u86CB", "ctx": "\u7EED\u6253\u5C31\u884C\uFF0C\u8981\u662F\u654C\u4EBA\u9760\u8FD1\u60F3\u518D\u8FDE\u4F53\uFF0C\u76F4\u63A5\u7528\u6280\u80FD\u51B2\u523A\u649E\u5F00\uFF0C\u53EA\u8981\u5C0F\u7C89\u548C\u5C0F\u7EFF\u5176\u4E2D\u4E00\u4E2A\u6389\u70B9\uFF0C\u90A3\u4E48\u5269\u4E0B\u7684\u90A3\u4E2A\u5C31\u5F88\u597D\u6253\uFF0C\u4F46\u662F\u8981\u5C0F\u5FC3\u4ED6\u4EEC\u7684\u52A0\u901F\uFF08\u5C5E\u6027\u5361\u52A0\u6210\uFF09\u3002\u4E00\u5B9A\u8981\u8BB0\u4F4F\u628A\u8865\u7ED9\u7ED9\u5403\u4E86\uFF0C\u522B\u8BA9\u5BF9\u9762\u5403\u5230\u8840\u5305\u3002 \u603B\u7ED3\u4E00\u4E0B\uFF1A\u5C0F\u7C89\u548C\u5C0F\u7EFF\u8FD9\u4E2A\u7EC4\u5408\u867D\u7136\u53EF\u4EE5\uFF0C\u4F46\u662F\u53EA\u8981\u4E00\u4E2A\u86CB\u6389\u70B9\uFF0C\u8F93\u7684\u6982\u7387\u5C31\u5F88\u9AD8\uFF0C\u9B54", "source": "comment", "bvid": "BV1F4421w7EM", "like": 11, "author": "\u641E\u7B11\u5C0F\u756A\u8304", "auth": 2.6567687792660166 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u5C0F\u9ED1", "ctx": "\u77E5\u9053\u7684\u3002\u64CD\u4F5C\u96BE\u5EA6\u4F1A\u4E0B\u964D\u4E00\u70B9\u3002 \u9B54\u9B3C\u52A0\u5C0F\u7C89\u561B...\u5C0F\u7C89\u8981\u628A\u4F24\u5BB3\u6253\u5168\uFF0C\u9B54\u9B3C\u5C3D\u91CF\u8981\u548C\u5BF9\u9762\u7684\u5C0F\u7C89\u6253\uFF0C\u8BA9\u81EA\u5DF1\u7684\u961F\u53CB\u5C0F\u7C89\u548C\u5C0F\u7EFF\u6253\uFF0C\u8FD9\u6837\u80DC\u7B97\u9AD8\u4E00\u70B9\uFF0C\u9B54\u9B3C\u8981\u8BB0\u5F97\u5728\u5BF9\u9762\u5FEB\u9760\u8FD1\u7684\u65F6\u5019\u7528\u51B2\u523A\u5427\u5BF9\u9762\u62C9\u5F00\u554A\u3002\u64CD\u4F5C\u96BE\u5EA6\u4E00\u6837\u3002 \u9B54\u9B3C\u52A0\u5C0F\u84DD\u4E5F\u53EF\u4EE5\uFF0C\u4F46\u662F\u5BF9\u5C0F\u84DD\u7684\u8981\u6C42\u4F1A\u6BD4\u5C0F\u9ED1\u9AD8\uFF0C\u628A\u63E1\u597D\u4E8C\u6280\u80FD\u548C\u4E00", "source": "comment", "bvid": "BV1F4421w7EM", "like": 11, "author": "\u641E\u7B11\u5C0F\u756A\u8304", "auth": 2.6567687792660166 }, { "kind": "Majority", "match": "\u57FA\u672C\u90FD", "hero": "\u5C0F\u84DD", "ctx": "\u9ED1\u62F3\u6211\u57FA\u672C\u90FD\u662F\u53CC\u6392\u73A9\uFF0C\u56DB\u6392\u4E0D\u73A9\uFF0C\u56E0\u4E3A\u4EBA\u592A\u591A\u4E86\uFF0C\u4E0D\u597D\u653E\u5927\u62DB\uFF0C\u6709\u65F6\u8FD8\u4F1A\u76F4\u63A5\u9001\u3002 \u4E0D\u8FC7\uFF0C\u4E3A\u4EC0\u4E48\u6211\u5C0F\u84DD\u6839\u672C\u6CA1\u6709\u4EBA\u62A4\uFF1F\u522B\u4EBA\u62A4\u7684\u8FD9\u4E48\u597D\uFF0C\u6211\u5929\u5929\u6B7B\uFF0C\u544A\u8BC9\u6211\u4EEC\u91CE\u6392\u961F\u53CB\u5341\u5206\u4E0D\u9760\u8C31\uFF0C\u597D\u53CB\u4E5F\u9760\u8C31\u4E00\u70B9", "source": "comment", "bvid": "BV1n2qWBfEk6", "like": 2, "author": "97\u5C81\u7684\u61D2\u7F8A\u7F8A", "auth": 3.7312340942957296 }, { "kind": "Directive", "match": "\u4F18\u5148", "hero": "\u5C0F\u84DD", "ctx": "\u5C0F\u84DD\u73A9\u5BB6\u4E09\u5927\u7279\u5F81\uFF08\u4E2A\u4EBA\u7406\u89E3\u4EC5\u4F9B\u53C2\u8003\uFF09\uFF1A\u9996\u5148\u81EA\u5DF1\u73A9\u5176\u4ED6\u523A\u5BA2\uFF0C\u770B\u89C1\u5C0F\u84DD\u7EDD\u5BF9\u662F\u4F18\u5148\u5207\u7684\u3002\u800C\u4E14\u5728\u9047\u5230\u523A\u5BA2\u5207\u81EA\u5DF1\u7684\u65F6\u5019\uFF0C\u603B\u4F1A\u4E0B\u610F\u8BC6\u653E\u4E2A\u4E00\u6280\u80FD[doge][doge]", "source": "comment", "bvid": "BV1QadZYaEyx", "like": 8, "author": "\u9999\u8106\u7206\u6C41\u723D\u53E3\u5C0F\u87D1\u8782", "auth": 2.7925317619013077 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u5C0F\u84DD", "ctx": "\u4E3B\u64AD\u4E3B\u64AD\u5C0F\u84DD\u600E\u4E48\u73A9\uFF1F\u8FDE\u8DEA10\u591A\u628A\u4E86[\u5927\u54ED]\u90FD\u7ED9\u6211\u5E72\u5230\u7D2B\u6807\u4E86[\u5927\u54ED]\u8FD8\u5361\u5728\u94BB\u77F3\u6BB5\u4F4D[\u5927\u54ED]", "source": "comment", "bvid": "BV1x2G26rEkM", "like": 3, "author": "\u50BB\u86CB\u5B50\u5976\u916A", "auth": 3.334594471932282 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u5C0F\u84DD", "ctx": "\u4E3B\u64AD\u4E3B\u64AD\u5C0F\u84DD\u600E\u4E48\u73A9\uFF1F\u8FDE\u8DEA10\u591A\u628A\u4E86[\u5927\u54ED]\u90FD\u7ED9\u6211\u5E72\u5230\u7D2B\u6807\u4E86[\u5927\u54ED]\u8FD8\u5361\u5728\u94BB\u77F3\u6BB5\u4F4D[\u5927\u54ED]", "source": "comment", "bvid": "BV1x2G26rEkM", "like": 3, "author": "\u50BB\u86CB\u5B50\u5976\u916A", "auth": 3.334594471932282 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u6D77\u745F", "ctx": "\u4F60\u80FD\u9001\u6211\u4E00\u4E2A\u6D77\u745F\u5417\uFF1F\u6C42\u6C42\u4E86\uFF0C\u7535\u89C6\u4E0A\u770B\u5230\u4F60\u7684\u89C6\u9891\u90FD\u4F1A\u7ED9\u4F60\u6342\u8138\u86CB\u4ED4ID:B\u7AD9\u8431\u59D0\u4E0D\u662F\u4E3B\u64AD\u53EA\u662F\u559C\u6B22b\u7AD9\u3002\u6BDB\u59D0\u559C\u6B22\u4F60\u597D\u4E45\u4E86\u3002[\u661F\u661F\u773C]", "source": "comment", "bvid": "BV1LXg568ELS", "like": 2, "author": "\u4E00\u514B\u9EBB\u8FA3\u6BDB\u86CB\u513F", "auth": 3.5004148777562674 }, { "kind": "BP", "match": "\u7981\u7528", "hero": "\u5C0F\u9ED1", "ctx": "\u6295\u7A3F\uFF1A\u7981\u7528\u89D2\u8272\u7279\u957F \u4F8B\u5982\uFF1A\u5C0F\u9EC4\u7981\u5927\uFF0C\u5C0F\u9ED1\u79812\uFF0C\u5C0F\u84DD\u79812\uFF0C\u5C0F\u7C89\u7981\u666E\u653B\uFF0C\u5C0F\u7EFF\u79811\uFF0C\u5C0F\u7EA2\u7981\u4F4D\u79FB\uFF0C\u7262\u5927\u79812\uFF0C\u9976\u820C\u7981\u5927\uFF0C\u9E21\u5757\u59B9\u79812\uFF0C\u9E21\u5757\u59D0\u79811\u548C3\uFF0C\u8C61\u79811\u548C3\uFF0C\u718A\u7981\u5927\uFF0C\u9ED1\u718A\u7981\u5927\uFF0C\u80D6\u732B\u79811\u548C2\uFF0C\u51B0\u5973\u7981\u5927\uFF0C\u4E18\u4E18\u7981\u666E\u653B\uFF0C\u67E0", "source": "comment", "bvid": "BV1YT44z2EVL", "like": 2, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "HighElo", "match": "\u804C\u4E1A", "hero": "\u6728\u897F\u6069", "ctx": "\uFF0C\u523A\u732C\u7981\u5927\uFF0C\u73AB\u7470\u7981\u5927\uFF0C\u592A\u5976\u7981\u5927\uFF0C\u592A\u9633\u7981\u666E\u653B\uFF0C\u6CE5\u9CC5\u7981\u5927\u548C2\uFF0C\u529D\u72D7\u79812\uFF0C\u77FF\u5DE5\u7981\u5927\uFF0C\u6728\u897F\u6069\u7981\u5927\uFF0C\u5343\u91D1\u7981\u5927\uFF0C\u683C\u96F7\u79812\u548C\u5927\uFF0C\u6559\u5E08\u7981\u63A7\u548C\u5927 \u603B\u7684\u6765\u8BF46\u5927\u804C\u4E1A\uFF1A\u6218\u58EB\u7981\u4F4D\u79FB\uFF0C\u63A7\u5236\uFF1B\u5C04\u624B\u7981\u666E\u653B\uFF1B\u6CD5\u5E08\u7981\u4E3B\u8981\u8F93\u51FA\u624B\u6BB5\uFF1B\u523A\u5BA2\u7981\u4F4D\u79FB\uFF1B\u8089\u76FE\u7981\u63A7\u5236\uFF1B\u8F85\u52A9\u7981\u4E3B\u8981\u6CBB\u7597\u6216\u8F85\u52A9\u624B\u6BB5", "source": "comment", "bvid": "BV1YT44z2EVL", "like": 2, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "BP", "match": "\u7981\u7528", "hero": "\u5C0F\u9ED1", "ctx": "\u540E\u9762\u4E09\u4E2A\u9635\u8425\u7684\u5C0F\u84DD\u4E5F\u8981\u8DDF\u7740\u9009\uFF0C\u9635\u8425\u4E00\u7684\u5C0F\u9ED1\u9009\u62E9\u4E86\u8D8A\u8DF3\u8D8A\u5F3A\uFF0C\u540E\u9762\u4E09\u4E2A\u5C0F\u9ED1\u4E5F\u8981\u9009\uFF0C\u76F8\u540C\u89D2\u8272\u4E4B\u95F4\u5361\u724C\u8981\u76F8\u540C\uFF0C\u63A5\u7740\u7B2C\u4E09\u56DE\u5408\u7B2C\u56DB\u56DE\u5408\u7531\u9635\u5BB9\u4E8C\u7684\u6765\u6311\u9009\uFF0C\u7981\u7528\u89D2\u8272\u4E13\u5C5E\u529F\u80FD\u5361 \uFF0C\u5C31\u8FD9\u6837\u5F80\u590D\u5FAA\u73AF[doge_\u91D1\u7B8D]", "source": "comment", "bvid": "BV1YT44z2EVL", "like": 2, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "Directive", "match": "\u4F18\u5148", "hero": "\u5C0F\u9ED1", "ctx": "\u6295\u7A3F\uFF0C\u955C\u50CF\u5927\u4F5C\u6218 \u6240\u6709\u961F\u4F0D\u7684\u9635\u5BB9\u76F8\u540C\uFF0C\u88C5\u5907\u5361\u529F\u80FD\u5361\u8981\u76F8\u540C\uFF08\u5237\u4E0D\u5230\u7684\u5C31\u53EA\u80FD\u9009\u7CFB\u7EDF\u63A8\u8350\u7684\uFF09\u88C5\u5907\u5361\u529F\u80FD\u5361\u7684\u6311\u9009\u662F\u8F6E\u56DE\u7684\uFF0C\u4F8B\u5982\u9635\u8425\u4E00\u4F18\u5148\u6311\u9009\u7B2C\u4E00\u56DE\u5408\u7B2C\u4E8C\u56DE\u5408\u7684\u529F\u80FD\u5361\u548C\u88C5\u5907\u5361\uFF0C\u9009\u5B8C\u540E\u540E\u9762\u4E09\u4E2A\u9635\u8425\u8981\u8DDF\u7740\u9635\u8425\u4E00\u7684\u9009\u5361\u4E00\u6837 \uFF0C\u4F8B\u5982\u9635\u5BB9\u4E00\u7684\u5C0F\u84DD\u9009\u4E86\u76DB\u5927\u5F00\u573A\uFF0C\u540E\u9762\u4E09\u4E2A\u9635\u8425\u7684\u5C0F\u84DD\u4E5F", "source": "comment", "bvid": "BV1YT44z2EVL", "like": 2, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u5C0F\u84DD", "ctx": "\u4E3B\u64AD\u4E3B\u64AD\uFF0C\u80FD\u4E0D\u80FD\u653E\u4E2A\u5B81\u7EA2\u53F6\u4E09\u4EE3\u6700\u7316\u72C2\u65F6\u671F\u7684\u7D20\u6750[\u5403\u74DC] \u8FD9\u6837\u624D\u80FD\u8BF4\u660E\u5C0F\u84DD\u7684\u5B9E\u529B[doge]", "source": "comment", "bvid": "BV1utE164Ez5", "like": 6, "author": "\u9999\u8106\u7206\u6C41\u723D\u53E3\u5C0F\u87D1\u8782", "auth": 2.7925317619013077 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u5C0F\u84DD", "ctx": "\u4E3B\u64AD\u4E3B\u64AD\uFF0C\u80FD\u4E0D\u80FD\u653E\u4E2A\u5B81\u7EA2\u53F6\u4E09\u4EE3\u6700\u7316\u72C2\u65F6\u671F\u7684\u7D20\u6750[\u5403\u74DC] \u8FD9\u6837\u624D\u80FD\u8BF4\u660E\u5C0F\u84DD\u7684\u5B9E\u529B[doge]", "source": "comment", "bvid": "BV1utE164Ez5", "like": 6, "author": "\u9999\u8106\u7206\u6C41\u723D\u53E3\u5C0F\u87D1\u8782", "auth": 2.7925317619013077 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u7C89", "ctx": "\u771F\u7684\u6C42\u56FA\u6392\u554A\uFF01\uFF01\uFF01\u5F53\u961F\u53CB\u662F\u5C0F\u7C89\u8BF7\u4F60\u9009\u4E2A\u8089|\u63A7\u5236\u554A\uFF01\uFF01\uFF01\u4E0D\u8981\u8106\u76AE\u554A\uFF01\uFF01\uFF01\u91CE\u6392\u961F\u53CB\u4E0D\u50CF\u4EBA\u554A\uFF01\uFF01\uFF01[\u6293\u72C2]", "source": "comment", "bvid": "BV1AnoiYsEU8", "like": 3, "author": "\u7696\u5C0F\u9A6C_\u6E38\u620F\u7816\u5BB6", "auth": 2.9409147375802855 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u5931\u5FC3\u718A", "ctx": "\u8BDD\u8BF4\u6211\u6CA1\u4ED4\u7EC6\u770B\u5931\u5FC3\u718A\u8BBE\u5B9A\uFF0C\u6211\u548B\u8BB0\u5F97\u4ED6\u662F\u8F85\u52A9\u7684[\u7B11\u54ED]", "source": "comment", "bvid": "BV1MFo7BiEPa", "like": 6, "author": "\u5B63\u98CE\u672C\u98CE", "auth": 2.5435714239623657 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u7EA2", "ctx": "\u4F46\u5C0F\u7EA2\u5565\u65F6\u5019\u8FD9\u4E48\u5F3A\uFF1F[\u7591\u60D1][\u8FA3\u773C\u775B]\u6211\u62FF\u4ED6\u7684\u7EA2\u6807\u4E86\uFF0C\u7ED3\u679C\u6253\u8D77\u6765\u8FD8\u662F\u8D39\u52B2\u7684\uFF0C\u4E0D\u8981\u4E0D\u8981\u7684\u3002", "source": "comment", "bvid": "BV14YDMB8E2C", "like": 3, "author": "\u9B3C\u5412\u963F\u98D8", "auth": 2.847140617413406 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u7EA2", "ctx": "\u4F46\u5C0F\u7EA2\u5565\u65F6\u5019\u8FD9\u4E48\u5F3A\uFF1F[\u7591\u60D1][\u8FA3\u773C\u775B]\u6211\u62FF\u4ED6\u7684\u7EA2\u6807\u4E86\uFF0C\u7ED3\u679C\u6253\u8D77\u6765\u8FD8\u662F\u8D39\u52B2\u7684\uFF0C\u4E0D\u8981\u4E0D\u8981\u7684\u3002", "source": "comment", "bvid": "BV14YDMB8E2C", "like": 3, "author": "\u9B3C\u5412\u963F\u98D8", "auth": 2.847140617413406 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u60A8\u8BF4\u7684\u5BF9\u7EA2\u221A\u624B\u77ED\u7684\u4F4D\u79FB\u4E0D\u957F\u7684\uFF0C\u51B7\u5374\u6162\u7684\uFF0C\u9738\u4F53\u5E7D\u9ED8\u7684\u5403\u624B\u6CD5\u7684\u5403\u5361\u724C\u7684\uFF0C\u524D\u671F\u62A4\u76FE\u6CA1\u7528\u7684\uFF0C\u63A7\u5236\u65F6\u95F4\u77ED\u7684\u5BF9\u65B0\u624B\u4E0D\u53CB\u597D\u7684\u5927\u5E73\u5730\u6CA1\u6709\u597D\u5361\u724C\u6253\u4E0D\u8FC7\u5C04\u624B\u6781\u7AEF\u5361\u5BB9\u6613\u88AB\u79D2\u7684\u603B\u4E4B\u8FD9\u91CC\u5EFA\u8BAE\u52A0\u7FA4\u7EA2\u221A\u54C8[OK]", "source": "comment", "bvid": "BV14YDMB8E2C", "like": 3, "author": "\u9B3C\u5412\u963F\u98D8", "auth": 2.847140617413406 }, { "kind": "BP", "match": "\u7981\u7528", "hero": "\u9976\u820C", "ctx": "\u6295\u7A3F\uFF0C\u9976\u820C\u7684\u6D6E\u6728\u6709\u4E86\uFF1A\u53EA\u80FD\u7528\u5927\u62DB\uFF0C\u8DF3\u8DC3\u5141\u8BB8\uFF1A\u8D85\u7136\u6280\u80FD\u7981\u7528[\u5403\u74DC]\u5168\u9976\u820C", "source": "comment", "bvid": "BV11vKG6bEaX", "like": 1, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u6728\u897F\u6069", "ctx": "\u6211\u8981\u6295\u7A3F\uFF0C\u5C0F\u84DD\u6821\u9ED1\u4FDD\u536B\u6218\uFF0C\u55EF\uFF0C\u6BCF\u4E2A\u961F\u8981\u6709\u4E00\u4E2A\u590F\u5170\u548C\u590F\u9ED1\u53EF\u4EE5\u653B\u51FB\uFF0C\u4F46\u662F\u524D\u671F\u53EA\u80FD\u8840\u52A0\u8840\u91CF\u7684\u5361\u724C\uFF0C\u540E\u671F\u53EA\u80FD\u62FF\u4F24\u5BB3\u5361\uFF0C\u5269\u4E0B\u7684\u5176\u4ED6\u4EBA\u4EBA\u9009\u5565\u90FD\u53EF\u4EE5\uFF0C\u4F60\u9009\u8089\u76FE\u7684\u8BDD\u53EA\u80FD\u9009\u6728\u897F\u6069\u8FD9\u4E9B", "source": "comment", "bvid": "BV1micMz9EeX", "like": 1, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "BP", "match": "\u7981\u7528", "hero": null, "ctx": "\u6295\u7A3F\uFF1A\u5361\u724C\u7ADE\u6280\u573A \u6240\u6709\u4EBA\u5F00\u5C40\u7981\u7528\u6240\u6709\u6280\u80FD \u83B7\u5F97\u76F8\u5E94\u7684\u5361\u724C\uFF0C\u53EF\u4EE5\u89E3\u9501\u76F8\u5E94\u7684\u6280\u80FD \u8089\u88C5\u5361=\u8D85\u71C3\u6280 \u4F24\u5BB3\u5361=\u5927\u62DB \u66B4\u51FB\u5361=\u5F3A\u666E\uFF0C\u666E\u653B \u5438\u8840\u5361=\u4E00\u6280\u80FD \u51B7\u5374\u5361=\u4E8C\u6280\u80FD \u51B3\u8D5B\u540E\u83B7\u5F97\u6240\u6709\u6280\u80FD ID\uFF1A \u505A\u7262\u6BCF\u5E74 \u4E00\u5B9A\u4E0D\u80FD\u8BA9\u548C\u5E73\u6751\u53C2\u8D5B", "source": "comment", "bvid": "BV1micMz9EeX", "like": 1, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "BP", "match": "\u7981\u7528", "hero": null, "ctx": "\u6295\u641E: \u8D85\u71C3\u4E92\u79D2\u573A \u6BCF\u4E2A\u4EBA\u53EA\u80FD\u73A9\u6CD5\u5E08\u548C\u523A\u5BA2\uFF0C\u7981\u7528\u8D85\u71C3\u6280\uFF0C\u4E0D\u80FD\u51FA\u8089\uFF0C\u53EA\u80FD\u51FA\u4F24 \u6700\u540E\u6B7B\u4EA1\u6B21\u6570\u6700\u5C11\u7684\u60E9\u7F5A\u6B7B\u4EA1\u6B21\u6570\u6700\u591A\u7684(\u5C31\u8FD9\u70B9)[\u661F\u661F\u773C]", "source": "comment", "bvid": "BV1micMz9EeX", "like": 1, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "BP", "match": "\u7981\u7528", "hero": "\u529D\u5B66\u5C0F\u5B50", "ctx": "\u8D85\u71C3\u7ADE\u6280\u573A\u6295\u7A3F\uFF1A\u72D9\u51FB\u624B\u5BF9\u51B3\uFF0C\u6BCF\u652F\u5BF9\u4F0D\u7684\u89D2\u8272\u4E3A\uFF1B\u5C0F\u84DD\uFF0C\u529D\u5B66\u5C0F\u5B50\uFF0C\u5C0F\u7C89\uFF0C\u53CA\u5C0F\u718A\u6216\u8005\u5C0F\u7EFF\uFF0C\u6BCF\u4E2A\u961F\u4F0D\u4E2D\u7684\u4E09\u4E2A\u8F93\u51FA\u53EA\u80FD\u4F7F\u75282\u6280\u80FD\u4E14\u53EA\u80FD\u51FA\u8F93\u51FA\u88C5\u7981\u7528\u76F8\u4F4D\u81C2\u7532\u5C0F\u718A\u6216\u8005\u5C0F\u7EFF\u4E0D\u80FD\u62A2\u4EBA\u5934\u3002", "source": "comment", "bvid": "BV1micMz9EeX", "like": 1, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "BP", "match": "\u7981\u7528", "hero": null, "ctx": "\u770B\u6211\u7684\u73A9\u6CD5\uFF01\u5F53\u697C\u68AF\u5168\u90E8\u90FD\u88AB\u7981\u7528\uFF0C\u7A7A\u624B\u64A4\u79BB[\u559C\u6B22]\uFF08\u7B2C\u4E8C\u6B21\uFF09", "source": "comment", "bvid": "BV1micMz9EeX", "like": 1, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "BP", "match": "ban", "hero": "\u5C0F\u9ED1", "ctx": "\u5C0F\u84DD\u4FDD\u536B\u6218 \u6BCF\u961F\u4E00\u4E2A\u5C0F\u84DD\uFF0C\u80FD\u7528\u8D85\u71C3\u6280\u548C\u4E00\u6280\u80FD \u5176\u4ED6\u4EBA\u8981\u4FDD\u62A4\u5C0F\u84DD \u4FDD\u536B\u5931\u8D25\u6BD2\u5708\u6CE1\u6FA1 \u5176\u4ED6\u89D2\u8272\u4F7F\u75282\u6280\u80FD\uFF08ban\u6389\u5C0F\u9ED1[doge_\u91D1\u7B8D]\uFF09 \u60E9\u7F5A\uFF1A\u6700\u5148\u8F93\u7684\u90A3\u961F\u548C\u6700\u540E\u7684\u90A3\u961F\u6253\u64C2\u53F010\u628A\uFF08\u8D62\u7684\u90A3\u961F\u80FD\u7528\u6280\u80FD\uFF09\uFF0C\u8F93\u7684\u90A3\u961F\u5982\u679C\u6CA1\u6253\u8FC7\uFF0C\u90A3\u5C31\u53EB\u8D62\u7684\u4EBA\u201C\u54E5\u54E5\u201D20\u6B21\uFF0C\u5982\u679C\u8F93\u7684\u90A3\u961F", "source": "comment", "bvid": "BV1pmU8BkEWG", "like": 1, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "BP", "match": "\u5FC5\u9009", "hero": "\u4E03\u5A03", "ctx": "\u6295\u7A3F\u4E00\uFF1A\u79BB\u5FC3\u5927\u4F5C\u6218 \u6BCF\u961F\u5FC5\u9009\u4E00\u4E2A\u4E03\u5A03\uFF0C\u9664\u4E86\u4E03\u5A03\u5916\u7684\u4EBA\u53EA\u80FD\u8DD1\u548C\u8DF3\uFF0C\u4E03\u5A03\u53EA\u80FD\u7528\u4E8C\u6280\u80FD\uFF0C\u53EA\u6709\u88AB\u79BB\u5FC3\u7684\u4EBA\u624D\u80FD\u653B\u51FB \u6295\u7A3F\u4E8C:\u8868\u60C5\u5305\u5927\u4F5C\u6218 \u53EA\u6709\u5728\u8868\u60C5\u5305\u5728\u5934\u9876\u7684\u7EF4\u6301\u671F\u95F4\u5185\uFF0C\u624D\u53EF\u4EE5\u5E73a\u4F7F\u7528\u6280\u80FD\u548C\u8D85\u71C3\u6280\uFF0C\u8868\u60C5\u6309\u952E\u9650\u752810\u6B21 \u6295\u7A3F\u4E09:\u795E\u7B26\u5927\u4F5C", "source": "comment", "bvid": "BV1pmU8BkEWG", "like": 1, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u5200\u76FE\u72D7", "ctx": "\u4E3B\u64AD\u3002\u770B\u4E00\u4E0B\u6211\u3002\u5EFA\u8BAE \u5200\u76FE\u72D7\u5927\u6218 \u8BA9\u5200\u76FE\u72D7\u628A\u961F\u53CB\u53D8\u6210\u5200\u76FE\u624D\u80FD\u653B\u51FB \u654C\u4EBA\u3002\uFF08\u6BCF\u7EC4\u3002\u53EF\u4EE5\u9009\u62E9\u4E00\u4E2A\u5C0F\u7EFF\u6216\u5B50\u5B50\u80FD\u3002\u4ED6\u4EEC\u53EF\u4EE5\u7528\u81EA\u5DF1\u56DE\u8840\u961F\u53CB\uFF09[\u5472\u7259]", "source": "comment", "bvid": "BV1tk8c6tEvC", "like": 1, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u9ED1\u62F3", "ctx": "\u6211\u662F\u90A3\u4E2A\u9ED1\u62F3[\u518D\u89C1]\u6211\u672C\u6765\u60F3\u6253\u4E2A\u4E09\u7684\u3002\u6253\u504F\u4E86\uFF0C\u7136\u540E\u8BA9\u4E3B\u64AD\u8DD1\u4E86[\u65E0\u8BED]", "source": "comment", "bvid": "BV1tk8c6tEvC", "like": 1, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u9976\u820C", "ctx": "\u9B3C\u86CB\uFF0C\u9976\u820C\uFF0C\u888B\u9F20 \u3002\u89D2\u8272\u53EA\u80FD\u4F7F\u7528\u4E8C\u6280\u80FD\u548C\u79FB\u52A8\u952E\u8DF3\u8DC3\u952E\uFF0C\u5176\u4ED6\u6309\u952E\u4E0D\u53EF\u4F7F\u7528\uFF0C\u89D2\u8272\u5361\u724C\u53EA\u80FD\u51FA\u51B7\u5374\u53CA\u8BE5\u63A7\u5236\u6280\u80FD\u7684\u4E13\u5C5E\u5361\uFF0C\u5E0C\u671B\u6211\u7684\u6295\u7A3F\u80FD\u6536\u5230\u4F60\u7684\u91C7\u7EB3\uFF0C\u8BB0\u5F97\u9001\u6211\u54DF\u4F1A\u5458\u54DF", "source": "comment", "bvid": "BV1yfrSBnEQE", "like": 1, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "Directive", "match": "\u4E00\u5B9A\u8981", "hero": "\u9B54\u9B3C\u86CB", "ctx": "\u6211\u5EFA\u8BAE\u4E00\u4E2A\u9635\u5BB9\uFF0C\u9B54\u9B3C\u86CB\u52A0\u9E21\u817F\u90FD\u51FA\u51B7\u5374\u52A0\u8089\u4E00\u5B9A\u8981\u53E0\u523060\u51B7\u5374\u4E3B\u8981\u662F\u8981\u9760\u6BD2\u5708\u7B49\u540E\u671F\u628A\u654C\u4EBA\u76F4\u63A5\u649E\u5230\u6BD2\u5708\u5916\u9762", "source": "comment", "bvid": "BV167RTBxEtD", "like": 2, "author": "\u86CB\u8D29\u8001\u5927", "auth": 2.989805650936826 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u86CB\u5C0F\u9ED1", "ctx": "\u8611\u83C7\u86CB\u548C\u86CB\u5C0F\u9ED1\uFF0C\u5229\u798F\u5361\u8FD9\u4E2A\u5927\u4E3B\u64AD\u8BF4\u8FC7\u8FD9\u4E2A\u5F88\u83DC\u7684", "source": "comment", "bvid": "BV167RTBxEtD", "like": 2, "author": "\u86CB\u8D29\u8001\u5927", "auth": 2.989805650936826 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u5C0F\u9ED1", "ctx": "\u4E0D\u662F\u600E\u4E48\u5F39\u5E55\u8FD8\u62FF500\u4F24\u5BB3\u7684\u5C0F\u9ED1\u5C2C\u5439\u554A[\u8FA3\u773C\u775B]\u6211\u8BB0\u5F97\u9009\u70B9\u653B\u51FB\u724C\u4E0D\u5C31\u53EF\u4EE5\u4E86\u5417\u3002", "source": "comment", "bvid": "BV1hE42157Ae", "like": 1, "author": "\u50BB\u86CB\u5B50\u5976\u916A", "auth": 3.334594471932282 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u7C89", "ctx": "\u8981\u73A9\u5C0F\u8C61\uFF0C\u5343\u4E07\u4E0D\u8981\u8DDF\u5C0F\u7C89\u6216\u8005\u662F\u9E21\u5757\u59B9,\u653B\u901F\u592A\u5FEB\u4E86\uFF0C\u5BB9\u6613\u628A\u6CE1\u6CE1\u7ED9\u6253\u7834\uFF0C\u5C31\u7B97\u6709\u591A\u5C42\u7ED3\u6784\u4E5F\u906D\u4E0D\u4F4F", "source": "comment", "bvid": "BV1hE42157Ae", "like": 1, "author": "\u50BB\u86CB\u5B50\u5976\u916A", "auth": 3.334594471932282 }, { "kind": "Majority", "match": "\u5927\u90E8\u5206", "hero": "\u9B54\u9B3C\u86CB", "ctx": "\u91CF\u4E0D\u662F\u7279\u522B\u9AD8\uFF0C\u8D39\u4E86\u4E00\u70B9\u8840\u91CF\u628A\u4ED6\u7ED9\u6253\u4E86\uFF0C\u7136\u540E\u90A3\u65F6\u5019\u9B54\u9B3C\u7684\u4E00\u4E2A\u62F3\u70AE\u548C\u4E00\u4E2A\u8FC7\u80A9\u6454\u5DEE\u7684\u6CA1\u628A\u6211\u5C4E\u5E72\u51FA\u6765\uFF0C\u540E\u6765\u6211\u5C31\u4E00\u76F4\u8DD1\u6E9C\uFF0C\u4ED6\u53EA\u7528\u6295\u63B7\u54B8\u9C7C\u6162\u6162\u78E8\u9B54\u9B3C\u86CB\uFF0C\u5927\u90E8\u5206\u6280\u80FD\u90FD\u662F\u8D34\u8EAB\u91CA\u653E\u7684\uFF0C\u7136\u540E\u6211\u5C31\u4E00\u76F4\u7528\u95F2\u9C7C\u6295\u8D44\u6162\u6162\u78E8\uFF0C\u7B49\u60CA\u5413\u76D2\u5B50\u51B7\u5374\u597D\u4E86\u518D\u653E\u4E00\u4E2A\u52A0\u4E0A\u9690\u8EAB\u8FDB\u884C\u5077\u88AD\uFF0C\u6700\u540E\u5728\u4E1D\u8840\u7684\u60C5\u51B5\u4E0B\u5C06", "source": "comment", "bvid": "BV1Ct421h7DH", "like": 3, "author": "\u641E\u7B11\u5C0F\u756A\u8304", "auth": 2.6567687792660166 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u73AB\u7470\u9A91\u58EB", "ctx": "\u7B2C\u4E8C\u96C6\u90A3\u4E2A\u8303\u56F4\uFF0C\u6211\u8BB0\u5F97\u4E4B\u524D\u597D\u50CF\u662F\u73AB\u7470\u9A91\u58EB\u8BF4\u8001\u5927\u4ED6\u4EEC\u6765\u4E86[\u7B11\u54ED]\u592A\u4E45\u6CA1\u770B\u524D\u9762\u53EF\u80FD\u8BB0\u9519\u4E86\u5427\uFF1F", "source": "comment", "bvid": "BV1MFo7BiEPa", "like": 3, "author": "\u5B63\u98CE\u672C\u98CE", "auth": 2.5435714239623657 }, { "kind": "Directive", "match": "\u4E00\u5B9A\u8981", "hero": "\u5C0F\u9ED1", "ctx": "\u5982\u679C\u8FD9\u6837\u7684\u8BDD\uFF0C\u5C0F\u9ED1\u4E00\u5B9A\u8981\u51FA\u8089\u554A", "source": "comment", "bvid": "BV1ZhoZBiETZ", "like": 1, "author": "\u86CB\u8D29\u8001\u5927", "auth": 2.989805650936826 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u9EC4", "ctx": "\u738B\u535A\u58EB\uFF0C\u4E00\u8098man\u98DE\u7684\u7262\u5927\uFF0C\u8FD8\u6709\u8FDE\u7EED\u52A0\u5F3A\u7684\u795E\u79D8\u6EDA\u52A8\u6CD5\u62C9\u5229\u3002[\u5FAE\u7B11] \u73B0\u7248\u672C\u7684\u7262\u9EC4\u662F\u7EDD\u5BF9\u6709\u5F3A\u5EA6\u7684\uFF0C\u5F3A\u9738\u4F53\u52A0\u9AD8\u514D\u4F24\u8FD8\u6709\u8F7B\u677E60\u4EE5\u4E0A\u7269\u7406\u9632\u5FA1\uFF0C\u601D\u7EF4\u4E0D\u8981\u9501\u592A\u6B7B\uFF0C\u86C7\u9762\u5BF9\u4F60\u662F\u6BEB\u65E0\u53CD\u6297\u80FD\u529B\u7684\uFF0C\u8DF3\u6B65\u8F7B\u677E\u79BB\u573A\uFF0C\u865A\u5F31\u51CF\u5C11\u5BF9\u9762\u4F24\u5BB3\u5F00\u56E2\uFF0C\u672C\u4EBA\u5C0F\u9EC4\u516D\u9636\u662F\u53E0\u7532\u3002[\u50B2\u5A07] \u7262\u5927\u6211\u4F53\u9A8C\u7684\u4E0D\u662F", "source": "comment", "bvid": "BV1AnoiYsEU8", "like": 1, "author": "\u7696\u5C0F\u9A6C_\u6E38\u620F\u7816\u5BB6", "auth": 2.9409147375802855 }, { "kind": "BP", "match": "\u7981\u7528", "hero": null, "ctx": "\u81EA\u521B\u5361\uFF1A\u666E\u653B\u4F24\u5BB3 \u4ECB\u7ECD\uFF1A\u9009\u62E9\u540E\u7981\u7528\u666E\u653B\u3002\u666E\u653B\u4F24\u5BB3\u589E\u52A01000000000000%\u6CE8\uFF1A\u7981\u7528\u666E\u653BI", "source": "comment", "bvid": "BV1FU421f7KS", "like": 2, "author": "\u8D85\u7EA7\u795E\u5947\u7684\u6728\u5076", "auth": 2.5886078047426864 }, { "kind": "BP", "match": "\u7981\u7528", "hero": null, "ctx": "\u81EA\u521B\u5361\uFF1A\u666E\u653B\u4F24\u5BB3 \u4ECB\u7ECD\uFF1A\u9009\u62E9\u540E\u7981\u7528\u666E\u653B\u3002\u666E\u653B\u4F24\u5BB3\u589E\u52A01000000000000%\u6CE8\uFF1A\u7981\u7528\u666E\u653BI", "source": "comment", "bvid": "BV1FU421f7KS", "like": 2, "author": "\u8D85\u7EA7\u795E\u5947\u7684\u6728\u5076", "auth": 2.5886078047426864 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u9E21\u5757\u59B9\u524D\u671F\u548C\u540E\u671F\u90FD\u662F\u65E0\u654C\u7684\u3002", "source": "danmaku", "bvid": "BV11J4m1578M", "like": 0, "author": "97\u5C81\u7684\u61D2\u7F8A\u7F8A", "auth": 3.7312340942957296 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\uFF08\u524D\u671F\uFF09", "source": "danmaku", "bvid": "BV11J4m1578M", "like": 0, "author": "97\u5C81\u7684\u61D2\u7F8A\u7F8A", "auth": 3.7312340942957296 }, { "kind": "Directive", "match": "\u4E00\u5B9A\u8981", "hero": "\u6DD8\u6C14\u4E38\u5B50", "ctx": "\u8FD9\u662F\u6211\u641C\u7D22\u5230\u4F60\u7684\u540D\u5B57\uFF0C\u4F60\u4E00\u5B9A\u8981\u5E2E\u6211\u8D62\u5F97\u8FD9\u4E2A\u53EB\u773C\u775B\u673A\u573A\uFF0C\u56E0\u4E3A\u56E0\u4E3A\u4F60\u8FD9\u662F\u4E2A\u9E3D\u5B50\uFF0C\u4F46\u6211\u624D\u9E45\u86CB\uFF0C\u4F60\u4E00\u5B9A\u8981\u5E26\u6211\u8D62\u554A\uFF0C\u6211\u9009\u62E9\u6DD8\u6C14\u4E38\u5B50\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u90A3\u4E2A\u9003\u751F\u8BD7\u4EBA\u5417\uFF1F\u4ED6\u53EF\u5F88\u5389\u5BB3\u3002", "source": "danmaku", "bvid": "BV11J4m1578M", "like": 0, "author": "97\u5C81\u7684\u61D2\u7F8A\u7F8A", "auth": 3.7312340942957296 }, { "kind": "Directive", "match": "\u4E00\u5B9A\u8981", "hero": "\u6DD8\u6C14\u4E38\u5B50", "ctx": "\u8FD9\u662F\u6211\u641C\u7D22\u5230\u4F60\u7684\u540D\u5B57\uFF0C\u4F60\u4E00\u5B9A\u8981\u5E2E\u6211\u8D62\u5F97\u8FD9\u4E2A\u53EB\u773C\u775B\u673A\u573A\uFF0C\u56E0\u4E3A\u56E0\u4E3A\u4F60\u8FD9\u662F\u4E2A\u9E3D\u5B50\uFF0C\u4F46\u6211\u624D\u9E45\u86CB\uFF0C\u4F60\u4E00\u5B9A\u8981\u5E26\u6211\u8D62\u554A\uFF0C\u6211\u9009\u62E9\u6DD8\u6C14\u4E38\u5B50\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u90A3\u4E2A\u9003\u751F\u8BD7\u4EBA\u5417\uFF1F\u4ED6\u53EF\u5F88\u5389\u5BB3\u3002", "source": "danmaku", "bvid": "BV11J4m1578M", "like": 0, "author": "97\u5C81\u7684\u61D2\u7F8A\u7F8A", "auth": 3.7312340942957296 }, { "kind": "BP", "match": "\u7981\u7528", "hero": null, "ctx": "\u524D\u9762\u7684\u50BB\u5C0F\u5B50\u770B\u4E00\u4E0B\u4ED6\u5E26\u7684\u54E6\u5566\u5566\u5566\uFF0C\u5927\u62DB\u88AB\u7981\u7528", "source": "danmaku", "bvid": "BV1DTH4ezEU4", "like": 0, "author": "97\u5C81\u7684\u61D2\u7F8A\u7F8A", "auth": 3.7312340942957296 }, { "kind": "BP", "match": "\u5FC5\u9009", "hero": null, "ctx": "\u56FD\u670D\u6234\u5C0F\u5170\u5FC5\u9009\u84C4\u529B\u91CD\u51FB", "source": "danmaku", "bvid": "BV1DTH4ezEU4", "like": 0, "author": "97\u5C81\u7684\u61D2\u7F8A\u7F8A", "auth": 3.7312340942957296 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u5C0F\u84DD", "ctx": "\u5C0F\u84DDId \u300A\u4E3B\u64AD\u94C1\u61A8\u61A8\u300B", "source": "danmaku", "bvid": "BV1DTH4ezEU4", "like": 0, "author": "97\u5C81\u7684\u61D2\u7F8A\u7F8A", "auth": 3.7312340942957296 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u5C0F\u9ED1", "ctx": "\u8BB0\u5F97\u6211\u5728\u8D85\u71C3\u7ADE\u6280\u573A\u5E26\u5C0F\u9ED1\uFF0C\u6211\u62BD\u5230\u4E86\u5F69\u5361\u98D8\u75D5\u8865\u4E01\u548C\u5F69\u5361\u84C4\u529B\u91CD\u51FB\u3002", "source": "danmaku", "bvid": "BV1DTH4ezEU4", "like": 0, "author": "97\u5C81\u7684\u61D2\u7F8A\u7F8A", "auth": 3.7312340942957296 }, { "kind": "Majority", "match": "90%", "hero": "\u5C0F\u592A\u9633\u8475\u8475", "ctx": "\u5C0F\u592A\u9633\u8475\u8475\u8F93\u51FA90%\u7684\u6211", "source": "danmaku", "bvid": "BV1DTH4ezEU4", "like": 0, "author": "97\u5C81\u7684\u61D2\u7F8A\u7F8A", "auth": 3.7312340942957296 }, { "kind": "BP", "match": "\u9996\u9009", "hero": null, "ctx": "\u88C5\u5907\u724C\u9996\u9009\u8D85\u80FD\u5F39\u5F13\u53E0\u4F24\u5BB3\uFF0C\u7136\u540E\u518D\u9009\u62E9\u66B4\u51FB\u5C31\u53EF\u4EE5\u4E86\u5982\u679C\u5BB3\u6015\u88AB\u79D2\u6740\u7684\u8BDD\uFF0C\u90A3\u8FD8\u662F\u5EFA\u8BAE\u51FA\u70B9\u8089", "source": "danmaku", "bvid": "BV1DTH4ezEU4", "like": 0, "author": "97\u5C81\u7684\u61D2\u7F8A\u7F8A", "auth": 3.7312340942957296 }, { "kind": "BP", "match": "\u7981\u7528", "hero": null, "ctx": "\u8FD9\u4E2A\u6B27\u62C9\u62C9\u53EF\u4EE5\u7981\u7528\u5927\u62DB\u3002", "source": "danmaku", "bvid": "BV1DTH4ezEU4", "like": 0, "author": "97\u5C81\u7684\u61D2\u7F8A\u7F8A", "auth": 3.7312340942957296 }, { "kind": "Majority", "match": "\u591A\u6570", "hero": "\u5C0F\u9ED1", "ctx": "\u5B66\u751F\u6CA1\u5B66\u8FC7\u4E00\u4E14\u8FD8\u6709\u4E2A\u5C0F\u9ED1\u6BD4\u8FD9\u4E2A\u548C\u8FD9\u4E2A\u4E5F\u5DEE\u4E0D\u591A\uFF0C\u751A\u81F3\u6BD4\u8FD9\u66F4\u5F3A\uFF0C\u4F46\u662F\u53EA\u8981\u5728\u540E\u671F\u62BD\u5230\u7CBE\u51C6\u7206\u7834\uFF0C\u4F60\u7684\u4F24\u5BB3\u5C31\u4F1A\u6709\u597D\u591A\u6570\u503C\uFF0C\u5C31\u6BD4\u5982\u4E00\u4E2A\u666E\u653B\u90FD\u6709\u5DE8\u591A\u7684\u6570\u503C\u90A3\u6570\u503C\u4F24\u5BB3\u7279\u522B\u9AD8", "source": "danmaku", "bvid": "BV1DTH4ezEU4", "like": 0, "author": "97\u5C81\u7684\u61D2\u7F8A\u7F8A", "auth": 3.7312340942957296 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u82CF", "ctx": "\u82CF\u4ED9\uFF0C\u4F60\u5C31\u662F\u6280\u672F\u4E3B\u64AD\u5440", "source": "comment", "bvid": "BV1MU411S7P7", "like": 0, "author": "97\u5C81\u7684\u61D2\u7F8A\u7F8A", "auth": 3.7312340942957296 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u9ED1", "ctx": "\u628A\u4F60\u79D2\u6389\u662F\u5F88\u6B63\u5E38\u7684\u4E8B \u4E0D\u8981\u90A3\u4E2A \u73A9\u8FC7\u4ED9\u4EBA\u638C \u88AB\u5C0F\u9ED1\u79D2\u8FC7\u7684\u90FD\u61C2 ", "source": "danmaku", "bvid": "BV1QS421d7ce", "like": 0, "author": "97\u5C81\u7684\u61D2\u7F8A\u7F8A", "auth": 3.7312340942957296 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u90FD\u662F\u90A3\u4E2A\u9E21\u5757\u59B9\uFF0C\u524D\u671F\u662F\u65E0\u654C\u7684\uFF0C\u6240\u4EE5\u6211\u9009\u5979\uFF0C\u56E0\u4E3A\u6211\u9009\u4ED6\uFF0C\u6211\u597D\u50CF\u62FF\u4E86\u56DB\u6740\uFF0C\u7136\u540E\u961F\u53CB\u5168\u6B7B\u4E86\u5C31\u6211\u4E00\u4E2A\u6253\u4E86\u56DB\u4E2A", "source": "danmaku", "bvid": "BV1QS421d7ce", "like": 0, "author": "97\u5C81\u7684\u61D2\u7F8A\u7F8A", "auth": 3.7312340942957296 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u9B54\u9B3C\u86CB", "ctx": "\u6700\u5F3A\u804C\u4E1A\uFF0C\u4F46\u662F\u5C0F\u7EA2\u914D\u5C0F\u7EFF\u7EA2\u7EFF\u706F\u7EC4\u5408\u4E0A\u5206\u6700\u5FEB\uFF0C\u6CD5\u5E08\u5C0F\u84DD\uFF0C\u523A\u5BA2\u9010\u6708\u5C0F\u9ED1\u90FD\u5F88\u5F3A\u52BF\uFF0C\u5C3D\u91CF\u4E0D\u8981\u9009\u67E0\u7EA2\u53F6\u6BD4\u8F83\u8D39\u624B\uFF0C\u5766\u514B\u5C3D\u91CF\u5C31\u9009\u9B54\u9B3C\u86CB\uFF0C\u6709\u63A7\u5236\uFF0C\u6709\u8840\u91CF\uFF0C\u518D\u52A0\u4E00\u4E9B\u8F93\u51FA\u5C31\u662F\u4E00\u4E2A\u5168\u65B9\u4F4D\u7684\u82F1\u96C4", "source": "comment", "bvid": "BV1c6nAzLEko", "like": 0, "author": "97\u5C81\u7684\u61D2\u7F8A\u7F8A", "auth": 3.7312340942957296 }, { "kind": "HighElo", "match": "\u804C\u4E1A", "hero": "\u9B54\u9B3C\u86CB", "ctx": "\u6700\u5F3A\u804C\u4E1A\uFF0C\u4F46\u662F\u5C0F\u7EA2\u914D\u5C0F\u7EFF\u7EA2\u7EFF\u706F\u7EC4\u5408\u4E0A\u5206\u6700\u5FEB\uFF0C\u6CD5\u5E08\u5C0F\u84DD\uFF0C\u523A\u5BA2\u9010\u6708\u5C0F\u9ED1\u90FD\u5F88\u5F3A\u52BF\uFF0C\u5C3D\u91CF\u4E0D\u8981\u9009\u67E0\u7EA2\u53F6\u6BD4\u8F83\u8D39\u624B\uFF0C\u5766\u514B\u5C3D\u91CF\u5C31\u9009\u9B54\u9B3C\u86CB\uFF0C\u6709\u63A7\u5236\uFF0C\u6709\u8840\u91CF\uFF0C\u518D\u52A0\u4E00\u4E9B\u8F93\u51FA\u5C31\u662F\u4E00\u4E2A\u5168\u65B9\u4F4D\u7684\u82F1\u96C4", "source": "comment", "bvid": "BV1c6nAzLEko", "like": 0, "author": "97\u5C81\u7684\u61D2\u7F8A\u7F8A", "auth": 3.7312340942957296 }, { "kind": "Directive", "match": "\u4E00\u5B9A\u8981", "hero": "\u9B54\u9B3C\u86CB", "ctx": "\u53EF\u4EE5\u73A9\u4E00\u4E0B\u9B54\u9B3C\u86CB\uFF0C\u534A\u8089\u534A\u4F24\u8D85\u5F3A\uFF0C\u5982\u679C\u5F69\u5361\u7684\u8BDD\u4E00\u5B9A\u8981\u5237\uFF0C\u6012\u6C14\u51B2\u5929\u548C\u84C4\u529B\u91CD\u51FB", "source": "comment", "bvid": "BV1c6nAzLEko", "like": 0, "author": "97\u5C81\u7684\u61D2\u7F8A\u7F8A", "auth": 3.7312340942957296 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u84DD", "ctx": "\u5927\u5BB6\u597D\uFF0C\u6211\u771F\u7684\u662F\u5C0F\u84DD\uFF0C\u4F60\u4EEC\u4E0D\u8981\u55B7\u6211\u73B0\u573A\u6B4C\uFF0C\u90A3\u4E2A\u5C0F\u84DD\u771F\u7684\u662F\u6211", "source": "danmaku", "bvid": "BV1c6nAzLEko", "like": 0, "author": "97\u5C81\u7684\u61D2\u7F8A\u7F8A", "auth": 3.7312340942957296 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u662F\u6211\u7684\u8BDD\uFF0C\u6211\u4F1A\u524D\u671F\u52A0\u8840\uFF0C\u540E\u671F\u52A0\u4F24", "source": "danmaku", "bvid": "BV1hM4m1r7AK", "like": 0, "author": "97\u5C81\u7684\u61D2\u7F8A\u7F8A", "auth": 3.7312340942957296 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u6211\u524D\u671F\u662F\u65E0\u654C\u7684", "source": "danmaku", "bvid": "BV1hM4m1r7AK", "like": 0, "author": "97\u5C81\u7684\u61D2\u7F8A\u7F8A", "auth": 3.7312340942957296 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u4E00\u8BF4\u6211\u524D\u671F\u6211\u662F\u65E0\u654C\u7684\u5C31\u6765\u4E86\u3002", "source": "danmaku", "bvid": "BV1hM4m1r7AK", "like": 0, "author": "97\u5C81\u7684\u61D2\u7F8A\u7F8A", "auth": 3.7312340942957296 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u5C0F\u84DD", "ctx": "\u5C0F\u84DD\u524D\u671F\u624D60\u591A\u4F24\u5BB3\u597D\u73A9\u54E6\u3002", "source": "danmaku", "bvid": "BV1hM4m1r7AK", "like": 0, "author": "97\u5C81\u7684\u61D2\u7F8A\u7F8A", "auth": 3.7312340942957296 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u9976\u820C", "ctx": "\u4E00\u5B9A\u4E0D\u8981\u548C\u9976\u820C\u8D34\u8138", "source": "danmaku", "bvid": "BV1hM4m1r7AK", "like": 0, "author": "97\u5C81\u7684\u61D2\u7F8A\u7F8A", "auth": 3.7312340942957296 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u5357\u603B\uFF0C\u4E0D\u8981\u4E00\u4E0B\u5B50\u79D2\u5357\u603B\u524D\u671F\u7279\u522B\u5F31\uFF0C\u5982\u679C\u5357\u603B\u524D\u671F\u4E0D\u6765\uFF0C\u4F24\u5BB3\u7279\u522B\u5F31\u7684", "source": "danmaku", "bvid": "BV1hM4m1r7AK", "like": 0, "author": "97\u5C81\u7684\u61D2\u7F8A\u7F8A", "auth": 3.7312340942957296 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u5357\u603B\uFF0C\u4E0D\u8981\u4E00\u4E0B\u5B50\u79D2\u5357\u603B\u524D\u671F\u7279\u522B\u5F31\uFF0C\u5982\u679C\u5357\u603B\u524D\u671F\u4E0D\u6765\uFF0C\u4F24\u5BB3\u7279\u522B\u5F31\u7684", "source": "danmaku", "bvid": "BV1hM4m1r7AK", "like": 0, "author": "97\u5C81\u7684\u61D2\u7F8A\u7F8A", "auth": 3.7312340942957296 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u9976\u820C\u8BD7\u4EBA", "ctx": "\u9976\u820C\u8BD7\u4EBA\u5F00\u5927\uFF0C\u5343\u4E07\u4E0D\u8981\u8D34\u4ED6\uFF0C\u9664\u975E\u4F60\u8840\u91CF\u9AD8", "source": "danmaku", "bvid": "BV1hM4m1r7AK", "like": 0, "author": "97\u5C81\u7684\u61D2\u7F8A\u7F8A", "auth": 3.7312340942957296 }, { "kind": "Majority", "match": "\u5F88\u591A\u4EBA", "hero": "\u9ED1\u62F3", "ctx": "\u6211\u4EEC\u53EA\u662F\u9ED1\u62F3\uFF0C\u6709\u5F88\u591A\u4EBA\u90FD\u6253\u4E0D\u8D25\u4ED6", "source": "danmaku", "bvid": "BV1n2qWBfEk6", "like": 0, "author": "97\u5C81\u7684\u61D2\u7F8A\u7F8A", "auth": 3.7312340942957296 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u86CB\u5C0F\u7EA2", "ctx": "\u4E3B\u64AD\u4E0D\u8981\u4FAE\u8FB1\u86CB\u5C0F\u7EA2\uFF0C\u5426\u5219\u76F4\u63A5\u4E3E\u62A5\u3001\u8F6C\u9ED1\u7C89\u3002", "source": "danmaku", "bvid": "BV1n2qWBfEk6", "like": 0, "author": "97\u5C81\u7684\u61D2\u7F8A\u7F8A", "auth": 3.7312340942957296 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u86CB\u5C0F\u7EA2", "ctx": "\u4E3B\u64AD\u4E0D\u8981\u4FAE\u8FB1\u86CB\u5C0F\u7EA2\uFF0C\u5426\u5219\u76F4\u63A5\u4E3E\u62A5\u3001\u8F6C\u9ED1\u7C89\u3002", "source": "danmaku", "bvid": "BV1n2qWBfEk6", "like": 0, "author": "97\u5C81\u7684\u61D2\u7F8A\u7F8A", "auth": 3.7312340942957296 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u84DD", "ctx": "\u54B1\u5C31\u662F\u8BF4\uFF0C\u5154\u4ED9\u4EBA\u5BB6\u8F9B\u82E6\u6253\u51FA\u6765\u7684\u64CD\u4F5C\uFF0C\u80FD\u4E0D\u80FD\u4E0D\u8981\u7528\u201C\u5C0F\u84DD\u79D2\u4E86\u201D\u8FD9\u4E00\u7C7B\u7684\u8BDD\u554A\uFF0C\u67D0\u4E9B\u4EBA\u8FD9\u4E48\u559C\u6B22\u70AB\u8000\u81EA\u5DF1\u6210\u7EE9\u7684\u5417[\u65E0\u8BED][\u65E0\u8BED]", "source": "comment", "bvid": "BV1px421U7kH", "like": 0, "author": "97\u5C81\u7684\u61D2\u7F8A\u7F8A", "auth": 3.7312340942957296 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u4E0A\u6B21\u6211\uFF0C\u6211\u62FF\u9E21\u5757\u59B9\u53BB\u6253\uFF0C\u679C\u7136\u524D\u671F\u662F\u65E0\u654C\uFF0C\u4E00\u79D2\u628A\u4E24\u4E2A\u9009\u624B\u90FD\u79D2\u4E86", "source": "danmaku", "bvid": "BV1px421U7kH", "like": 0, "author": "97\u5C81\u7684\u61D2\u7F8A\u7F8A", "auth": 3.7312340942957296 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u5C0F\u9ED1", "ctx": "\u7684\u65E0\u8BED\u4E86\uFF0C10\u4E07\u5E74\u6CA1\u6709\u5339\u914D\u5230\u7684\u4E00\u628A\u56DB\u5F69\u5C40\uFF0C\u6211\u4E5F\u662F\u62BD\u5230\u4E86\u53CC\u91CD\u6CE2\u6CE2\u548C\u76DB\u5927\u5F00\u573A\uFF0C\u4F24\u5BB3\u9AD8\u7684\u79BB\u8C31\uFF0C\u53EF\u662F\u5BF9\u9762\u5C0F\u9ED1\u4F24\u5BB3\u4E5F\u9AD8\u7684\u79BB\u8C31\uFF0C\u800C\u4E14\u4ED6\u7684\u8D70\u4F4D\u6211\u8FD8\u6478\u4E0D\u900F\uFF0C\u8BB0\u5F97\u6211\u90A3\u65F6\u5019\u4F24\u5BB3\u597D\u50CF\u662F1000\u591A\uFF0C\u7136\u540E\u5BF9\u9762\u5C0F\u9ED1\u8DF3\u8FC7\u6765\u7ED9\u6211\u4E00\u68D2\u5B50\uFF0C\u6574\u5C40\u4E0B\u6765\u6211\u7684\u9AD8\u80FD\u6FC0\u5149\u8FD8\u6CA1\u64E6\u5230\u5C0F\u9ED1\u7684\u4E00\u70B9\u76AE\uFF0C\u552F\u72EC\u6709\u4E00\u5C40\u6211\u6253", "source": "comment", "bvid": "BV1mkYvzjEvf", "like": 1, "author": "\u9B3C\u5412\u963F\u98D8", "auth": 2.847140617413406 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u524D\u671F\u65E0\u654C\uFF0C\u540E\u671F\u4E0D\u65E0\u654C", "source": "danmaku", "bvid": "BV1THQuY3EeB", "like": 0, "author": "\u4E00\u514B\u9EBB\u8FA3\u6BDB\u86CB\u513F", "auth": 3.5004148777562674 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u5931\u5FC3\u718A", "ctx": "\u6D41\u73A9\u6CD5\u3002\u5C0F\u8C61\u548C\u5931\u5FC3\u718A\u90FD\u51FA\u8089\u3002\u5C0F\u9999\u770B\u5230\u8FDE\u7EED\u53D1\u5C04\u5FC5\u62FF\u3002\u53EA\u8981\u5728\u5931\u5FC3\u718A\u5F00\u5927\u62DB\u540E\u4E00\u523B\u5BF9\u654C\u4EBA\u8D34\u8138\u4E00\u6280\u80FD\u3002\u5C31\u80FD\u591F\u77AC\u79D2\u5BF9\u9762\u3002\u5F53\u7136\u6015\u8F93\u51FA\u4E0D\u591F\u53EF\u4EE5\u8865\u4E00\u4EF6\u8F93\u51FA\u3002\u6C42\u4E3B\u64AD\u8BD5\u4E00\u8BD5\u3002", "source": "comment", "bvid": "BV1knosYREoz", "like": 0, "author": "\u4E00\u514B\u9EBB\u8FA3\u6BDB\u86CB\u513F", "auth": 3.5004148777562674 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u9ED1", "ctx": "\u6211\u5176\u5B9E\u89C9\u5F97\u5C0F\u9ED1\u52A0\u6781\u5149\u5973\u795E\u4E0D\u662F\u5F88\u5F3A\uFF0C\u6211\u63A8\u8350\u4E00\u4E2A\u6C38\u4E45\u63A7\u5236\u6D41\uFF0C\u975E\u5E38\u5389\u5BB3\uFF0C\u6781\u5149\u5973\u795E\u52A0\u5C0F\u7EFF\uFF0C\u8FD9\u4E2A\u9635\u5BB9\u5F00\u5C40\u591A\u62C9\u70B9\u51B7\u5374\uFF0C\u6CE8\u610F\u4E0D\u8981\u62C9\u4E0D\u80FD\u653E\u5927\u62DB\u7684\uFF0C\u5982\u679C\u6548\u679C\u5361\u91CC\u9762\u6709\u7EDD\u7F8E\u6781\u5149\u6216\u8005\u51B0\u5C01\u65B0\u661F\u7684\u8BDD\uFF0C\u4E0D\u8981\u72B9\u8C6B\uFF0C\u8D76\u7D27\u9009\uFF0C\u540E\u671F\u5982\u679C\u5C0F\u7EFF\u4E5F\u62C9\u4E86\u4E00\u4E2A\u51B7\u5374\u7684\u8BDD\uFF0C\u90A3\u5C31\u662F\u6CA1\u75C5\u8D70\u4E24\u6B65\u4E86[\u5403\u74DC][\u5403\u74DC][\u5403", "source": "comment", "bvid": "BV1knosYREoz", "like": 0, "author": "\u4E00\u514B\u9EBB\u8FA3\u6BDB\u86CB\u513F", "auth": 3.5004148777562674 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u7EFF", "ctx": "\uFF0C\u6211\u63A8\u8350\u4E00\u4E2A\u6C38\u4E45\u63A7\u5236\u6D41\uFF0C\u975E\u5E38\u5389\u5BB3\uFF0C\u6781\u5149\u5973\u795E\u52A0\u5C0F\u7EFF\uFF0C\u8FD9\u4E2A\u9635\u5BB9\u5F00\u5C40\u591A\u62C9\u70B9\u51B7\u5374\uFF0C\u6CE8\u610F\u4E0D\u8981\u62C9\u4E0D\u80FD\u653E\u5927\u62DB\u7684\uFF0C\u5982\u679C\u6548\u679C\u5361\u91CC\u9762\u6709\u7EDD\u7F8E\u6781\u5149\u6216\u8005\u51B0\u5C01\u65B0\u661F\u7684\u8BDD\uFF0C\u4E0D\u8981\u72B9\u8C6B\uFF0C\u8D76\u7D27\u9009\uFF0C\u540E\u671F\u5982\u679C\u5C0F\u7EFF\u4E5F\u62C9\u4E86\u4E00\u4E2A\u51B7\u5374\u7684\u8BDD\uFF0C\u90A3\u5C31\u662F\u6CA1\u75C5\u8D70\u4E24\u6B65\u4E86[\u5403\u74DC][\u5403\u74DC][\u5403\u74DC]", "source": "comment", "bvid": "BV1knosYREoz", "like": 0, "author": "\u4E00\u514B\u9EBB\u8FA3\u6BDB\u86CB\u513F", "auth": 3.5004148777562674 }, { "kind": "BP", "match": "ban", "hero": null, "ctx": "\u86CB\u4ED4\u6D3E\u5BF9\uFF1A\u5728\u8D85\u71C3\u7ADE\u6280\u573A8\u4E2A\u4EBA\u6BCF\u4EBAban\u6389\u4E00\u4E2A\u82F1\u96C4\uFF0C\u5269\u4E0B\u7684\u8C01\u6700\u5F3A\uFF1F", "source": "title", "bvid": "BV1GwQqYZEnx", "like": 0, "author": "\u4E00\u514B\u9EBB\u8FA3\u6BDB\u86CB\u513F", "auth": 3.5004148777562674 }, { "kind": "BP", "match": "\u7981\u7528", "hero": null, "ctx": " \u83B7\u5F97\u8FC5\u6377\u795E\u7B26\u89E3\u9501\u666E\u653B\uFF0C\u83B7\u5F97\u66B4\u6012\u795E\u7B26\u89E3\u9501\u4E00\u6280\u80FD\uFF0C\u83B7\u5F97\u6062\u590D\u795E\u7B26\u89E3\u9501\u4E8C\u6280\u80FD\uFF0C\u83B7\u5F97\u51B7\u5374\u795E\u7B26\u89E3\u9501\u4E09\u6280\u80FD\uFF0C\u83B7\u5F97\u9632\u5FA1\u795E\u7B26\u89E3\u9501\u8D85\u71C3\u6280\uFF0C\u795E\u7B26\u6301\u7EED\u65F6\u95F4\u7ED3\u675F\u518D\u6B21\u7981\u7528 \u73A9\u6CD5\u4E8C \u4E58\u80DC\u8FFD\u51FB \u5F00\u5C40\u4EC5\u5141\u8BB8\u4F7F\u7528\u666E\u653B\u4E0E\u8D85\u71C3\u6280\uFF0C\u654C\u65B9\u6BCF\u51CF\u5C11\u4E00\u4EBA\u89E3\u9501\u4E00\u4E2A\u6280\u80FD\uFF0C\u987A\u5E8F\u4E3A\u4E00\u6280\u80FD\uFF0C\u4E8C\u6280\u80FD\uFF0C\u4E09\u6280\u80FD (\u6807\u9898\u53EF\u6539", "source": "comment", "bvid": "BV11vKG6bEaX", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "BP", "match": "\u7981\u7528", "hero": null, "ctx": "\u6295\u7A3F\uFF1A\u795E\u7B26\u4E4B\u6218 \u6240\u6709\u4EBA\u6280\u80FD\u90FD\u88AB\u7981\u7528\uFF0C\u53EA\u6709\u62FF\u5230\u795E\u7B26\u624D\u53EF\u4F7F\u7528\u76F8\u5E94\u7684\u6280\u80FD \u653B\u901F\u978B\u53EF\u89E3\u9501\u666E\u653B\uFF0C\u51B7\u5374\u795E\u7B26\u53EF\u89E3\u9501\u4E00\u6280\u80FD\uFF0C\u8840\u5305\u89E3\u9501\u4E8C\u6280\u80FD\uFF0C\u5DE8\u4EBA\u795E\u7B26\u89E3\u9501\u5927\u62DB\uFF0C\u4F24\u5BB3\u795E\u7B26\u89E3\u9501\u8D85\u71C3\u6280", "source": "comment", "bvid": "BV11vKG6bEaX", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "BP", "match": "\u7981\u7528", "hero": null, "ctx": "\u6295\u7A3F:\u6280\u80FD\u4E0D\u53EF\u91CD\u6765 \u6BCF\u4E2A\u6280\u80FD\u5FC5\u987B\u547D\u4E2D\u76EE\u6807\u5E76\u9020\u6210\u4F24\u5BB3\uFF08\u56DE\u590D\u4E0D\u7B97\uFF09\uFF0C\u51B7\u5374\u597D\u540E\u624D\u80FD\u518D\u6B21\u4F7F\u7528\uFF0C\u5426\u5219\u88AB\u7981\u7528", "source": "comment", "bvid": "BV12pAczTE3Q", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u9976\u820C", "ctx": "\u6211\u8BB0\u5F97\u5F53\u65F6\u5148\u6362\u7684\u9976\u820C", "source": "danmaku", "bvid": "BV12pAczTE3Q", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u2191\u524D\u671F\u7528\u4E0D\u5230", "source": "danmaku", "bvid": "BV12pAczTE3Q", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "Majority", "match": "\u5927\u5BB6\u90FD", "hero": "\u5C0F\u9ED1", "ctx": "\u5F39\u8F7D\uFF0C\u5DE8\u5927\u5316\u53EF\u4EE5\u7528\u8001\u5927\uFF0C\u5F53\u4E00\u4E2A\u89D2\u8272\u7684\u6280\u80FD\u5728\u91CC\u5728\u8D85\uFF0C\u90A3\u4E2A\u75AF\u72C2\u4E71\u6597\u91CC\u6709\u591A\u4E2A\u7248\u672C\uFF0C\u6BD4\u5982\u5C0F\u9ED1\u6709\u9690\u8EAB\u60CA\u5413\u7BB1\uFF0C\u90A3\u4ED6\u8FD9\u4E24\u90A3\u4ED6\u5269\u4E0B\u7684\u8FD9\u4E9B\u547D\u4EE4\u90FD\u53EF\u4EE5\u7528\uFF0C\u95F2\u9C7C\u662F\u5927\u5BB6\u90FD\u4E0D\u80FD\u7528\u7684\uFF0C\u53EA\u80FD\u7528\u5173\u4E8E\u81EA\u5DF1\u7684", "source": "comment", "bvid": "BV174hn6PEkG", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u5C0F\u7C89", "ctx": "\u4E3B\u4E3B\u64AD\u4E3B\u64AD\uFF0C\u4F60\u6253\u5C0F\u7C89\u7684\u65F6\u5019\u53F7\u4E0D\u662F\u8FD8\u6CA1\u89E3\u9501\u96F7\u6CD5\u5417\uFF1F\u600E\u4E48\u7528\u4E86\uFF1F\u64AD", "source": "comment", "bvid": "BV174hn6PEkG", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u5C0F\u7C89", "ctx": "\u4E3B\u4E3B\u64AD\u4E3B\u64AD\uFF0C\u4F60\u6253\u5C0F\u7C89\u7684\u65F6\u5019\u53F7\u4E0D\u662F\u8FD8\u6CA1\u89E3\u9501\u96F7\u6CD5\u5417\uFF1F\u600E\u4E48\u7528\u4E86\uFF1F\u64AD", "source": "comment", "bvid": "BV174hn6PEkG", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "BP", "match": "\u7981\u7528", "hero": null, "ctx": "\u94C1\u6BDB\u7F81\u7ECA\u4E0D\u662F\u7981\u7528\u8DF3\u8DC3\u5417\uFF1F", "source": "danmaku", "bvid": "BV174hn6PEkG", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "BP", "match": "\u7981\u7528", "hero": null, "ctx": "\u89E3\u9501\u8DF3\u8DC3\uFF0C\u4F46\u7981\u7528\u8DF3\u8DC3", "source": "danmaku", "bvid": "BV174hn6PEkG", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "BP", "match": "\u7981\u7528", "hero": null, "ctx": "\u7981\u7528\u8DF3\u8DC3\u53EF\u4EE5\u89E3\u9501\u8DF3\u8DC3\uFF0C\u4F60\u4EEC\u770B\u4E00\u4E0B\u6700\u53F3\u8FB9\u7684\u90A3\u4E2A", "source": "danmaku", "bvid": "BV174hn6PEkG", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "BP", "match": "\u7981\u7528", "hero": null, "ctx": "\u521A\u89E3\u9501\u5C31\u7981\u7528\uFF0C\u5929\u732B\u7F81\u7ECA\u54E6\u5566\u5566\u5566\u90FD\u662F\u4E00\u6837\u7684\u3002", "source": "danmaku", "bvid": "BV174hn6PEkG", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "BP", "match": "\u7981\u7528", "hero": null, "ctx": "\u300A\u94C1\u951A\u7F81\u7ECA\uFF1A\u89E3\u9501\u518D\u7981\u7528  \u6B27\u62C9\u62C9\u62C9\uFF1A\u89E3\u9501\u518D\u7981\u7528\u300B", "source": "danmaku", "bvid": "BV174hn6PEkG", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "BP", "match": "\u7981\u7528", "hero": null, "ctx": "\u300A\u94C1\u951A\u7F81\u7ECA\uFF1A\u89E3\u9501\u518D\u7981\u7528  \u6B27\u62C9\u62C9\u62C9\uFF1A\u89E3\u9501\u518D\u7981\u7528\u300B", "source": "danmaku", "bvid": "BV174hn6PEkG", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "BP", "match": "\u7981\u7528", "hero": null, "ctx": "\u89E3\u9501\u9493\u9C7C\u8005\uFF0C\u4F46\u628A\u4F60\u8DF3\u8DC3\u7981\u7528\u4E86\u89E3\u9501\u90FD\u6CA1\u89E3\u9501\u4E00\u6837\u3002", "source": "danmaku", "bvid": "BV174hn6PEkG", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "BP", "match": "\u7981\u7528", "hero": null, "ctx": "\u9009\u5230\u7981\u7528\u8DF3\u8DC3\u7684\u5361\u724C\u4E4B\u540E\u53EF\u4EE5\u8DF3\u8DC3\u2026\u2026", "source": "danmaku", "bvid": "BV174hn6PEkG", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u7C89", "ctx": "\u5EFA\u8BAE\u5C0F\u7C89\u62FF\u6301\u7EED\u6027\u7684\u5361\u724C\uFF0C\u4E0D\u8981\u60F3\u7740\u628A\u4EBA\u79D2\u6389", "source": "danmaku", "bvid": "BV1Cy5sz8E7u", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u95EE\u9898\u6765\u4E86\uFF0C\u524D\u671F\u600E\u4E48\u6E05\u5175\uFF1F", "source": "danmaku", "bvid": "BV1NjeozBEd1", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "BP", "match": "\u7981\u7528", "hero": null, "ctx": "\u6311\u6218\u53EA\u80FD\u9009\u5C04\u624B\u5207\u5927\u62DB\u7981\u7528\u3002", "source": "danmaku", "bvid": "BV1WFpJzeEu7", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "BP", "match": "\u7981\u7528", "hero": null, "ctx": "\u6211\u662F\u4E4C\u5566\u5566\uFF0C\u6211\u90FD\u6CA1\u6551\u4E86\uFF0C\u867D\u7136\u4EBA\u4F7F\u7528\u5927\u62DB\u7981\u7528\u5927\u62DB\u554A", "source": "danmaku", "bvid": "BV1WFpJzeEu7", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "Majority", "match": "\u5927\u5BB6\u90FD", "hero": "\u9976\u820C", "ctx": "\u8981\u662F\u5927\u5BB6\u90FD\u6CA1\u62BD\u5230\uFF0C\u8D8A\u8DF3\u8D8A\u5F3A\u548C\u5F8B\u52A8\u8FBE\u4EBA\uFF0C\u90A3\u9976\u820C\u4E0D\u5F00\u5FC3\u90FD\u70B8\u4E86\u5417\uFF1F", "source": "danmaku", "bvid": "BV1WFpJzeEu7", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "BP", "match": "\u7981\u7528", "hero": "\u5C0F\u84DD", "ctx": "\u6295\u7A3F\u5C0F\u84DD\u4FDD\u536B\u6218 \u961F\u4F0D\u5FC5\u987B\u6709\u4E00\u4E2A\u5C0F\u84DD\uFF0C\u6CA1\u6709\u5C0F\u84DD\u5C31\u539F\u5730\u6328\u6253\u3002\u5C0F\u84DD\u53EF\u4EE5\u7528\u6280\u80FD\uFF0C\u4F46\u4E0D\u80FD\u79FB\u52A8\uFF0C\u7981\u7528\u8D85\u71C3\u6280\u3002\u5C0F\u84DD\u6B7B\u4E86\u5168\u961F\u539F\u5730\u6328\u6253\uFF0C\u4E0D\u53EF\u4EE5\u7528\u6280\u80FD\u4F4D\u79FB\uFF0C\u4F46\u53EF\u4EE5\u7528\u8D85\u71C3\u6280(\u7981\u5E72\u6270)(\u5361\u724C\u7981\u6F5C\u4F0F\u8005\uFF0C\u5149\u901F\u5EF6\u4F38)\u82F1\u96C4\u7981\u7528\u9976\u820C", "source": "comment", "bvid": "BV1YT44z2EVL", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "BP", "match": "\u7981\u7528", "hero": "\u5C0F\u84DD", "ctx": "\u6328\u6253\u3002\u5C0F\u84DD\u53EF\u4EE5\u7528\u6280\u80FD\uFF0C\u4F46\u4E0D\u80FD\u79FB\u52A8\uFF0C\u7981\u7528\u8D85\u71C3\u6280\u3002\u5C0F\u84DD\u6B7B\u4E86\u5168\u961F\u539F\u5730\u6328\u6253\uFF0C\u4E0D\u53EF\u4EE5\u7528\u6280\u80FD\u4F4D\u79FB\uFF0C\u4F46\u53EF\u4EE5\u7528\u8D85\u71C3\u6280(\u7981\u5E72\u6270)(\u5361\u724C\u7981\u6F5C\u4F0F\u8005\uFF0C\u5149\u901F\u5EF6\u4F38)\u82F1\u96C4\u7981\u7528\u9976\u820C", "source": "comment", "bvid": "BV1YT44z2EVL", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "BP", "match": "\u5FC5\u9009", "hero": "\u5C0F\u9EC4", "ctx": "\u6295\u7A3F\u5185\u9B3C\u5927\u4F5C\u6218\uFF1A\u7F8E\u961F\u5FC5\u9009\u4E00\u4E2A\u7EB8\u8D28\u80FD\u6216\u4E00\u4E2A\u5C0F\u9EC4", "source": "danmaku", "bvid": "BV1micMz9EeX", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u5C0F\u7C89", "ctx": "\u8BB0\u5F97\u5C0F\u7C89\u80FD\u81EA\u52A8\u6253\u7684\u5427\uFF1F", "source": "danmaku", "bvid": "BV1nghrz1EZw", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "Majority", "match": "90%", "hero": "\u8001\u5927", "ctx": "\u5C24\u5176\u662F\u8001\u5927\uFF0C\u84DD\u8272\u5168\u80FD\u773C\u971C\u7684\u5361\u724C\uFF0C\u76F4\u63A5\u51CF90%\u4F24\u5BB3", "source": "danmaku", "bvid": "BV1nghrz1EZw", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u86CB\u5C0F\u84DD", "ctx": "\u4ED6\u961F\u7684\u5C0F\u84DD\u4E5F\u662F\u4E3B\u64AD\uFF0C\u53EB\u4E00\u53EA\u5C51\u86CB\u5C0F\u84DD", "source": "danmaku", "bvid": "BV1pmU8BkEWG", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "BP", "match": "\u5FC5\u9009", "hero": null, "ctx": "\u5C04\u624B\u5FC5\u9009\u5C0F\u592A\u9633", "source": "danmaku", "bvid": "BV1pmU8BkEWG", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u5C0F\u84DD", "ctx": "\u90A3\u4E2A\u5C0F\u84DD\u662F\u76AE\u3002\u53CD\u6B63\u5C31\u662F\uFF0C\u4E5F\u662F\u4E00\u4E2A\u4E3B\u64AD", "source": "danmaku", "bvid": "BV1pmU8BkEWG", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "BP", "match": "\u5FC5\u9009", "hero": "\u5C0F\u84DD", "ctx": "\u770B\u89C1\u53CC\u91CD\u662F\u5C0F\u84DD\u5FC5\u9009\u7684\uFF0C\u56E0\u4E3A\u5C0F\u84DD\u662F\u808C\u8089\u8BB0\u5FC6\u3002", "source": "danmaku", "bvid": "BV1pmU8BkEWG", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u5C0F\u9EC4", "ctx": "\u90FD\u6709\u5C0F\u9EC4\u86CB\u4E3B\u64AD\uFF0C\u5374\u8BF4\u4ED6\u89C9\u5F97\u6709\u5C0F\u9EC4\u7684\u961F\u4F1A\u8D62\uFF0C\u6240\u4EE5\u4E0D\u7BA1\u54EA\u961F\u8D62\uFF0C\u4ED6\u90FD\u4F1A\u731C\u5BF9\u540C\u6837\u7684\u4E5F\u662F\u54EA\u961F\u8F93\uFF0C\u4ED6\u4E5F\u4F1A\u731C\u9519", "source": "danmaku", "bvid": "BV1pmU8BkEWG", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "BP", "match": "\u7981\u7528", "hero": null, "ctx": "\u6295\u7A3F\u73A9\u6CD5\uFF1A \u300A\u5E7D\u9B42\u8FFD\u8E2A\u5927\u4F5C\u6218\u300B \u4E00\u5F00\u59CB\u53EA\u80FD\u7528\u666E\u653B\u6216\u8DF3\u8DC3\u3002\u4F7F\u7528\u5E7D\u9B42\u540E15s\u53EF\u4EE5\u91CA\u653E\u6280\u80FD\uFF0C\u7981\u7528\u5361\u724C\uFF1A\u91CD\u542F\u56DE\u54CD \u540D\u5B57\uFF1A\u4F0A\u72B9\u667A\u80FD\uFF08\u540D\u5B57\u6709\u70B9\u96BE\u542C\uFF0C\u662F\u968F\u673A\u7684\uFF0C\u4E0D\u8981\u5728\u610F\u54C8\uFF09", "source": "comment", "bvid": "BV1sAFsztE45", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "HighElo", "match": "\u56FD\u670D", "hero": "\u5C0F\u9EC4", "ctx": "\u6295\u7A3F\u73A9\u6CD5\uFF1A\u56FD\u670D\u767E\u5428\u738B \u8D85\u71C3\u7ADE\u6280\u573A \u89C4\u5219\uFF0C\u53EA\u80FD\u4F7F\u7528\u9E21\u5757\uFF0C\u9B54\u9B3C\uFF0C\u5C0F\u9EC4\uFF0C\u5C0F\u9EC4\u53EA\u80FD\u4F7F\u7528\u5927\u62DB\uFF0C\u9E21\u5757\u548C\u9B54\u9B3C\u53EA\u80FD\u4F7F\u7528\u4E00\u6280\u80FD\uFF0C\u7B2C\u4E00\u56DE\u5408\u65E0\u6548\uFF0C\u8840\u91CF\u8D85\u8FC73500\uFF0C\u4EE5\u4E0A\u89C4\u5219\u65E0\u6548", "source": "comment", "bvid": "BV1sAFsztE45", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "BP", "match": "\u7981\u7528", "hero": null, "ctx": "\u5BF9\u8F70\u5927\u6311\u6218\u3002(\u56DB\u4EBA\u623F\u95F4\u3002)\u6240\u6709\u4EBA\u53EA\u80FD\u7528\u8FDC\u7A0B\u89D2\u8272\u3002\u91D1\u5E01\u4E0D\u80FD\u5347\u7EA7\uFF0C\u53EA\u80FD\u6362\u5361\u724C\u3002\u7981\u7528\u8D85\u71C3\u6280\u3002\u86CB\u4ED4\u540D:\u5F20\u6893\u8F69\uFF3Eo\uFF3E", "source": "comment", "bvid": "BV1sAFsztE45", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u9B54\u9B3C\u86CB", "ctx": "\u4E3B\u64AD\uFF0C\u4E3B\u64AD\uFF0C\u80FD\u4E0D\u80FD\u62CD\u4E00\u4E2A\u9B54\u9B3C\u86CB\u7684\u611F\u89C9\u80FD\u706B\uFF1F", "source": "comment", "bvid": "BV1sAFsztE45", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u9B54\u9B3C\u86CB", "ctx": "\u4E3B\u64AD\uFF0C\u4E3B\u64AD\uFF0C\u80FD\u4E0D\u80FD\u62CD\u4E00\u4E2A\u9B54\u9B3C\u86CB\u7684\u611F\u89C9\u80FD\u706B\uFF1F", "source": "comment", "bvid": "BV1sAFsztE45", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "BP", "match": "\u5FC5\u9009", "hero": null, "ctx": "\u4FE1\u53F7\u6269\u6563\u7B80\u76F4\u662F\u5FC5\u9009\u4E4B\u4E00", "source": "danmaku", "bvid": "BV1sAFsztE45", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u5982\u679C\u914D\u5408\u9891\u7387\u7684\u8BDD\uFF0C\u524D\u671F\u8FD8\u662F\u6709\u70B9\u70B9\u8BF4\u6CD5", "source": "danmaku", "bvid": "BV1sAFsztE45", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "BP", "match": "\u5FC5\u9009", "hero": null, "ctx": "\u4FE1\u53F7\u6269\u6563\u5FC5\u9009\u5427\uFF0C\u65E0\u9650\u7EED\u5927\u62DB\u4F24\u5BB3\u591F\u7684\u8BDD\uFF0C\u4E00\u76F4\u8EB2\u5927\u62DB\u91CC\u9762\u653E\u6280\u80FD\u5806\u70B9\u51B7\u5374", "source": "danmaku", "bvid": "BV1sAFsztE45", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "BP", "match": "\u5FC5\u9009", "hero": null, "ctx": "\u4FE1\u53F7\u6269\u6563\u8FD8\u4E0D\u5F3A\uFF1F\u6211\u770B\u5230\u5FC5\u9009", "source": "danmaku", "bvid": "BV1sAFsztE45", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "BP", "match": "\u5FC5\u9009", "hero": null, "ctx": "\u5C40\u5916\u4EBA\u6211\u9047\u5230\u5FC5\u9009", "source": "danmaku", "bvid": "BV1sAFsztE45", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "BP", "match": "\u7981\u7528", "hero": null, "ctx": "\u6295\u7A3F\uFF1A\u955C\u4E2D\u7684\u81EA\u5DF1 \u5361\u724C\u548C\u654C\u65B9\u6709\u51E0\u4E2A\u4E2A\u76F8\u540C\u7684\u5361\u724C\u3002\u5219\u89E3\u9501\u6280\u80FD\uFF0C\u6216\u8005\u62FF\u5230\u4E13\u5C5E\u5361\u548C\u7535\u6C60\u4E5F\u80FD\u89E3\u9501\u5BF9\u5E94\u7684\u6280\u80FD\u3002\u51B3\u8D5B\u7684\u65F6\u5019\u7981\u7528\u5927\u62DB\u3002", "source": "comment", "bvid": "BV1tk8c6tEvC", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u9ED1\u62F3", "ctx": "\u4F46\u51E1\u9ED1\u62F3\u6B63\u5E38\u4E00\u70B9\uFF0C\u4E3B\u64AD\u90FD\u6D3B\u4E0D\u4E0B\u53BB", "source": "danmaku", "bvid": "BV1tk8c6tEvC", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u300A\u6211\u524D\u671F\u662F\u65E0\u654C\u7684\u300B", "source": "danmaku", "bvid": "BV1tk8c6tEvC", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "BP", "match": "\u5FC5\u9009", "hero": null, "ctx": "\u5FC5\u9009\u6CD5\u672F\u88C5\u5907\u3002", "source": "danmaku", "bvid": "BV1tk8c6tEvC", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u86CB\u5C0F\u84DD", "ctx": "\u4E0D\u8981\u518D\u73A9\u5047\u7684\u86CB\u5C0F\u84DD\u4E86\uFF01\u963F\u8FEA\u6559\u4F60\u5C0F\u84DD\u4E07\u7206\u65B0\u51FA\u88C5\uFF01", "source": "title", "bvid": "BV1QPcDz1E4g", "like": 0, "author": "a\u963F\u54DF\u5582\u8FEA", "auth": 3.48910028696896 }, { "kind": "Majority", "match": "\u5927\u90E8\u5206", "hero": "\u5C0F\u9ED1", "ctx": "\u6211\u89C9\u5F97\u5427\uFF0C\u5C0F\u5170\u914D\u5C0F\u9ED1\u624D\u662F\u7EDD\u914D\u3002\u4F60\u770B\u5C0F\u5170\u4ED6\u5BB9\u6613\u88AB\u5C0F\u9ED1\u514B\u5236\u3002\u4F46\u662F\u5982\u679C\u4F60\u7684\u961F\u4F0D\u91CC\u6709\u5C0F\u9ED1\u548C\u5C0F\u5170\uFF0C\u4F60\u5C31\u53EF\u4EE5\u514B\u5236\u5927\u90E8\u5206\u7684\u86CB\u4ED4\u3002", "source": "comment", "bvid": "BV1Ct421h7DH", "like": 1, "author": "\u641E\u7B11\u5C0F\u756A\u8304", "auth": 2.6567687792660166 }, { "kind": "BP", "match": "ban", "hero": null, "ctx": "\u7B2C\u4E00\u628A\u7684bp\u5176\u5B9E\u5C31\u5F88\u6709\u610F\u601D\uFF0Cag\u77E5\u9053DRG\u6709\u4E00\u624B\u7EDD\u6D3B\u6F9C\uFF0C\u4E8E\u662F\u5728\u9501\u590F\u4FAF\u60C7\u540E\u7ACB\u523B\u51FA\u963F\u53E4\u6735\u82CD\uFF0C\u8BA9\u4F60\u7684\u6F9C\u5728\u8FD9\u4E2Abo7\u76F4\u63A5\u5E9F\u6389\uFF0C\u518Dban\u6389\u6D77\u8BFA\u9632\u6B62\u4EFB\u4F55\u7684\u82F1\u96C4\u514B\u5236", "source": "comment", "bvid": "BV1mzEkzhEAi", "like": 7, "author": "\u79CB\u7A7A\u5EFA\u5927\u575D", "auth": 1.8075350280688531 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5178\u4F0A", "ctx": "\u8001\u5E08QAQ\u73B0\u5728\u5927\u4E71\u6597\u53EA\u8981\u770B\u89C1\u5BF9\u9762\u6709\u9ED1\uFF0C\u961F\u91CC\u5FC5\u9488\u5BF9\uFF0C\u547D\u90FD\u4E0D\u8981\u773C\u795E\u90FD\u6B7B\u6B7B\u9489\u9ED1\u8EAB\u4E0A\uFF0C\u6478\u4E0D\u5230\u5BF9\u9762\u4E3BC\u554AQAQ \u73B0\u5728\u8D8A\u6765\u8D8A\u9891\u7E41\u5339\u914D\u5230\u5C0F\u9ED1\u4E86\uFF0C\u6211\u4EEC\u7EC4\u961F\u6253\u5927\u4E71\u6597\u65F6\u90FD\u662F \u84DD-\u7C89-\u5931\u5FC3-\u5C0F\u9EC4/\u4ED4\u4ED4/\u5C0F\u7EFF\uFF08\u6216\u8005\u8089\u88C5\u5E72\u6270\u4F4D\u5178\u4F0A\uFF09\uFF0C\u5C31\u662F\u5FC5\u6709\u8089\u6216\u8005\u5F3A\u529B\u6CBB\u7597\u6216\u8005\u63A7\u5230\u6B7B\u7684\u9488\u5BF9\u9ED1\uFF0C\u8FD9\u548B", "source": "comment", "bvid": "BV1s7mdYdE2R", "like": 2, "author": "\u5341\u9152\u5929\u8D36", "auth": 2.271609301378832 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u5C0F\u7EA2", "ctx": "\u524D\u9762\u7684\u6839\u672C\u5C31\u6CA1\u542C\u61C2\uFF0C\u524D\u671F\u5C0F\u7EA2\u786E\u5B9E\u6CA1\u7528\uFF0C\u53EA\u6709\u540E\u671F\u6709\u7528", "source": "danmaku", "bvid": "BV16DLb6REr7", "like": 0, "author": "\u50BB\u86CB\u5B50\u5976\u916A", "auth": 3.334594471932282 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u524D\u671F\u5F31\uFF0C\u540E\u671F\u5F3A", "source": "danmaku", "bvid": "BV18AGz6oEDx", "like": 0, "author": "\u50BB\u86CB\u5B50\u5976\u916A", "auth": 3.334594471932282 }, { "kind": "Directive", "match": "\u4F18\u5148", "hero": "\u5931\u5FC3\u718A", "ctx": "\u5931\u5FC3\u718A\u7684\u94A9\u722A\u4F18\u5148\u7EA7\u6700\u9AD8", "source": "danmaku", "bvid": "BV18AGz6oEDx", "like": 0, "author": "\u50BB\u86CB\u5B50\u5976\u916A", "auth": 3.334594471932282 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u6211\u89C9\u5F97\u8FD9\u6CE2\u73AB\u7470\u6253\u7684\u8FD8\u7B97\u662F\u6B63\u5E38\u4EBA\u5427 \u6BD5\u7ADF\u524D\u671F\u73AB\u7470\u4F24\u5BB3\u5F88\u4F4E \u4F60\u6253\u7684\u8840\u91CF\u4E5F\u5F88\u5C11\u4E00\u4E2A\u5927\u79D2\u4E0D\u6389\u88AB\u4E24\u4E2A\u4EBA\u79D2\u4E86\u4E5F\u6B63\u5E38", "source": "danmaku", "bvid": "BV19TAcz7Epk", "like": 0, "author": "\u50BB\u86CB\u5B50\u5976\u916A", "auth": 3.334594471932282 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u5C0F\u7EFF", "ctx": '\u2728 A.I.\u8BFE\u4EE3\u8868\u603B\u7ED3\uFF1A \u89C6\u9891\u805A\u7126MOBA\u9AD8\u624B\u5B9E\u6218\u5C55\u6F14\uFF0C\u4E3B\u64AD\u9A7E\u9A6D\u9B54\u5973\u82F1\u96C4\u4EE5300\u70B9\u751F\u547D\u503C\u5148\u53D1\u5236\u4EBA\uFF0C\u5DE7\u7528"\u94C1\u62F3"\u5361\u724C\u5316\u89E3\u56E2\u6218\u5371\u673A\uFF0C\u53CC\u8F6E\u4E8C\u6280\u80FD\u7CBE\u51C6\u8FDE\u62DB\u8FBE\u6210Double Kill\uFF0C\u501F\u5730\u5F62\u63A9\u4F53\u6267\u884C\u5355\u6311\u6536\u5272\uFF0C\u7EC8\u5C40\u78BE\u538B\u654C\u65B9\u53CC\u6CD5\u5E08\u9635\u5BB9\uFF0C\u5F3A\u52BF\u8BC1\u660E\u9B54\u7EFF\u7EC4\u5408\uFF08\u9B54\u5973+\u5C0F\u7EFF\uFF09\u65E0\u9700', "source": "comment", "bvid": "BV1FdkBBmEiq", "like": 0, "author": "\u50BB\u86CB\u5B50\u5976\u916A", "auth": 3.334594471932282 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u5C0F\u9ED1", "ctx": "\u7EC6\u8282\u5C0F\u9ED1\u8BF4\u4E3B\u64AD\u4E0D\u662F\u771F\u7684", "source": "danmaku", "bvid": "BV1FdkBBmEiq", "like": 0, "author": "\u50BB\u86CB\u5B50\u5976\u916A", "auth": 3.334594471932282 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u524D\u671F\u9009\u4E1C\u897F\u73CD\u8D35\u5F55\u50CF", "source": "danmaku", "bvid": "BV1hE42157Ae", "like": 0, "author": "\u50BB\u86CB\u5B50\u5976\u916A", "auth": 3.334594471932282 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u9B54\u9B3C\u86CB", "ctx": "\u4E0D\u8981\u6BCF\u6B21\u90FD\u8BF4\u4E00\u70AE\u79D2\u6740\u6D41\uFF0C\u6253\u4E0D\u51FA\u522B\u5728\u8FD9\u53EB\uFF0C\u6211\u4E07\u8840\u9B54\u9B3C\u86CB\uFF0C\u4F60\u600E\u4E48\u6253\uFF1F\u62FF\u4F60\u90A3\u5FAE\u4E0D\u8DB3\u90531000\u4F24\u5BB3\u6765\u6253\u5417\uFF1F", "source": "danmaku", "bvid": "BV1hE42157Ae", "like": 0, "author": "\u50BB\u86CB\u5B50\u5976\u916A", "auth": 3.334594471932282 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u9976\u820C", "ctx": "\u6211\u4E5F\u9047\u5230\u8FD9\u4E2A\u9635\u5BB9\uFF0C\u524D\u671F\u88AB\u6253\u7684\u7279\u522B\u60E8\uFF0C\u540E\u671F\u9760\u7740\u4E24\u5F20\u5F69\u8272\u5361\u7247\uFF0C\u9976\u820C\u5927\u62DB\u4F24\u5BB3\u7FFB\u500D\u518D\u52A0\u4E0A\u540E\u9762\u4ED6\u4EEC\u914D\u5408\u4E0D\u597D\u76F4\u63A5\u628A\u5BF9\u65B9\u5E72\u6389", "source": "comment", "bvid": "BV1q142127ZU", "like": 0, "author": "\u50BB\u86CB\u5B50\u5976\u916A", "auth": 3.334594471932282 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u5C0F\u84DD", "ctx": "\u786E\u5B9E\uFF0C\u6211\u8BB0\u5F97\u6709\u4E00\u5C40\uFF0C\u961F\u53CB\u76F4\u63A5\u9644\u5728\u6211\u8EAB\u4E0A\uFF0C\u7136\u540E\u6211\u6EDA\u52A8\u8FC7\u53BB\u76F4\u63A5\u628A\u5C0F\u84DD\u7ED9\u6740\u4E86", "source": "danmaku", "bvid": "BV1q142127ZU", "like": 0, "author": "\u50BB\u86CB\u5B50\u5976\u916A", "auth": 3.334594471932282 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u5931\u5FC3\u718A", "ctx": "\u8BF4\u5B9E\u8BDD\uFF0C\u5931\u5FC3\u718A\u4F24\u5BB3\u771F\u7684\u633A\u9AD8\u7684\uFF0C\u524D\u671F\u52A0\u4E00\u4E2A\u5C0F\u5DE8\u86CB\uFF0C\u540E\u671F\u5168\u6CD5\u4F24\u4F24\u5BB3\u9AD8\uFF0C\u8840\u91CF\u81F3\u5C112000", "source": "comment", "bvid": "BV1ui421e7cb", "like": 0, "author": "\u50BB\u86CB\u5B50\u5976\u916A", "auth": 3.334594471932282 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u9976\u820C", "ctx": "@\u7F51\u6613\u86CB\u4ED4\u6D3E\u5BF9 \u8981\u4E0D\u8981\u6539\u4E00\u4E0B\u9976\u820C\u7684\u4F24\u5BB3\uFF1F", "source": "comment", "bvid": "BV1ui421e7cb", "like": 0, "author": "\u50BB\u86CB\u5B50\u5976\u916A", "auth": 3.334594471932282 }, { "kind": "HighElo", "match": "\u56FD\u670D", "hero": "\u5931\u5FC3\u718A", "ctx": "\u6211\u662F\u56FD\u670D\u5931\u5FC3\u718A", "source": "danmaku", "bvid": "BV1ui421e7cb", "like": 0, "author": "\u50BB\u86CB\u5B50\u5976\u916A", "auth": 3.334594471932282 }, { "kind": "BP", "match": "\u7981\u7528", "hero": null, "ctx": "\u6211\u4E4B\u524D\u5F04\u5230\u4E00\u4E2A\u8DF3\u8DC3\u7981\u7528", "source": "danmaku", "bvid": "BV1x2G26rEkM", "like": 0, "author": "\u50BB\u86CB\u5B50\u5976\u916A", "auth": 3.334594471932282 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u6728\u897F\u6069", "ctx": "\u8D85\u71C3\u7ADE\u6280\u573A\uFF1A\u66F4\u9634\u7684\u6765\u4E86\uFF1F\u65B0\u82F1\u96C4\u6728\u897F\u6069\u914D\u6838\u7206\u5C0F\u7EFF\u4E0D\u8981\u592A\u723D\uFF01", "source": "title", "bvid": "BV13KTyzkENC", "like": 0, "author": "\u50BB\u86CB\u5B50\u5976\u916A", "auth": 3.334594471932282 }, { "kind": "BP", "match": "\u7981\u7528", "hero": "\u5C0F\u7EFF", "ctx": "\u6B63\u53CD\u5929\u7F61\u7ADE\u6280\u573A \u89D2\u8272\u4EC0\u4E48\u90FD\u53EF\u4EE5\u9009 \u7981\u7528\u8D85\u71C3\u5242 \u5C04\u624B\u53EA\u80FD\u9009\u5438\u8840\u3002\u5766\u514B\u53EA\u80FD\u9009\u51B7\u5374\u3002\u6CD5\u5E08\u53EA\u80FD\u9009\u8089\u3002\u8F85\u52A9\u53EA\u80FD\u9009\u653B\u51FB\uFF08\u5982\u679C\u662F\u4F46\u5C0F\u7EFF\u7981\u7528\u4E00\u6280\u80FD\uFF09", "source": "comment", "bvid": "BV1DRUYBeEw8", "like": 2, "author": "\u633A\u5B8C\u7F8E", "auth": 2.239549720840473 }, { "kind": "BP", "match": "\u7981\u7528", "hero": "\u5C0F\u7EFF", "ctx": "\u6B63\u53CD\u5929\u7F61\u7ADE\u6280\u573A \u89D2\u8272\u4EC0\u4E48\u90FD\u53EF\u4EE5\u9009 \u7981\u7528\u8D85\u71C3\u5242 \u5C04\u624B\u53EA\u80FD\u9009\u5438\u8840\u3002\u5766\u514B\u53EA\u80FD\u9009\u51B7\u5374\u3002\u6CD5\u5E08\u53EA\u80FD\u9009\u8089\u3002\u8F85\u52A9\u53EA\u80FD\u9009\u653B\u51FB\uFF08\u5982\u679C\u662F\u4F46\u5C0F\u7EFF\u7981\u7528\u4E00\u6280\u80FD\uFF09", "source": "comment", "bvid": "BV1DRUYBeEw8", "like": 2, "author": "\u633A\u5B8C\u7F8E", "auth": 2.239549720840473 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u5C0F\u84DD", "ctx": "\u54A6\uFF0C\u6211\u8BB0\u5F97\u5C0F\u84DD\u5728\u86CB\u4ED4\u52A8\u753B\u91CC\u9762\u5C31\u662F\u4E2A\u6709\u94B1\u4EBA\u5BB6\u5427\u3002", "source": "comment", "bvid": "BV1Gp421o7sy", "like": 1, "author": "\u9EBB\u85AF\u86CB\u5416", "auth": 2.508395033133053 }, { "kind": "BP", "match": "ban", "hero": null, "ctx": "\u7696\u548C\u82B1\u7F18bp\u4E0A\u9488\u5BF9\u6B7B\u4E86\uFF0C\u62C6\u53CC\u5927\u590F\u4FAF\uFF0C\u6735\u8389\u4E9A\u4E5F\u4E0D\u662F\u4E3A\u4E86\u7ED9\u8C01\u5237\uFF0C\u5C31\u662F\u62C6\u4F60\u590F\u4FAF\u3002\u7B2C\u4E09\u5C40\u9009\u7EA2\u653E\u51FA\u8001\u864E\u548C\u9999\u9999\u4EC0\u4E48\u7684\uFF0C\u81EA\u5DF1\u9009\u8001\u864E\u3002\u7B2C\u56DB\u5C40\uFF0C\u7B2C\u4E94\u5C40\u628A\u628A\u524D\u4E24ban\u7248\u672C\u6700\u5F3A\u6253\u91CE\u8001\u864E\u548C\u963F\u53E4\u6735\u3002\u7B2C\u56DB\u5C40\u62FF\u51FA\u4E00\u62A2\u5173\u7FBD\uFF0C\u540E\u9762\u5F20\u826F\u738B\u662D\u541B\u89E3\u54EA\u5412\uFF0C\u968F\u4FBF\u6253\uFF0C\u4F60\u5B59\u7B56\u53EA\u8981\u6562\u53BB\u5E2E\u54EA\u5412\u62C6\u706B\uFF0C\u5B34\u653F\u548C\u4F3D\u7F57\u5C31", "source": "comment", "bvid": "BV1mzEkzhEAi", "like": 5, "author": "\u79CB\u7A7A\u5EFA\u5927\u575D", "auth": 1.8075350280688531 }, { "kind": "BP", "match": "ban", "hero": null, "ctx": "\u8001\u864E\u548C\u963F\u53E4\u6735\u3002\u7B2C\u56DB\u5C40\u62FF\u51FA\u4E00\u62A2\u5173\u7FBD\uFF0C\u540E\u9762\u5F20\u826F\u738B\u662D\u541B\u89E3\u54EA\u5412\uFF0C\u968F\u4FBF\u6253\uFF0C\u4F60\u5B59\u7B56\u53EA\u8981\u6562\u53BB\u5E2E\u54EA\u5412\u62C6\u706B\uFF0C\u5B34\u653F\u548C\u4F3D\u7F57\u5C31\u8981\u88AB\u5173\u7FBD\u6E38\u9F99\u3002\u6700\u540E\u4E00\u5C40\u4E5F\u662F\u540C\u6837\u601D\u8DEF\u4E0A\u53BBban\u8001\u864E\u963F\u53E4\u6735\uFF0C\u7136\u540E\u4E00\u62A2\u94E0\uFF0C\u4F60\u7696\u7696\u6CA1\u6253\u91CE\u4E86\uFF0C\u540E\u9762\u7B2C\u4E8C\u8F6Eban\u4F4D\u5DF2\u7ECF\u9ED8\u8BA4\u4F60\u9A6C\u8D85\u6253\u91CE\u4E86\uFF0C\u8FDE\u7740ban\u5BF9\u6297\u8DEF\uFF0C\u800C\u4E14\u6700\u540E\u4E00\u5C40AG", "source": "comment", "bvid": "BV1mzEkzhEAi", "like": 5, "author": "\u79CB\u7A7A\u5EFA\u5927\u575D", "auth": 1.8075350280688531 }, { "kind": "BP", "match": "ban\u4F4D", "hero": null, "ctx": "\u968F\u4FBF\u6253\uFF0C\u4F60\u5B59\u7B56\u53EA\u8981\u6562\u53BB\u5E2E\u54EA\u5412\u62C6\u706B\uFF0C\u5B34\u653F\u548C\u4F3D\u7F57\u5C31\u8981\u88AB\u5173\u7FBD\u6E38\u9F99\u3002\u6700\u540E\u4E00\u5C40\u4E5F\u662F\u540C\u6837\u601D\u8DEF\u4E0A\u53BBban\u8001\u864E\u963F\u53E4\u6735\uFF0C\u7136\u540E\u4E00\u62A2\u94E0\uFF0C\u4F60\u7696\u7696\u6CA1\u6253\u91CE\u4E86\uFF0C\u540E\u9762\u7B2C\u4E8C\u8F6Eban\u4F4D\u5DF2\u7ECF\u9ED8\u8BA4\u4F60\u9A6C\u8D85\u6253\u91CE\u4E86\uFF0C\u8FDE\u7740ban\u5BF9\u6297\u8DEF\uFF0C\u800C\u4E14\u6700\u540E\u4E00\u5C40AG\u9635\u5BB9\u5BB9\u9519\u7387\u62C9\u6EE1\uFF0C\u5373\u4F7F\u524D\u671F\u5931\u8BEF\u9891\u51FA\uFF0C\u4F9D\u7136\u9760\u9635\u5BB9\u5BB9\u9519\u7387\u6253\u4E86\u56DE", "source": "comment", "bvid": "BV1mzEkzhEAi", "like": 5, "author": "\u79CB\u7A7A\u5EFA\u5927\u575D", "auth": 1.8075350280688531 }, { "kind": "BP", "match": "ban", "hero": null, "ctx": "\u5B34\u653F\u548C\u4F3D\u7F57\u5C31\u8981\u88AB\u5173\u7FBD\u6E38\u9F99\u3002\u6700\u540E\u4E00\u5C40\u4E5F\u662F\u540C\u6837\u601D\u8DEF\u4E0A\u53BBban\u8001\u864E\u963F\u53E4\u6735\uFF0C\u7136\u540E\u4E00\u62A2\u94E0\uFF0C\u4F60\u7696\u7696\u6CA1\u6253\u91CE\u4E86\uFF0C\u540E\u9762\u7B2C\u4E8C\u8F6Eban\u4F4D\u5DF2\u7ECF\u9ED8\u8BA4\u4F60\u9A6C\u8D85\u6253\u91CE\u4E86\uFF0C\u8FDE\u7740ban\u5BF9\u6297\u8DEF\uFF0C\u800C\u4E14\u6700\u540E\u4E00\u5C40AG\u9635\u5BB9\u5BB9\u9519\u7387\u62C9\u6EE1\uFF0C\u5373\u4F7F\u524D\u671F\u5931\u8BEF\u9891\u51FA\uFF0C\u4F9D\u7136\u9760\u9635\u5BB9\u5BB9\u9519\u7387\u6253\u4E86\u56DE\u6765", "source": "comment", "bvid": "BV1mzEkzhEAi", "like": 5, "author": "\u79CB\u7A7A\u5EFA\u5927\u575D", "auth": 1.8075350280688531 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "ban\u8001\u864E\u963F\u53E4\u6735\uFF0C\u7136\u540E\u4E00\u62A2\u94E0\uFF0C\u4F60\u7696\u7696\u6CA1\u6253\u91CE\u4E86\uFF0C\u540E\u9762\u7B2C\u4E8C\u8F6Eban\u4F4D\u5DF2\u7ECF\u9ED8\u8BA4\u4F60\u9A6C\u8D85\u6253\u91CE\u4E86\uFF0C\u8FDE\u7740ban\u5BF9\u6297\u8DEF\uFF0C\u800C\u4E14\u6700\u540E\u4E00\u5C40AG\u9635\u5BB9\u5BB9\u9519\u7387\u62C9\u6EE1\uFF0C\u5373\u4F7F\u524D\u671F\u5931\u8BEF\u9891\u51FA\uFF0C\u4F9D\u7136\u9760\u9635\u5BB9\u5BB9\u9519\u7387\u6253\u4E86\u56DE\u6765", "source": "comment", "bvid": "BV1mzEkzhEAi", "like": 5, "author": "\u79CB\u7A7A\u5EFA\u5927\u575D", "auth": 1.8075350280688531 }, { "kind": "Majority", "match": "\u4E3B\u6D41", "hero": "\u5C0F\u84DD", "ctx": "\u4E00\u4E9B\u8584\u5899\uFF0C\u6240\u4EE5\u654C\u4EBA\u5982\u679C\u8D34\u7740\u8584\u5899\uFF0C\u5BF9\u7740\u5899\u5C04\u7206\u70B8\u7BAD\u662F\u80FD\u6E85\u5C04\u5230\u8FD9\u4E2A\u4EBA\u7684\uFF09\uFF0C\u643A\u5E26\u8DF3\u6B65\u4E5F\u80FD\u6709\u4E00\u4E2A\u5C0F\u4F4D\u79FB\uFF0C\u53BB\u76F4\u63A5\u5207\u6389\u5C0F\u84DD\u4ED3\u9F20\u7B49\u4E5F\u6709\u5F88\u597D\u7684\u6548\u679C 3.\u5C0F\u7C89\u7684\u4E3B\u6D41\u6253\u6CD5\u5206\u522B\u662F\u7EAF\u8089\uFF0C\u7EAF\u4F24\uFF0C\u548C\u5438\u8840\uFF0C\u5927\u4E71\u6597\u4E2D\u80AF\u5B9A\u662F\u5438\u8840\u5C0F\u7C89\u597D\uFF0C\u6BD5\u7ADF\u7EAF\u8089\u6CA1\u7528\uFF0C\u7EAF\u4F24\u4F1A\u88AB\u79D2\uFF0C\u5438\u8840\u5C0F\u7C89\u5C31\u5F88\u4E07\u91D1\u6CB9\uFF0C\u5148\u8BB2\u4E00\u4E0B\u4EC0\u4E48\u662F", "source": "comment", "bvid": "BV1uJ2GYrESa", "like": 102, "author": "", "auth": 1 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u9B54\u9B3C\u86CB", "ctx": "\u4E3B\u64AD\u53EF\u4EE5\u9009\u4E00\u4E0B\uFF0C\u9B54\u9B3C\u86CB\u548C\u86CB\u5C0F\u9ED1", "source": "comment", "bvid": "BV167RTBxEtD", "like": 0, "author": "\u86CB\u8D29\u8001\u5927", "auth": 2.989805650936826 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u8FD9\u73A9\u610F\u5C31\u524D\u671F\u51E0\u56DE\u5408\u5F3A\u3002\u800C\u4E14\u4F60\u4EEC\u6253\u5F97\u6D6A\u6709\u70B9\u79BB\u8C31\u3002", "source": "danmaku", "bvid": "BV167RTBxEtD", "like": 0, "author": "\u86CB\u8D29\u8001\u5927", "auth": 2.989805650936826 }, { "kind": "PowerCurve", "match": "\u6EDA\u96EA\u7403", "hero": null, "ctx": "\u522B\u5FD8\u4E86\u6EDA\u96EA\u7403", "source": "danmaku", "bvid": "BV1T3DhYeEhx", "like": 0, "author": "\u86CB\u8D29\u8001\u5927", "auth": 2.989805650936826 }, { "kind": "PowerCurve", "match": "\u6EDA\u96EA\u7403", "hero": null, "ctx": "\u6EDA\u96EA\u7403\u5230\u540E\u9762\u53EF\u4EE5\u52A01000\u591A\u5206\u3002", "source": "danmaku", "bvid": "BV1T3DhYeEhx", "like": 0, "author": "\u86CB\u8D29\u8001\u5927", "auth": 2.989805650936826 }, { "kind": "PowerCurve", "match": "\u6EDA\u96EA\u7403", "hero": null, "ctx": "\u6709\u6EDA\u96EA\u7403\u52A0400\u591A\u5206\u5462", "source": "danmaku", "bvid": "BV1T3DhYeEhx", "like": 0, "author": "\u86CB\u8D29\u8001\u5927", "auth": 2.989805650936826 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u84DD\u9ED1\u6CA1\u6709\u524D\u6392\uFF0C\u524D\u671F\u6CA1\u6709\u5361\u724C\u653B\u51FB\u529B\u52A0\u6210\u8C01\u4E5F\u6253\u4E0D\u52A8\uFF0C\u540E\u9762\u6709\u653B\u51FB\u529B\u52A0\u6210\u53EF\u662F\u6CA1\u6709\u524D\u6392", "source": "comment", "bvid": "BV1ZhoZBiETZ", "like": 0, "author": "\u86CB\u8D29\u8001\u5927", "auth": 2.989805650936826 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u84DD\u9ED1\u7EC4\u5408\u90FD\u662F\u7206\u53D1\uFF0C\u540E\u671F\u5F88\u5F3A\uFF0C\u524D\u671F\u592A\u5F31\u4E86\uFF0C\u6CA1\u6CD5\u6253", "source": "danmaku", "bvid": "BV1ZhoZBiETZ", "like": 0, "author": "\u86CB\u8D29\u8001\u5927", "auth": 2.989805650936826 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u524D\u671F\u6CA1\u4F24\u5BB3", "source": "danmaku", "bvid": "BV1ZhoZBiETZ", "like": 0, "author": "\u86CB\u8D29\u8001\u5927", "auth": 2.989805650936826 }, { "kind": "BP", "match": "\u4F18\u5148\u9009", "hero": null, "ctx": "\u6211\u89C9\u5F97\u8FD8\u662F\u4F18\u5148\u9009\u4F18\u52BF\u597D\u4E00\u70B9\uFF0C\u4E0D\u7136\u4ED6\u4EEC\u9760\u8FD1\u4F60\u53EF\u4EE5\u76F4\u63A5\u66B4\u51FB\u4ED6", "source": "danmaku", "bvid": "BV1ZhoZBiETZ", "like": 0, "author": "\u86CB\u8D29\u8001\u5927", "auth": 2.989805650936826 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u5C0F\u84DD", "ctx": "\u5C0F\u84DD\u524D\u671F\u6CA1\u4F24\u5BB3\uFF0C\u540E\u671F\u88AB\u52B3\u5927\u8098\u6B7B", "source": "danmaku", "bvid": "BV1ZhoZBiETZ", "like": 0, "author": "\u86CB\u8D29\u8001\u5927", "auth": 2.989805650936826 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u8FD9\u4E2A\u9635\u5BB9\u524D\u671F\u6CA1\u4F24\u5BB3\u540E\u671F\u4F24\u5BB3\u633A\u9AD8\u7684", "source": "danmaku", "bvid": "BV1ZhoZBiETZ", "like": 0, "author": "\u86CB\u8D29\u8001\u5927", "auth": 2.989805650936826 }, { "kind": "BP", "match": "\u4E00\u9009", "hero": "\u8001\u5927", "ctx": "\u4E00\u9009\u5740\u4ED4\u4ED4\u80FD\u548C\u8001\u5927\u3002", "source": "danmaku", "bvid": "BV1ZhoZBiETZ", "like": 0, "author": "\u86CB\u8D29\u8001\u5927", "auth": 2.989805650936826 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u524D\u671F\u8D85\u71C3\u503C\u6263\u7684\u5C11\uFF0C\u4EE3\u4EF7\u4E0D\u4F1A\u5F88\u5927", "source": "danmaku", "bvid": "BV1wZVwzbEJF", "like": 0, "author": "\u7696\u5C0F\u9A6C_\u6E38\u620F\u7816\u5BB6", "auth": 2.9409147375802855 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u5C0F\u7EFF", "ctx": "\u6709\u8C01\u8BB0\u5F97\u9976\u820C\u5C0F\u7EFF\u5417", "source": "comment", "bvid": "BV122uXzPEoF", "like": 1, "author": "\u827E\u6C3DAITUN", "auth": 2.256958152560932 }, { "kind": "BP", "match": "\u7981\u7528", "hero": null, "ctx": "\u8DF3\u8DC3\u7ADE\u6280\u573A \u6240\u6709\u4EBA\u53EA\u80FD\u4F7F\u7528\u8DF3\u8DC3 \u4E00\u6280\u80FD\u9700\u8981\u4F24\u5BB3\u63D0\u5347Buff \u4E8C\u6280\u80FD\u9700\u8981\u653B\u901Fbuff \u5927\u62DB\u9700\u8981\u62A4\u76FEbuff \u666E\u653B\u9700\u8981\u56DE\u8840buff \u7981\u7528\u8D85\u71C3\u6280", "source": "comment", "bvid": "BV1DRUYBeEw8", "like": 1, "author": "\u633A\u5B8C\u7F8E", "auth": 2.239549720840473 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u524D\u671F\u7684\u8BDD\u86C7\u53EF\u4EE5\u6253\u70B9\u8F93\u51FA\uFF0C\u540E\u671F\u7684\u8BDD\uFF0C\u86C7\u4E3B\u8981\u7684\u8FD8\u662F\u63A7\u4EBA\u4E3B\u8981\u8F93\u51FA\u8FD8\u662F\u9A6C", "source": "danmaku", "bvid": "BV14YDMB8E2C", "like": 0, "author": "\u9B3C\u5412\u963F\u98D8", "auth": 2.847140617413406 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u5B9D\u9A6C\u524D\u671F\u7684\u666E\u653B\u8DDD\u79BB\u592A\u5927\u4E86\uFF0C\u53EF\u4EE5\u770B\u5230\uFF0C\u6839\u672C\u70B9\u4E0D\u5230\u522B\u4EBA", "source": "danmaku", "bvid": "BV14YDMB8E2C", "like": 0, "author": "\u9B3C\u5412\u963F\u98D8", "auth": 2.847140617413406 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u84DD", "ctx": "\u5982\u961F\u4F0D\u91CC\u6709\u5927\u8FD0 \u6709\u8089\u76FE \u6709\u8001\u5927 \u90A3\u5C0F\u4EBA\u5C31\u53EA\u7BA1\u8F93\u51FA \u8FD9\u6837\u5305\u8D62\u7684\u53C8\u6709\u8001\u5927 \u53C8\u6709\u8089\u76FE \u53C8\u6709\u6709\u5927\u8FD0 \u4F60\u8BF4\u4F60\u62FF\u4EC0\u4E48\u4E66\u4E0D\u8981\u7BA1\u90A3\u4E48\u591A \u4F60\u73A9\u5C0F\u84DD \u4F60\u961F\u53CB\u662F\u5927\u8FD0\u8001\u5927\u8FD8\u6709\u8089\u76FE\u4E0D\u7136\u5C31\u53EA\u7BA1\u8F93\u51FA ", "source": "danmaku", "bvid": "BV1mkYvzjEvf", "like": 0, "author": "\u9B3C\u5412\u963F\u98D8", "auth": 2.847140617413406 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": " \u53CD\u6B63\u6CA1\u6211\u5BB6\u523A\u732C\u725B\u6279\uFF0C\u6211\u73A9\u523A\u732C\u4E00\u4E2A\u5927\u62DB\u53EF\u4EE5\u6740\u5BF9\u9762\u56DB\u4E2A\u4EBA\uFF0C\u56E0\u4E3A\u6211\u524D\u671F\u53D1\u80B2\u597D", "source": "danmaku", "bvid": "BV1mkYvzjEvf", "like": 0, "author": "\u9B3C\u5412\u963F\u98D8", "auth": 2.847140617413406 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u50F5\u5C38\u7684\u5F3A\u5EA6\u4F9D\u65E7\u8FD8\u662F\u5728\u7EBF\u7684\uFF0C\u9664\u4E86\u524D\u671F\u5F88\u5F31\u4EE5\u5916", "source": "danmaku", "bvid": "BV1mkYvzjEvf", "like": 0, "author": "\u9B3C\u5412\u963F\u98D8", "auth": 2.847140617413406 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u50F5\u5C38\u535A\u58EB", "ctx": "\u4E3B\u64AD\u725B\u903C\u5440\uFF0C\u50F5\u5C38\u535A\u58EB\u8FD9\u79CD\u4E0B\u6C34\u9053\u82F1\u96C4\u90FD\u80FD\u7EC3\u6210\u7EA2\u6807", "source": "danmaku", "bvid": "BV1mkYvzjEvf", "like": 0, "author": "\u9B3C\u5412\u963F\u98D8", "auth": 2.847140617413406 }, { "kind": "Majority", "match": "\u6807\u914D", "hero": "\u4ED4\u4ED4\u718A", "ctx": "\u73A9\u5C0F\u84DD\u6807\u914D\u4E00\u4E2A\u4ED4\u4ED4\u718A\uFF0C\u4E0D\u7136\u6CA1\u6CD5\u73A9", "source": "danmaku", "bvid": "BV1mkYvzjEvf", "like": 0, "author": "\u9B3C\u5412\u963F\u98D8", "auth": 2.847140617413406 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u5931\u5FC3\u718A", "ctx": "\u4E3B\u64AD\u63CD\u7684\u5931\u5FC3\u718A\u597D\u50CF\u662F\u6211", "source": "danmaku", "bvid": "BV1mkYvzjEvf", "like": 0, "author": "\u9B3C\u5412\u963F\u98D8", "auth": 2.847140617413406 }, { "kind": "Majority", "match": "\u5927\u5BB6\u90FD", "hero": "\u5C0F\u9ED1", "ctx": "\u6211\u7A81\u7136\u60F3\u8D77\u6765\uFF0C\u4E0A\u6B21\u90A3\u4E2A\u8DDF\u6211\u8FD1\u6218\u7684\u8001\u5927\uFF0C\u800C\u6211\u5C31\u662F\u5C0F\u84DD\uFF01\u5C0F\u9ED1\uFF0C\u4F60\u4E5F\u4E00\u6837\uFF0C\u5927\u5BB6\u90FD\u89C9\u5F97\u5C0F\u84DD\u5F88\u5F31\uFF0C\u4F46\u662F\u6211\u73A9\u5C0F\u84DD\u76F4\u63A5\u65E0\u654C", "source": "danmaku", "bvid": "BV1mkYvzjEvf", "like": 0, "author": "\u9B3C\u5412\u963F\u98D8", "auth": 2.847140617413406 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u524D\u671F\u5E9F\u540E\u671F\u795E\u8FD9\u4E00\u5757", "source": "danmaku", "bvid": "BV1KYqcBgEx1", "like": 0, "author": "\u7B11\u70C2\u4F60\u597D\u9999\u554A", "auth": 2.8449118739121406 }, { "kind": "HighElo", "match": "\u56FD\u670D", "hero": "\u5C0F\u84DD", "ctx": "\u56FD\u670D\u5C0F\u84DD\u5FC5\u51FA\u91D1\u521A\u4E0D\u574F\u3002", "source": "danmaku", "bvid": "BV1KYqcBgEx1", "like": 0, "author": "\u7B11\u70C2\u4F60\u597D\u9999\u554A", "auth": 2.8449118739121406 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u5C0F\u592A\u9633\u8475\u8475", "ctx": "\u8BF6\uFF0C\u6211\u8BB0\u5F97\u4E4B\u524D\u4E0D\u662F\u5C0F\u592A\u9633\u8475\u8475\u5417\uFF1F\u597D\u50CF\u4E0D\u662F\u5C0F\u7EFF\u5427", "source": "comment", "bvid": "BV1aZjh6QEnb", "like": 0, "author": "\u7B11\u70C2\u4F60\u597D\u9999\u554A", "auth": 2.8449118739121406 }, { "kind": "Directive", "match": "\u4E00\u5B9A\u8981", "hero": "\u9B54\u9B3C\u86CB", "ctx": "\u7AEF\u90A3\u5C31\u66F4\u597D\u4E86\uFF0C\u70B9\u51FB\u5173\u6CE8\u6211\uFF0C\u7B49\u6211\u7C89\u4E1D\u783420\u4E07\u6211\u4EEC\u5C31\u5F00\u64AD\uFF0C\u90A3\u6837\u6211\u4EEC\u5C31\u53EF\u4EE5\u4E00\u8D77\u6253\u5DC5\u5CF0\u4E0A\u7535\u89C6\u4E86\uFF0C\u5BC6\u7801\u662F9420\uFF0C\u6218\u5B9D\u4EEC\u4E00\u81F4\u6295\u7968\u51B3\u5B9A\u8BA9\u6211\u66B4\u63CD\u9B54\u9B3C\u86CB\uFF0C\u6211\u4E00\u5B9A\u8981\u4E00\u96EA\u524D\u803B\uFF0C\u4F60\u8BF4\u7684\u5BF9\uFF0C\u4F60\u8BF4\u7684\u5BF9\uFF0C\u7136\u540E\u6211\u4EEC\u62FF\u4E0A\u54B8\u9C7C\u68D2\uFF0C\u8BA9\u4ED6\u77E5\u9053\u4EC0\u4E48\u662F\u7EDD\u671B\u3002\u7B49\u4E86\u534A\u5929\uFF0C\u4ED6\u7EC8\u4E8E\u4E0B\u6765\u4E86\uFF0C\u8FD9\u56DE\u4F60\u5B8C\u86CB\u4E86\uFF0C\u4F60\u6CA1\u6709", "source": "comment", "bvid": "BV1xeQcB6ETx", "like": 0, "author": "\u86CB\u4ED4\u5C0F\u6D77\u7EF5\u5416", "auth": 2.83511959042455 }, { "kind": "Majority", "match": "\u5927\u5BB6\u90FD", "hero": "\u5C0F\u9ED1", "ctx": "\u4E3A\u4EC0\u4E48\u5927\u5BB6\u90FD\u5BF9\u5C0F\u9ED1\u6709\u8FD9\u4E48\u5927\u7684\u504F\u89C1\u554A\uFF1F\u86CB\u4ED4\u6D3E\u5BF9\u53EF\u662F\u5C0F\u9ED1\u5E26\u706B\u7684\u5440\uFF01\u7231\u5982\u706B\u548C\u86CB\u8D29\u5B50", "source": "danmaku", "bvid": "BV1xnZcYhE2a", "like": 0, "author": "\u9A91\u5E7F\u4E1C\u87D1\u8782\u4E0A\u5B66", "auth": 2.822625678774141 }, { "kind": "PowerCurve", "match": "\u6EDA\u96EA\u7403", "hero": null, "ctx": "\u73A9\u5361\u724C\u6211\u662F\u738B\uFF01\u5361\u724C\u6EDA\u96EA\u7403\u5C31\u5F97\u8FD9\u4E48\u7528", "source": "title", "bvid": "BV1KZAaeNEcP", "like": 0, "author": "\u4E8C\u6C27\u5316\u86CB1221", "auth": 2.8149796837607566 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u9ED1", "ctx": "\u8FD9\u79CD\u4EBA\u771F\u7684\u4E0D\u60F3\u8BF4\uFF0C\u8C01\u53C8\u4E0D\u662F\u6CA1\u88AB\u5207\u8FC7\u3002\u4E0D\u60F3\u88AB\u5C0F\u9ED1\u6740\u5C31\u4E0D\u8981\u9009\u5C0F\u84DD\u554A\uFF0C\u771F\u670D\u4E86\u8FD9\u79CD\u4EBA\u3002", "source": "danmaku", "bvid": "BV1QadZYaEyx", "like": 0, "author": "\u9999\u8106\u7206\u6C41\u723D\u53E3\u5C0F\u87D1\u8782", "auth": 2.7925317619013077 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u5C0F\u9ED1", "ctx": "Bro\u4EE5\u4E3A\u524D\u671F\u5C0F\u9ED1\u80FD\u79D2\u81EA\u5DF1", "source": "danmaku", "bvid": "BV1QadZYaEyx", "like": 0, "author": "\u9999\u8106\u7206\u6C41\u723D\u53E3\u5C0F\u87D1\u8782", "auth": 2.7925317619013077 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u597D\u96BE\u4F5C\u4E3A\u4E00\u4E2A\u540E\u671F\u82F1\u96C4\uFF0C\u524D\u671F\u5F88\u5BB9\u6613\u88AB\u79D2\u5207", "source": "danmaku", "bvid": "BV1utE164Ez5", "like": 0, "author": "\u9999\u8106\u7206\u6C41\u723D\u53E3\u5C0F\u87D1\u8782", "auth": 2.7925317619013077 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u5931\u5FC3\u718A", "ctx": "\u6211\u8BB0\u5F97\u542C\u8FC7\u5931\u5FC3\u718A\u4E00\u58F0:\u6211\u5C31\u7231\u5E2E\u5012\u5FD9", "source": "danmaku", "bvid": "BV116421f7jE", "like": 0, "author": "\u5F35\u67D0\u4EBAZSS", "auth": 2.788945727023748 }, { "kind": "HighElo", "match": "\u56FD\u670D", "hero": "\u5C0F\u9ED1", "ctx": "\u56FD\u670D\u5C0F\u9ED1\u5B50", "source": "danmaku", "bvid": "BV116421f7jE", "like": 0, "author": "\u5F35\u67D0\u4EBAZSS", "auth": 2.788945727023748 }, { "kind": "BP", "match": "ban", "hero": null, "ctx": "ban", "source": "danmaku", "bvid": "BV19r421b7NN", "like": 0, "author": "\u5C34\u5C2C\u7684\u94C1\u6839er", "auth": 2.7348798027926273 }, { "kind": "PowerCurve", "match": "\u524D\u4E2D\u671F", "hero": null, "ctx": "\u66FE\u7ECF\u7684\u8089\u6D77\u8BFA\u524D\u4E2D\u671F\u5373\u89C6\u611F", "source": "danmaku", "bvid": "BV19r421b7NN", "like": 0, "author": "\u5C34\u5C2C\u7684\u94C1\u6839er", "auth": 2.7348798027926273 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u4EE5\u540E\u4F60\u88AB\u52A0\u5165\u8D85\u71C3\u4E86\u4F46\u662F\u8FD8\u6709\u9E21\u5757\u59B9\uFF08\u4F60\u524D\u671F\u975E\u5E38\u7684\u5F31\uFF09", "source": "danmaku", "bvid": "BV1GJ4m1478X", "like": 0, "author": "\u6E38\u5C0F\u6D6AGame", "auth": 2.6844862921887342 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u9ED1", "ctx": "\u522B\u4FE1\u4ED6\u542C\u6211\u7684\u5C0F\u9ED1\u5BB6\u5C0F\u7EFF\u76F4\u63A5\u65E0\u654C\u539F\u56E0\u662F\u5F00\u5C40\u76F4\u63A5\u8BA9\u5C0F\u7EFF\u8D34\u5728\u5C0F\u9ED1\u7684\u8EAB\u4E0A\uFF0C\u7136\u540E\u5230\u51B3\u6218\u4E5F\u4E0D\u8981\u4E0B\u6765\uFF0C\u76F4\u5230\u961F\u53CB\u6B7B\u4E86\u4E3A\u6B62\uFF0C\u518D\u4E0B\u6765\u8FD9\u6837\u5C31\u5C0F\u7EFF\u5C31\u662F\u6EE1\u8840", "source": "danmaku", "bvid": "BV1Ct421h7DH", "like": 0, "author": "\u641E\u7B11\u5C0F\u756A\u8304", "auth": 2.6567687792660166 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u9ED1", "ctx": "\u522B\u4FE1\u4ED6\u542C\u6211\u7684\u5C0F\u9ED1\u5BB6\u5C0F\u7EFF\u76F4\u63A5\u65E0\u654C\u539F\u56E0\u662F\u5F00\u5C40\u76F4\u63A5\u8BA9\u5C0F\u7EFF\u8D34\u5728\u5C0F\u9ED1\u7684\u8EAB\u4E0A\uFF0C\u7136\u540E\u5230\u51B3\u6218\u4E5F\u4E0D\u8981\u4E0B\u6765\uFF0C\u76F4\u5230\u961F\u53CB\u6B7B\u4E86\u4E3A\u6B62\uFF0C\u518D\u4E0B\u6765\u8FD9\u6837\u5C31\u5C0F\u7EFF\u5C31\u662F\u6EE1\u8840", "source": "danmaku", "bvid": "BV1Ct421h7DH", "like": 0, "author": "\u641E\u7B11\u5C0F\u756A\u8304", "auth": 2.6567687792660166 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u5C0F\u7EFF", "ctx": "\u5C0F\u7C89\u524D\u671F\u679C\u65AD\u52A0\u7A7F\u900F\u6216\u8005\u666E\u653B\uFF0C\u5C0F\u7EFF\u52A0\u4E00\u4E0B\u8840\u7136\u540E\u76F4\u63A5\u5F80\u524D\u51B2", "source": "danmaku", "bvid": "BV1F4421w7EM", "like": 0, "author": "\u641E\u7B11\u5C0F\u756A\u8304", "auth": 2.6567687792660166 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u5C0F\u7EFF", "ctx": " \u6211\u8BB0\u5F97\u90A3\u4E2A\u5E26\u5C0F\u7EFF\u7684\u540D\u5B57", "source": "danmaku", "bvid": "BV1F4421w7EM", "like": 0, "author": "\u641E\u7B11\u5C0F\u756A\u8304", "auth": 2.6567687792660166 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u8FD9\u5C31\u662F\u524D\u671F\u53EF\u4EE5\u540E\u671F\u83DC", "source": "danmaku", "bvid": "BV1F4421w7EM", "like": 0, "author": "\u641E\u7B11\u5C0F\u756A\u8304", "auth": 2.6567687792660166 }, { "kind": "HighElo", "match": "\u56FD\u670D", "hero": "\u50F5\u5C38\u535A\u58EB", "ctx": "\u4E24\u4E2A\u4ECE\u6765\u6CA1\u73A9\u8FC7\u8FD9\u4E24\u4E2A\u7EC4\u5408\u7684\u4EBA\uFF0C\u5BF9\u9762\u4E00\u4E2A\u56FD\u670Djk\u59B9\u548C\u4E00\u4E2A\u4E09\u9636\u50F5\u5C38\u535A\u58EB\u76F4\u63A5\u4E5F\u662F\u6210\u529F\u7684\u62FF\u4E0B\u4E86\u6BD4\u8D5B\u3002", "source": "danmaku", "bvid": "BV1pb421v7Hs", "like": 0, "author": "\u641E\u7B11\u5C0F\u756A\u8304", "auth": 2.6567687792660166 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u72EE\u5FC3\u718A\u662F\u524D\u671F\u7684\u522E\u75E7\u738B", "source": "danmaku", "bvid": "BV1pb421v7Hs", "like": 0, "author": "\u641E\u7B11\u5C0F\u756A\u8304", "auth": 2.6567687792660166 }, { "kind": "BP", "match": "\u7981\u7528", "hero": null, "ctx": "\u7981\u7528\u8DF3\u8DC3\u53EF\u4EE5\u5237\u6210\u751F\u673A\u52C3\u52C3\uFF0C\u8FD9\u6837\u66F4\u65E0\u654C", "source": "danmaku", "bvid": "BV1FU421f7KS", "like": 0, "author": "\u8D85\u7EA7\u795E\u5947\u7684\u6728\u5076", "auth": 2.5886078047426864 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u84DD", "ctx": "\u5C0F\u84DD\uFF1A\u4E0D\u8981\u8BA9\u6211\u9047\u5230\u4F60", "source": "danmaku", "bvid": "BV1FU421f7KS", "like": 0, "author": "\u8D85\u7EA7\u795E\u5947\u7684\u6728\u5076", "auth": 2.5886078047426864 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u6CE8\u610F\uFF1A\u524D\u671F", "source": "danmaku", "bvid": "BV1FU421f7KS", "like": 0, "author": "\u8D85\u7EA7\u795E\u5947\u7684\u6728\u5076", "auth": 2.5886078047426864 }, { "kind": "Directive", "match": "\u4E00\u5B9A\u8981", "hero": "\u82CF", "ctx": "\u82CF\u5C0F\u5929\uFF0C\u4F60\u4E00\u5B9A\u8981\u783420\u7C89\u554A", "source": "danmaku", "bvid": "BV1KmbgzAEgh", "like": 0, "author": "\u4FD7\u5C0F\u59290827", "auth": 2.5825178836040625 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u5931\u5FC3\u718A", "ctx": "\uFF0C\u7B80\u5355\u7C97\u66B4\u7684\u8F85\u52A9\u961F\u53CB\u51FB\u6740\u5BF9\u65B9\u6838\u5FC3\uFF0C\u51FA\u534A\u8089\u51B7\u5374\u6D41\u57FA\u672C\u628A\u63A7\u5236\u62C9\u6EE1\uFF0C\u8FD9\u4E2A\u89D2\u8272\u5403\u4E00\u70B9\u961F\u53CB\u7684\u914D\u5408\uFF0C\u4E00\u822C\u914D\u50F5\u5C38\u4ED3\u9F20\u5B81\u7EA2\u53F6\u5C0F\u8C61 \u5C0F\u7EFF:\u6539\u7248\u4E4B\u540E\u6CBB\u7597\u91CF\u5F88\u591A\uFF0C\u524D\u671F\u6709\u5C0F\u7EFF\u7684\u9635\u5BB9\u80DC\u7387\u666E\u904D\u9AD8\u4E00\u70B9\uFF08\u56E0\u4E3A\u961F\u4F0D\u6709\u7EED\u822A\uFF09\uFF0C\u53EF\u4EE5\u6302\u7A81\u8FDB\u89D2\u8272\u5207\u540E\u6392\uFF0C\u4E5F\u53EF\u4EE5\u6302\u81EA\u5BB6\u8F93\u51FA\u89D2\u8272\u4FDD\u6838\u5FC3\uFF0C\u7F3A\u70B9\u5C31\u662F\u81EA\u5BB6\u5269\u4E0B\u4E09\u4E2A", "source": "comment", "bvid": "BV14HZNYjER8", "like": 34, "author": "", "auth": 1 }, { "kind": "Directive", "match": "\u4F18\u5148", "hero": "\u5C0F\u9ED1", "ctx": "\u8BF4\u4E0B\u9AD8\u7AEF\u5C40\u6392\u884C\u5427 \u8FD9\u91CC\u5C31\u4E0D\u8BF4t\u51E0\u4E86\uFF0C\u76F4\u63A5\u8BF4\u51E0\u4E2A\u4F7F\u7528\u7387\u7279\u522B\u9AD8\u7684\u4EE5\u53CA\u4ED6\u4EEC\u7684\u4F18\u70B9 \u5C0F\u7C89:\u4E0D\u591A\u8BF4\u4E86\uFF0C\u79FB\u52A8\u70AE\u53F0\uFF0C\u4E0D\u628A\u63A7\u5236\u4F18\u5148\u7ED9\u5C0F\u7C89\uFF0C\u5C31\u7B49\u7740\u88AB\u56E2\u706D\u5427 \u4ED3\u9F20:\u6280\u80FD\u80FD\u7A7F\u5899\u4E14\u6709\u4E00\u5B9A\u7684\u81EA\u4FDD\u80FD\u529B\uFF0C\u5C04\u624B\u7248\u672C\u5C11\u6570\u80FD\u7A33\u5B9A\u5207\u5C04\u624B\u4EE5\u53CA\u5C0F\u9ED1\u7684\u89D2\u8272\uFF0C\u800C\u4E14\u573A\u5747\u8F93\u51FA\u666E\u904D\u4EC5\u6B21\u4E8E\u5C0F\u7C89 \u50F5\u5C38:\u5F53\u4E0B\u7248\u672C\u7EFC\u5408", "source": "comment", "bvid": "BV14HZNYjER8", "like": 34, "author": "", "auth": 1 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u9EC4", "ctx": "\u671B \u5C0F\u8C61:\u63A7\u5236\u80FD\u529B\u4EC5\u6B21\u4E8E\u86C7\u7684\u5B58\u5728\uFF0C\u514B\u5236\u5E26\u7740\u5C0F\u7EFF\u7684\u50F5\u5C38\u5B81\u7EA2\u53F6\u8FD9\u79CD\u7A81\u8138\u578B\u89D2\u8272\uFF0C\u4E5F\u80FD\u6076\u5FC3\u8D70\u4F4D\u4E0D\u597D\u7684\u5C04\u624B\uFF0C\u4E00\u822C\u6253\u6CD5\u5C31\u662F\u56F4\u7ED5\u7740\u81EA\u5BB6\u8F93\u51FA\u6838\u5FC3\u6253\u63A7\u5236\uFF0C\u5207\u8BB0\u4E0D\u8981\u843D\u5355\u8D70 \u5C0F\u9EC4:\u9AD8\u7269\u6297\uFF0C\u7528\u6765\u51B2\u4E71\u9635\u578B\u7684\u5B58\u5728\uFF0C\u8EAB\u4E0A\u5FC5\u987B\u5F97\u6302\u4E2A\u5C0F\u7EFF\u5F25\u8865\u8F93\u51FA\uFF0C\u4E3B\u8981\u662F\u7528\u6765\u514B\u5236\u4E0A\u9762\u7684\u86C7\u8C61\u7EFF\uFF0C\u6253\u4E71\u5BF9\u65B9\u9635\u578B\uFF0C\u6253\u6CD5", "source": "comment", "bvid": "BV14HZNYjER8", "like": 34, "author": "", "auth": 1 }, { "kind": "HighElo", "match": "\u804C\u4E1A", "hero": "\u5C0F\u9ED1", "ctx": "\u90A3\u5C0F\u9ED1\u4E5F\u662F\u53CC\u804C\u4E1A\u5566\uFF0C\u7269\u7406\u548C\u523A\u5BA2\uFF0C\u8FD9\u5C31\u662F\u4E2A\u5355\u804C\u4E1A\uFF0C\u603B\u4E0D\u80FD\u6CA1\u6709\u7269\u7406\u548C\u6CD5\u5E08\u8FD9\u4E24\u79CD\u5427\uFF0C\u90A3\u662F\u5355\u804C\u4E1A\uFF0C\u600E\u4E48\u5230\u5C0F\u9ED1\u5C31\u4E0D\u8BF4\u53CC\u804C\u4E1A\u7684\u523A\u53EF\u5FC5\u987B\u662F\u7269\u7406\u7684\u3002", "source": "danmaku", "bvid": "BV1MFo7BiEPa", "like": 0, "author": "\u5B63\u98CE\u672C\u98CE", "auth": 2.5435714239623657 }, { "kind": "HighElo", "match": "\u804C\u4E1A", "hero": "\u5C0F\u9ED1", "ctx": "\u90A3\u5C0F\u9ED1\u4E5F\u662F\u53CC\u804C\u4E1A\u5566\uFF0C\u7269\u7406\u548C\u523A\u5BA2\uFF0C\u8FD9\u5C31\u662F\u4E2A\u5355\u804C\u4E1A\uFF0C\u603B\u4E0D\u80FD\u6CA1\u6709\u7269\u7406\u548C\u6CD5\u5E08\u8FD9\u4E24\u79CD\u5427\uFF0C\u90A3\u662F\u5355\u804C\u4E1A\uFF0C\u600E\u4E48\u5230\u5C0F\u9ED1\u5C31\u4E0D\u8BF4\u53CC\u804C\u4E1A\u7684\u523A\u53EF\u5FC5\u987B\u662F\u7269\u7406\u7684\u3002", "source": "danmaku", "bvid": "BV1MFo7BiEPa", "like": 0, "author": "\u5B63\u98CE\u672C\u98CE", "auth": 2.5435714239623657 }, { "kind": "HighElo", "match": "\u804C\u4E1A", "hero": "\u5C0F\u9ED1", "ctx": "\u90A3\u5C0F\u9ED1\u4E5F\u662F\u53CC\u804C\u4E1A\u5566\uFF0C\u7269\u7406\u548C\u523A\u5BA2\uFF0C\u8FD9\u5C31\u662F\u4E2A\u5355\u804C\u4E1A\uFF0C\u603B\u4E0D\u80FD\u6CA1\u6709\u7269\u7406\u548C\u6CD5\u5E08\u8FD9\u4E24\u79CD\u5427\uFF0C\u90A3\u662F\u5355\u804C\u4E1A\uFF0C\u600E\u4E48\u5230\u5C0F\u9ED1\u5C31\u4E0D\u8BF4\u53CC\u804C\u4E1A\u7684\u523A\u53EF\u5FC5\u987B\u662F\u7269\u7406\u7684\u3002", "source": "danmaku", "bvid": "BV1MFo7BiEPa", "like": 0, "author": "\u5B63\u98CE\u672C\u98CE", "auth": 2.5435714239623657 }, { "kind": "HighElo", "match": "\u804C\u4E1A", "hero": "\u5C0F\u9ED1", "ctx": "\u90A3\u5C0F\u9ED1\u4E5F\u662F\u53CC\u804C\u4E1A\u5566\uFF0C\u7269\u7406\u548C\u523A\u5BA2\uFF0C\u8FD9\u5C31\u662F\u4E2A\u5355\u804C\u4E1A\uFF0C\u603B\u4E0D\u80FD\u6CA1\u6709\u7269\u7406\u548C\u6CD5\u5E08\u8FD9\u4E24\u79CD\u5427\uFF0C\u90A3\u662F\u5355\u804C\u4E1A\uFF0C\u600E\u4E48\u5230\u5C0F\u9ED1\u5C31\u4E0D\u8BF4\u53CC\u804C\u4E1A\u7684\u523A\u53EF\u5FC5\u987B\u662F\u7269\u7406\u7684\u3002", "source": "danmaku", "bvid": "BV1MFo7BiEPa", "like": 0, "author": "\u5B63\u98CE\u672C\u98CE", "auth": 2.5435714239623657 }, { "kind": "HighElo", "match": "\u804C\u4E1A", "hero": "\u683C\u857E", "ctx": "\u53CC\u804C\u4E1A  \u523A\u5BA2\u548C\u6CD5\u5E08\u683C\u857E\u5E94\u8BE5\u90FD\u5728", "source": "danmaku", "bvid": "BV1MFo7BiEPa", "like": 0, "author": "\u5B63\u98CE\u672C\u98CE", "auth": 2.5435714239623657 }, { "kind": "HighElo", "match": "\u804C\u4E1A", "hero": "\u6797\u91CE", "ctx": "\u5168\u804C\u4E1A\u5565\u9634\uFF0C\u8FD9\u4E48\u8BF4\u6765\uFF0C\u6797\u91CE\u4E5F\u662F\u7279\u6B8A\u7684", "source": "danmaku", "bvid": "BV1MFo7BiEPa", "like": 0, "author": "\u5B63\u98CE\u672C\u98CE", "auth": 2.5435714239623657 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u4E94\u4EBF\u521A\u624D\u8FD8\u662F\u90A3\u91CC\uFF0C\u53C8\u53D8\u6210\u8FD9\u91CC\uFF0C\u679C\u7136\u662F\u524D\u671F\u70C2\u526A\u8F91", "source": "danmaku", "bvid": "BV1MFo7BiEPa", "like": 0, "author": "\u5B63\u98CE\u672C\u98CE", "auth": 2.5435714239623657 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u90FD\u662F\u524D\u671F\u70C2\u526A\u8F91", "source": "danmaku", "bvid": "BV1MFo7BiEPa", "like": 0, "author": "\u5B63\u98CE\u672C\u98CE", "auth": 2.5435714239623657 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "JK\u59B9\u524D\u671F\u662F\u65E0\u654C\u7684", "source": "danmaku", "bvid": "BV1Wo4y1x7oM", "like": 0, "author": "\u8F89\u54E5\u6E38\u620F\u89E3\u8BF4", "auth": 2.519171463821659 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u4F17\u6240\u5468\u77E5jk\u524D\u671F\u662F\u65E0\u654C\u7684\u3002", "source": "danmaku", "bvid": "BV1Wo4y1x7oM", "like": 0, "author": "\u8F89\u54E5\u6E38\u620F\u89E3\u8BF4", "auth": 2.519171463821659 }, { "kind": "Directive", "match": "\u4E00\u5B9A\u8981", "hero": "\u5C0F\u84DD", "ctx": "\u5927\u5BB6\u4E00\u5B9A\u8981\u53BB\u4E00\u4E0B\u7535\u8BDD\u4EAD\uFF0C\u542C\u5C0F\u84DD\u7684\u7535\u8BDD\u771F\u7684\u8D85\u7EA7\u8D85\u7EA7\u597D\u542C", "source": "comment", "bvid": "BV1Gp421o7sy", "like": 0, "author": "\u9EBB\u85AF\u86CB\u5416", "auth": 2.508395033133053 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u5C0F\u84DD", "ctx": "\u6211\u8BB0\u5F97\u5C0F\u84DD\u597D\u50CF\u8BF4\u7684\u662F\u4E56\uFF0C\u8BA4\u771F\u8D77\u6765\uFF0C\u4E56\u5B89\u9759\u4E9B\u3002", "source": "danmaku", "bvid": "BV1Gp421o7sy", "like": 0, "author": "\u9EBB\u85AF\u86CB\u5416", "auth": 2.508395033133053 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u5C0F\u84DD", "ctx": "\u6211\u8BB0\u5F97\u5C0F\u84DD\u90A3\u4E2A\u4E0D\u662F\u5582\uFF0C\u662F\u4E56\uFF08\u542C\u8BF4\u7684", "source": "danmaku", "bvid": "BV1Gp421o7sy", "like": 0, "author": "\u9EBB\u85AF\u86CB\u5416", "auth": 2.508395033133053 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u50F5\u5C38\u535A\u58EB", "ctx": "\u6700\u8FD1\u6D41\u4F20\u7740\u4E00\u4E2A\u4F20\u8BF4\u5728\u86CB\u4ED4\u5C9B\u4E0A\uFF0C\u5343\u4E07\u4E0D\u8981\u4F7F\u7528\u50F5\u5C38\u535A\u58EB\uFF0C\u56E0\u4E3A\u4F1A\u88AB\u6253", "source": "danmaku", "bvid": "BV1ux4y1N794", "like": 0, "author": "abbey\u5C0F\u7199", "auth": 2.446226401778163 }, { "kind": "BP", "match": "\u7981\u7528", "hero": null, "ctx": "\u7981\u7528\u5927\u62DB\u4E3A\u4EE3\u4EF7\u6362\u6280\u80FDCD\u7684\u80FD\u4E0D\u80FD\u4E5F\u5220\u4E86\uFF1F", "source": "danmaku", "bvid": "BV1Vj8K6DEvd", "like": 0, "author": "\u65E0\u7CD6\u53EF\u4E50\u9E2D", "auth": 2.4217582056090663 }, { "kind": "BP", "match": "\u5FC5\u9009", "hero": null, "ctx": "\u6B8B\u88401 V2\u7FFB\u76D8\u5FC5\u9009", "source": "danmaku", "bvid": "BV1Vj8K6DEvd", "like": 0, "author": "\u65E0\u7CD6\u53EF\u4E50\u9E2D", "auth": 2.4217582056090663 }, { "kind": "BP", "match": "\u5FC5\u9009", "hero": "\u8001\u5927", "ctx": "\u8001\u5927\u5FC5\u9009", "source": "danmaku", "bvid": "BV1Vj8K6DEvd", "like": 0, "author": "\u65E0\u7CD6\u53EF\u4E50\u9E2D", "auth": 2.4217582056090663 }, { "kind": "BP", "match": "\u7981\u7528", "hero": null, "ctx": "\u8D85\u71C3\u5582\u996D\u8BFE\u5802-\u8D85\u71C3\u7ADE\u6280\u573A\u7981\u7528\u82F1\u96C4ban\u4F4D\u529F\u80FD\u7EC8\u4E8E\u4E0A\u7EBF\u2757", "source": "title", "bvid": "BV12Jum6TEEQ", "like": 0, "author": "\u6C34\u6EF4\u5BFC\u5E08", "auth": 2.2879919719212953 }, { "kind": "BP", "match": "ban\u4F4D", "hero": null, "ctx": "\u8D85\u71C3\u5582\u996D\u8BFE\u5802-\u8D85\u71C3\u7ADE\u6280\u573A\u7981\u7528\u82F1\u96C4ban\u4F4D\u529F\u80FD\u7EC8\u4E8E\u4E0A\u7EBF\u2757", "source": "title", "bvid": "BV12Jum6TEEQ", "like": 0, "author": "\u6C34\u6EF4\u5BFC\u5E08", "auth": 2.2879919719212953 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u524D\u671F\u6BD4\u9999\u6C34\u74F6\u8FD8\u50CF\u540E\u671F\u53E0\u4E0D\u5230\u88AB\u52A8\uFF0C\u57FA\u672C\u5B8C\u3002", "source": "danmaku", "bvid": "BV1FHHczCEC2", "like": 0, "author": "-\u65E0\u5904\u4E0D\u5728\u7684Bug", "auth": 2.284881714655453 }, { "kind": "HighElo", "match": "\u56FD\u670D", "hero": "\u592A\u5976", "ctx": "\u4E0D\u662F\uFF0C\u54E5\u4EEC\u513F\uFF0C\u6211\u662F\u56FD\u670D\u592A\u5976", "source": "danmaku", "bvid": "BV1FHHczCEC2", "like": 0, "author": "-\u65E0\u5904\u4E0D\u5728\u7684Bug", "auth": 2.284881714655453 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u4F53\u672F\u5927\u5E08\u662F\u5730\u7EA7\u6211\u524D\u671F\u62FF\u5230\u4E86\uFF0C\u76F4\u63A5\u6740\u75AF", "source": "danmaku", "bvid": "BV1s7mdYdE2R", "like": 0, "author": "\u5341\u9152\u5929\u8D36", "auth": 2.271609301378832 }, { "kind": "BP", "match": "\u5FC5\u9009", "hero": null, "ctx": "\u26A1\u9A6C\u5E74\u65B0\u6625\u5FC5\u9009\u9A6C\u26A1\u804C\u4E1A\u8D5B\u975Eban\u5FC5\u9009\u26A1", "source": "title", "bvid": "BV1pzfvBSEws", "like": 0, "author": "\u5341\u9152\u5929\u8D36", "auth": 2.271609301378832 }, { "kind": "BP", "match": "ban", "hero": null, "ctx": "\u26A1\u9A6C\u5E74\u65B0\u6625\u5FC5\u9009\u9A6C\u26A1\u804C\u4E1A\u8D5B\u975Eban\u5FC5\u9009\u26A1", "source": "title", "bvid": "BV1pzfvBSEws", "like": 0, "author": "\u5341\u9152\u5929\u8D36", "auth": 2.271609301378832 }, { "kind": "BP", "match": "\u5FC5\u9009", "hero": null, "ctx": "\u26A1\u9A6C\u5E74\u65B0\u6625\u5FC5\u9009\u9A6C\u26A1\u804C\u4E1A\u8D5B\u975Eban\u5FC5\u9009\u26A1", "source": "title", "bvid": "BV1pzfvBSEws", "like": 0, "author": "\u5341\u9152\u5929\u8D36", "auth": 2.271609301378832 }, { "kind": "HighElo", "match": "\u56FD\u670D", "hero": "\u5C0F\u7EFF", "ctx": "\u56FD\u670D\u5927\u8FD0\u4F60\u7EC8\u7A76\u5F97\u6210\u4E3A\u5C0F\u7EFF\u7684\u5750\u9A91\u3002", "source": "danmaku", "bvid": "BV122uXzPEoF", "like": 0, "author": "\u827E\u6C3DAITUN", "auth": 2.256958152560932 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u7EFF", "ctx": "\u5C0F\u7C89\u5C0F\u7EFF\u8FD9\u4E2A\u7EC4\u5408\u5176\u5B9E\u5F88\u5F31\u7684\uFF0C\u5EFA\u8BAE\u4E0D\u8981\u73A9\u513F\u3002", "source": "danmaku", "bvid": "BV122uXzPEoF", "like": 0, "author": "\u827E\u6C3DAITUN", "auth": 2.256958152560932 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u9ED1", "ctx": "\u5343\u4E07\u4E0D\u8981\u52A0\u5440\uFF0C\u52A0\u4E86\u7684\u8BDD\uFF0C\u90A3\u6211\u4EEC\u8FD9\u4E9B\u5C0F\u9ED1\u73A9\u5BB6\u6709\u4EC0\u4E48\u610F\u601D\u5440\uFF1F", "source": "danmaku", "bvid": "BV15RXJYpEDg", "like": 0, "author": "\u86CB\u4ED4\u65E0\u7CD6\u53EF\u4E50\u5416", "auth": 2.255272505103306 }, { "kind": "BP", "match": "\u7981\u7528", "hero": null, "ctx": "\u9E21\u5757\u59D0:6662\u6280\u80FD\u672C\u6765\u5C31\u6CA1\u7528\uFF0C\u52A0\u4E2A\u51C0\u5316\u76F4\u63A5\u7981\u7528", "source": "danmaku", "bvid": "BV15RXJYpEDg", "like": 0, "author": "\u86CB\u4ED4\u65E0\u7CD6\u53EF\u4E50\u5416", "auth": 2.255272505103306 }, { "kind": "BP", "match": "\u9996\u9009", "hero": null, "ctx": "\u5C0F\u5170\u624D\u662Ft0\u9996\u9009", "source": "comment", "bvid": "BV1nHZhYGEfL", "like": 17, "author": "", "auth": 1 }, { "kind": "BP", "match": "\u5FC5\u9009", "hero": "\u5C0F\u9EC4", "ctx": "\u6309\u8FD9\u6837\u7684\u8BDD\uFF0C\u8F85\u52A9\u5FC5\u9009\u4ED4\u4ED4\uFF0C\u5C04\u624B\u5927\u6982\u7387\u4ED9\u4EBA\u7403\uFF0C\u6CD5\u5E08\u8FD8\u662F\u8001\u820D\uFF0C\u5766\u514B\u5E94\u8BE5\u9009\u5C0F\u9EC4/\u796D\u53F8", "source": "comment", "bvid": "BV1DRUYBeEw8", "like": 0, "author": "\u633A\u5B8C\u7F8E", "auth": 2.239549720840473 }, { "kind": "BP", "match": "\u7981\u7528", "hero": "\u5C0F\u7EA2", "ctx": "\u62A4\u76FE\u5927\u4F5C\u6218 \u53EA\u6709\u62E5\u6709\u62A4\u76FE\u624D\u80FD\u653B\u51FB\uFF0C\u8D85\u7136\u6280\u7684\u4E5F\u7B97\uFF0C\u4F46\u7ED3\u675F\u540E\u5C31\u7B97\u6210\u6CA1\u6709\u62A4\u76FE\u3002\u53EF\u4EE5\u901A\u8FC7\u5361\u724C\u83B7\u53D6\u62A4\u76FE\uFF0C\u91CD\u542F\u88C5\u7F6E\u548C\u5E94\u6025\u8D8A\u8FC1\u80CC\u5305\u4E5F\u7B97\u3002\u5C0F\u7EA2\u4E0D\u80FD\u9009\u5B88\u62A4\uFF0C\u7981\u7528\u846B\u82A6\u5A03\u3002 \u63D0\u793A\uFF1A\u53EF\u4EE5\u7528\u8D85\u7136\u6280\u914D\u5408\u66B4\u51FB\u5C4F\u969C \u7B2C\u4E8C\u6B21\u53D1\u4E86\uFF0C\u963F\u8FEA\u4E00\u5B9A\u8981\u505A\u554A[\u5927\u54ED]", "source": "comment", "bvid": "BV1DRUYBeEw8", "like": 0, "author": "\u633A\u5B8C\u7F8E", "auth": 2.239549720840473 }, { "kind": "Directive", "match": "\u4E00\u5B9A\u8981", "hero": "\u5C0F\u7EA2", "ctx": "\u6210\u6CA1\u6709\u62A4\u76FE\u3002\u53EF\u4EE5\u901A\u8FC7\u5361\u724C\u83B7\u53D6\u62A4\u76FE\uFF0C\u91CD\u542F\u88C5\u7F6E\u548C\u5E94\u6025\u8D8A\u8FC1\u80CC\u5305\u4E5F\u7B97\u3002\u5C0F\u7EA2\u4E0D\u80FD\u9009\u5B88\u62A4\uFF0C\u7981\u7528\u846B\u82A6\u5A03\u3002 \u63D0\u793A\uFF1A\u53EF\u4EE5\u7528\u8D85\u7136\u6280\u914D\u5408\u66B4\u51FB\u5C4F\u969C \u7B2C\u4E8C\u6B21\u53D1\u4E86\uFF0C\u963F\u8FEA\u4E00\u5B9A\u8981\u505A\u554A[\u5927\u54ED]", "source": "comment", "bvid": "BV1DRUYBeEw8", "like": 0, "author": "\u633A\u5B8C\u7F8E", "auth": 2.239549720840473 }, { "kind": "HighElo", "match": "\u56FD\u670D", "hero": "\u5C0F\u9EC4", "ctx": "\u90A3\u76F4\u63A5\u73A9\u4E00\u9996\u56FD\u670D\u5C0F\u9EC4", "source": "danmaku", "bvid": "BV1DRUYBeEw8", "like": 0, "author": "\u633A\u5B8C\u7F8E", "auth": 2.239549720840473 }, { "kind": "BP", "match": "\u5FC5\u9009", "hero": "\u5C0F\u9ED1", "ctx": "\u5C0F\u9ED1\u5FC5\u9009\u6F5C\u884C\u8005\u3002", "source": "danmaku", "bvid": "BV1NJep6tE3P", "like": 0, "author": "\u6C90\u4E09\u4E03\u4E03", "auth": 2.167317334748176 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5931\u5FC3\u718A", "ctx": "\u662F\u4E0D\u5982\u52B3\u5927 \u8001\u5927\uFF1A\u4F60\u73B0\u5728\u4E5F\u5C31\u90A3\u4E2A\u6837\uFF0C\u8FD1\u6218\u5403\u5927\u4E8F \u9EC4\uFF1A\u65F6\u4EE3\u7684\u773C\u6CEA[\u5927\u54ED]\u5188\u6613\u5168\u8D23 \u5973\u795E\uFF1A\u5F3A\u5EA6\u4E0D\u9519 \u523A\u732C\uFF1A\u7EAF\u7EAF\u7684\u51FA\u751F[\u751F\u6C14][\u751F\u6C14] \u888B\u9F20\uFF1A\u8BF7\u4F60\u4E0D\u8981\u8D28\u7591\u8098\u51FB\u738B\u7684\u5B9E\u529B \u4ED3\u9F20\uFF1A\u80FD\u8DDF\u5C0F\u84DD\u52C9\u5F3A\u63B0\u624B\u8155\u7684\uFF0C\u7B97\u534A\u795E \u5C0F\u8C61\uFF1A\u4E2D\u89C4\u4E2D\u77E9\uFF0C\u62C6\u5854\u4E0D\u6233\u3001 \u8BD7\u4EBA\uFF1A\u9760\u8FB9\u7AD9\u5427\uFF0C\u8FD1\u6218\u5728\u5927\u4E71\u6597\u91CC\u9762\u6CA1", "source": "comment", "bvid": "BV1uJ2GYrESa", "like": 13, "author": "", "auth": 1 }, { "kind": "Majority", "match": "\u5E38\u89C4", "hero": "\u9ED1\u62F3", "ctx": "\u9ED1\u62F3\u505A\u4E86\u4E2A\u5929\u738B\u68A6\uFF0C\u4E0D\u8FC7\u7D27\u6025\u5168\u65B9\u4F4D\u524A\u5F31\u786E\u5B9E\u8BE5\uFF0C\u5E38\u89C4\u5355\u6311\u53EA\u8FC7\u4E0D\u4E86\u7EA2\uFF0C\u7262\u5927\uFF0C\u6253\u56E2\u80FD\u529B\u66F4\u662F\u4F18\u5168\u6269\uFF0C\u540E\u6392\u4E00\u4E2A\u73A9\u4E0D\u4E86\u3002\u73B0\u5728\u6570\u503C\u524A\u4E86\uFF0C\u6253\u5C04\u624B\u6709\u70B9\u8D39\u52B2\uFF0C\u6253\u6CD5\u5E08\u8FD8\u662F\u968F\u4FBF\u62FF\u634F\u7684", "source": "comment", "bvid": "BV1UcvQBjEYe", "like": 10, "author": "", "auth": 1 }, { "kind": "BP", "match": "ban", "hero": "\u5C0F\u7EFF", "ctx": "\u5929\u964D\u62B1\u8138\u6781\u5176\u514B\u5236\u8106\u76AE \u672C\u4EBA\u6253\u7684\u5931\u7EFF+\u53CC\u91CE\u6392\u961F\u53CB\uFF0C\u4F9D\u65E7\u80FD\u6253\u4E0A70\u591A\u9897\u3002\u5931\u5FC3\u5C0F\u7EFF\u4E00\u5957\u4E0B\u6765\u8106\u76AE\u57FA\u672C\u6D3B\u4E0D\u4E86\uFF0C\u52FE\u7684\u4E2D\u4EBA\u6570\u538B\u5236\uFF0C\u52FE\u4E0D\u4E2D\uFF0C\u8DF3\u6B65\u628A\u5BF9\u9762\u5927C\u7ED9ban\u4E86\u3002\u8DDF\u8089\u76FE\u80FD\u62FC\u8840\u91CF\u8017\u6BD2\uFF0C\u4E2A\u4EBA\u89C9\u5F97T2\u7ED9\u4F4E\u4E86", "source": "comment", "bvid": "BV1sqVDzTEJ6", "like": 10, "author": "", "auth": 1 }, { "kind": "PowerCurve", "match": "\u5F3A\u52BF\u671F", "hero": null, "ctx": "\u8D85\u71C3\u5168\u82F1\u96C4\u5165\u95E8\u7EA7\u6559\u5B66\uFF08\u542B\u5F3A\u52BF\u671F\uFF0C\u51FA\u88C5\u8FDE\u62DB\u6280\u80FD\u63A8\u8350\uFF09", "source": "title", "bvid": "BV1urLUzCEtM", "like": 0, "author": "\u8D85\u71C3\u6728\u5B50\u67D0", "auth": 2.00518051250378 }, { "kind": "Majority", "match": "\u4E3B\u6D41", "hero": "\u8001\u5927", "ctx": "\u822A\u4E8C\u8005\u80FD\u529B\u5168\u9760\u7ED9\u7684\u5361\u724C\uFF0C\u72F8\u732B\u4E5F\u5C31\u591A\u4E86\u4E00\u4E2A\u76FE\uFF0C\u975E\u8981\u8BB2\u4F24\u5BB3\u7684\u8BDD\uFF0C\u5173\u7CFB\u5230\u7684\u4E5F\u5C31\u662F\u5207c\u7684\u80FD\u529B\uFF0C\u63A7\u5236\u65B9\u9762\u8001\u5927\u4E0D\u8F93\u72F8\u732B\u3002\u8FD8\u6709\u5C31\u662F\u901A\u7528\u51FA\u88C5\uFF0C\u72F8\u732B\u4E00\u822C\u662F\u7EAF\u8089\u4E3B\u6D41\uFF08\u4E3B\u6253\u7684\u5C31\u662F\u9AD8\u51B7\u5374\uFF0C\u9AD8\u627F\u4F24\uFF09\uFF0C\u8001\u5927\u662F\u534A\u8089\u6CD5\u7403\uFF08\u91CD\u521B\u540E\u6392\uFF09\uFF0C\u4F46\u56E0\u5168\u90FD\u662F\u5766\u514B\uFF0C\u627F\u4F24\u80FD\u529B\u4E0D\u9AD8\u5F88\u591A\u4EBA\u5BF9\u8001\u5927\u6216\u8BB8\u6709\u4E9B\u8BEF\u4F1A\uFF0C\u800C\u4E14", "source": "comment", "bvid": "BV1UcvQBjEYe", "like": 7, "author": "", "auth": 1 }, { "kind": "Majority", "match": "\u5F88\u591A\u4EBA", "hero": "\u8001\u5927", "ctx": "\u65B9\u9762\u8001\u5927\u4E0D\u8F93\u72F8\u732B\u3002\u8FD8\u6709\u5C31\u662F\u901A\u7528\u51FA\u88C5\uFF0C\u72F8\u732B\u4E00\u822C\u662F\u7EAF\u8089\u4E3B\u6D41\uFF08\u4E3B\u6253\u7684\u5C31\u662F\u9AD8\u51B7\u5374\uFF0C\u9AD8\u627F\u4F24\uFF09\uFF0C\u8001\u5927\u662F\u534A\u8089\u6CD5\u7403\uFF08\u91CD\u521B\u540E\u6392\uFF09\uFF0C\u4F46\u56E0\u5168\u90FD\u662F\u5766\u514B\uFF0C\u627F\u4F24\u80FD\u529B\u4E0D\u9AD8\u5F88\u591A\u4EBA\u5BF9\u8001\u5927\u6216\u8BB8\u6709\u4E9B\u8BEF\u4F1A\uFF0C\u800C\u4E14\u5927\u90E8\u5206\u961F\u4F0D\u90FD\u6709\u8F85\u52A9\uFF0C\u5F88\u591A\u65F6\u5019\u8001\u5927\u6253\u51FA\u6765\u7684\u6548\u679C\u5BB9\u6613\u88AB\u8986\u76D6\u3002\u5176\u5B9E\u6211\u4E5F\u4E00\u76F4\u5728\u7591\u60D1\uFF0C\u8001\u5927\u4F5C\u4E3A\u5766\u514B\u4E3A", "source": "comment", "bvid": "BV1UcvQBjEYe", "like": 7, "author": "", "auth": 1 }, { "kind": "Majority", "match": "\u5927\u90E8\u5206", "hero": "\u8001\u5927", "ctx": "\u51FA\u88C5\uFF0C\u72F8\u732B\u4E00\u822C\u662F\u7EAF\u8089\u4E3B\u6D41\uFF08\u4E3B\u6253\u7684\u5C31\u662F\u9AD8\u51B7\u5374\uFF0C\u9AD8\u627F\u4F24\uFF09\uFF0C\u8001\u5927\u662F\u534A\u8089\u6CD5\u7403\uFF08\u91CD\u521B\u540E\u6392\uFF09\uFF0C\u4F46\u56E0\u5168\u90FD\u662F\u5766\u514B\uFF0C\u627F\u4F24\u80FD\u529B\u4E0D\u9AD8\u5F88\u591A\u4EBA\u5BF9\u8001\u5927\u6216\u8BB8\u6709\u4E9B\u8BEF\u4F1A\uFF0C\u800C\u4E14\u5927\u90E8\u5206\u961F\u4F0D\u90FD\u6709\u8F85\u52A9\uFF0C\u5F88\u591A\u65F6\u5019\u8001\u5927\u6253\u51FA\u6765\u7684\u6548\u679C\u5BB9\u6613\u88AB\u8986\u76D6\u3002\u5176\u5B9E\u6211\u4E5F\u4E00\u76F4\u5728\u7591\u60D1\uFF0C\u8001\u5927\u4F5C\u4E3A\u5766\u514B\u4E3A\u4EC0\u4E48\u90A3\u4E48\u591A\u4EBA\u559C\u6B22\u62FF\u6765\u6253\u4F24\u5BB3\uFF1F[", "source": "comment", "bvid": "BV1UcvQBjEYe", "like": 7, "author": "", "auth": 1 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u9EC4", "ctx": "\u8FD9\u8FB9\u5C0F\u9EC4\u8FD8\u5728\u72B9\u8C6B\u8981\u4E0D\u8981\u5F00\u5927\u51B2\u4E0A\u53BB", "source": "danmaku", "bvid": "BV114Ysz2ENh", "like": 0, "author": "\u65E5\u669D\u662F\u5C0F\u6677", "auth": 1.890979596989689 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u53EF\u95EE\u9898\u662F\u524D\u671F\u5C31\u4E00\u4E2A\u8001\u864E\u6709\u4F5C\u6218\u80FD\u529B\uFF0C\u8981\u4E0D\u662F\u949F\u610F\u8001\u5E08\u7206\u79CD\u8FD9\u628A\u6307\u5B9A\u6CA1", "source": "danmaku", "bvid": "BV1mzEkzhEAi", "like": 0, "author": "\u79CB\u7A7A\u5EFA\u5927\u575D", "auth": 1.8075350280688531 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u8FD9\u628A\u7EAF\u7EAF\u592A\u7406\u60F3\u5316\u4E86\uFF0C\u60F3\u8981\u8001\u864E\u7A33\u4F4F\u524D\u671F\u7ED9\u4E24\u8FB9\u8DEF\u5927\u6838\u62D6\u53D1\u80B2\u65F6\u95F4", "source": "danmaku", "bvid": "BV1mzEkzhEAi", "like": 0, "author": "\u79CB\u7A7A\u5EFA\u5927\u575D", "auth": 1.8075350280688531 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u5176\u5B9E\u6211\u611F\u89C9\u8FD9\u4E2A\u753B\u9762\u5176\u5B9E\u5C31\u662F\u8FD9\u628A\u94E0\u5E94\u8BE5\u4E2D\u671F\u5C31\u4E00\u76F4\u6709\u7684\uFF0C\u5BF9\u9762\u5C31\u662F\u6253\u4E0D\u52A8\u7684\uFF0C\u4F46\u662F\u524D\u671F\u5E72\u4E86", "source": "danmaku", "bvid": "BV1mzEkzhEAi", "like": 0, "author": "\u79CB\u7A7A\u5EFA\u5927\u575D", "auth": 1.8075350280688531 }, { "kind": "BP", "match": "ban", "hero": null, "ctx": "\u9996\u8F6Eban\u5973\u5A32\u662F\u4E3A\u4E86\u9632\u6B62DRG\u62FF\u5230\u53CC\u5927\u54EA\u5412\u52A0\u5973\u5A32\u7684\u65E0\u654C\u9635\u5BB9", "source": "danmaku", "bvid": "BV1mzEkzhEAi", "like": 0, "author": "\u79CB\u7A7A\u5EFA\u5927\u575D", "auth": 1.8075350280688531 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u8FD9\u628A\u524D\u671F\u5C31\u662Fdrg\u7684\u9635\u5BB9\u5F3A\u52BF\u671F\uFF0Cag\u9632\u5B88\u505A\u7684\u5F88\u4E0D\u9519\u4E86\uFF0C\u7136\u540E\u5341\u5206\u949F\u5230\u4E86\u81EA\u5BB6\u5F3A\u52BF\u671F\u5C31\u4E00\u6CE2\u6253\u56DE\u6765\u4E86", "source": "danmaku", "bvid": "BV1mzEkzhEAi", "like": 0, "author": "\u79CB\u7A7A\u5EFA\u5927\u575D", "auth": 1.8075350280688531 }, { "kind": "PowerCurve", "match": "\u5F3A\u52BF\u671F", "hero": null, "ctx": "\u8FD9\u628A\u524D\u671F\u5C31\u662Fdrg\u7684\u9635\u5BB9\u5F3A\u52BF\u671F\uFF0Cag\u9632\u5B88\u505A\u7684\u5F88\u4E0D\u9519\u4E86\uFF0C\u7136\u540E\u5341\u5206\u949F\u5230\u4E86\u81EA\u5BB6\u5F3A\u52BF\u671F\u5C31\u4E00\u6CE2\u6253\u56DE\u6765\u4E86", "source": "danmaku", "bvid": "BV1mzEkzhEAi", "like": 0, "author": "\u79CB\u7A7A\u5EFA\u5927\u575D", "auth": 1.8075350280688531 }, { "kind": "PowerCurve", "match": "\u5F3A\u52BF\u671F", "hero": null, "ctx": "\u8FD9\u628A\u524D\u671F\u5C31\u662Fdrg\u7684\u9635\u5BB9\u5F3A\u52BF\u671F\uFF0Cag\u9632\u5B88\u505A\u7684\u5F88\u4E0D\u9519\u4E86\uFF0C\u7136\u540E\u5341\u5206\u949F\u5230\u4E86\u81EA\u5BB6\u5F3A\u52BF\u671F\u5C31\u4E00\u6CE2\u6253\u56DE\u6765\u4E86", "source": "danmaku", "bvid": "BV1mzEkzhEAi", "like": 0, "author": "\u79CB\u7A7A\u5EFA\u5927\u575D", "auth": 1.8075350280688531 }, { "kind": "BP", "match": "\u9996b", "hero": null, "ctx": "\u9996ban\u5973\u5A32drg\u5C31\u4E0D\u6562\u5148\u62FF\u6735\u8389\u4E9A\u4E86", "source": "danmaku", "bvid": "BV1mzEkzhEAi", "like": 0, "author": "\u79CB\u7A7A\u5EFA\u5927\u575D", "auth": 1.8075350280688531 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u8001\u864E\u73B0\u5728\u5F3A\u5C31\u5F3A\u5728\u524D\u671F\u6709\u4F24\u5BB3\uFF0C\u80FD\u8DD1\u56FE\uFF0C\u8FD8\u80FD\u53CD\u91CE\u8FD8\u6709\u8EAB\u677F", "source": "danmaku", "bvid": "BV1mzEkzhEAi", "like": 0, "author": "\u79CB\u7A7A\u5EFA\u5927\u575D", "auth": 1.8075350280688531 }, { "kind": "BP", "match": "ban", "hero": null, "ctx": "\u5DC5\u5CF0\u8D5B\u522Bban\u955C\u548C\u8001\u864E\u7684\u542B\u91D1\u91CF\uFF0C\u4E0A\u628A\u955C\u592A\u618B\u5C48\u4E86", "source": "danmaku", "bvid": "BV1mzEkzhEAi", "like": 0, "author": "\u79CB\u7A7A\u5EFA\u5927\u575D", "auth": 1.8075350280688531 }, { "kind": "PowerCurve", "match": "\u5927\u540E\u671F", "hero": null, "ctx": "\u8F69\u67D3\u62E6\u4E09\u4E2A \u8FD9\u6CE2\u9664\u4E86\u5927\u540E\u671F\u516D\u795E\u88C5\u7684\u590F\u5E08\u5085\u6CA1\u6709\u54EA\u4E2A\u5BF9\u6297\u8DEF\u82F1\u96C4\u80FD\u505A\u5230\u4E86", "source": "danmaku", "bvid": "BV1mzEkzhEAi", "like": 0, "author": "\u79CB\u7A7A\u5EFA\u5927\u575D", "auth": 1.8075350280688531 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u552F\u4E00\u4E00\u628A\u7684\u524D\u671F\u4F18\u52BF", "source": "danmaku", "bvid": "BV1mzEkzhEAi", "like": 0, "author": "\u79CB\u7A7A\u5EFA\u5927\u575D", "auth": 1.8075350280688531 }, { "kind": "BP", "match": "ban", "hero": null, "ctx": "ban\u5973\u5A32\u662F\u6015\u5BF9\u9762\u5973\u5A32\u54EA\u5412\u6253\u7236\u5B50", "source": "danmaku", "bvid": "BV1mzEkzhEAi", "like": 0, "author": "\u79CB\u7A7A\u5EFA\u5927\u575D", "auth": 1.8075350280688531 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u867D\u71364:1\u4F46ag\u524D\u671F\u57FA\u672C\u90FD\u662F\u52A3\u52BF", "source": "danmaku", "bvid": "BV1mzEkzhEAi", "like": 0, "author": "\u79CB\u7A7A\u5EFA\u5927\u575D", "auth": 1.8075350280688531 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u72C2\u94C1\u524D\u671F\u4E0D\u80FD\u968F\u4FBF\u8138\u4E8C\u6280\u80FD", "source": "danmaku", "bvid": "BV1mzEkzhEAi", "like": 0, "author": "\u79CB\u7A7A\u5EFA\u5927\u575D", "auth": 1.8075350280688531 }, { "kind": "BP", "match": "ban", "hero": null, "ctx": "ban\u5973\u5A32\u65F6\u590F\u4FAF\u53C8\u6CA1\u51FA\uFF0C\u4F55\u51B5ban\u5973\u5A32\u662F\u70DF\u96FE\u5F39\uFF0C\u60F3\u8BA9\u5BF9\u9762\u89C9\u5F97\u81EA\u5DF1\u8981\u62FF\u7236\u5B50\uFF0C\u4E00\u62A2\u590F\u4FAF\u800C\u4E0D\u662F\u6735\u5229\u4E9A\u4E5F\u5370\u8BC1\u8FD9\u70B9", "source": "danmaku", "bvid": "BV1mzEkzhEAi", "like": 0, "author": "\u79CB\u7A7A\u5EFA\u5927\u575D", "auth": 1.8075350280688531 }, { "kind": "BP", "match": "ban", "hero": null, "ctx": "ban\u5973\u5A32\u65F6\u590F\u4FAF\u53C8\u6CA1\u51FA\uFF0C\u4F55\u51B5ban\u5973\u5A32\u662F\u70DF\u96FE\u5F39\uFF0C\u60F3\u8BA9\u5BF9\u9762\u89C9\u5F97\u81EA\u5DF1\u8981\u62FF\u7236\u5B50\uFF0C\u4E00\u62A2\u590F\u4FAF\u800C\u4E0D\u662F\u6735\u5229\u4E9A\u4E5F\u5370\u8BC1\u8FD9\u70B9", "source": "danmaku", "bvid": "BV1mzEkzhEAi", "like": 0, "author": "\u79CB\u7A7A\u5EFA\u5927\u575D", "auth": 1.8075350280688531 }, { "kind": "BP", "match": "ban", "hero": null, "ctx": "\u5148ban\u7684\u5973\u5A32\uFF0C\u795E\u4EBA", "source": "danmaku", "bvid": "BV1mzEkzhEAi", "like": 0, "author": "\u79CB\u7A7A\u5EFA\u5927\u575D", "auth": 1.8075350280688531 }, { "kind": "BP", "match": "ban", "hero": null, "ctx": "\u4E3B\u8981\u662F\u53CC\u8FB9\u6838\u642C\u4E0D\u5B8C\u4E86\u9009\u62E9ban\u4E2A\u9A6C\u8D85\u4FDD\u6556\u9690\u73AF\u5883\uFF0C\u4F46\u662F\u6556\u9690\u955C\u5176\u5B9E\u4E0D\u597D\u6253\u5927\u8089", "source": "danmaku", "bvid": "BV1mzEkzhEAi", "like": 0, "author": "\u79CB\u7A7A\u5EFA\u5927\u575D", "auth": 1.8075350280688531 }, { "kind": "BP", "match": "ban", "hero": null, "ctx": "AG\u771F\u6B63bp\u4E0D\u592A\u884C\u662F\u7B2C\u4E09\u628A\u4F46\u662F\u738B\u8005\u8363\u8000\u957F\u624B\u5C04\u53EA\u6709\u5B88\u7EA6\u548C\u4F3D\u7F57\u4E86\uFF0C\u5B88\u7EA6\u6211\u8BB0\u5F97ban\u4E86\u8FD8", "source": "danmaku", "bvid": "BV1mzEkzhEAi", "like": 0, "author": "\u79CB\u7A7A\u5EFA\u5927\u575D", "auth": 1.8075350280688531 }, { "kind": "HighElo", "match": "\u804C\u4E1A", "hero": "\u5C0F\u9EC4", "ctx": "\u8D85\u5E9F\u7ADE\u6280\u573A\uFF01\u6BCF\u4E2A\u804C\u4E1A\u53EA\u80FD\u4F7F\u7528\u6700\u5F31\u7684\u6280\u80FD\uFF01\u6CA1\u60F3\u5230\u5C0F\u9EC4\u7ADF\u6210\u5927\u8FD0\u2026\u2026\u2026\u2026", "source": "title", "bvid": "BV1HyU8ByEZF", "like": 0, "author": "\u6572\u9C7C\u9762", "auth": 1.662757831681574 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u592A\u5976", "ctx": "\u79D2\u4F24\u5F88\u5403\u529B\uFF0C\u4F46\u592A\u5976\u5C31\u80DC\u5728\u4ED6\u7684\u62C9\u626F\u63A7\u5236\uFF0C\u9762\u5BF9\u8FD1\u6218\u89D2\u8272\uFF0C\u57FA\u672C\u4E0A\u90FD\u80FD\u514B\u5236\uFF0C\u6253\u6CD5\u5E08\u53EA\u8981\u4E0D\u662F\u4E00\u70AE\u5927\u62DB1000\u5F80\u4E0A\u7684\u5C0F\u84DD\u4ED3\u9F20\uFF0C\u592A\u5976\u90FD\u6709\u516B\u6210\u80DC\u7387\uFF0C\u6253\u5C04\u624B\u66F4\u4E0D\u8981\u8BF4\uFF0C\u53EA\u8981\u4E0D\u662F\u51B3\u8D5B\u5708\u6CA1\u5899\uFF0C\u8D34\u5899\u6D88\u8017\u90FD\u5F88\u5927\u6982\u7387\u80FD\u8D62\uFF0C\u51B5\u4E14\u6B63\u5E38\u5BF9\u5C40\u91CC\u9AD8\u79D2\u4F24\u7684\u771F\u4E0D\u591A\uFF0C\u6B63\u5E38\u73A9\u592A\u5976\uFF0C\u8840\u91CF\u90FD\u662F1200\u5F80\u4E0A\uFF0C\u662F\u4E0D", "source": "comment", "bvid": "BV1nHZhYGEfL", "like": 3, "author": "", "auth": 1 }, { "kind": "Majority", "match": "\u5927\u90E8\u5206", "hero": "\u5C0F\u84DD", "ctx": "\u6781\u5149\u611F\u89C9\u4F4E\u4E86\uFF0C\u81F3\u5C11\u4E5F\u662FT0.5\uFF0C\u8DF3\u6B65\u6781\u5149\u53EF\u4EE5\u514B\u5927\u90E8\u5206\u8FD1\u6218\uFF0C\u5C0F\u84DD\u7684\u6FC0\u5149\u675F\u4E5F\u53EF\u4EE5\u6839\u636E\u52A8\u4F5C\u524D\u6447\u9884\u5224\uFF0C\u72C2\u70ED\u6781\u5149\u53EF\u4EE5\u7EAF\u6253\u6CD5\u4F24\uFF0C\u5BF9\u4E8E\u7262\u5927\u51B2\u950B\u53EF\u4EE5\u5927\u62DB\u51BB\u7ED3\u76F4\u63A5\u6253\u65AD\uFF0C\u6CA1\u7F29\u5708\u7528\u5927\u62DB\u4E5F\u53EF\u4EE5\u62C9\u5F00\u8DDD\u79BB\u56DE\u8840\u6216\u8005\u7EAF\u653E\u677E\uFF0C\u7F29\u5708\u4E86\u53EF\u4EE5\u628A\u5BF9\u9762\u51BB\u5728\u5708\u5916\u5403\u6BD2\u4F24\uFF0C\u53EF\u4EE5\u8BF4\u662F\u5BF9\u840C\u65B0\u5F88\u53CB\u597D\u800C", "source": "comment", "bvid": "BV1seW5zfEBD", "like": 3, "author": "", "auth": 1 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u52B3\u5927", "ctx": "\u867D\u7136\u4E3B\u64AD\u8BF4\u52B3\u5927\u5F88\u5F31\uFF0C\u4F46\u6211\u8FD8\u662F\u4F1A\u73A9\u4ECE\u7ADE\u6280\u573A\u521A\u51FA\u5C31\u5F00\u59CB\u73A9\u7684\u52B3\u5927", "source": "comment", "bvid": "BV1sqVDzTEJ6", "like": 3, "author": "", "auth": 1 }, { "kind": "Majority", "match": "\u57FA\u672C\u90FD", "hero": "\u5C0F\u7EFF", "ctx": "3\u4E2A\u8D5B\u5B63\u7684\u8D85\u71C3\u5DC5\u5CF0\u699C\u524D\u767E\u544A\u8BC9\u4F60\uFF0C\u9976\u820C\u60F3\u8981\u6253\u591A\u4E2A\u5766\u514B\u9664\u975E\u6709\u7A7F\u900F+\u66B4\u51FB\uFF0C\u53C8\u6216\u8005\u662F\u6709\u7206\u70B8\u4F20\u64AD\uFF0C\u4F46\u662F\u73B0\u5728\u5766\u514B\u57FA\u672C\u90FD\u914D\u4E2A\u5C0F\u7EFF\uFF0C\u6240\u4EE5\u9976\u820C\u5BF9\u5766\u514B\u7684\u5A01\u80C1\u538B\u6839\u6CA1\u90A3\u4E48\u591A[\u7B11\u54ED]", "source": "comment", "bvid": "BV1sqVDzTEJ6", "like": 3, "author": "", "auth": 1 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u73B0\u5728\u9E21\u5757\u59B9\u6709\u4E2Abug\uFF0C\u5C31\u662F\u539F\u672C\u7684\u524D\u671F\u65E0\u654C\u52A0\u4E00\u7EA7\u521A\u597D\u53EF\u4EE5\u628A\u521A\u6BC5\u7684\u4E00\u7EA7buff\u7ED9\u5403\u6389\uFF0C\u6709\u65F6\u5019\u539F\u672C\u662F\u4E00\u5F20\u5F69\u5361\u4F46\u662F\u6211\u5374\u6CA1\u6709\u4E86@\u50F5\u5C38\u6559\u6388-[\u5472\u7259][\u5472\u7259]", "source": "comment", "bvid": "BV1uJ2GYrESa", "like": 3, "author": "", "auth": 1 }, { "kind": "HighElo", "match": "\u804C\u4E1A", "hero": "\u592A\u5976", "ctx": "\u75AF\u72C2\u8D85\u71C3\u653B\u7565\u4E4B\u6211\u592A\u5976\u770B\u5B8C\u6253\u804C\u4E1A\u53BB\u4E86\uFF1F", "source": "title", "bvid": "BV1YCXgBEE45", "like": 0, "author": "\u5C0F\u83DC\u86CB\u8FBE\u8FBE", "auth": 1.4983105537896004 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u5C0F\u9ED1", "ctx": "\u5C0F\u9ED1\u6700\u65B0\u79D1\u7814\u6210\u679C \uFF0C\u65AD\u5175\u6D41: \u51FA\u88C5: \u4E00\u4E2A\u6697\u9ED1\u6212\u6307 \u4E00\u4E2A\u62A4\u58F3 \uFF0C\u51D1\u8DB340%\u51B7\u5374 \u8FD9\u8FB9\u63A8\u8350\u4E2D\u671F\u53BB\u65AD\uFF0C(\u524D\u671F\u5BB9\u6613\u8BA9\u961F\u53CB\u7B49\u7EA7\u5347\u4E0D\u4E0A\u53BB )\u643A\u5E26\u8DF3\u6B65\u53BB\u5BF9\u9762\u8349\u8E72\u7740 (\u522B\u4E00\u5854\u6CA1\u6389\u5C31\u53BB \uFF0C\u9664\u975E\u662F\u7279\u522B\u52A3\u52BF\u6240\u9700) \u53EA\u9700\u8981\u5728\u5BF9\u9762\u4E00\u76F4\u6309\u9690\u8EAB\u5C31\u884C\u4E86 \uFF0C\u6709\u4E2Abug \uFF0C\u9690\u8EAB\u5C0F\u5175\u4E0D\u52A8\uFF0C\u4ECE\u800C\u5B9E", "source": "comment", "bvid": "BV1uJ2GYrESa", "like": 2, "author": "", "auth": 1 }, { "kind": "BP", "match": "ban\u4F4D", "hero": "\u9ED1\u62F3", "ctx": "ban\u4F4D\u8D85\u71C3\u9ED1\u62F3\u524A\u5F31\u73AB\u7470\u52A0\u5F3A", "source": "title", "bvid": "BV1F8n66qEmU", "like": 0, "author": "\u662F\u5BB3\u718A", "auth": 1.35794818039829 }, { "kind": "BP", "match": "\u7981\u7528", "hero": null, "ctx": "\u86CB\u4ED4\u6D3E\u5BF9\u8D85\u71C3\u7ADE\u6280\u573A\uFF1A\u8D85\u71C3\u5C45\u7136\u6709\u7981\u7528\u82F1\u96C4\u6A21\u5F0F\uFF0C\u4EE5\u540E\u73A9\u8D85\u71C3\u518D\u4E5F\u4E0D\u70E7\u5FC3", "source": "title", "bvid": "BV1wZ1izuEYn", "like": 0, "author": "\u5409\u5409\u56FD\u738B\u5B34\u653F", "auth": 1.3360993400850856 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u5C0F\u7EA2", "ctx": "\u5C0F\u7EA2\u548CJK\u59B9\u524D\u671F\u65E0\u654C\u7684\u4EE3\u4EF7\u662F\u540E\u671F\u5E9F\u7269", "source": "comment", "bvid": "BV1qbJazHE3V", "like": 1, "author": "", "auth": 1 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u9ED1\u62F3", "ctx": "\u4E3B\u64AD\u4E3B\u64AD\uFF0C\u5438\u6211\u70B9\u574F\u8FD0\u6C14\uFF0C\u6211\u8981\u62BD\u9ED1\u62F3\u624B\u6301\u7269\uFF0C\u4F46\u53EA\u6709\u4E00\u4E2A\u8BB8\u613F\u5E01", "source": "comment", "bvid": "BV1seW5zfEBD", "like": 1, "author": "", "auth": 1 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u9ED1\u62F3", "ctx": "\u4E3B\u64AD\u4E3B\u64AD\uFF0C\u5438\u6211\u70B9\u574F\u8FD0\u6C14\uFF0C\u6211\u8981\u62BD\u9ED1\u62F3\u624B\u6301\u7269\uFF0C\u4F46\u53EA\u6709\u4E00\u4E2A\u8BB8\u613F\u5E01", "source": "comment", "bvid": "BV1seW5zfEBD", "like": 1, "author": "", "auth": 1 }, { "kind": "BP", "match": "ban", "hero": null, "ctx": "\u6893\u795E\u7ED9on\u51A0\u519B\u76AE\u80A4\u6295\u7968\uFF0C\u600E\u4E48\u8FD9\u4E48\u591A\u4EBA\u9009\u59AE\u853B\uFF01lulu\u592A\u6DF7\u4E86\u6CA1\u7528\uFF1F\u770B\u4F60\u4E91\u2601\u7684\u5427\uFF0C\u4EBA\u5BB6\u628Aban\uFF01", "source": "title", "bvid": "BV1NGs46jEVP", "like": 0, "author": "\u7EDD\u7EDD\u6893\u5440", "auth": 1.08278537031645 }, { "kind": "BP", "match": "ban\u4F4D", "hero": null, "ctx": "\u672A\u6765\u7248\u672C\u65B0\u673A\u5236\uFF1Fban\u4F4D\u9996\u6B21\u4EAE\u76F8\uFF0C\u4EC5\u9650\u672C\u6B21\u8D5B\u4E8B\u53EF\u7528\u203C\uFE0F", "source": "title", "bvid": "BV1bzbQ6zERk", "like": 0, "author": "\u6C34\u57F9\u914D\u6C34\u4F69", "auth": 1.0606978403536116 }, { "kind": "HighElo", "match": "\u56FD\u670D", "hero": "\u5C0F\u9ED1", "ctx": "\u56FD\u670D91\uFF0C\u65B0\u7248\u5C0F\u9ED1\u98DE\u7BB1\u7EC6\u8282\u6559\u5B66", "source": "title", "bvid": "BV1sb4L6XEdo", "like": 0, "author": "\u5514\u54B3\u54EA\u567B", "auth": 1.0345121479778054 }, { "kind": "Majority", "match": "\u6807\u914D", "hero": "\u9976\u820C", "ctx": "\u8D85\u6807\u914D\u961F\uFF1A\u5B81\u9976\u820C", "source": "title", "bvid": "BV1jtMy63EMr", "like": 0, "author": "\u5CB3\u7FBD\u7531\u51CF\u8389", "auth": 1.0116592386489207 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u4F46\u5C0F\u5170\u524D\u671F\u6253\u4E0D\u8D77\u6765\uFF0C\u6839\u672C\u6CA1\u6709\u540E\u671F\u4E86\uFF0C\u9664\u975E\u961F\u53CB\u5F88\u725B\u903C", "source": "danmaku", "bvid": "BV14HZNYjER8", "like": 0, "author": "", "auth": 1 }, { "kind": "Majority", "match": "\u57FA\u672C\u90FD", "hero": "\u5C0F\u7C89", "ctx": "\u73B0\u5728\u5C0F\u7C89\u540E\u671F\u57FA\u672C\u90FD\u88AB\u56F4\u6BB4", "source": "danmaku", "bvid": "BV14HZNYjER8", "like": 0, "author": "", "auth": 1 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u5C0F\u9ED1", "ctx": "\u8FD8\u8BB0\u5F97\u6709\u4E00\u6B21\u6211\u73A9\u5C0F\u9ED1\uFF0C\u7B2C\u4E00\u6B21\u5C31\u5237\u98D8\u5FFD\u4E0D\u5B9A\u4E86", "source": "danmaku", "bvid": "BV14HZNYjER8", "like": 0, "author": "", "auth": 1 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u5C0F\u84DD", "ctx": "\u6211\u8BB0\u5F97\u6709\u6B21\u73A9\u5C0F\u84DD\u7684\u65F6\u5019\u4E00\u70AE\u66B4\u51FB\u4E861766", "source": "danmaku", "bvid": "BV14HZNYjER8", "like": 0, "author": "", "auth": 1 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u767D\u67F3\u4ED9", "ctx": "\u521A\u5F00\u59CB\uFF1A\u54CE\u5440\uFF0C\u8FD9\u7834\u6CE5\u9CC5\u4EC0\u4E48\u65F6\u5019\u80FD\u88AB\u524A\u5F31\uFF1F    \u73B0\u5728\uFF1A\u4F60\u8FD8\u8BB0\u5F97\u6709\u4E00\u4E2A\u6D0B\u6D0B\u767D\u67F3\u4ED9\u5417\uFF1F\u54E6\uFF0C\u90A3\u4E2A\u4E0D\u662F\u6CE5\u9CC5\u5417\uFF1F\u539F\u6765\u4F60\u8FD8\u8BB0\u5F97\u5440\uFF0C\u54C8\u54C8\uFF0C\u5B83\u90FD\u706D\u7EDD\u4E86", "source": "danmaku", "bvid": "BV1UcvQBjEYe", "like": 0, "author": "", "auth": 1 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u767D\u67F3\u4ED9", "ctx": "\u521A\u5F00\u59CB\uFF1A\u54CE\u5440\uFF0C\u8FD9\u7834\u6CE5\u9CC5\u4EC0\u4E48\u65F6\u5019\u80FD\u88AB\u524A\u5F31\uFF1F    \u73B0\u5728\uFF1A\u4F60\u8FD8\u8BB0\u5F97\u6709\u4E00\u4E2A\u6D0B\u6D0B\u767D\u67F3\u4ED9\u5417\uFF1F\u54E6\uFF0C\u90A3\u4E2A\u4E0D\u662F\u6CE5\u9CC5\u5417\uFF1F\u539F\u6765\u4F60\u8FD8\u8BB0\u5F97\u5440\uFF0C\u54C8\u54C8\uFF0C\u5B83\u90FD\u706D\u7EDD\u4E86", "source": "danmaku", "bvid": "BV1UcvQBjEYe", "like": 0, "author": "", "auth": 1 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u592A\u5976", "ctx": "\u592A\u5976\u540E\u671F\u4F24\u5BB3\u86EE\u9AD8/\u524D\u671F\u5C31\u5F97\u9760\u961F\u53CB", "source": "danmaku", "bvid": "BV1UcvQBjEYe", "like": 0, "author": "", "auth": 1 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u7AF9\u6708", "ctx": "\u7AF9\u6708\u4E8C\u6280\u80FD\u53EF\u4EE5\u6309\u4F4F\u5F80\u5DE6\u53F3\u62D6\uFF0C\u4F46\u662F\u4E0D\u8981\u677E\uFF0C\u770B\u89C1\u5C0F\u84DD\u653E\u4E8C\u6280\u80FD\u524D\u6447\u540E\u518D\u677E\uFF0C\u662F\u5927\u6982\u7387\u80FD\u8EB2\u6389\u7684\u3002", "source": "danmaku", "bvid": "BV1UcvQBjEYe", "like": 0, "author": "", "auth": 1 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u9ED1\u62F3\u74E6\u683C\u7EB3", "ctx": "\u8FD8\u8BB0\u5F97\u8981\u8F9E\u90A3\u5E74\u8BF4\u7684\u9976\u820C\u6700\u4F73\u914D\u5BF9\u5417\uFF1F\u5168\u90FD\u5728t\u96F6\u91CC\u8FD8\u6709\u4E00\u4E2A\u65B0\u4E0A\u7684\u9ED1\u62F3\u74E6\u683C\u7EB3", "source": "danmaku", "bvid": "BV1UcvQBjEYe", "like": 0, "author": "", "auth": 1 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u5C5E\u4E8E\u524D\u671F\u6709\u7528\uFF0C\u540E\u671F\u53EA\u6709\u94A9\u5B50\u6709\u7528\u7684\u89D2\u8272", "source": "danmaku", "bvid": "BV1UcvQBjEYe", "like": 0, "author": "", "auth": 1 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u5C0F\u84DD", "ctx": "\u5C0F\u84DD\u524D\u671F\u8C01\u90FD\u53EF\u4EE5\u6253\u4E00\u4E0B ", "source": "danmaku", "bvid": "BV1UcvQBjEYe", "like": 0, "author": "", "auth": 1 }, { "kind": "HighElo", "match": "\u56FD\u670D", "hero": "\u9B54\u9B3C\u86CB", "ctx": "\u76EE\u524D\u4E5F\u5C31\u4E00\u4E2A\u56FD\u670D\u548C\u55E8\u74DC\u73A9\u9B54\u9B3C\u86CB\u4F53\u578B\u7684", "source": "danmaku", "bvid": "BV1UcvQBjEYe", "like": 0, "author": "", "auth": 1 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u7EAF\u8089\u52A0\u80FD\u91CF\u8F6C\u6362\u5668\uFF0C\u4F24\u5BB3\u4E0E\u8840\u91CF\u6839\u672C\u4E0D\u7F3A\uFF0C\u540E\u671F\u968F\u4FBF\u7A7F\u3002\u524D\u671F\u9760\u5361\u3002", "source": "danmaku", "bvid": "BV1UcvQBjEYe", "like": 0, "author": "", "auth": 1 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u5C0F\u9ED1", "ctx": "\u4F46\u662F\u6211\u600E\u4E48\u8BB0\u5F97\u5168\u6E38\u620F\u5C31\u4E24\u4E2A\u4E0D\u53EF\u9009\u4E2D\uFF08\u5C0F\u9ED1\u9690\u8EAB\u548C\u73AB\u7470\u5927\u62DB\uFF0C\u5C0F\u7EA2\u5927\u62DB\u671F\u95F4\u53EF\u4EE5\u88AB\u9501\u7684\u4E0D\u7B97\u3002\uFF09", "source": "danmaku", "bvid": "BV1UcvQBjEYe", "like": 0, "author": "", "auth": 1 }, { "kind": "HighElo", "match": "\u804C\u4E1A", "hero": "\u50F5\u5C38\u535A\u58EB", "ctx": "\u4E3B\u8981\u662F\u50F5\u5C38\u535A\u58EB\uFF0C\u5982\u679C\u4E0A\u53CC\u6297\u6548\u679C\u4E5F\u89C1\u8FC7\uFF0C\u5F53\u65F6\u804C\u4E1A\u53D8\u6210T0\u4E86\uFF0C\u9876\u7740200\u7684\u53CC\u6297\u76F4\u63A5\u51B2\u540E\u6392\u4E86", "source": "danmaku", "bvid": "BV1UcvQBjEYe", "like": 0, "author": "", "auth": 1 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u524D\u671F\u5F7B\u5E95\u6CA1\u7528\uFF0C\u540E\u671F\u57FA\u672C\u65E0\u654C", "source": "danmaku", "bvid": "BV1UcvQBjEYe", "like": 0, "author": "", "auth": 1 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u5931\u5FC3\u718A", "ctx": "\u4F46\u662F\u5931\u5FC3\u718A\u5E26\u5E72\u6270\u524D\u671F\u52FE\u4F4F\u8106\u76AE\u4E8C\u6280\u80FD\u6253\u6EE1\u80FD\u79D2\u7684", "source": "danmaku", "bvid": "BV1UcvQBjEYe", "like": 0, "author": "", "auth": 1 }, { "kind": "Directive", "match": "\u4F18\u5148", "hero": "\u5C0F\u7EA2", "ctx": "\u6280\u80FD\u4F18\u5148\u7EA7\u9AD8\u4E8E\u5C0F\u7EA2\u51FA\u51B7\u5374\u65E0\u654C", "source": "danmaku", "bvid": "BV1UcvQBjEYe", "like": 0, "author": "", "auth": 1 }, { "kind": "HighElo", "match": "\u56FD\u670D", "hero": "\u9B54\u9B3C\u86CB", "ctx": "\u6211\u4EEC\u9B54\u9B3C\u86CB\u56FD\u670D\u73A9\u5BB6\u4E0D\u8BF4\u8BDD\u771F\u5F53\u6211\u4EEC\u662F\u54D1\u5DF4\u5417", "source": "danmaku", "bvid": "BV1UcvQBjEYe", "like": 0, "author": "", "auth": 1 }, { "kind": "HighElo", "match": "\u56FD\u670D", "hero": "\u5C0F\u7EFF", "ctx": "\u6211\u662F\u56FD\u670D\u5C0F\u7EFF", "source": "danmaku", "bvid": "BV1nHZhYGEfL", "like": 0, "author": "", "auth": 1 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u5B81\u7EA2\u591C", "ctx": "\u5B81\u7EA2\u591C:\u6211\u8BB0\u5F97\u6211\u597D\u50CF\u662F\u4E2A\u523A\u5BA2", "source": "danmaku", "bvid": "BV1qbJazHE3V", "like": 0, "author": "", "auth": 1 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u5982\u679C\u662F\u524D\u671F3000\u8840\u7684\u5766\u514B\u5462\uFF1F", "source": "danmaku", "bvid": "BV1qbJazHE3V", "like": 0, "author": "", "auth": 1 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u4ED3\u9F20\u524D\u671F\u4F24\u5BB3\u4F4E\u540E\u671F\u5237\u4E0D\u5230\u5F69\u5361\u5C31\u5F97\u5750\u7262\u4E86", "source": "danmaku", "bvid": "BV1qbJazHE3V", "like": 0, "author": "", "auth": 1 }, { "kind": "Directive", "match": "\u4F18\u5148", "hero": "\u8001\u5927", "ctx": "\u8001\u5927\u7684\u4E8C\u6280\u80FD\u6280\u80FD\u4F18\u5148\u7EA7\u7279\u522B\u9AD8\uFF0C\u4E2A\u4EBA\u8BA4\u4E3A\u8FD8\u662F\u633A\u5F3A\u7684", "source": "danmaku", "bvid": "BV1qbJazHE3V", "like": 0, "author": "", "auth": 1 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u5C0F\u84DD", "ctx": "\u600E\u4E48\u8BF4\u5462\uFF0C\u86CB\u4ED4\u65BD\u6CD5\u6700\u8FDC\u7684\u5E94\u8BE5\u5C31\u662F\u5C0F\u84DD\u4E86\uFF08\u5E94\u8BE5\u662F\u8BB0\u5F97\u4E0D\u9519\u7684\u8BDD\uFF09", "source": "danmaku", "bvid": "BV1qbJazHE3V", "like": 0, "author": "", "auth": 1 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u5982\u679C\u961F\u53CB\u524D\u671F\u597D\u5361\u7684\u8BDD\uFF0C\u5176\u5B9E\u53EF\u4EE5\u51FA\u6467\u67AF\u62C9\u673D\u3002", "source": "danmaku", "bvid": "BV1qbJazHE3V", "like": 0, "author": "", "auth": 1 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u8F70\u70B8\u673A\u524D\u671F\u4E0D\u884C", "source": "danmaku", "bvid": "BV1qbJazHE3V", "like": 0, "author": "", "auth": 1 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u9B54\u9B3C\u86CB", "ctx": "\u6211\u8BB0\u5F97\u6709\u4E00\u6B21\uFF0C\u4E0D\u4E45\u524D\u6211\u73A9\u86CB\u5C0F\u84DD\u9009\u5230\u4E86\u53CC\u91CD\u6CE2\u6CE2\u9009\u5230\u4E86\u4E00\u5806\u597D\u5361\u5BF9\u9762\u5F88\u591A\u683C\u8840\u7684\u9B54\u9B3C\u86CB\u6211\u4E09\u70AE\u5C31\u6253\u6B7B\u4E86\u3002", "source": "danmaku", "bvid": "BV1qbJazHE3V", "like": 0, "author": "", "auth": 1 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u6211\u4E00\u5F00\u59CB\u5C31\u4E00\u76F4\u62FF\u6781\u5149\u4E0A\u5206\uFF0C\u524D\u671F\u624B\u611F\u8FD8\u662F\u975E\u5E38\u68D2\u3002", "source": "danmaku", "bvid": "BV1qbJazHE3V", "like": 0, "author": "", "auth": 1 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u5C0F\u7C89", "ctx": "\u524D\u671F\u5F3A\uFF0C\u540E\u671F\u53EF\u4EE5\u5F00\u6446\u4E86\uFF0C\u8FFD\u4E2A\u5C0F\u7C89\u8FFD\u7740\u8FFD\u7740\u5C31\u6B7B\u4E86", "source": "danmaku", "bvid": "BV1qbJazHE3V", "like": 0, "author": "", "auth": 1 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u4E0A\u9762\u7684\u524D\u671F\u5B98\u65B9\u51FAbug\u6539\u6210\u4E86\u6218\u58EB", "source": "danmaku", "bvid": "BV1qbJazHE3V", "like": 0, "author": "", "auth": 1 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u8D34\u8138\u6CE1\u6CE1\u518D\u52A0\u5E72\u6270\u524D\u671F\u662F\u53EF\u4EE5\u79D2\u7684", "source": "danmaku", "bvid": "BV1qbJazHE3V", "like": 0, "author": "", "auth": 1 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u9ED1", "ctx": "\u8DF3\u6B65\u5C0F\u9ED1:\u4E0D\u8981\u5C0F\u77A7\u6211\u4EEC\u7684\u7F81\u7ECA \uFF01", "source": "danmaku", "bvid": "BV1seW5zfEBD", "like": 0, "author": "", "auth": 1 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u6CA1\u5173\u7CFB\uFF0C\u6211\u961F\u53CB\u90FD\u524D\u671F\u65E0\u654C\u3002", "source": "danmaku", "bvid": "BV1seW5zfEBD", "like": 0, "author": "", "auth": 1 }, { "kind": "Majority", "match": "\u5F88\u591A\u4EBA", "hero": "\u73AB\u7470\u9A91\u58EB", "ctx": "\u4F60\u5728\u73AB\u7470\u65D7\u4E0A\u6302\u4E2A\u5C0F\u7389\uFF0C\u73AB\u7470\u9A91\u58EB\u540E\u671F\u53EF\u4EE5\u79D2\u4EBA\u3002\u90A3\u7FA4\u5BB6\u4F19\u627E\u961F\u53CB\u5206\u62C5\u4F24\u5BB3\u5C0F\u7389\u5927\u62DB\u53C8\u53EF\u4EE5\u5927\u5230\u5F88\u591A\u4EBA", "source": "danmaku", "bvid": "BV1seW5zfEBD", "like": 0, "author": "", "auth": 1 }, { "kind": "BP", "match": "\u9996\u9009", "hero": "\u8001\u5927", "ctx": "\u5305\u8001\u5927\u7684\u8001\u5927\u5C31\u662F\u6211\u7B2C\u4E00\u4EFB\u9996\u9009\u5766\u514B", "source": "danmaku", "bvid": "BV1sqVDzTEJ6", "like": 0, "author": "", "auth": 1 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u9976\u820C", "ctx": "\u9976\u820CT4?\u524D\u671F\u96F7\u7F5A\uFF0C\u518D\u63A5\u4E2A2\u6280\u80FD\uFF0C\u518D\u63A5\u5927\u62DB\uFF0C\u8C01\u625B\u7684\u4F4F?", "source": "danmaku", "bvid": "BV1sqVDzTEJ6", "like": 0, "author": "", "auth": 1 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u5C0F\u7EA2", "ctx": "\u6211\u8FD8\u6CA1\u6709\u88AB\u8F66\u649E\u7684\u65F6\u5019\uFF0C\u6211\u975E\u5E38\u559C\u6B22\u73A9\u5C0F\u7EA2\uFF0C\u4E0D\u8FC7\u6211\u73A9\u7684\u65F6\u5019\u5FC5\u987B\u5230\u540E\u671F\u624D\u884C\uFF0C\u524D\u671F\u554A\u5176\u4ED6\u4EBA\u554A\uFF0C\u6211\u73A9\u5176\u4ED6\u82F1\u96C4\u7684\u65F6\u5019\u554A\uFF0C\u5C0F\u5BF9\u9762\u5C0F\u7EA2\u6211\u786C\u662F\u6253\u4E0D\u6B7B\uFF0C\u6211\u73A9\u7684\u65F6\u5019\u554A\u554A\u5F31\u7684\u4E00\u6279\u3002", "source": "danmaku", "bvid": "BV1sqVDzTEJ6", "like": 0, "author": "", "auth": 1 }, { "kind": "Directive", "match": "\u4E0D\u8981", "hero": "\u5C0F\u7EA2", "ctx": "\u5C0F\u7EA2\uFF1A\u4E0D\u8981\u72D7\u53EB", "source": "danmaku", "bvid": "BV1sqVDzTEJ6", "like": 0, "author": "", "auth": 1 }, { "kind": "HighElo", "match": "\u56FD\u670D", "hero": "\u5931\u5FC3\u718A", "ctx": "\u6211\u662F\u56FD\u670D\u5931\u5FC3\u718A", "source": "danmaku", "bvid": "BV1uJ2GYrESa", "like": 0, "author": "", "auth": 1 }, { "kind": "HighElo", "match": "\u56FD\u670D", "hero": "\u5C0F\u84DD", "ctx": "\u4E00\u5C4030\u591A\u4E2A\u4EBA\u5934\u7684\u56FD\u670D\u5C0F\u84DD\u7533\u8BF7\u51FA\u6218", "source": "danmaku", "bvid": "BV1uJ2GYrESa", "like": 0, "author": "", "auth": 1 }, { "kind": "HighElo", "match": "\u56FD\u670D", "hero": "\u9976\u820C", "ctx": "\u6211\u662F\u56FD\u670D\u9976\u820C", "source": "danmaku", "bvid": "BV1uJ2GYrESa", "like": 0, "author": "", "auth": 1 }, { "kind": "HighElo", "match": "\u56FD\u670D", "hero": "\u5C0F\u7C89", "ctx": "\u6211\u56FD\u670D\u5C0F\u7C89\u597D\u5427", "source": "danmaku", "bvid": "BV1uJ2GYrESa", "like": 0, "author": "", "auth": 1 }, { "kind": "Directive", "match": "\u8BB0\u5F97", "hero": "\u9976\u820C", "ctx": "\u8C01\u8FD8\u8BB0\u5F97\u4EE5\u524D\u7684\u9976\u820C\uFF1F\u90A3\u65F6\u5019\u5927\u5BB6\u90FD\u4E0D\u8EB2\u6280\u80FD\u3002\u66F4\u522B\u8BF4\u9976\u820C\u90A3\u65F6\u5019\u7684\u97F3\u7B26\u8FD8\u5F88\u591A\u3002\u6562\u8D34\u8138\u77AC\u95F4\u5C31\u6CA1", "source": "danmaku", "bvid": "BV1uJ2GYrESa", "like": 0, "author": "", "auth": 1 }, { "kind": "Majority", "match": "\u5927\u5BB6\u90FD", "hero": "\u9976\u820C", "ctx": "\u8C01\u8FD8\u8BB0\u5F97\u4EE5\u524D\u7684\u9976\u820C\uFF1F\u90A3\u65F6\u5019\u5927\u5BB6\u90FD\u4E0D\u8EB2\u6280\u80FD\u3002\u66F4\u522B\u8BF4\u9976\u820C\u90A3\u65F6\u5019\u7684\u97F3\u7B26\u8FD8\u5F88\u591A\u3002\u6562\u8D34\u8138\u77AC\u95F4\u5C31\u6CA1", "source": "danmaku", "bvid": "BV1uJ2GYrESa", "like": 0, "author": "", "auth": 1 }, { "kind": "HighElo", "match": "\u4E3B\u64AD", "hero": "\u5C0F\u9ED1", "ctx": "\u5728\u4E3B\u64AD\u4F60\u7684\u773C\u91CC\u611F\u89C9\u5C0F\u9ED1\u662FT1\uFF0C\u4F46\u662F\u5728\u6211\u597D\u53CB\u7684\u773C\u91CC\uFF0C\u90A3\u4ED6\u7EDD\u5BF9\u662FT0", "source": "danmaku", "bvid": "BV1uJ2GYrESa", "like": 0, "author": "", "auth": 1 }, { "kind": "HighElo", "match": "\u56FD\u670D", "hero": "\u86CB\u5C0F\u84DD", "ctx": "\u5982\u679C\u662F\u56FD\u670D\u5C0F\u9ED1\u7684\u8BDD\uFF0C\u86CB\u5C0F\u84DD\u8FD8\u53EF\u80FD\u6253\u4E0D\u8FC7", "source": "danmaku", "bvid": "BV1uJ2GYrESa", "like": 0, "author": "", "auth": 1 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u7EC6\u8282\u53EA\u6709\u524D\u671F\u54C8", "source": "danmaku", "bvid": "BV1uJ2GYrESa", "like": 0, "author": "", "auth": 1 }, { "kind": "HighElo", "match": "\u56FD\u670D", "hero": "\u5C0F\u84DD", "ctx": "\u6211\u56FD\u670D\u5C0F\u84DD", "source": "danmaku", "bvid": "BV1uJ2GYrESa", "like": 0, "author": "", "auth": 1 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u9E21\u5757\u59B9\u524D\u671F\u5F3A\u5EA6\u8FD8\u662F\u5F88\u9AD8\u7684 \u53EA\u8981\u961F\u53CB\u4F1A\u914D\u5408\u6E05\u7EBF \u4E09\u5206\u949F\u4E00\u5854\u6CA1\u95EE\u9898", "source": "danmaku", "bvid": "BV1uJ2GYrESa", "like": 0, "author": "", "auth": 1 }, { "kind": "HighElo", "match": "\u56FD\u670D", "hero": "\u5C0F\u7EFF", "ctx": "\u6211\u56FD\u670D\u5C0F\u7EFF\u597D\u5427", "source": "danmaku", "bvid": "BV1uJ2GYrESa", "like": 0, "author": "", "auth": 1 }, { "kind": "HighElo", "match": "\u56FD\u670D", "hero": "\u4ED4\u4ED4\u718A", "ctx": "\u6211\u662F\u56FD\u670D\u4ED4\u4ED4\u718A", "source": "danmaku", "bvid": "BV1uJ2GYrESa", "like": 0, "author": "", "auth": 1 }, { "kind": "HighElo", "match": "\u56FD\u670D", "hero": "\u5C0F\u84DD", "ctx": "\u6211\u56FD\u670D\u5C0F\u84DD\u7533\u8BF7\u51FA\u6218", "source": "danmaku", "bvid": "BV1uJ2GYrESa", "like": 0, "author": "", "auth": 1 }, { "kind": "HighElo", "match": "\u804C\u4E1A", "hero": "\u753B\u4E2D\u5C11\u5973\u683C\u857E", "ctx": "\u5168\u6237\u6559\u6388-ii 1.\u4FEE\u590D\u4E86<\u753B\u4E2D\u5C11\u5973\u683C\u8463>\u7684\u804C\u4E1A\u5B9A\u4F4D\u88AB\u9519\u8BEF\u63CF\u8FF0\u4E3A<\u523A\u5BA2>\u800C\u4E0D\u662F<\u6CD5\u5E08>\u7684\u95EE \u9898\u3002 2.\u4F18\u5316\u4E86<\u753B\u4E2D\u5C11\u5973\u683C\u857E>\u6280\u80FD\u300C\u753B\u4E2D\u5E7D\u7075\u300D\u7684\u52A8\u4F5C\u8868\u73B0\uFF0C\u73B0\u5728\u52A8\u4F5C\u4F1A\u66F4\u52A0\u8F7B \u81F3\u3002 3.\u4FEE\u590D\u4E86<\u753B\u4E2D\u5C11\u5973\u683C\u857E>\u91CA\u653E\u300C\u73CD\u73E0\u620F\u6CD5\u300D\u548C\u300C\u73CD\u73E0\u9707\u8361\u300D\u65F6\u88AB\u78B0\u649E\u5BFC\u81F4", "source": "ocr", "bvid": "BV1Fue5zVE4j", "like": 0, "author": "", "auth": 1 }, { "kind": "HighElo", "match": "\u804C\u4E1A", "hero": "\u753B\u4E2D\u5C11\u5973\u683C\u857E", "ctx": "\u52A8\u4F5C\u4F1A\u66F4\u52A0\u8F7B \u81F3\u3002 3.\u4FEE\u590D\u4E86<\u753B\u4E2D\u5C11\u5973\u683C\u857E>\u91CA\u653E\u300C\u73CD\u73E0\u620F\u6CD5\u300D\u548C\u300C\u73CD\u73E0\u9707\u8361\u300D\u65F6\u88AB\u78B0\u649E\u5BFC\u81F4\u6280\u80FD \u671D\u5929\u4E0A\u91CA\u653E\u7684\u95EE\u9898\u3002 \u548C\u4E8C[\u4E00 \u4FEE\u590D\u4E86\u753B\u4E2D\u5C11\u5973\u7684\u804C\u4E1A\u5B9A\u4F4D", "source": "ocr", "bvid": "BV1Fue5zVE4j", "like": 0, "author": "", "auth": 1 }, { "kind": "HighElo", "match": "\u804C\u4E1A", "hero": "\u753B\u4E2D\u5C11\u5973\u683C\u857E", "ctx": "\u5168\u6237\u6559\u6388-ii 1.\u4FEE\u590D\u4E86<\u753B\u4E2D\u5C11\u5973\u683C\u8463>\u7684\u804C\u4E1A\u5B9A\u4F4D\u88AB\u9519\u8BEF\u63CF\u8FF0\u4E3A<\u523A\u5BA2>\u800C\u4E0D\u662F<\u6CD5\u5E08>\u7684\u95EE \u9898\u3002 2.\u4F18\u5316\u4E86<\u753B\u4E2D\u5C11\u5973\u683C\u857E>\u6280\u80FD\u300C\u753B\u4E2D\u5E7D\u7075\u300D\u7684\u52A8\u4F5C\u8868\u73B0\uFF0C\u73B0\u5728\u52A8\u4F5C\u4F1A\u66F4\u52A0\u8F7B \u81F3\u3002 3.\u4FEE\u590D\u4E86<\u753B\u4E2D\u5C11\u5973\u683C\u857E>\u91CA\u653E\u300C\u73CD\u73E0\u620F\u6CD5\u300D\u548C\u300C\u73CD\u73E0\u9707\u8361\u300D\u65F6\u88AB\u78B0\u649E\u5BFC\u81F4", "source": "ocr", "bvid": "BV1Fue5zVE4j", "like": 0, "author": "", "auth": 1 }, { "kind": "HighElo", "match": "\u804C\u4E1A", "hero": "\u753B\u4E2D\u5C11\u5973\u683C\u857E", "ctx": "\u52A8\u4F5C\u4F1A\u66F4\u52A0\u8F7B \u81F3\u3002 3.\u4FEE\u590D\u4E86<\u753B\u4E2D\u5C11\u5973\u683C\u857E>\u91CA\u653E\u300C\u73CD\u73E0\u620F\u6CD5\u300D\u548C\u300C\u73CD\u73E0\u9707\u8361\u300D\u65F6\u88AB\u78B0\u649E\u5BFC\u81F4\u6280\u80FD \u671D\u5929\u4E0A\u91CA\u653E\u7684\u95EE\u9898\u3002 \u548C\u4E8C[\u4E00 \u4FEE\u590D\u4E86\u753B\u4E2D\u5C11\u5973\u7684\u804C\u4E1A\u5B9A\u4F4D", "source": "ocr", "bvid": "BV1Fue5zVE4j", "like": 0, "author": "", "auth": 1 }, { "kind": "HighElo", "match": "\u9AD8\u624B", "hero": "\u5C0F\u7EFF", "ctx": "ae 2\u8BC1@\u53CBCs\u653B \u6DF7\u4E14\u81E3\u6109 (\u662F\u4E8C\u4E8C\u4EBA \u91CFSSSRN\u575F\u5F62\u672F4 \u4EBA\u57CB\u5C0F\u7EFF\u5168 \u800C\u6392\u5F3A\u5EA6\u835010\u7B03\u4EBA\u5916]6 \u97694\u5B88\u548C \u7F57-\u56FD\u7ED3\u672B\u73B0\u5728\u9AD8\u624B\u954D\u91CF\u5165", "source": "ocr", "bvid": "BV1UcvQBjEYe", "like": 0, "author": "", "auth": 1 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "ERRRERR \u56FD\u4EBA \u56DB\u65F6\u662F\u9A6C/\u6C5F\u4ECE\u7EC4\u542B\u3002\u4F4E\u5206\u5C40\u5927\u8282\u5415 \u52A0\u524D\u671F\u5B8C\u5168\u6CA1\u6709\u4F18\u52BF\uFF0C\u662F\u4E00\u4E2A\u4F9D\u8D56\u8FD0\u6C14\u7684\u7EC4\u5408 \u53EA\u6709\u5361\u8F83\u597D\u7684\u5C40\u624D\u80FD\u5728\u53CC\u4FE1\u53D1\u6325\uFF0CEU", "source": "ocr", "bvid": "BV1Z4jC6hEnm", "like": 0, "author": "", "auth": 1 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "BagRRRE\u514B \u7684\u5343CO\u5168\u4EBA\u540E C)\u4F5C\u548C \u56DB:2 \u56FD\u4EBA\u53E6\u4E00\u4F4D\u843D\u5E55\u7684\u6CD5\u5E08 \u533B\u65FA\u73B0\u5728\u524D\u671F\u5F3A\u5EA6\u5927\u4E0D\u5982\u524D\uFF0C\u64CD\u4F5C\u7A7A\u95F4\u5C11\u5F88\u591A \u5206\u8EAB\u7684\u6301\u7EED\u65F6\u95F4\u548C\u51B7\u5374\u662F\u786C\u4F24waUNUI", "source": "ocr", "bvid": "BV1Z4jC6hEnm", "like": 0, "author": "", "auth": 1 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u56FD\u660C\u201C\u65F6\u65F6\u9A6C:\u5F3A\u52BF\u89D2\u8272\u7684\u843D\u5E55 \u91CD\u65B0\u56DE\u5230\u4E86\u5BF9\u5CF0\u90AF\u6413\u8FC7\u524D\u671F\u7684\u5F31\u52BF\u671F\u540E \u533B\u66D9\u540E\u671F\u5728\u961F\u53CB\u7684\u4FDD\u62A4\u4E0B\u51E0\u4E4E\u5F88\u96BE\u53CD\u5236 \u5361\u724C\u7684\u5F3A\u5EA6\u4E0A\u9650\u4E5F\u5F88\u9AD8\uFF0C\u5361\u597D\u7684\u5C40\u65E0\u6CD5\u6218\u80DCsbibi", "source": "ocr", "bvid": "BV1Z4jC6hEnm", "like": 0, "author": "", "auth": 1 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u56FD\u660C\u201C\u65F6\u66D9\u9A6C:\u5F3A\u52BF\u89D2\u8272\u7684\u843D\u5E55 \u91CD\u65B0\u56DE\u5230\u4E86\u8944\u5CF0\uFF0C\u62E9\u8FC7\u524D\u671F\u7684\u5F31\u52BF\u671F\u540E \u56FD\u66D9\u201D\u540E\u671F\u5728\u961F\u53CB\u7684\u7B0B\u62A4\u4E0B\u51E0\u4E4E\u5F88\u96BE\u53CD\u5236 \u5361\u724C\u7684\u5F3A\u5EA6\u4E0A\u9650\u4E5F\u5F88\u9AD8\uFF0C\u5361\u597D\u7684\u5C40\u65E0\u6CD5\u6218\u80DC;EUi", "source": "ocr", "bvid": "BV1Z4jC6hEnm", "like": 0, "author": "", "auth": 1 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "\u65F6\u4E00\u201D\u6709|\u8BED\u738B\u672CDIS\u4EBA[7\u672CTEE <~|\u52A0>ITTT \u901A\u56FD\u56DB \u4E60\u4E0A\u5916\u4E09\u672C SS-\u548C0 3\uFF0C|\u53F8\u4E8C<\u7684 <\u4E00\u5168\u7ED9\u5230\u8BA2\u5427\u5C45\u54487E\u4EA4 \u53CA\u3002\u524D\u671F\u4E0D\u592A\u884C\u540E\u671F\u96BE\u4E2B\u5230\u4EBA\u5FC6Bi", "source": "ocr", "bvid": "BV1bycUz6Ep9", "like": 0, "author": "", "auth": 1 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "N So\u4E00RN EC\u6E24dya8As \u591A0\u4E8C\u65F6\u52A0\\\u4EBAff-\u56FD7 <\u672C\u52A0\u56E0\u8BAD\\\u7535 \u53F8\u548C\u5448\u8BF4\u6210\u578B\u540E\u6709\u591A\u91CD\u52FE\u7684\u79D2\u4EBA\u5F3A\u5EA6-\u52307 \u7EA7\u5448\u6709\u4F46\u88AB\u52A8\u79C0\u8981\u6210\u957F\u800C\u524D\u671F\u53C8\u96BE\u5EA6\u8FC7=\u6C6A\u6052", "source": "ocr", "bvid": "BV1bycUz6Ep9", "like": 0, "author": "", "auth": 1 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": " \u3011\u4E00\u4E00EC:\u8BAD\u56FE\u897F\u56FE\u540D\u4E00 \u3011\u52A0\u52A0 \u5230-\u5173 \u8C03\u7F51\u4E001AN\u4EE55\u50F5\u5C40\u6551\u6388 Ab\u4E8C se\u518C\u4EBA \u4E8C\u4EA4\u53CB UEE2UU\u672C \u4EBA\u4ECE\u5FC6 \u8FD8\u80FD\u5229\u7528\u56DE\u590D\u5927\u5927\u63D0\u9AD8\u524D\u671F\u80DC\u7387\u8FD9", "source": "ocr", "bvid": "BV1qbJazHE3V", "like": 0, "author": "", "auth": 1 }, { "kind": "BP", "match": "\u5FC5a", "hero": null, "ctx": "\u559C-;\u8FD9\u5199\u5FC3\u4EBA =AS21--\u56DB\u7089\u53E4\u7BB1 >\u4E8C- \u5BBD\u5EA6\u9610)\u548CNes]7 os>Ti\u4EBA \u662Fom1\u4EBAVS \u4EBA\u6709\u800C\u4EE5\u672B\u548C\u4E0Bas \u5E06\u738750.\u201D\u4E86\u7530\u4EF75\u5FC5any\u50F5\u5DF2\u6559\u6388\u578B\u5C16\u603B\u8D28", "source": "ocr", "bvid": "BV1qbJazHE3V", "like": 0, "author": "", "auth": 1 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": "\u592A\u5976", "ctx": "S-\u4E00| \uFF0C\u4E00 -\u4EA4\u751F\u4EBA \u8BC127\u4E1A\u5168 2\u5168\u4E8C\u8F90\u66F4\u53F2\uFF0C \u603B-~ \u96F7\u8003\u592A\u5976\u7AF903\u3001 \u4E0B\u8981\u5B5AT\u7535\u91CF\u529Bo 0Ac 9\u4E00 \u534A\u65E5EAIAECE37 \u4F60\u5462\u524D\u671F\u5B8C\u5168\u6CA1\u4F24\u5BB3\u4E8C\u5C40\u4E8C \u672C1", "source": "ocr", "bvid": "BV1seW5zfEBD", "like": 0, "author": "", "auth": 1 }, { "kind": "HighElo", "match": "\u804C\u4E1A", "hero": "\u753B\u4E2D\u5C11\u5973\u683C\u857E", "ctx": "\u50F5\u8BB0\u6559\u6388-\u5DF2\u7531\u5DF2 1.\u4FEE\u590D\u4E86<\u753B\u4E2D\u5C11\u5973\u683C\u8463>\u7684\u804C\u4E1A\u5B9A\u4F4D\u88AB\u9519\u8BEF\u63CF\u8FF0\u4E3A<\u523A\u5BA2>\u800C\u4E0D\u662F<\u6CD5\u5E08>\u7684\u95EE \u9898\u3002EAIREEEE\u4E8CGE 2.\u4F18\u5316\u4E86<\u753B\u4E2D\u5C11\u5973\u683C\u857E>\u6280\u80FD\u300C\u753B\u4E2D\u5E7D\u7075\u300D\u7684\u52A8\u4F5C\u8868\u73B0\uFF0C\u73B0\u5728\u52A8\u4F5C\u4F1A\u66F4\u52A0\u8F7B \u81F3\u3002 3.\u4FEE\u590D\u4E86<\u753B\u4E2D\u5C11\u5973\u683C\u857E>\u91CA\u653E\u300C\u73CD\u73E0\u620F\u6CD5\u300D\u548C\u300C", "source": "ocr", "bvid": "BV1seW5zfEBD", "like": 0, "author": "", "auth": 1 }, { "kind": "BP", "match": "\u5FC5a", "hero": null, "ctx": "[ee\u548C\u4EBA\u660C\u7701st ae\u9756\u56FD\u662F\u5929\u738B\u6109-\u56FD\u6027\u4EBA| \u4E86\u548C\u5DE72\u56DE\u56E0\u56FA\u56DE -\u4E8C\u4E00Sme|2\u672C\u548C 26DLA Er\u57FA WA-\u4EBA\u4EBA\u4E86\u201D\u5C0F\u5185 RE\u4E00V\u4F8B \u5FC5ar\u20261\u8BB0 ES\u4EBA\u4E49-SSR\u7684 \u5386\u53F2\u6664\u8944\u6C6Amn\u4E00\u4FE1 \u5931\u62DB30\u79FD\u7684ED\u8BA9\u4ED6\u5904\u7406\u8089\u5766\u975E\u5E38\u8D39\u52A8", "source": "ocr", "bvid": "BV1seW5zfEBD", "like": 0, "author": "", "auth": 1 }, { "kind": "BP", "match": "\u5FC5b", "hero": "\u5B81\u7EA2\u591C", "ctx": "\u50F5\u6237\u6559\u6388-\u4E5F\u5FC5bi \u516D\u67EF<\u8D85\u71C3>\u7CFB\u5217 1\u3001\u4FEE\u590D\u4E86<\u5B81\u7EA2\u591C>\u5728\u83B7\u53D6\u4E13\u5C5E\u5361<\u5347\u9F99>\u540E\uFF0C\u4E00\u6280\u80FD\u300C\u70DB\u795E\u5251\u672F\u300D\u6307\u793A\u5668\u8F85\u52A9 \u7784\u51C6\u65B9\u5411\u9519\u8BEF\u7684\u95EE\u9898 \u6307\u793A\u5668\u4E0D\u9501\u654C\u7684\u95EE\u9898", "source": "ocr", "bvid": "BV1seW5zfEBD", "like": 0, "author": "", "auth": 1 }, { "kind": "BP", "match": "\u5FC5a", "hero": null, "ctx": "\u7684@\u4EBAG\u7389\u516D\u514B\u548C\u7396\u4EBArn\u4E8C\u4E8C\u4E00\u4E2D\u523049223,\u4E09 DT1\u8FC7SI 20(\u4EBACE\u6709 NA\u4E00 7GLALAAA\u4EBASLE EN|\u5FC5aa|2\u672CPE\u672C\u533A \u5168\u5230\u7531SN TEST\u5929 -\u4E00\\\u59D401016\u4E86<|\u4EBA \u548C\u4F7F 2\u8FD8\u80FD\u7528\u5404\u79CD\u65B9\u5F0F\u63A7\u8F7F\u591A\u5EA6\u91CC\u5230 \u634F\u7696\u4E0D\u5FD7\u978B\u672B\u71C3\u51B5\u6280\u58F0", "source": "ocr", "bvid": "BV1sqVDzTEJ6", "like": 0, "author": "", "auth": 1 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "4\u91CD4\u7AD907:09 \u8BA9\u591A\u4E00\uFF0C\u4EBAziB4\u6C6A \u4ED6< \u808C\u672CLT\u4E8C \u5408\u6709 ESSS :\u4E8C \u524D\u671F\u65E0\u654C\u53EA\u6709\u524D\u5176\u6709 \u5217\u5165T34 \u540D\u89C2\u6218\u4E2D\u6B63\u5728\u8FDB\u884C\u5C40\u5185\u89C2\u6218\u5C40 I\u6240 \u7AD9\u3001 CC\u601D: \u8D85\u71C3\u5927\u4E71", "source": "ocr", "bvid": "BV1uJ2GYrESa", "like": 0, "author": "", "auth": 1 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "4\u91CD4\u7AD907:09 \u8BA9\u591A\u4E00\uFF0C\u4EBAziB4\u6C6A \u4ED6< \u808C\u672CLT\u4E8C \u5408\u6709 ESSS :\u4E8C \u524D\u671F\u65E0\u654C\u53EA\u6709\u524D\u5176\u6709 \u5217\u5165T34 \u540D\u89C2\u6218\u4E2D\u6B63\u5728\u8FDB\u884C\u5C40\u5185\u89C2\u6218\u5C40 I\u6240 \u7AD9\u3001 CC\u601D: \u8D85\u71C3\u5927\u4E71", "source": "ocr", "bvid": "BV1uJ2GYrESa", "like": 0, "author": "", "auth": 1 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "sFFEmma\u4E000Xi96\u4EBA4\u4E09 \u961F[<7 \u75315671129357< -\u540Emw \u8F683\u4E8C\u548C \u524D\u671F\u65E0\u654C\u867D\u6709\u524D\u671F\u4E8C\u6709 \u5217\u5165T3 \u201C\u673A~ \u8776\u89C2\u6218\u4E2D\u6B63\u5728\u8FDB\u884C\u5C40\u5185\u89C2\u6218 1\u201DAR\u548C\u3001 \u653B\u6700\u7136\u771F\u7684\u662F\u8D8A\u5230\u540E\u671F\u8D8A\u4E4F\u529B\u5C31\u662F\u4E5F\u8D21\u65F6|", "source": "ocr", "bvid": "BV1uJ2GYrESa", "like": 0, "author": "", "auth": 1 }, { "kind": "PowerCurve", "match": "\u524D\u671F", "hero": null, "ctx": "sFFEmma\u4E000Xi96\u4EBA4\u4E09 \u961F[<7 \u75315671129357< -\u540Emw \u8F683\u4E8C\u548C \u524D\u671F\u65E0\u654C\u867D\u6709\u524D\u671F\u4E8C\u6709 \u5217\u5165T3 \u201C\u673A~ \u8776\u89C2\u6218\u4E2D\u6B63\u5728\u8FDB\u884C\u5C40\u5185\u89C2\u6218 1\u201DAR\u548C\u3001 \u653B\u6700\u7136\u771F\u7684\u662F\u8D8A\u5230\u540E\u671F\u8D8A\u4E4F\u529B\u5C31\u662F\u4E5F\u8D21\u65F6|", "source": "ocr", "bvid": "BV1uJ2GYrESa", "like": 0, "author": "", "auth": 1 }, { "kind": "HighElo", "match": "\u804C\u4E1A", "hero": "\u6797\u91CE", "ctx": "\u86CB\u4ED4\u6D3E\u5BF9\uFF1A\u8D85\u71C3\u65B0\u8D5B\u5B63 \u6797\u91CE\u767B\u573A\u6700\u540E\u4E00\u5468\uFF01\u8D5B\u5B63\u672B\u7528\u8C01\u4E0A\u5206\uFF1F\u516D\u5927\u804C\u4E1A\u5168\u82F1\u96C4\u5F3A\u5EA6\u6392\u884C\uFF01", "source": "title", "bvid": "BV1seW5zfEBD", "like": 0, "author": "", "auth": 1 }];
  var MINED_TIERS = [{ "hero": "\u753B\u4E2D\u5C11\u5973\u683C\u857E", "mentions": 2, "tierVotes": [{ "tier": "T0", "weight": 3.5 }], "consensus": 0, "consensusTier": "T0", "samples": [{ "tier": "T0", "ctx": "\u683C\u857E:\u8FD9\u4E00\u5200\u7ED9\u8D85\u6A21\u780D\u6210\u666E\u901A\u6CD5\u5E08\u4E86 \u8F7F\u6676\u73B0\u5728\u5E73\u624B\u65E0\u5947\uFF0C\u64CD\u4F5C\u6027\u8FD8\u662F\u6709 \u771F\u7A7A\u671F\u548C\u88AB\u8E72\u5206\u8EAB\u7684\u7F3A\u70B9\u88AB\u653E\u5927swa\u6674ENEN", "source": "ocr", "bvid": "BV1Z4jC6hEnm", "t": 425, "author": "" }, { "tier": "T0", "ctx": "\u683C\u857E\u51E0\u4E4E\u8D85\u6A21\uFF0C\u80FD\u6253\u8D25", "source": "comment", "bvid": "BV1WymZBsE1z", "t": null, "author": "\u5632\u98CE\u6BBF\u4E0B" }] }, { "hero": "\u4E3D\u8299\u5361", "mentions": 1, "tierVotes": [{ "tier": "T0", "weight": 5.1 }], "consensus": 0, "consensusTier": "T0", "samples": [{ "tier": "T0", "ctx": "\u4E3D\u8299\u5361\u5DF2\u88AB\u52A0\u5F3A\u6210\u8F6E\u6905\u6CD5\u5E08 ", "source": "title", "bvid": "BV1pNk1zRE5G", "t": null, "author": "dya\u7687\u752B" }] }, { "hero": "\u53CC\u9762\u6559\u5E08\u6797\u91CE", "mentions": 1, "tierVotes": [{ "tier": "T0", "weight": 7.8 }], "consensus": 0, "consensusTier": "T0", "samples": [{ "tier": "T0", "ctx": "\u53CC\u9762\u6559\u5E08\u6797\u91CE\u7A76\u7ADF\u5F3A\u5EA6\u5982\u4F55\uFF1FT0\u8FD8\u662FT3\u68AF\u5EA6\uFF01 ", "source": "title", "bvid": "BV1uBnozjE1H", "t": null, "author": "\u50F5\u5C38\u6559\u6388-" }] }, { "hero": "\u7206\u7834\u5E08\u82CF", "mentions": 1, "tierVotes": [{ "tier": "T0", "weight": 6.5 }], "consensus": 0, "consensusTier": "T0", "samples": [{ "tier": "T0", "ctx": "\u7206\u7834\u5E08\u82CF\u2014\u2014\u5979\u4F1A\u662FT0\u5C04\u624B\u5417\uFF1F ", "source": "title", "bvid": "BV165Y96MECa", "t": null, "author": "\u65E0\u7CD6\u53EF\u4E50\u9E2D" }] }, { "hero": "\u5C0F\u706B\u82D7\u71C3\u71C3", "mentions": 1, "tierVotes": [{ "tier": "T0", "weight": 0.6 }], "consensus": 0, "consensusTier": "T0", "samples": [{ "tier": "T0", "ctx": "\u5C0F\u706B\u82D7\u8F6E\u6905\u6210\u5565\u4E86\uFF1F", "source": "danmaku", "bvid": "BV1bTMU63Ea2", "t": null, "author": "" }] }, { "hero": "\u7476\u5149\u661F\u661F\u9A6C", "mentions": 1, "tierVotes": [{ "tier": "T0", "weight": 1 }], "consensus": 0, "consensusTier": "T0", "samples": [{ "tier": "T0", "ctx": "\u661F\u661F\u9A6C\u4F9D\u65E7\u5F00\u5C40\u8D85\u6807\uFF08\u53EF\u80FD\u4F1A\u50CF25\u5E74\u7684\u5C0F\u86C7\u4E00\u6837\uFF09", "source": "comment", "bvid": "BV1dT6bBrEDC", "t": null, "author": "\u9ED1\u5927\u5E05\u662F\u533ALEVEL67" }] }, { "hero": "\u9ED1\u62F3\u74E6\u683C\u7EB3", "mentions": 23, "tierVotes": [{ "tier": "T0", "weight": 58.3 }, { "tier": "T0.55", "weight": 2.2 }, { "tier": "T4", "weight": 2 }], "consensus": 0.23, "consensusTier": "T0", "samples": [{ "tier": "T0", "ctx": "\u9ED1\u62F3'\u74E6\u683C\u7EB3\u56FDJE \u5EA6\u7EAA\u7591\u4F3CT02JE\u91D1 -\u8BC1\u5206NO \u57FA\u672C\u8DEF\u543E\u5149\u5C31\u88AB\u961F\u53CB\u51E0", "source": "ocr", "bvid": "BV1UcvQBjEYe", "t": 756, "author": "" }, { "tier": "T0", "ctx": "\u9ED1\u62F3\uFF01\u8D85\u6A21\u5927\u62DB\u5F3A\u5236\u64C2\u53F01v1\uFF01\u6280\u80FD\u62DB\u67B6\u4E00\u5207\u4F24\u5BB3\uFF01 ", "source": "title", "bvid": "BV1MumpBaEZt", "t": null, "author": "\u50F5\u5C38\u6559\u6388-" }, { "tier": "T0", "ctx": "\u9ED1\u62F3\u80FD\u5426\u6253\u8D25\u7EA2\u7EFF \u767B\u4E0AT0\u5F3A\u5EA6\uFF1F\u8D85\u71C3\u6218\u58EB\u68AF\u5EA6\u6392\u884C\uFF01 ", "source": "title", "bvid": "BV1WymZBsE1z", "t": null, "author": "\u50F5\u5C38\u6559\u6388-" }, { "tier": "T0", "ctx": "\u9ED1\u62F3\u5168\u9762\u524A\u5F31\uFF01T0\u6CD5\u5E08\u7684\u5929\u53C8\u4EAE\u4E86\uFF1F\u8D85\u71C3\u6CD5\u5E08\u68AF\u5EA6\u6392\u884C\u5408\u96C6\uFF01 ", "source": "title", "bvid": "BV1VxBpBEEkd", "t": null, "author": "\u50F5\u5C38\u6559\u6388-" }] }, { "hero": "\u51B7\u9762\u5343\u91D1\u7AF9\u6708", "mentions": 5, "tierVotes": [{ "tier": "T0", "weight": 9.5 }, { "tier": "T0.55", "weight": 1 }], "consensus": 0.29, "consensusTier": "T0", "samples": [{ "tier": "T0", "ctx": "\u51B7\u9762\u5343\u91D1\u7AF9\u6708\uFF01\u53C8\u662F\u8D85\u6A21\u4E09\u4F53\u4EBA\uFF1F ", "source": "title", "bvid": "BV1ncK5z6EhZ", "t": null, "author": "\u50F5\u5C38\u6559\u6388-" }, { "tier": "T0", "ctx": "\u7AF9\u6708\u514B\u6B7B\u4E86\uFF0C\u4E0D\u914Dt0", "source": "danmaku", "bvid": "BV1KiuqzoExC", "t": null, "author": "" }, { "tier": "T0", "ctx": "\u7AF9\u6708\u8FD8\u662F\u592A\u8D85\u6A21", "source": "danmaku", "bvid": "BV1KiuqzoExC", "t": null, "author": "" }, { "tier": "T0.55", "ctx": "\u7AF9\u6708) t0.5\u5F3A(8th", "source": "comment", "bvid": "BV1bTMU63Ea2", "t": null, "author": "\u5341\u5E74\u8001\u8F6E\u6905" }] }, { "hero": "\u5927\u796D\u53F8\u6728\u897F\u6069", "mentions": 4, "tierVotes": [{ "tier": "T0", "weight": 12.9 }, { "tier": "T0.55", "weight": 1 }, { "tier": "T3", "weight": 0.6 }], "consensus": 0.33, "consensusTier": "T0.5", "samples": [{ "tier": "T0", "ctx": "\u5927\u796D\u53F8\u8DCC\u843DT0\u795E\u575B\uFF1F\u8D85\u71C3\u8089\u76FE\u7BC7\u5F3A\u5EA6\u68AF\u5EA6\u6392\u884C\uFF01 ", "source": "title", "bvid": "BV1Pd3ZznEsZ", "t": null, "author": "\u50F5\u5C38\u6559\u6388-" }, { "tier": "T0", "ctx": "\u5927\u796D\u53F8\u592A\u8F6E\u6905\u4E86\uFF0C\u7F51\u6613\u8D76\u7D27\u524A\u5F31 ", "source": "title", "bvid": "BV1iyWM6mEYX", "t": null, "author": "bili_60155583832" }, { "tier": "T3", "ctx": "\u6728\u897F\u6069\u5F3A\u5EA6\u653ET3\u597D", "source": "danmaku", "bvid": "BV1Pd3ZznEsZ", "t": null, "author": "" }, { "tier": "T0.55", "ctx": "\u5927\u796D\u53F8\u300140th\u50F5\u5C38) \u54B8\u9C7C\u4E24\u6781\u5206\u5316\uFF0C\u8981\u4E0D\u7136t0.5\u8981\u4E0D\u7136T2 ", "source": "comment", "bvid": "BV1bTMU63Ea2", "t": null, "author": "\u5341\u5E74\u8001\u8F6E\u6905" }] }, { "hero": "\u50F5\u5C38\u535A\u58EB", "mentions": 10, "tierVotes": [{ "tier": "T0", "weight": 18.1 }, { "tier": "T4", "weight": 1.2 }, { "tier": "T1.55", "weight": 1 }], "consensus": 0.38, "consensusTier": "T0.5", "samples": [{ "tier": "T0", "ctx": "\u50F5\u5C38\u535A\u58EB\u7B80\u5355\u597D\u4E0A\u624B\uFF0C\u5F3A\u5EA6\u9AD8\uFF0C\u8FD8\u6709\u4E2A\u82F1\u96C4\u63A8\u8350\uFF0C\u9E21\u5757\u59B9\uFF0C\u4F1A\u8FDE\u62DB\u7B80\u76F4\u662F\u8D85\u6807\u602A ", "source": "title", "bvid": "BV18V5jzUEdL", "t": null, "author": "\u732B\u5E1DCG\u4FF1\u4E50\u90E8" }, { "tier": "T0", "ctx": "\u50F5\u5C38\u535A\u58EB\u6B63\u5728\u6467\u6BC1\u8D85\u71C3\u7ADE\u6280\u573A\uFF01\u56DB\u91CD\u771F\u4F24 \u8D85\u71C3\u65B0\u8D5B\u5B63\u6700\u5F3AT0\u5766\u514B\uFF01 ", "source": "title", "bvid": "BV1oH57zwEYD", "t": null, "author": "\u50F5\u5C38\u6559\u6388-" }, { "tier": "T0", "ctx": "\u50F5\u5C38\u535A\u58EB\u52A0\u6728\u4E43\u4F0A\u3002\u8FD9\u4E2A\u9635\u8425\u975E\u5E38\u7684\u8D85\u6A21\uFF0C\u80DC\u7387\u5DE8\u9AD8\u65E0\u6BD4", "source": "danmaku", "bvid": "BV1Pd3ZznEsZ", "t": null, "author": "" }, { "tier": "T0", "ctx": "\u50F5\u5C38\u535A\u58EB\u5728\u65B0\u624B\u5C40\u6CA1\u4EBA\u51FA\u51CF\u7597\u7684\u60C5\u51B5\u4E0B\u592A\u8F6E\u6905\u4E86[\u661F\u661F\u773C]\u76F4\u63A5\u780D\u5927\u62DB\u6CBB\u7597\u6548\u679C\u8FD9\u6700\u663E\u8457\u548C\u552F\u4E00\u7684\u4F18\u52BF\u800C\u5DF2\u3002\u5766\u514B\u89D2\u8272\u662F\u7528\u6765\u8DDF\u7740\u6218\u58EB\u6253\u4F24\u5BB3\u7684\u5BF9\u5427 \u90A3", "source": "comment", "bvid": "BV1UcvQBjEYe", "t": null, "author": "RJ\u4E0D\u5728\u7EBF" }] }, { "hero": "\u4E27\u5FC3\u62A4\u58EB\u6D77\u745F", "mentions": 3, "tierVotes": [{ "tier": "T0", "weight": 1.2 }, { "tier": "T1", "weight": 1 }], "consensus": 0.45, "consensusTier": "T0.5", "samples": [{ "tier": "T1", "ctx": "\u6D77\u745F\u8BF4\u4E86\u4E00\u5927\u5806\u4F18\u70B9\uFF0C\u7ED3\u679C\u5C31\u5199\u4E2AT1\u867D\u7136T0.\u4E0D\u884CT0.5\u5C31\u53EF\u4EE5\u4E86\u3002", "source": "comment", "bvid": "BV1pBUxBAENo", "t": null, "author": "\u6700\u7EC8\u706D\u7EDD" }, { "tier": "T0", "ctx": "\u6D77\u745F\u53EA\u8981\u4F1A\u73A9\u7684\u5C31\u662FT0\u3002", "source": "danmaku", "bvid": "BV1pBUxBAENo", "t": null, "author": "" }, { "tier": "T0", "ctx": "\u6D77\u745F\u662FT0", "source": "danmaku", "bvid": "BV1pBUxBAENo", "t": null, "author": "" }] }, { "hero": "\u73AB\u7470\u9A91\u58EB", "mentions": 7, "tierVotes": [{ "tier": "T0", "weight": 4.2 }, { "tier": "T1", "weight": 1 }, { "tier": "T3", "weight": 0.6 }], "consensus": 0.48, "consensusTier": "T0.5", "samples": [{ "tier": "T0", "ctx": "\u73AB\u7470\uFF0C\u770B\u4E00\u4E0B\u4ED6\u4EEC\u8C01\u66F4\u5F3A\uFF0C\u90FD\u662F\u8D85\u6A21\u602A\u3002", "source": "comment", "bvid": "BV1UL65Y8E4m", "t": null, "author": "\u674E\u5B50\u674F\u54E5" }, { "tier": "T0", "ctx": "\u73AB\u7470\u90A3\u4E48\u8D85\u6A21\u90FD\u6CA1\u5B66", "source": "danmaku", "bvid": "BV1UL65Y8E4m", "t": null, "author": "" }, { "tier": "T0", "ctx": "\u73AB\u7470\u4E0A\u5230T0", "source": "danmaku", "bvid": "BV1WqNaeiEQh", "t": null, "author": "" }, { "tier": "T0", "ctx": "\u73AB\u7470\u600E\u4E48\u529E\u{1F4AA}\u8FD9\u4E9B\u5361\u724C\u592A\u8D85\u6807\u4E86\u{1F31A}\u4E0D\u51C6\u51FA", "source": "comment", "bvid": "BV1aMN2eQEyg", "t": null, "author": "\u6551\u8D4E\u8776" }] }, { "hero": "\u6E38\u6E38\u767D\u67F3\u4ED9", "mentions": 2, "tierVotes": [{ "tier": "T1", "weight": 1 }, { "tier": "T0", "weight": 1 }], "consensus": 0.5, "consensusTier": "T0.5", "samples": [{ "tier": "T1", "ctx": "\u767D\u67F3\u4ED9\u7684\u4F4D\u7F6E\u611F\u89C9\u8FC7\u9AD8\u4E86[\u5403\u74DC] \u8D85\u4F4E\u7684\u500D\u7387\u4F7F\u5979\u6CA6\u4E3A\u4E86\u548C\u897F\u65BD\u7C7B\u4F3C\u7684\u63A7\u5236\u7C7B\u5DE5\u5177\u4EBA\u6CD5\u5E08\uFF0C\u8FD9\u7248\u672C\u53EA\u6709\u51FA\u51B7\u7F29\u4E00\u6761\u51FA\u8DEF\uFF0C\u5927\u62DB\u7684\u63A7\u5236\u4E5F\u4E0D\u591F\u7A33\u5B9A\uFF0C\u867D\u7136\u65E0\u89C6y\u8F74\uFF0C\u4F46\u662F\u5BF9\u9762\u786C\u5F85\u5728\u4F60\u7684\u5708\u91CC\uFF0C\u961F\u53CB\u652F\u63F4\u4E0D\u6765\uFF0C\u4E5F\u5F88\u96BE\u6253\u51FA\u597D\u6548\u679C[\u65E0\u8BED]\u53CC\u4EBAT1\uFF0C\u56DB\u4EBAT1.5\u5DF2\u7ECF\u591F\u7ED9\u8FD9\u4E2A", "source": "comment", "bvid": "BV11gKVzyELm", "t": null, "author": "\u7231\u73A9\u86CB\u4ED4\u548C\u732B\u9F20" }, { "tier": "T0", "ctx": "\u767D\u67F3\u4ED9\uFF08\u5F3A\u5EA6\u8D85\u6A21\uFF09 T1:", "source": "comment", "bvid": "BV1aMNUe8E9T", "t": null, "author": "\u68A6\u6E38\u5927\u5E08\u5C0F\u95F2" }] }, { "hero": "\u529D\u5B66\u5C0F\u5B50", "mentions": 12, "tierVotes": [{ "tier": "T0", "weight": 4.8 }, { "tier": "T1", "weight": 2.2 }, { "tier": "T0.55", "weight": 0.6 }], "consensus": 0.53, "consensusTier": "T0.5", "samples": [{ "tier": "T1", "ctx": "\u529D\u5B66\u5C0F\u5B50\u4E0D\u5E94\u8BE5\u662FT1\u5417\uFF1F", "source": "danmaku", "bvid": "BV1KiuqzoExC", "t": null, "author": "" }, { "tier": "T1", "ctx": "\u529D\u5B66\u4F9D\u7136\u5BF9\u547D\u4E2D\u7387\u4E0D\u81EA\u4FE1\uFF0C\u7ED9\u5230t1\u6700\u9AD8\u4E86\u3002", "source": "comment", "bvid": "BV1V52oBAETh", "t": null, "author": "\u6B63\u5B97\u7BA1\u7406\u5458" }, { "tier": "T0.55", "ctx": "\u529D\u5B66\u8FD8\u662Ft0.5\u5DF2\u7ECF\u4E09\u6B21\u4E86", "source": "danmaku", "bvid": "BV1V52oBAETh", "t": null, "author": "" }, { "tier": "T0", "ctx": "\u529D\u5B66\u6392\u5230t0", "source": "danmaku", "bvid": "BV1V52oBAETh", "t": null, "author": "" }] }, { "hero": "\u86CB\u5C0F\u9ED1", "mentions": 67, "tierVotes": [{ "tier": "T0", "weight": 45 }, { "tier": "T1", "weight": 8 }, { "tier": "T0.55", "weight": 3.2 }, { "tier": "T2", "weight": 2.6 }, { "tier": "T4", "weight": 2.2 }, { "tier": "T3", "weight": 1.6 }, { "tier": "T1.55", "weight": 0.6 }], "consensus": 0.6, "consensusTier": "T0.5", "samples": [{ "tier": "T0", "ctx": "\u5C0F\u9ED1\u65B0\u5361\u724C\uFF1A\u5B64\u80C6\u82F1\u96C4\u5C06\u6210\u4E3A\u7248\u672C\u7B54\u6848\uFF0C\u5168\u80FD\u5C5E\u6027\u52A0\u6210\uFF01\u3010\u7B56\u5212\u4F60\u6765\u5F537\u3011 ", "source": "title", "bvid": "BV14MbHzbEC9", "t": null, "author": "\u5927\u7B52\u6728\u72D7\u86CBGODER" }, { "tier": "T0", "ctx": "\u5C0F\u9ED1\u65B0\u5361\u724C\uFF1A\u5B64\u80C6\u82F1\u96C4\u5C06\u6210\u4E3A\u7248\u672C\u7B54\u6848\uFF0C\u5168\u80FD\u5C5E\u6027\u52A0\u6210\uFF01\u3010\u7B56\u5212\u4F60\u6765\u5F537\u3011 ", "source": "title", "bvid": "BV14MbHzbEC9", "t": null, "author": "\u5927\u7B52\u6728\u72D7\u86CBGODER" }, { "tier": "T3", "ctx": "\u5C0F\u9ED1\u53EF\u4EE5\u6392\u5230T3\u4E86", "source": "comment", "bvid": "BV11gKVzyELm", "t": null, "author": "K\u9ED1\u54C6\u54C6" }, { "tier": "T0", "ctx": "\u5C0F\u9ED1\u592A\u8D85\u6A21\u4E86", "source": "danmaku", "bvid": "BV14HZNYjER8", "t": null, "author": "" }] }, { "hero": "\u86CB\u5C0F\u7C89", "mentions": 58, "tierVotes": [{ "tier": "T0", "weight": 24.4 }, { "tier": "T1", "weight": 9.6 }, { "tier": "T2", "weight": 5.2 }, { "tier": "T0.55", "weight": 3.2 }, { "tier": "T3", "weight": 1 }, { "tier": "T4", "weight": 1 }], "consensus": 0.82, "consensusTier": "T1", "samples": [{ "tier": "T0", "ctx": "\u5C0F\u7C89\u9664\u4E86\u795E\u5361\u5BF9\u9762\u662F\u8D85\u6807\uFF0C", "source": "danmaku", "bvid": "BV114Ysz2ENh", "t": null, "author": "" }, { "tier": "T0", "ctx": "\u5C0F\u7C89\u6709\u70B9\u8D85\u6A21\uFF0C\u4E8E\u662F", "source": "comment", "bvid": "BV12pAczTE3Q", "t": null, "author": "\u963F\u5434\u5434\u54E5" }, { "tier": "T0", "ctx": "\u5C0F\u7C89\u4E00\u8D77\u5341\u5206\u8D85\u6A21", "source": "danmaku", "bvid": "BV13H4y1w7VK", "t": null, "author": "" }, { "tier": "T1", "ctx": "\u5C0F\u7C89\u81F3\u5C11T1\u5427\uFF0C\u6211\u88C5\u51FA\u597D\u6CA1\u8F93\u8FC7", "source": "danmaku", "bvid": "BV14HZNYjER8", "t": null, "author": "" }] }, { "hero": "\u86CB\u5C0F\u84DD", "mentions": 88, "tierVotes": [{ "tier": "T0", "weight": 72.8 }, { "tier": "T2", "weight": 14.8 }, { "tier": "T3", "weight": 10.1 }, { "tier": "T1", "weight": 8.6 }, { "tier": "T0.55", "weight": 3.4 }, { "tier": "T1.55", "weight": 3.2 }, { "tier": "T4", "weight": 2.6 }, { "tier": "T5", "weight": 0.6 }], "consensus": 0.87, "consensusTier": "T1", "samples": [{ "tier": "T3", "ctx": "\u5C0F\u84DD\u91CD\u6211\u662F\u4F60\u7C89\u4E1DFT35 \u4EBApeERESSU\u4E0E ER\u4E865\u6CBD\u7B49\u73B0\u5728\u5F15|\u6709\u8D5B\u5B63\u7B51\u5DF1 \u51689 -\u591A \u56FD\u4EBA\u76D1\u5DF1 E\u8FD9\u4EA4\u624D\u7684\u4E0B\u653B\u56E0\u540E\u5C4A\uFF0C\uFF0C", "source": "ocr", "bvid": "BV1seW5zfEBD", "t": 36, "author": "" }, { "tier": "T0", "ctx": "\u5C0F\u84DD\u6700\u4E25\u5389\u7684\u7236\u4EB2\uFF0C\u53F2\u4E0A\u6700\u8D85\u6807\u7684\u8D85\u71C3\u65B0\u89D2\u8272 ", "source": "title", "bvid": "BV1n2qWBfEk6", "t": null, "author": "97\u5C81\u7684\u61D2\u7F8A\u7F8A" }, { "tier": "T0", "ctx": "\u5C0F\u84DD\u9668\u843D\u65E0\u529B\u518D\u6218\uFF1F\u8C01\u624D\u662F\u73B0\u7248\u672CT0\u6CD5\u5E08\uFF01\u8D85\u71C3\u68AF\u5EA6\u6392\u884C\u6CD5\u5E08\u7BC7\uFF01 ", "source": "title", "bvid": "BV11gKVzyELm", "t": null, "author": "\u50F5\u5C38\u6559\u6388-" }, { "tier": "T0", "ctx": "\u5C0F\u84DD\u5168\u65B0\u89D2\u8272\u4E13\u5C5E\u5361\u724C\u767B\u573A\uFF01\uFF01\u8D85\u6807\u8FD8\u662F\u989C\u72D7\u5361\u724C\uFF1F ", "source": "title", "bvid": "BV1aMN2eQEyg", "t": null, "author": "\u5927\u7B52\u6728\u72D7\u86CBGODER" }] }, { "hero": "\u4ED4\u4ED4\u718A", "mentions": 9, "tierVotes": [{ "tier": "T0", "weight": 3.2 }, { "tier": "T1", "weight": 1.8 }, { "tier": "T3", "weight": 1 }, { "tier": "T0.55", "weight": 1 }], "consensus": 1.11, "consensusTier": "T1", "samples": [{ "tier": "T0", "ctx": "\u4ED4\u4ED4\u718A\u4E00\u6280\u80FD\u56DE\u8840\u8C01\u77E5\u9053\u6709\u591A\u8D85\u6807\uFF0C\u90FD\u5FEB\u8D76\u4E0A", "source": "comment", "bvid": "BV1CG3yzGEVJ", "t": null, "author": "\u9886\u8896\u724C\u7A76\u5C0F\u9C7C\u4E38" }, { "tier": "T3", "ctx": "\u4ED4\u4ED4\u718A\u6CA6\u4E3AT3\u57AB\u5E95\uFF0C\u62B1\u4EBA\u5931\u8BEF\u7387\u8FC7\u9AD8\u4E14\u751F\u5B58\u80FD\u529B\u5012\u9000\u660E\u663E - \u{1F418}\u5C0F\u8C61\u591A\u591A\u5750\u7A33T0.5\u738B\u5EA7\uFF0C\u6CE1\u6CE1\u8FFD\u8E2A+\u63A7\u5236\u94FE\u4F53\u7CFB\u582A\u79F0\u524D\u671F\u65E0\u654C\u7684\u5B58\u5728 --\u5185\u5BB9\u7531@AI\u89C6\u9891\u603B\u7ED3 \u751F\u6210\uFF0C\u4EC5\u4F9B\u53C2\u8003\u3010AI\u5DE5\u5177\u5173\u6CE8\u81EA\u53D6\u3011", "source": "comment", "bvid": "BV1CG3yzGEVJ", "t": null, "author": "AI\u5168\u6587\u603B\u7ED3" }, { "tier": "T1", "ctx": "\u4ED4\u4ED4\u718A\u7684\u4E0A\u9650\u8FD8\u662F\u5F88\u9AD8\u7684\uFF0C\u73A9\u597D\u4E86\u4E5F\u4E0D\u6BD4T1\u5DEE", "source": "danmaku", "bvid": "BV1CG3yzGEVJ", "t": null, "author": "" }, { "tier": "T1", "ctx": "\u4ED4\u4ED4\u718A\u81F3\u5C11T1", "source": "danmaku", "bvid": "BV1CG3yzGEVJ", "t": null, "author": "" }] }, { "hero": "\u5B81\u7EA2\u591C", "mentions": 2, "tierVotes": [{ "tier": "T0", "weight": 1 }, { "tier": "T3", "weight": 0.6 }], "consensus": 1.12, "consensusTier": "T1", "samples": [{ "tier": "T3", "ctx": "\u5B81\u7EA2\u591C\u524A\u5F31\u6210T3\u4E86", "source": "danmaku", "bvid": "BV1qbJazHE3V", "t": null, "author": "" }, { "tier": "T0", "ctx": "\u5B81\u7EA2\u591C\u5FC5\u987B\u7ED9\u6211\u4E0AT0\uFF0C\u6700\u5F3A\u4E09\u4F53\u4EBA\u4E0D\u670D\u8F93\u{1F621}\u{1F621}\u{1F621}", "source": "comment", "bvid": "BV1uJ2GYrESa", "t": null, "author": "\u67AB\u53F6\u4E0D\u73A9\u7EA2\u591C" }] }, { "hero": "\u86CB\u5C0F\u7EFF", "mentions": 37, "tierVotes": [{ "tier": "T0", "weight": 21.9 }, { "tier": "T1", "weight": 8.2 }, { "tier": "T4", "weight": 7.2 }, { "tier": "T2", "weight": 3.8 }, { "tier": "T3", "weight": 1 }, { "tier": "T0.55", "weight": 0.6 }], "consensus": 1.16, "consensusTier": "T1", "samples": [{ "tier": "T0", "ctx": "\u5C0F\u7EFF\u73CA\u51E0ES7\u5FC6 \u53CC\u53CC\u5217\u5165T0\u57FA\u80E1\u53CA\u4E867\u5230\u7FC5ss \u4EBA\u4E86 \u51E1|Re\u751Fw \u7684\u3001\uFF0C| \u4EBA\u4ECB\u76F4\u63A5\u628A\u4E24\u53F7\u5C0F\u80FD\u786C\u751F\u751F\u5168\u90E8\u5F52\u4E3ATO<\u4E30 \u4E8660\u95E8\u4EBA\u201C\u5929AS\u4EBA", "source": "ocr", "bvid": "BV1uJ2GYrESa", "t": 185, "author": "" }, { "tier": "T0", "ctx": "\u5C0F\u7EFF\u718A \u723D\u73A9\u53CC\u56DB\u6392 \u8D85\u71C3\u7ADE\u6280\u573A\u7248\u672C\u8D85\u6A21\u9635\u5BB9\u63A8\u8350\uFF01 ", "source": "title", "bvid": "BV1h1421C79V", "t": null, "author": "\u50F5\u5C38\u6559\u6388-" }, { "tier": "T4", "ctx": "\u5C0F\u7EFF\u524A\u5F31 \u4E0D\u80FD\u666E\u653B\u6210\u4E3AT4\uFF1F\u6838\u7206\u6D41\u5E26\u4F60\u91CD\u56DE\u795E\u575B\uFF01 ", "source": "title", "bvid": "BV1ayQDYiEz4", "t": null, "author": "\u50F5\u5C38\u6559\u6388-" }, { "tier": "T0", "ctx": "\u5C0F\u7EFF(\u4ECE\u4E0A\u7EBF\u81F3\u6B64\u4ECE\u6765\u6CA1\u6389\u51FA\u8FC7T0)\u3001", "source": "comment", "bvid": "BV167RTBxEtD", "t": null, "author": "\u7A9D\u662F\u7802\u5B50" }] }, { "hero": "\u53E4\u98CE\u5C0F\u751F\u6C6A\u4F26", "mentions": 2, "tierVotes": [{ "tier": "T2", "weight": 1 }, { "tier": "T0", "weight": 0.6 }], "consensus": 1.25, "consensusTier": "T1", "samples": [{ "tier": "T2", "ctx": "\u6C6A\u4F2627th) t2\u504F\u5F31(28th", "source": "comment", "bvid": "BV1bTMU63Ea2", "t": null, "author": "\u5341\u5E74\u8001\u8F6E\u6905" }, { "tier": "T0", "ctx": "\u6C6A\u4F26\u4EE5\u4E09\u5F62\u6001\u56DE\u5F52\u4E86 T0\u7EA7\u522B ", "source": "danmaku", "bvid": "BV1dT6bBrEDC", "t": null, "author": "" }] }, { "hero": "\u86CB\u5C0F\u9EC4", "mentions": 46, "tierVotes": [{ "tier": "T0", "weight": 23 }, { "tier": "T4", "weight": 7.8 }, { "tier": "T1", "weight": 6.8 }, { "tier": "T3", "weight": 3.6 }, { "tier": "T2", "weight": 3.2 }, { "tier": "T0.55", "weight": 1.2 }], "consensus": 1.29, "consensusTier": "T1", "samples": [{ "tier": "T0", "ctx": "\u5C0F\u9EC4\u65B0\u7248\u672C\u5DF2\u7ECF\u53D8\u6210\u8D85\u6A21\u89D2\u8272\u4E86 ", "source": "title", "bvid": "BV1DRsc6DEBt", "t": null, "author": "\u86CB\u5927\u7687" }, { "tier": "T0", "ctx": "\u5C0F\u9EC4\u8FD8\u662F\u8D85\u6A21", "source": "title", "bvid": "BV15uHCzQEbC", "t": null, "author": "\u50F5\u5C38\u6559\u6388-" }, { "tier": "T1", "ctx": "\u5C0F\u9EC4\u80FD\u6392t1\u5427 \u51B7\u5374\u7F29\u4E86\u5F88\u591A\u5927\u62DB\u4E5F\u7F29\u4E86\u4E00\u4E01\u70B9 \u624B\u611F\u4F18\u5316\u4E86\u4E00\u70B9\u3002\u4E3B\u8981\u662F\u5F88\u8010\u6253\u3002\u9664\u4E86\u6EDA\u52A8\u5EF6\u957F\uFF0C\u6700\u63A8\u8350\u3002\u5E26\u523A\u5C16\u58F3 \u522B\u7684\u89D2\u8272\u90FD\u662F\u6361\u5269\u4E0B\u7684\u3002", "source": "comment", "bvid": "BV14HZNYjER8", "t": null, "author": "mc\u5E7B\u5BA2" }, { "tier": "T4", "ctx": "\u5C0F\u9EC4\u5DF2\u7ECF\u6C38\u8FDC\u53D8\u6210\u4E0B\u6C34\u9053\u4E86", "source": "danmaku", "bvid": "BV14HZNYjER8", "t": null, "author": "" }] }, { "hero": "\u5143\u6C14\u4E38\u5B50", "mentions": 3, "tierVotes": [{ "tier": "T1", "weight": 0.6 }, { "tier": "T0", "weight": 0.6 }, { "tier": "T0.55", "weight": 0.6 }], "consensus": 1.33, "consensusTier": "T1.5", "samples": [{ "tier": "T1", "ctx": "\u5143\u6C14\u4E38\u5B50\u6709\u70B9\u4F4E\u4E86\u5427\uFF0C\u4F1A\u73A9\u5C31\u7B97\u6CA1\u4E13\u5C5E\u4E5F\u80FD\u6392T1", "source": "danmaku", "bvid": "BV1WymZBsE1z", "t": null, "author": "" }, { "tier": "T0", "ctx": "\u5143\u6C14\u4E38\u5B50\u5DEE\u4E0D\u591A\u90FD\u80FD\u6392\uFF0CT0\uFF0C\u4ED6\u4E24\u4E2A\u5168\u662F\u9738\u4F53", "source": "danmaku", "bvid": "BV1bTMU63Ea2", "t": null, "author": "" }, { "tier": "T0.55", "ctx": "\u5143\u6C14\u611F\u89C9\u5E94\u8BE5\u6392\u4E0D\u5230t0.5\u5427\u3002", "source": "danmaku", "bvid": "BV1bTMU63Ea2", "t": null, "author": "" }] }, { "hero": "\u86CB\u5C0F\u7EA2", "mentions": 32, "tierVotes": [{ "tier": "T0", "weight": 16.6 }, { "tier": "T4", "weight": 8 }, { "tier": "T1", "weight": 1.6 }, { "tier": "T0.55", "weight": 1 }, { "tier": "T2", "weight": 0.6 }], "consensus": 1.36, "consensusTier": "T1.5", "samples": [{ "tier": "T4", "ctx": "\u5C0F\u7EA2\u5728\u8FD9\u4E2A\u6A21\u5F0F\u53D8\u6210\u6700\u5F31\u89D2\u8272\u90DD\u53E4\u8D21 \u5C4A\u7535\u606D\u559C", "source": "ocr", "bvid": "BV1bycUz6Ep9", "t": 40, "author": "" }, { "tier": "T4", "ctx": "\u5C0F\u7EA2\u5728\u8FD9\u4E2A\u6A21\u5F0F\u53D8\u6210\u6700\u5F31\u89D2\u82727EE", "source": "ocr", "bvid": "BV1bycUz6Ep9", "t": 40, "author": "" }, { "tier": "T2", "ctx": "\u5C0F\u7EA2\u4E0D\u53EF\u80FD\u662FT2\uFF0C\u4E3A\u4EC0\u4E48\u4ED6\u80FD\u6253\u8FC7", "source": "danmaku", "bvid": "BV14HZNYjER8", "t": null, "author": "" }, { "tier": "T0", "ctx": "\u5C0F\u7EA2\u8FD9\u6837\u7684\u8D85\u6A21\u82F1\u96C4\u3002 \u800C\u4E14\uFF0C\u8FD9\u5BF9\u5C40\uFF0C\u53CC\u4EBA\u638F\u51FA", "source": "comment", "bvid": "BV1FdkBBmEiq", "t": null, "author": "\u6C38\u591C\u4E27\u949F-awa" }] }, { "hero": "\u5931\u5FC3\u718A", "mentions": 19, "tierVotes": [{ "tier": "T0", "weight": 4.6 }, { "tier": "T1", "weight": 3.6 }, { "tier": "T3", "weight": 2.2 }, { "tier": "T0.55", "weight": 1.2 }, { "tier": "T2", "weight": 1 }, { "tier": "T1.55", "weight": 0.6 }, { "tier": "T4", "weight": 0.6 }], "consensus": 1.45, "consensusTier": "T1.5", "samples": [{ "tier": "T1.55", "ctx": "\u5931\u5FC3\u718A\u53EF\u4EE5\u6392\u4E0AT1.5", "source": "danmaku", "bvid": "BV14HZNYjER8", "t": null, "author": "" }, { "tier": "T2", "ctx": "\u5931\u5FC3\u718A\u4E3A\u5565\u662FT2\uFF0C\u6709\u78BE\u538B\u8005\u624B\u7532\u5168\u9009\u8840\u91CF\u6709\u4F24\u53C8\u6709\u8840\u3002\u6709\u4E09\u4E2A\u94A9\u5B50\u5168\u9009\u4F24\u5BB3\uFF0C\u4E07\u7269\u7686\u53EF\u79D2\u3002", "source": "comment", "bvid": "BV1CG3yzGEVJ", "t": null, "author": "\u5927\u66A5" }, { "tier": "T0", "ctx": "\u5931\u5FC3\u718A\u90A3\u53EF\u662F\u9876\u7EA7\u5F00\u56E2\u4F4D\u5440\u8FD8\u662F\u6211\u4E4B\u524D\u7EAF\u7EAF\u7684\u4FE1\u4EF0\u82F1\u96C4\u73B0\u5728\u90FD\u4E0D\u600E\u4E48\u73A9\u4E86\u3002", "source": "danmaku", "bvid": "BV1KiuqzoExC", "t": null, "author": "" }, { "tier": "T0", "ctx": "\u5931\u5FC3\u718A\u548C\u4EA4\u7F5A\u5355\u8FD9\u4E2A\u7EC4\u5408\u5F88\u8D85\u6807\u7684", "source": "danmaku", "bvid": "BV1UcvQBjEYe", "t": null, "author": "" }] }, { "hero": "\u9976\u820C\u8BD7\u4EBA", "mentions": 42, "tierVotes": [{ "tier": "T0", "weight": 16.7 }, { "tier": "T4", "weight": 8 }, { "tier": "T3", "weight": 3.8 }, { "tier": "T0.55", "weight": 3.6 }, { "tier": "T2", "weight": 3.2 }, { "tier": "T1", "weight": 1.8 }, { "tier": "T2.55", "weight": 0.6 }], "consensus": 1.7, "consensusTier": "T1.5", "samples": [{ "tier": "T0", "ctx": "\u9976\u820C\u5927\u62DB\u6307\u54EA\u6253\u54EA\uFF1F\u4E00\u79D25\u5200\u9E21\u5757\u59B9\uFF01\u8D85\u71C3\u7ADE\u6280\u573A\u53CCT0\u65B0\u82F1\u96C4\u6700\u7EC6\u653B\u7565\uFF01\u8F7B\u677E\u64CD\u4F5C\u5168\u573A\uFF01 ", "source": "title", "bvid": "BV1SM4m197e7", "t": null, "author": "\u50F5\u5C38\u6559\u6388-" }, { "tier": "T1", "ctx": "\u9976\u820C\u7EC8\u4E8E\u53C8\u56DE\u5230T1\u4E86\u554A\uFF01\uFF01\uFF01\uFF01\uFF01\uFF01", "source": "danmaku", "bvid": "BV11gKVzyELm", "t": null, "author": "" }, { "tier": "T1", "ctx": "\u9976\u820C\u7EC8\u4E8E\u56DE\u5F52T1\u4E86\uFF01\uFF01\uFF01\uFF01", "source": "danmaku", "bvid": "BV11gKVzyELm", "t": null, "author": "" }, { "tier": "T0", "ctx": "\u9976\u820C\u5E26\u5438\u8840\u4E0D\u5C31\u6210\u8D85\u6A21\u7248\u523A\u732C\u4E86\u5417", "source": "danmaku", "bvid": "BV11gKVzyELm", "t": null, "author": "" }] }, { "hero": "\u96F7\u9706\u592A\u5976", "mentions": 14, "tierVotes": [{ "tier": "T2", "weight": 8.6 }, { "tier": "T1", "weight": 3 }, { "tier": "T0", "weight": 1.2 }, { "tier": "T3", "weight": 1 }, { "tier": "T1.55", "weight": 1 }, { "tier": "T4", "weight": 0.6 }], "consensus": 1.86, "consensusTier": "T2", "samples": [{ "tier": "T2", "ctx": "\u592A\u5976\u95F4\u7684\u54C1 RE\u7684)\u7ECA\u73AB \u4E0B\u7AD9\u5F3A\u5EA6:T2\u5B89\u548C\u672C\u8BAD\u6C6A4 Sr\u5FC6\u516D\u548C \u8981\u8FD9\u5374\u7684\u5C5E\u6027\u5BF9", "source": "ocr", "bvid": "BV1UcvQBjEYe", "t": 582, "author": "" }, { "tier": "T2", "ctx": "\u592A\u5976\u95F4\u7684\u54C1 RE\u7684)\u7ECA\u73AB \u4E0B\u7AD9\u5F3A\u5EA6:T2\u5B89\u548C\u672C\u8BAD\u6C6A4 Sr\u5FC6\u516D\u548C \u8981\u8FD9\u5374\u7684\u5C5E\u6027\u5BF9", "source": "ocr", "bvid": "BV1UcvQBjEYe", "t": 588, "author": "" }, { "tier": "T1", "ctx": "\u592A\u5976\u4E5F\u592A\u4F4E\u4E86\u5427\uFF0C\u6211\u73A9\u4E00\u76F4\u8FDE\u7740\u8D62\uFF0C\u672C\u4EE5\u4E3A\u80FD\u6392\u4E2AT1\u7684\uFF0C\u7ED9\u6211\u5E72\u5230\u4E053\u6765\u4E86\uFF0C\u96BE\u9053\u662F\u56E0\u4E3A\u6211\u4E22\u7684\u51C6\u5417\uFF1F[\u7B11]", "source": "comment", "bvid": "BV1HWewz5EN6", "t": null, "author": "\u75AF\u72C2\u82B1\u5C11Fxy" }, { "tier": "T4", "ctx": "\u592A\u5976\u7684\u8981\u53BB\u4E16\u4E86\u90FD\u7ED9\u6211\u524A\u6210\u4E0B\u6C34\u9053\u4E86\u7136\u540E\u51FA\u8FD9\u4E48\u4E2A\u4E09\u4F53\u4EBA", "source": "danmaku", "bvid": "BV1MumpBaEZt", "t": null, "author": "" }] }, { "hero": "\u72F8\u732B\u5927\u529B", "mentions": 13, "tierVotes": [{ "tier": "T0", "weight": 4.2 }, { "tier": "T3", "weight": 3 }, { "tier": "T2", "weight": 2 }, { "tier": "T0.55", "weight": 1 }, { "tier": "T4", "weight": 1 }, { "tier": "T1.55", "weight": 1 }], "consensus": 1.89, "consensusTier": "T2", "samples": [{ "tier": "T0.55", "ctx": "\u72F8\u732B\u5386\u7ECF\u4E09\u8D5B\u5B63\u9006\u88AD\u5C01\u795E\uFF0C\u539A\u76FE+\u77EDCD+\u7729\u6655\u6280\u80FD\u7EC4\u5408\u6210\u5C31T0.5\u638C\u63A7\u578B\u5766\u514B - \u{1F4A3}\u6CD5\u5854\u6728\u4E43\u4F0A\u4ECET0\u6ED1\u843DT0.5\uFF0C\u5927\u62DB\u6613\u88AB\u6253\u65AD\u5BFC\u81F4\u6218\u7565\u4EF7\u503C\u9510\u51CF - \u{1F9DF}", "source": "comment", "bvid": "BV1CG3yzGEVJ", "t": null, "author": "AI\u5168\u6587\u603B\u7ED3" }, { "tier": "T0", "ctx": "\u72F8\u732B\u5F3A\u7684\u8D85\u6807\u4E86\u6211\u6253\u4E8620\u591A\u628A\uFF0C\u786C\u751F\u751F\u6CA1\u9047\u5230\u4E00\u53EA[\u7B11\u54ED]", "source": "comment", "bvid": "BV1UcvQBjEYe", "t": null, "author": "\u5927\u83E0\u841D706" }, { "tier": "T2", "ctx": "\u72F8\u732B \u5C0F\u8C61 t2\uFF1A\u9E21\u5757\u59B9 \u5C0F\u718A \u5931\u5FC3 \u888B\u9F20 ", "source": "comment", "bvid": "BV1WqNaeiEQh", "t": null, "author": "\u957F\u591C\u6708\u4E09\u4E03" }, { "tier": "T0", "ctx": "\u72F8\u732B\u53EF\u4EE5\u4E0AT0\u7684\uFF0C\u57FA\u672C\u53EF\u4EE5\u514B\u5168\u89D2\u8272", "source": "comment", "bvid": "BV1WqNaeiEQh", "t": null, "author": "\u96C7\u6FEF" }] }, { "hero": "\u5C0F\u592A\u9633\u8475\u8475", "mentions": 3, "tierVotes": [{ "tier": "T0", "weight": 1 }, { "tier": "T0.55", "weight": 0.6 }, { "tier": "T4", "weight": 0.6 }], "consensus": 1.91, "consensusTier": "T2", "samples": [{ "tier": "T0.55", "ctx": "\u5C0F\u592A\u9633\u8475\u8475\uFF1A\u6211\u7684\u88AB\u52A8BUG\u6709\u6CA1\u6709\u4FEE\uFF1F\u6CA1\u4FEE\u7684\u8BDD\u90A3\u6211\u662F\u4E0D\u662FT0.5\uFF1F", "source": "danmaku", "bvid": "BV1WqNaeiEQh", "t": null, "author": "" }, { "tier": "T0", "ctx": "\u8475\u8475\u4E0AT0\uFF01\uFF01\uFF01", "source": "comment", "bvid": "BV1btKNzcEGB", "t": null, "author": "\u9762\u5305\u7684\u9762\u5305\u5C51" }, { "tier": "T4", "ctx": "\u8475\u8475\u662F\u4E0B\u6C34\u9053", "source": "danmaku", "bvid": "BV1fz9cYCEi5", "t": null, "author": "" }] }, { "hero": "\u9B54\u9B3C\u86CB", "mentions": 44, "tierVotes": [{ "tier": "T3", "weight": 17.4 }, { "tier": "T0", "weight": 10.4 }, { "tier": "T1", "weight": 6.6 }, { "tier": "T2", "weight": 3.6 }, { "tier": "T0.55", "weight": 2.8 }, { "tier": "T4", "weight": 1.8 }], "consensus": 1.92, "consensusTier": "T2", "samples": [{ "tier": "T3", "ctx": "\u9B54\u9B3C\u86CB\u5D1B\u8D77\uFF1FT3\u6700\u591A\u7684\u4E00\u96C6 \u8D85\u71C3\u8089\u76FE\u5168\u82F1\u96C4\u5F3A\u5EA6\u68AF\u5EA6\u6392\u884C\uFF01 ", "source": "title", "bvid": "BV1qnH6z2EWf", "t": null, "author": "\u50F5\u5C38\u6559\u6388-" }, { "tier": "T3", "ctx": "\u9B54\u9B3C\u86CB\u65B0\u8D5B\u5B63\u8FD8\u662FT3\uFF1F\u516D\u5927\u804C\u4E1A\u6700\u7EC8\u7BC7\uFF01\u8D85\u71C3\u5766\u514B\u68AF\u5EA6\u6392\u884C\uFF01 ", "source": "title", "bvid": "BV1WgBmBvEFq", "t": null, "author": "\u50F5\u5C38\u6559\u6388-" }, { "tier": "T0", "ctx": "\u9B54\u9B3C\u86CB\u7684\u51B2\u950B\u8DDD\u79BB\uFF0C\u8FD9\u5F20\u5361\u7684\u5F3A\u5EA6\u90FD\u5FEB\u8FDC\u8D85\u98D8\u5FFD\u4E0D\u5B9A\u4E86 \u7A81\u7136\u60CA\u5413\uFF1A\u8FD9\u5F20\u5F88\u96BE\u8BC4\uFF0C\u4E0D\u8FC7\u6211\u559C\u6B22 \u91CD\u578B\u54B8\u9C7C\uFF1A\u5C41\u6843\u59D0\u59D0\uFF0C\u5982\u679C\u6211\u8BF4\u8FD9\u5F20\u5361\u724C\u7684\u5F3A\u5EA6\u4E0D\u5982\u6EDE\u7559\u88C5\u7F6E\u4F60\u4F1A\u4E0D\u4F1A\u751F\u6C14[\u7B11\u54ED] \u54B8\u9C7C\u65A9\uFF1A\u6211\u89C9\u5F97\u53EF\u4EE5\uFF0C\u4F46\u5176\u5B9E\u8D85\u6807\u4E86\uFF0C\u589E\u52A0\u4E4B\u540E\u4E00\u6280\u80FD180%\u500D\u7387\uFF0C\u751A\u81F3\u8FD8\u80FD\u9644\u5E26\u751F\u547D\u503C", "source": "comment", "bvid": "BV14MbHzbEC9", "t": null, "author": "\u871C\u62C9\u4E0D\u73A9\u7AF9\u6708" }, { "tier": "T0", "ctx": "\u9B54\u9B3C\u86CB\u4E0D\u7B97\u5417\uFF1F\u73B0\u572832\u8D5B\u5B63\uFF0C\u4F60\u7BA1\u9B54\u9B3C80\u4E07\u8840\u8FD8\u4E0D\u8D85\u6807\u3002", "source": "danmaku", "bvid": "BV14MbHzbEC9", "t": null, "author": "" }] }, { "hero": "\u6DD8\u6C14\u4E38\u5B50", "mentions": 1, "tierVotes": [{ "tier": "T2", "weight": 2.5 }], "consensus": 2, "consensusTier": "T2", "samples": [{ "tier": "T2", "ctx": "\u6DD8\u6C14\u4E38\u5B50:\u68AF\u5EA6\u4ECEt2\u4E00\u8DC3\u81F3t0 \u6709\u4F4F\u654C\u65B9\u7834\u7EFC\u5C31\u662F\u65E0\u9650\u63A8\u4EBA\u52A0\u4E0A\u6700\u9AD8\u9891\u7387\u7684\u666E\u653B \u4E0D\u8FC7\u8FD8\u662F\u5BB3\u6015\u8DF3\u8DC3\u952E\u548C\u865A\u5F31\uFF0C\u64CD\u4F5C\u7A7A\u95F44smRiUi", "source": "ocr", "bvid": "BV1Z4jC6hEnm", "t": 40, "author": "" }] }, { "hero": "\u6668\u66E6\u9A91\u58EB\u857E\u5A1C", "mentions": 2, "tierVotes": [{ "tier": "T1", "weight": 1 }, { "tier": "T0.55", "weight": 1 }], "consensus": 2, "consensusTier": "T2", "samples": [{ "tier": "T1", "ctx": "\u857E\u5A1C\u300110th\u5C0F\u8C61\u300114th\u9A6C\u300115th\u80D6\u732B) t1\u504F\u5F3A(25th\u888B\u9F20\u300119th", "source": "comment", "bvid": "BV1bTMU63Ea2", "t": null, "author": "\u5341\u5E74\u8001\u8F6E\u6905" }, { "tier": "T0.55", "ctx": "\u857E\u5A1C\u4F4E\u4E86\uFF0C\u8D77\u7801\u5F97\u662FT0.5[\u5FAE\u7B11]", "source": "comment", "bvid": "BV1bTMU63Ea2", "t": null, "author": "\u857E\u5A1C\u4FE1\u4EF0\u73A9\u5BB6" }] }, { "hero": "\u5200\u76FE\u72D7", "mentions": 2, "tierVotes": [{ "tier": "T4", "weight": 1 }, { "tier": "T0", "weight": 0.6 }], "consensus": 2.5, "consensusTier": "T2.5", "samples": [{ "tier": "T4", "ctx": "\u5200\u76FE\u72D7\u8868\u793A :\u8AB0\u8AAA\u591A\u5566\u5566\u5566\u5566 \u662F\u6700\u5F31\u7684\u5361\u724C \u6211\u600E\u9EBC\u4E0D\u89BA\u5F97", "source": "comment", "bvid": "BV16DLb6REr7", "t": null, "author": "wqqauwa" }, { "tier": "T0", "ctx": "\u5200\u76FE\u72D7\u53EF\u4EE5t0", "source": "danmaku", "bvid": "BV1bTMU63Ea2", "t": null, "author": "" }] }, { "hero": "\u5C0F\u8C61\u54C6\u54C6", "mentions": 3, "tierVotes": [{ "tier": "T4", "weight": 8.3 }, { "tier": "T0", "weight": 3.1 }], "consensus": 2.91, "consensusTier": "T3", "samples": [{ "tier": "T0", "ctx": "\u54C6\u54C6\u5165\u5168 \u66FE\u6392\u5F3A\u5EA6\u6C6AT0\u660CNma ETA\u5FC6=\u3002\u5168 \u4F60\u5C31\u7B49\u7740\u4EBA\u88AB;\u62B1\u4E8C\u54582", "source": "ocr", "bvid": "BV1UcvQBjEYe", "t": 234, "author": "" }, { "tier": "T4", "ctx": "\u5C0F\u8C61\u54C6\u54C6\u662F\u6700\u5F31\u82F1\u96C4\uFF1F\u4E00\u5206\u949F\u6559\u4F1A\u4F60\u7248\u672C\u6700\u5F3A\u63A7\u5236\u738B\uFF01 ", "source": "title", "bvid": "BV1hE42157Ae", "t": null, "author": "\u50BB\u86CB\u5B50\u5976\u916A" }, { "tier": "T0", "ctx": "\u5C0F\u8C61\u54C6\u54C6\u65E0\u8BBA\u662F\u9AD8\u7AEF\u5C40\u8FD8\u662F\u4F4E\u7AEF\u5C40\u6211\u611F\u89C9\u5F3A\u5EA6\u662FT0!", "source": "danmaku", "bvid": "BV1seW5zfEBD", "t": null, "author": "" }] }, { "hero": "\u523A\u732C\u7EF7\u7EF7", "mentions": 1, "tierVotes": [{ "tier": "T5", "weight": 2.5 }], "consensus": 3, "consensusTier": "T3", "samples": [{ "tier": "T5", "ctx": "\u7EF7\u7EF7\u4E0Ame\u5212\u4E2D-4\u62BCS\u80F8[N/ \u4E0A\u548C\u5230235TUE\u4EBA\u5230E\u4EBA\u76847 \u51685SRAT51\u4E00\u5FC6)\u6151\u4E24\u6109 \u8FD9\u7A76\u5B63\u603B\u7B97\u662F\u6709\u673A\u4F1A2zw.\u5C45) ERHVREIN\u5230\u672C\u7684\u533A\u5349", "source": "ocr", "bvid": "BV1seW5zfEBD", "t": 390, "author": "" }] }];

  // algo/corpus.mjs
  var cardW = new Map(MINED_CARD_STATS.map((c) => [c.name, c.weighted]));
  var CARD_NAMES = MINED_CARD_STATS.map((c) => c.name).sort((a, b) => b.length - a.length);
  var hcW = /* @__PURE__ */ new Map();
  for (const row of MINED_HERO_CARD) for (const c of row.cards) hcW.set(`${row.hero}::${c.card}`, c.weight);
  var habitIdx = /* @__PURE__ */ new Map();
  for (const h of MINED_HABITS) {
    if (!h.hero) continue;
    for (const c of CARD_NAMES) {
      if (!h.ctx.includes(c)) continue;
      const k = `${h.hero}::${c}`;
      const cur = habitIdx.get(k) || { kind: h.kind, boost: 0, count: 0 };
      cur.count++;
      cur.boost = Math.min(0.45, cur.boost + 0.05);
      habitIdx.set(k, cur);
    }
  }
  function corpusCardWeight(name) {
    return cardW.get(name) || 0;
  }
  function corpusHeroCardWeight(hero, card) {
    if (!hero || !card) return 0;
    return hcW.get(`${hero}::${card}`) || 0;
  }
  function corpusHeroHeat(name) {
    const h = MINED_HERO_STATS.find((x) => x.name === name);
    return h ? h.weighted : 0;
  }
  function corpusHeroSenti(name) {
    const h = MINED_HERO_STATS.find((x) => x.name === name);
    if (!h) return { power: 0, nerfPressure: 0 };
    const strong = h.senti["\u5F3A"] || 0, weak = h.senti["\u5F31"] || 0, nerf = h.senti["\u524A"] || 0, buff = h.senti.Buff || 0;
    return { power: strong - weak, nerfPressure: nerf, buffMomentum: buff };
  }
  function corpusHabitMatch(hero, card) {
    if (!hero || !card) return null;
    return habitIdx.get(`${hero}::${card}`) || null;
  }
  function corpusCombos(hero) {
    const row = MINED_COMBOS.find((x) => x.hero === hero);
    return row ? row.combos : [];
  }
  function habitsFor(kind) {
    return MINED_HABITS.filter((h) => h.kind === kind);
  }

  // algo/card_eval.mjs
  var QUALITY_MULT = { \u81F3\u81FB: 1.35, \u7D2B: 1.15, \u84DD: 1 };
  var PHASE_W = {
    prep: { hp: 1.2, regen: 1.2, gold: 1.3, cdr: 0.8, ap: 0.6, sp: 0.6, def: 1, as: 0.5, mobility: 0.7 },
    early: { hp: 1, regen: 0.9, gold: 1.1, cdr: 0.9, ap: 1, sp: 1, def: 0.9, as: 0.9, mobility: 0.8 },
    mid: { hp: 0.95, regen: 0.7, gold: 0.8, cdr: 1.1, ap: 1.25, sp: 1.25, def: 0.9, as: 1.1, mobility: 1 },
    late: { hp: 1.15, regen: 0.9, gold: 0.5, cdr: 1.2, ap: 1.1, sp: 1.1, def: 1.1, as: 1.1, mobility: 1.1 },
    laning: { hp: 1.05, regen: 1.1, gold: 1.1, cdr: 0.9, ap: 0.9, sp: 0.9, def: 1, as: 0.9, mobility: 0.8 }
  };
  var phaseKey = (d) => d.phase === "prep" || d.phase === "early" || d.phase === "mid" || d.phase === "late" ? d.phase : d.phase;
  function enemyProfile(enemies) {
    const hs = enemies.map((e) => byName[e] || HEROES.find((h) => e.includes(h.name))).filter(Boolean);
    const tanks = hs.filter((h) => h.cls === "\u5766\u514B").length;
    const assassins = hs.filter((h) => h.cls === "\u523A\u5BA2").length;
    const supports = hs.filter((h) => h.cls === "\u8F85\u52A9").length;
    const ranged = hs.filter((h) => ["\u6CD5\u5E08", "\u5C04\u624B"].includes(h.cls)).length;
    const avgEngage = hs.length ? hs.reduce((a, h) => a + h.engage, 0) / hs.length : 5;
    return { tanks, assassins, supports, ranged, avgEngage, hs };
  }
  function ownedProfile(owned) {
    const prof = { ap: 0, sp: 0, hp: 0, ad: 0, rd: 0, as: 0, cdr: 0, pen: 0, mpen: 0, crit: 0, mcrit: 0, ls: 0, heal: 0, shield: 0, ms: 0 };
    for (const name of owned) {
      const c = resolveCard(name);
      if (!c) continue;
      for (const [k, v] of Object.entries(c.stats || {})) if (k in prof) prof[k] += v;
    }
    return prof;
  }
  function scoreCard(cardName, state, derived, ctx = {}) {
    const card = resolveCard(cardName);
    if (!card) return null;
    const hero = byName[state.hero] || HEROES.find((h) => (state.hero || "").includes(h.name));
    const cls = hero ? hero.cls : "\u7279\u6B8A";
    const aff = hero && AFFINITY[hero.name] || {};
    const needBase = CLASS_NEEDS[cls] || CLASS_NEEDS["\u7279\u6B8A"];
    const pk = phaseKey(derived);
    const phW = PHASE_W[pk] || PHASE_W.mid;
    const ep = enemyProfile(state.enemies);
    const own = ownedProfile(state.owned);
    const reasons = [];
    let score = 0;
    const scales = aff.scales || {};
    const isMagicHero = (scales.sp || 0) > (scales.ap || 0) || cls === "\u6CD5\u5E08";
    const isPhysHero = (scales.ap || 0) > (scales.sp || 0) || ["\u6218\u58EB", "\u523A\u5BA2", "\u5C04\u624B"].includes(cls);
    const TYPE_PENALTY = { ap: 0.3, crit: 0.35, pen: 0.35, ls: 0.5, sp: 0.3, mpen: 0.35, mcrit: 0.35, mls: 0.5 };
    for (const [attr, value] of Object.entries(card.stats || {})) {
      const needs = CARD_ATTR_TO_NEED[attr] || ["damage"];
      let w = 0;
      for (const n of needs) w += (needBase[n] ?? 0.5) * (phW[needs.includes("damage") ? "ap" : n] ?? 1);
      if (aff.scales && attr in aff.scales) w *= aff.scales[attr];
      if (attr in own && own[attr] > 0) w *= 1 / (1 + own[attr] / 90);
      if (isMagicHero && ["ap", "crit", "pen"].includes(attr)) w *= TYPE_PENALTY[attr];
      if (isPhysHero && ["sp", "mpen", "mcrit"].includes(attr)) w *= TYPE_PENALTY[attr];
      score += value * w;
      if (value > 0 && w > 0.6) reasons.push(`+${attr}${value}\uFF08\u804C\u4E1A\u9700\u6C42\xD7${w.toFixed(2)}\uFF09`);
    }
    const eff = card.effect || {};
    if (eff.damageReduction && state.hpPct < 70) {
      score += eff.damageReduction * 1.4;
      reasons.push(`\u51CF\u4F24${eff.damageReduction}%\uFF08\u4F4E\u8840\u7EBF\u4EF7\u503C\u2191\uFF09`);
    }
    if (eff.emergencyLs && state.hpPct < 45) {
      score += eff.emergencyLs * 1.6;
      reasons.push(`\u6FD2\u5371\u5438\u8840${eff.emergencyLs}%`);
    }
    if (eff.emergencyShield && state.hpPct < 40) {
      score += eff.emergencyShield * 1.5;
      reasons.push(`\u6FD2\u5371\u62A4\u76FE${eff.emergencyShield}%\u6700\u5927\u751F\u547D`);
    }
    if (eff.execute && ep.hs.some((e) => e.hp < 420)) {
      score += eff.execute * 1.2;
      reasons.push("\u65A9\u6740\u4F4E\u8840\u91CF\u8106\u76AE");
    }
    if (eff.executeHeal && state.alliesHpPct.some((x) => x < 40)) {
      score += eff.executeHeal * 1.5;
      reasons.push("\u4FDD\u6B8B\u8840\u961F\u53CB");
    }
    if (eff.pctHpDmg || eff.pctHpBurn || eff.pctTargetMissingHp) {
      const vsTank = ep.tanks > 0 ? 1.8 : 1;
      score += 30 * vsTank * (aff.scales?.hp ? 1.2 : 1);
      reasons.push(`\u767E\u5206\u6BD4\u751F\u547D\u4F24\u5BB3${ep.tanks ? "\uFF08\u514B\u5236\u654C\u65B9\u5766\u514B\xD71.8\uFF09" : ""}`);
    }
    if (eff.antiHeal && (ep.supports > 0 || ep.hs.some((e) => ["\u4ED4\u4ED4\u718A", "\u86CB\u5C0F\u7EFF", "\u50F5\u5C38\u535A\u58EB", "\u5931\u5FC3\u718A", "\u857E\u5A1C"].includes(e.name)))) {
      score += 45;
      reasons.push(`\u51CF\u759740%\uFF08\u9488\u5BF9\u654C\u65B9\u6CBB\u7597${ep.supports}\u4EBA\uFF09`);
    }
    if (eff.antiTank && ep.tanks > 0) {
      score += 40 * ep.tanks;
      reasons.push(`\u5DE8\u4EBA\u730E\u624B\u4F53\u578B\u589E\u4F24\uFF08\u5BF9\u9762${ep.tanks}\u5766\u514B\uFF09`);
    }
    if (eff.antiCrit && ep.hs.some((e) => ["\u529D\u5B66\u5C0F\u5B50", "\u4ED9\u4EBA\u638C\u4E18\u4E18", "DongDong\u7F8A", "\u86CB\u5C0F\u7C89", "\u7476\u5149\u661F\u661F\u9A6C"].includes(e.name))) {
      score += 30;
      reasons.push("\u53CD\u666E\u653B\u66B4\u51FB");
    }
    if (eff.thorns && ep.avgEngage >= 7) {
      score += 25;
      reasons.push("\u53CD\u4F24\u514B\u5236\u8FD1\u6218\u8D34\u8138");
    }
    if (eff.snowball) {
      const need = state.mode === "arena" ? 6 : 12;
      const prog = Math.min(1, state.kills / need);
      if (prog >= 1) {
        score += 55;
        reasons.push(`\u96EA\u7403\u5361\u5DF2\u89E6\u53D1(${state.kills}/${need}\u51FB\u6740)`);
      } else score *= 0.35 + prog * 0.5, reasons.push(`\u96EA\u7403\u5361\u672A\u89E6\u53D1(${state.kills}/${need})\uFF0C\u6309\u8FDB\u5EA6\u6298\u4EF7`);
    }
    if (eff.snowballHp && cls === "\u5766\u514B") {
      const prog = Math.min(1, state.kills / 6);
      score *= 0.4 + prog * 0.6;
      if (prog > 0) reasons.push(`\u96EA\u7403\u6210\u957F\u9700\u51FB\u6740\u53E0\u52A0(${state.kills}/6)`);
    }
    if (eff.surviveDeath && derived.snowball < 0) {
      score += 40;
      reasons.push("\u5BB9\u9519\uFF08\u52A3\u52BF\u5C40\uFF09");
    }
    if (eff.levelGapDmg && ctx.myLevelAdvantage) {
      score += 30;
      reasons.push("\u7B49\u7EA7\u538B\u5236\u589E\u4F24");
    }
    if (eff.levelAmp && (state.mode === "mad" || state.round >= 4)) {
      score += 35;
      reasons.push("\u5347\u7EA7\u5C5E\u6027\u653E\u5927");
    }
    if (eff.gold || eff.goldPct) {
      const ecoNeed = state.mode === "brawl" ? 1.2 : 1;
      score += ((eff.gold || 0) + (eff.goldPct || 0) * 0.5) * ecoNeed * (state.economyPressure > 0 ? 1.3 : 1);
      reasons.push(`\u7ECF\u6D4E\u5361\uFF08\u6BCF\u56DE\u5408\u91D1\u5E01\uFF09`);
    }
    if (eff.objective && (state.objectives.talismanSpawnSec != null || state.mode !== "arena")) {
      score += 20;
      reasons.push("\u795E\u7B26\u4F53\u7CFB");
    }
    if (eff.questAggro && state.round <= 7 && derived.kdDiff >= 0) {
      score += 35;
      reasons.push("\u795E\u79D8\u4EFB\u52A1\uFF1A2\u56DE\u5408\u51FB\u67403/6\u2192\u9AD8\u7A00\u6709\u5361\uFF08\u7B2C7\u56DE\u5408\u540E\u7EDD\u7248\uFF09");
    }
    if (eff.mobility && ep.assassins > 0) {
      score += 20;
      reasons.push("\u673A\u52A8\u53CD\u523A\u5BA2");
    }
    if (eff.block && ep.avgEngage >= 8) {
      score += 20;
      reasons.push("\u683C\u6321\u8D34\u8138\u8FD1\u6218");
    }
    if (eff.defToHeal && cls === "\u5766\u514B") {
      score += 25;
      reasons.push("\u53CC\u9632\u8F6C\u6CBB\u7597\u5F3A\u5EA6\uFF08\u5B98\u65B9 0.14-0.35%/\u70B9\uFF09");
    }
    if (eff.dashShield || eff.dashDef || eff.dashAmp) {
      const needMob = needBase.mobility || 0.5;
      score += 25 * needMob;
      reasons.push("\u4F4D\u79FB\u8054\u52A8");
    }
    if (eff.cc && needBase.cc > 0.6) {
      score += 20;
      reasons.push("\u8865\u5145\u63A7\u5236");
    }
    if (eff.healPct && needBase.sustain > 0.7) {
      score += 20;
    }
    if (eff.shieldSpPct) {
      const spScale = aff.scales?.sp || (cls === "\u6CD5\u5E08" ? 1 : 0.4);
      const bonus = eff.shieldSpPct / 100 * 45 * spScale;
      score += bonus;
      reasons.push(`\u6CD5\u653B\u8F6C\u5316\u62A4\u76FE(+${eff.shieldSpPct}%\u6CD5\u653B\uFF0C\u5B98\u65B9)`);
    }
    if (!reasons.length) {
      const effCount = Object.keys(eff).length;
      if (effCount) {
        score += 12 + effCount * 4;
        reasons.push(`\u7279\u6B8A\u6548\u679C\u5361\uFF08${Object.keys(eff).slice(0, 3).join("/")}\uFF09`);
      }
    }
    if (eff.skillThenAuto && hero) {
      const skillHeavy = ["\u5B81\u7EA2\u591C", "\u9B54\u9B3C\u86CB", "\u53CC\u9762\u6559\u5E08\u6797\u91CE", "\u86CB\u5C0F\u7EA2", "\u51B7\u9762\u5343\u91D1\u7AF9\u6708", "\u86CB\u5C0F\u9ED1"].includes(hero.name);
      score *= skillHeavy ? 1.25 : 1.1;
      reasons.push("\u6280\u80FD-\u666E\u653B\u8054\u52A8\u5361");
    }
    if ((eff.autoAmp || eff.chain) && hero && ["\u5C04\u624B", "\u6218\u58EB"].includes(hero.cls) && (aff.scales?.as || 0) >= 0.6) {
      score *= 1.2;
      reasons.push("\u666E\u653B\u6D41\u5F3A\u5316");
    }
    if (eff.battery && hero && ["\u6CD5\u5E08"].includes(hero.cls)) {
      score += 15;
    }
    if (eff.globalCdr) {
      const cdrNeed = needBase.cooldown || 0.5;
      score += 30 * cdrNeed * (1 - Math.min(0.7, own.cdr / 40));
      reasons.push(`\u5168\u6280\u80FD\u51B7\u5374\u538B\u7F29\uFF08\u5DF2\u5806CDR ${own.cdr}%\uFF09`);
    }
    if (eff.cdReset) {
      score *= 1.05;
    }
    if (card.synergyHero && hero && (hero.name.includes(card.synergyHero) || card.synergyHero.includes(hero.name))) {
      score *= 1.3;
      reasons.push(`\u82F1\u96C4\u4E13\u5C5E\u534F\u540C\uFF08${card.synergyHero}\uFF09`);
    }
    if (card.name === "\u91CD\u542F\u56DE\u54CD" && hero && /蛋小黄|失心熊|极光女神|刺猬绷绷|袋鼠嘟宝|僵尸博士|玫瑰骑士|雷霆太奶|大祭司木西恩|圆圆子/.test(hero.name)) {
      score *= 1.4;
      reasons.push("\u91CD\u542F\u56DE\u54CD\u5B98\u65B9\u9002\u914D\u82F1\u96C4");
    }
    if (card.name === "\u4ED4\u4ED4\u718A\u7684\u793C\u7269" && hero && (hero.cls === "\u8F85\u52A9" || state.allies.some((a) => a.includes("\u4ED4\u4ED4\u718A")))) {
      score *= 1.25;
      reasons.push("\u8F85\u52A9\u4F53\u7CFB\u793C\u7269\u5361");
    }
    if (card.name === "\u8D85\u5B89\u5168\u6C14\u56CA" && state.owned.some((o) => o.includes("\u5B89\u5168\u6C14\u56CA"))) {
      score *= 1.5;
      reasons.push("\u9700\u6301\u6709\u5B89\u5168\u6C14\u56CA\uFF1A\u5C42\u6570\xD73");
    }
    const cw = corpusCardWeight(card.name);
    const hw = corpusHeroCardWeight(hero?.name, card.name);
    if (cw > 0) {
      score *= 1 + Math.min(0.5, cw / 4e3);
      reasons.push(`\u8BED\u6599\u70ED\u5EA6 ${cw.toFixed(0)}`);
    }
    if (hw > 0) {
      score *= 1 + Math.min(0.6, hw / 300);
      reasons.push(`\u8BE5\u82F1\u96C4\u653B\u7565\u9AD8\u9891\u63D0\u53CA(${hw.toFixed(1)})`);
    }
    const q = Array.isArray(card.quality) ? card.quality.sort((a, b) => (QUALITY_MULT[b] || 1) - (QUALITY_MULT[a] || 1))[0] : card.quality;
    if (q && QUALITY_MULT[q]) score *= QUALITY_MULT[q];
    if (card.mode === "brawl" && state.mode === "arena") score *= 0.3;
    if (card.mode === "arena" && state.mode === "brawl") score *= 0.35;
    const habit = corpusHabitMatch(hero?.name, card.name);
    if (habit) {
      score *= 1 + habit.boost;
      reasons.push(`\u793E\u533A/\u9AD8\u5206\u6BB5\u4E60\u60EF ${habit.kind}`);
    }
    return { card, score: Math.round(score * 10) / 10, reasons: reasons.slice(0, 6) };
  }
  function evaluateOffers(state, derived, ctx = {}) {
    const out = [];
    for (const name of state.offers) {
      const r = scoreCard(name, state, derived, ctx);
      if (r) out.push(r);
    }
    out.sort((a, b) => b.score - a.score);
    return out;
  }

  // algo/data/skills.mjs
  var SKILLS = {
    \u86CB\u5C0F\u7EA2: {
      \u62D4\u5200\u65A9: { dmg: { base: 10, coefAd: 0.65 }, cd: 8, cast: 0.3, cc: 0, mob: 4, note: "\u8FD0\u52A8\u503C50+30%\u79FB\u901F3s" },
      \u7834\u5200\u5F0F: { dmg: { base: 25, coefAd: 1.15 }, cd: 9, cast: 0.5, cc: 0.3, note: "\u4E09\u6BB515+75%/20+80%/25+115%\uFF1B\u62A4\u76FE100%\u7269\u653B" },
      \u8D85\u71C3\u767B\u573A: { dmg: { base: 80, coefAd: 1.4 }, cd: 35, cast: 0.6, cc: 0.5, note: "\u8303\u56F4\u7206\u53D1" }
    },
    \u86CB\u5C0F\u9EC4: {
      \u65CB\u98CE\u65A9: { dmg: { base: 30, coefAd: 0.8 }, cd: 4, cast: 0.4, cc: 0, note: "\u7AD9\u64B8AOE \u6BCF\u7EA7\u6210\u957F10" },
      \u5251\u6C14\u6CE2: { dmg: { base: 25, coefAd: 0.7 }, cd: 6, cast: 0.35, cc: 0 },
      \u6EDA\u52A8: { dmg: { base: 20, coefAd: 0.5 }, cd: 18, cast: 0.5, cc: 0.4, mob: 12 }
    },
    \u9B54\u9B3C\u86CB: {
      \u51B2\u950B: { dmg: { base: 25, coefAd: 0.6 }, cd: 6, cast: 0.4, cc: 0.3, mob: 10, note: "\u671F\u95F4\u53D7\u4F24-30%\uFF0C0.5s\u540E\u53EF\u6253\u65AD" },
      \u70AE\u62F3: { dmg: { base: 35, coefAd: 0.9 }, cd: 8, cast: 0.35, cc: 0.2 },
      \u8FC7\u80A9\u6454: { dmg: { base: 45, coefAd: 1.1 }, cd: 20, cast: 0.4, cc: 1, note: "\u6295\u6280+\u9884\u8F93\u5165" }
    },
    \u5B81\u7EA2\u591C: {
      \u70DB\u795E\u5251\u672F: { dmg: { base: 30, coefAd: 0.85 }, cd: 7, cast: 0.35, cc: 0 },
      \u5347\u9F99: { dmg: { base: 25, coefAd: 0.6 }, cd: 10, cast: 0.3, cc: 1, mob: 6, note: "\u7A33\u5B9A\u51FB\u98DE" },
      \u5251\u9E23: { dmg: { base: 20, coefAd: 1.3 }, cd: 4, cast: 0.25, note: "\u5F3A\u5316\u666E\u653B" }
    },
    \u53CC\u9762\u6559\u5E08\u6797\u91CE: {
      \u7269\u7406\u6559\u5BFC: { dmg: { base: 20, coefAd: 0.5 }, cd: 7, cast: 0.3, cc: 0.2 },
      \u95EA\u4EAE\u51FA\u51FB: { dmg: { base: 45, coefAd: 0.9 }, cd: 8, cast: 0.35, cc: 0.3, mob: 8 },
      \u6A2A\u626B\u5168\u573A: { dmg: { base: 100, coefAd: 0.9 }, cd: 4.5, cast: 0.5, cc: 0.4, note: "70/85/100/115+90%" },
      \u653E\u5B66\u94C3: { dmg: { base: 60, coefAd: 1 }, cd: 6, cast: 0.4, note: "\u7EDD\u62DBCD8/7/6\uFF1B\u5207\u5F62\u600120%\u79FB\u901F2s" }
    },
    \u5C0F\u706B\u82D7\u71C3\u71C3: {
      \u7206\u71C3: { dmg: { base: 40, coefSp: 0.3, extra: "5%\u76EE\u6807\u6700\u5927\u751F\u547D" }, cd: 7, cast: 0.3, cc: 0 },
      \u7206\u88C2\u731B\u51FB: { dmg: { base: 45, coefSp: 0.5 }, cd: 9, cast: 0.4, cc: 0.3 },
      \u98DE\u706B\u6D41\u661F: { dmg: { base: 88, coefSp: 0.4 }, cd: 30, cast: 0.6, cc: 0.5, mob: 10 }
    },
    \u5200\u76FE\u72D7: {
      \u76FE\u51FB: { dmg: { base: 25, coefAd: 0.5 }, cd: 6, cast: 0.3, cc: 0.5, note: "\u4F24\u5BB3+\u51CF\u901F" },
      \u95EA\u907F: { dmg: { base: 0 }, cd: 10, cast: 0.2, mob: 5, note: "\u7FFB\u6EDA+\u62A4\u76FE+\u514D\u4F24" },
      \u534E\u4E3D\u8C22\u5E55: { dmg: { base: 60, coefAd: 0.9 }, cd: 28, cast: 0.5, cc: 0.8, note: "\u7EC8\u7ED3\u5931\u8861+\u56DE\u8840" }
    },
    \u86CB\u5C0F\u84DD: {
      \u9AD8\u80FD\u6FC0\u5149: { dmg: { base: 20, coefSp: 1.5 }, cd: 7, cast: 0.4, cc: 0, note: "\u7CFB\u65701.6(2025-04)" },
      \u8D85\u80FD\u6FC0\u5149: { dmg: { base: 90, coefSp: 1.2 }, cd: 32, cast: 0.8, cc: 0.3, note: '\u793E\u533A"\u4E00\u53D1\u79D2\u5B81\u7EA2\u591C"' }
    },
    \u753B\u4E2D\u5C11\u5973\u683C\u857E: {
      \u73CD\u73E0\u620F\u6CD5: { dmg: { base: 45 }, cd: 8, cast: 0.35, cc: 0.2 },
      \u73CD\u73E0\u9707\u8361: { dmg: { base: 25, coefSp: 1.3 }, cd: 22, cast: 0.5, cc: 0.4 },
      \u73CD\u73E0\u5370\u8BB0\u5F15\u7206: { dmg: { base: 0, coefSp: 1.4 }, cd: 9, cast: 0.2, note: "\u6EE1\u5C42\u7206\u53D1140%\u6CD5\u653B" }
    },
    \u4E3D\u8299\u5361: {
      \u5965\u80FD\u6CD5\u7403: { dmg: { base: 20, coefSp: 0.8 }, cd: 4.5, cast: 0.3, cc: 0 },
      \u5965\u80FD\u55B5\u638C: { dmg: { base: 30, coefSp: 0.7 }, cd: 8.5, cast: 0.35, cc: 0.75 }
    },
    \u6781\u5149\u5973\u795E\u5178\u4F0A: {
      \u6781\u5730\u98CE\u96EA: { dmg: { base: 30, coefSp: 0.35 }, cd: 10, cast: 0.4, cc: 0.6, note: "\u51CF\u901F\uFF1B\u7206\u70B8\u6B21\u6570+50%" },
      \u6781\u5149\u7206\u53D1: { dmg: { base: 70, coefSp: 1.5 }, cd: 30, cast: 0.7, cc: 0.4 }
    },
    \u9976\u820C\u8BD7\u4EBA: {
      \u5F8B\u52A8\u8282\u62CD: { dmg: { base: 15, coefSp: 0.35 }, cd: 3, cast: 0.25, cc: 0 },
      \u8BF4\u5531\u9886\u57DF: { dmg: { base: 35, coefSp: 0.6 }, cd: 11, cast: 0.5, cc: 0.3 },
      \u8DDF\u4E0A\u6211\u7684\u8282\u594F: { dmg: { base: 50, coefSp: 0.8 }, cd: 18, cast: 0.4, cc: 0.5 }
    },
    \u529D\u5B66\u5C0F\u5B50: {
      \u80FD\u91CF\u5149\u6CE2: { dmg: { base: 30, coefAd: 0.8 }, cd: 3.5, cast: 0.3, cc: 0 },
      \u95EA\u8000\u51B2\u523A: { dmg: { base: 20, coefAd: 0.5 }, cd: 8, cast: 0.25, mob: 7 }
    },
    DongDong\u7F8A: {
      \u6BDB\u7EBF\u7403: { dmg: { base: 25, coefAd: 0.7 }, cd: 8, cast: 0.3, cc: 0.3, note: "\u7834\u75324s" },
      DongDong\u5F39\u5E55: { dmg: { base: 70, coefAd: 1.1 }, cd: 24, cast: 0.6, cc: 0.5 }
    },
    \u4ED9\u4EBA\u638C\u4E18\u4E18: {
      \u6295\u63B7\u98DE\u9556: { dmg: { base: 20, coefAd: 0.75 }, cd: 4, cast: 0.25, cc: 0 },
      \u5206\u6563\u9556: { dmg: { base: 30, coefAd: 0.8 }, cd: 9, cast: 0.35, cc: 0.2 },
      \u5FEB\u901F\u6295\u63B7: { dmg: { base: 8, coefAd: 0.4 }, cd: 18, cast: 0.4, note: "\u6301\u7EED1.5-2.5s" }
    },
    \u51B7\u9762\u5343\u91D1\u7AF9\u6708: {
      \u5434\u94A9\u96EA\u660E: { dmg: { base: 25, coefAd: 1.15 }, cd: 6, cast: 0.3, cc: 0.2, note: "\u4E8C\u6BB525+115%" },
      \u4E8B\u4E86\u62C2\u8863: { dmg: { base: 20, coefAd: 0.6 }, cd: 5, cast: 0.25, mob: 8, note: "\u5F3A\u5316\u666E\u653B4s" },
      \u98D2\u6C93\u6D41\u661F: { dmg: { base: 60, coefAd: 1.2 }, cd: 24, cast: 0.5, cc: 0.6, mob: 14, note: "\u84C4\u529B0.5s\uFF1B\u62A4\u76FE50+20/\u7EA7" }
    },
    \u4E27\u5FC3\u62A4\u58EB\u6D77\u745F: {
      \u75DB\u695A\u5C04\u7EBF: { dmg: { base: 28, coefAd: 0.8 }, cd: 6.5, cast: 0.3, cc: 0 },
      \u75DB\u695A\u6CE8\u5C04: { dmg: { base: 35, coefAd: 0.9 }, cd: 4.5, cast: 0.25, cc: 0, note: "3\u5C42\u5F15\u7206" },
      \u75DB\u695A\u9886\u57DF: { dmg: { base: 65, coefAd: 1.1 }, cd: 26, cast: 0.5, cc: 0.5 }
    },
    \u86CB\u5C0F\u9ED1: {
      \u9690\u8EAB: { dmg: { base: 0 }, cd: 16, cast: 0.3, note: "\u5207\u5165" },
      \u6295\u63B7\u54B8\u9C7C: { dmg: { base: 25, coefAd: 0.7 }, cd: 6, cast: 0.25, cc: 0.2, note: "\u5C04\u7A0B20m" },
      \u5927\u54B8\u9C7C\u62CD\u51FB: { dmg: { base: 40, coefAd: 1.55 }, cd: 9, cast: 0.35, cc: 0.4, note: "\u6BCF\u7EA7\u9690\u8EAB+10\u57FA\u7840\u4F24\u5BB3" },
      \u60CA\u5413\u7BB1: { dmg: { base: 55, coefAd: 1 }, cd: 25, cast: 0.4, cc: 0.8 }
    },
    \u5927\u796D\u53F8\u6728\u897F\u6069: {
      \u51A5\u6C99\u98CE\u66B4: { dmg: { base: 32, coefSp: 0.2 }, cd: 8, cast: 0.4, cc: 0.3 },
      \u7EF7\u5E26\u53D1\u5C04: { dmg: { base: 0 }, cd: 12, cast: 0.3, note: "\u62C9\u4EBA/\u4F4D\u79FB" },
      \u6B7B\u8005\u65B0\u751F: { dmg: { base: 15, coefSp: 0.15 }, cd: 22, cast: 0.8, cc: 0, note: "\u590D\u6D3BCD9/12/15" }
    },
    \u5706\u5706\u5B50: {
      \u7CEF\u7CEF\u6572\u51FB: { dmg: { base: 35, coefSp: 0.4, extra: "3%\u76EE\u6807\u6700\u5927\u751F\u547D" }, cd: 5, cast: 0.3, cc: 0 },
      \u5706\u5706\u7A81\u8FDB: { dmg: { base: 20, coefSp: 0.3 }, cd: 7, cast: 0.25, cc: 0.4, mob: 8 },
      \u5F39\u5F39\u6C64\u5706: { dmg: { base: 30, coefSp: 0.5 }, cd: 12, cast: 0.4, cc: 0.5 }
    },
    \u5931\u5FC3\u718A: {
      \u5931\u5FC3\u94A9\u7D22: { dmg: { base: 20, coefSp: 0.3 }, cd: 12, cast: 0.3, cc: 1, mob: 10 },
      \u5931\u5FC3\u54ED\u6CE3: { dmg: { base: 25, coefSp: 0.2, extra: "0.2%\u81EA\u8EAB\u6700\u5927\u751F\u547D" }, cd: 7, cast: 0.3, cc: 0 },
      \u7D22\u8981\u62E5\u62B1: { dmg: { base: 50, coefSp: 0.5, extra: "1.25%\u81EA\u8EAB\u6700\u5927\u751F\u547D" }, cd: 24, cast: 0.5, cc: 0.8 }
    },
    \u50F5\u5C38\u535A\u58EB: {
      \u836F\u5242\u6295\u63B7: { dmg: { base: 30, coefSp: 0.4 }, cd: 6, cast: 0.3, cc: 0.3 },
      \u6F5C\u80FD\u7206\u53D1: { dmg: { base: 0 }, cd: 30, cast: 0.4, note: "\u5DF2\u635F5/9/13%+\u5148+30%\u6700\u5927\u751F\u547D" }
    },
    \u4ED4\u4ED4\u718A: {
      \u60CA\u559C\u793C\u7269: { dmg: { base: 22, coefSp: 0.25 }, cd: 8, cast: 0.3, note: "\u7EA2\u53CC\u653B/\u7EFF\u6CD5\u653B/\u84DD\u79FB\u901F" },
      \u6B22\u4E50\u6D3E\u5BF9: { dmg: { base: 20, coefSp: 0.3 }, cd: 4.5, cast: 0.3, cc: 0.5, note: "\u51CF\u901F30%" },
      \u7231\u7684\u62B1\u62B1: { dmg: { base: 30, coefSp: 0.4 }, cd: 24, cast: 0.4, cc: 0.6, note: "\u9632\u5FA120/35/50" }
    },
    \u86CB\u5C0F\u7EFF: {
      \u4F11\u606F\u4E00\u4E0B: { dmg: { base: 25, coefSp: 0.7 }, cd: 12, cast: 0.3, note: "\u9644\u8EAB\u56DE\u8840+\u53CC\u653B10/15/20/25" },
      \u53D8\u5F62\u672F: { dmg: { base: 90, coefSp: 0.8 }, cd: 14, cast: 0.4, cc: 1 },
      \u7231\u5FC3\u53D1\u5C04: { dmg: { base: 30, coefSp: 0.5 }, cd: 4, cast: 0.25, cc: 0.2 }
    },
    \u5C0F\u8C61\u54C6\u54C6: {
      \u6D6E\u7A7A\u6CE1\u6CE1: { dmg: { base: 20, coefSp: 0.3 }, cd: 6, cast: 0.3, cc: 0.8 },
      \u66B4\u98CE\u5438\u5165: { dmg: { base: 35, coefSp: 0.5 }, cd: 16, cast: 0.5, cc: 0.6 }
    },
    \u9ED1\u62F3\u74E6\u683C\u7EB3: {
      \u94C1\u62F3: { dmg: { base: 30, coefAd: 0.8 }, cd: 5, cast: 0.25, cc: 0 },
      \u91CD\u62F3: { dmg: { base: 45, coefAd: 1 }, cd: 9, cast: 0.35, cc: 0.4 },
      \u62F3\u738B\u964D\u4E34: { dmg: { base: 70, coefAd: 1.2 }, cd: 28, cast: 0.5, cc: 0.7 }
    },
    \u54B8\u9C7C\u86CB: {
      \u5355\u5200: { dmg: { base: 16, coefAd: 0.4 }, cd: 5, cast: 0.25, cc: 0 },
      \u54B8\u9C7C\u53CC\u5200: { dmg: { base: 20, coefAd: 0.5 }, cd: 8, cast: 0.3, cc: 0.2 },
      \u54B8\u9C7C\u4E09\u5200: { dmg: { base: 45, coefAd: 1 }, cd: 20, cast: 0.4, cc: 0.4, note: "\u6700\u591A\u4E09\u5200\uFF0C\u8870\u51CF50%/25%" }
    },
    \u7476\u5149\u661F\u661F\u9A6C: {
      \u5723\u5149: { dmg: { base: 20, coefAd: 0.25, coefSp: 0.4 }, cd: 6, cast: 0.25, cc: 0 },
      \u7834\u7A7A\u661F\u7FBD: { dmg: { base: 35, coefSp: 0.6 }, cd: 7, cast: 0.35, cc: 0.2 },
      \u5929\u9A6C\u964D\u4E34: { dmg: { base: 20, coefSp: 1.2 }, cd: 30, cast: 0.6, cc: 0.5, mob: 10 }
    },
    \u7206\u7834\u5E08\u82CF: {
      \u70B9\u5C04: { dmg: { base: 25, coefAd: 0.7 }, cd: 5, cast: 0.25, cc: 0 },
      \u7EC8\u6781\u7206\u7834: { dmg: { base: 70, coefAd: 1.1 }, cd: 28, cast: 0.6, cc: 0.5 }
    },
    \u73AB\u7470\u9A91\u58EB: {
      \u82B1\u5251\u7A81\u523A: { dmg: { base: 20, coefAd: 0.6 }, cd: 7, cast: 0.3, cc: 0, mob: 3, note: "8.5/8/7.5/7s\uFF1B\u666E\u653B\u8FD4\u8FD8CD1s" },
      \u73AB\u7470\u8FDE\u523A: { dmg: { base: 10, coefAd: 0.75 }, cd: 9, cast: 0.35, cc: 0.2, note: "\u56DE\u884050%(2026-04)" },
      \u51CB\u96F6\u5251\u6CD5: { dmg: { base: 60, coefAd: 1 }, cd: 26, cast: 0.5, cc: 0.5, note: "\u51CF\u7597" }
    },
    \u6668\u66E6\u9A91\u58EB\u857E\u5A1C: {
      \u5723\u5149\u5E87\u4F51: { dmg: { base: 50, coefAd: 0.6 }, cd: 9, cast: 0.35, cc: 0, note: "+4\xD7\u7B49\u7EA7\u6CBB\u7597" },
      \u5723\u67AA\u4E09\u8BEB: { dmg: { base: 20, coefAd: 0.4 }, cd: 8, cast: 0.3, cc: 0.3, note: "\u4E8C\u51FB20/28/36/44+40%" },
      \u82CD\u7A79\u5BA1\u5224: { dmg: { base: 55, coefSp: 0.5 }, cd: 28, cast: 0.5, cc: 1 }
    },
    \u6DD8\u6C14\u4E38\u5B50: {
      \u5FEB\u8FDF\u5230\u4E86: { dmg: { base: 25, coefAd: 0.5 }, cd: 8, cast: 0.25, cc: 0.2, mob: 8 },
      \u62CD\u62CD\u62CD: { dmg: { base: 18, coefAd: 0.55 }, cd: 8.5, cast: 0.3, cc: 0 },
      \u9E21\u817F\u5168\u5792\u6253: { dmg: { base: 45, coefAd: 0.9 }, cd: 18, cast: 0.5, cc: 0.5 }
    },
    \u5143\u6C14\u4E38\u5B50: {
      \u9E21\u817F\u6325\u51FB: { dmg: { base: 18, coefAd: 0.5 }, cd: 8, cast: 0.3, cc: 0 },
      \u9E21\u817F\u5927\u964D\u4EF7: { dmg: { base: 25, coefAd: 0.6 }, cd: 10, cast: 0.35, cc: 0.3 },
      \u9E21\u817F\u5168\u5792\u6253: { dmg: { base: 50, coefAd: 1 }, cd: 18, cast: 0.5, cc: 0.5, note: "\u5B98\u65B9\uFF1A\u5168\u6E38\u620F\u500D\u7387\u6700\u9AD8\u7EDD\u62DB" }
    },
    \u6E38\u6E38\u767D\u67F3\u4ED9: {
      \u7F1A\u7075: { dmg: { base: 25, coefSp: 0.3 }, cd: 25, cast: 0.4, cc: 1.2 },
      \u5410\u7389: { dmg: { base: 20, coefSp: 0.55 }, cd: 13, cast: 0.3, cc: 0 },
      \u4E07\u67F3\u5F52\u5B97: { dmg: { base: 55, coefSp: 0.9 }, cd: 26, cast: 0.5, cc: 0.6 }
    },
    \u96F7\u9706\u592A\u5976: {
      \u638C\u5FC3\u624B\u96F7: { dmg: { base: 25, coefSp: 0.75 }, cd: 7, cast: 0.35, cc: 0.3, note: "\u7206\u70B8\u534A\u5F845m" },
      \u9B45\u529B\u96F7\u4E91: { dmg: { base: 15, coefSp: 0.4 }, cd: 10.5, cast: 0.4, cc: 0 },
      \u5929\u96F7\u6EDA\u6EDA: { dmg: { base: 70, coefSp: 1 }, cd: 22, cast: 0.6, cc: 0.6, note: "\u7F81\u7ECACD22/20/18" }
    },
    \u4ED3\u9F20\u7C73\u4ED4: {
      \u843D\u7B14\u751F\u82B1: { dmg: { base: 20, coefSp: 0.75 }, cd: 8, cast: 0.35, cc: 0, note: "\u5C04\u7A0B20m" },
      \u6625\u5149\u7ED8\u5377: { dmg: { base: 30, coefSp: 0.5 }, cd: 12, cast: 0.4, cc: 0.4 },
      \u753B\u5377\u5C55\u5F00: { dmg: { base: 55, coefSp: 0.9 }, cd: 28, cast: 0.5, cc: 0.5 }
    },
    \u523A\u732C\u7EF7\u7EF7: {
      \u9B3C\u602A\u4F19\u4F34: { dmg: { base: 30, coefSp: 0.12 }, cd: 28, cast: 0.4, cc: 0.2 },
      \u5316\u8EAB\u5E7D\u7075: { dmg: { base: 20, coefSp: 0.4 }, cd: 14, cast: 0.3, cc: 0, note: "+7/14/21/28%\u6CD5\u5438" },
      \u5E7D\u6E38\u4F19\u4F34: { dmg: { base: 45, coefSp: 0.6 }, cd: 30, cast: 0.5, cc: 0.4 }
    },
    \u5C0F\u592A\u9633\u8475\u8475: {
      \u6696\u9633\u5149\u70AE: { dmg: { base: 20, coefSp: 0.5 }, cd: 6, cast: 0.3, cc: 0, note: "\u5C04\u7A0B1.5/3/4.5/6" },
      \u8DC3\u5347\u4E91\u7AEF: { dmg: { base: 15, coefSp: 0.3 }, cd: 16, cast: 0.3, cc: 0, mob: 8 },
      \u70BD\u7130\u5149\u675F: { dmg: { base: 15, coefAd: 0.4, coefSp: 0.75 }, cd: 26, cast: 0.6, cc: 0.3 }
    },
    \u86CB\u5C0F\u7C89: {
      \u7206\u70B8\u7BAD: { dmg: { base: 22, coefAd: 0.6 }, cd: 6, cast: 0.3, cc: 0.2 },
      \u98D3\u98CE\u4E4B\u529B: { dmg: { base: 8, coefAd: 0.65 }, cd: 24, cast: 0.4, cc: 0, note: "\u6301\u7EED\u666E\u653B\u5F3A\u5316" },
      \u6D41\u661F\u96E8: { dmg: { base: 60, coefAd: 1 }, cd: 28, cast: 0.6, cc: 0.4 }
    },
    \u72F8\u732B\u5927\u529B: {
      \u7D27\u6025\u51FA\u51FB: { dmg: { base: 25, coefAd: 0.4 }, cd: 10, cast: 0.3, cc: 0.8, mob: 13, note: "\u51FB\u98DE\u89C6\u4F5C\u7729\u6655" },
      \u6B64\u8DEF\u4E0D\u901A: { dmg: { base: 20, coefSp: 0.3 }, cd: 6.5, cast: 0.3, cc: 0.4 },
      \u8DEF\u969C: { dmg: { base: 40, coefSp: 0.4 }, cd: 26, cast: 0.5, cc: 0.7, note: "\u5206\u5272\u6218\u573A" }
    },
    \u53E4\u98CE\u5C0F\u751F\u6C6A\u4F26: {
      \u4E00\u63B7\u5343\u91D1: { dmg: { base: 6, coefSp: 0.1 }, cd: 8, cast: 0.3, cc: 0.3, note: "\u91D1\u5E01\u589E\u76CA" },
      \u91D1\u732A\u8D50\u798F: { dmg: { base: 45, coefSp: 0.5 }, cd: 12, cast: 0.35, cc: 0, note: "\u62A4\u76FE45+0.5\u6CD5\u653B" },
      \u6843\u82B1\u6F6D\u6C34: { dmg: { base: 50, coefSp: 0.7 }, cd: 38, cast: 0.5, cc: 0.8 }
    },
    \u541E\u661F\u8005: {
      \u541E\u661F: { dmg: { base: 40, coefSp: 0.6 }, cd: 10, cast: 0.4, cc: 0.3 },
      \u661F\u8FB0\u9668\u843D: { dmg: { base: 80, coefSp: 1 }, cd: 30, cast: 0.7, cc: 0.6 }
    },
    \u888B\u9F20\u561F\u5B9D: {
      \u4E0A\u52FE\u62F3: { dmg: { base: 25, coefAd: 0.6 }, cd: 12, cast: 0.3, cc: 0.7 },
      \u62F3\u62F3\u5230\u8089: { dmg: { base: 15, coefAd: 0.15 }, cd: 5, cast: 0.25, cc: 0 },
      \u62F3\u80DC\u65F6\u523B: { dmg: { base: 70 }, cd: 18, cast: 0.4, note: "\u6301\u7EED12s\u589E\u76CA" }
    }
  };
  function dmgOf(d = {}, atk = 100, ap = 100, targetMaxHp = 500) {
    let dmg = (d.base || 0) + (d.coefAd || 0) * atk + (d.coefSp || 0) * ap;
    const ex = String(d.extra || "");
    const mHp = ex.match(/(\d+(?:\.\d+)?)\s*%\s*(目标|自身)?最大生命/);
    if (mHp) dmg += Number(mHp[1]) / 100 * targetMaxHp;
    return Math.round(dmg * 10) / 10;
  }

  // algo/combos.mjs
  var AUTO = { name: "\u666E\u653B", cd: 0, cast: 0.45, cc: 0 };
  function comboPlan(heroName, ctx = {}) {
    const tree = SKILLS[heroName];
    if (!tree) return null;
    const atk = ctx.atk || 120, ap = ctx.ap || 120, targetHp = ctx.targetHp || 500;
    const window = ctx.windowSec ?? 4.5;
    const owned = ctx.owned || [];
    const corpusCombosForHero = corpusCombos(heroName);
    const link = { skillThenAutoBonus: 0, autoExtraFlat: 0, autoExtraPct: 0, resetSkills: /* @__PURE__ */ new Set(), cdReduction: 0 };
    if (owned.some((o) => o.includes("\u52A8\u80FD\u94C1\u81C2"))) link.skillThenAutoBonus = 0.7;
    if (owned.some((o) => o.includes("\u79BB\u5B50\u5149\u5203"))) link.autoExtraPct += 0.2;
    if (owned.some((o) => o.includes("\u5171\u632F\u5207\u5272\u5668"))) link.autoExtraPct += 0.1;
    if (owned.some((o) => o.includes("\u6298\u5C04\u68F1\u955C"))) link.autoChain = true;
    if (owned.some((o) => o.includes("\u53CC\u91CD\u8FFD\u51FB"))) link.doubleAuto = true;
    if (owned.some((o) => o.includes("\u65F6\u95F4\u538B\u7F29\u5668"))) link.cdReduction = 0.2;
    if (owned.some((o) => o.includes("\u8FDE\u9501\u53CD\u5E94"))) link.perAutoCdCut = 1;
    const items = Object.entries(tree).map(([name, s]) => ({
      name,
      ...s,
      dmg: dmgOf(s.dmg, atk, ap, targetHp),
      effCd: Math.max(0.5, (s.cd || 6) - link.cdReduction)
    }));
    const best = { seq: [], dmg: -1, cc: 0 };
    const seen = /* @__PURE__ */ new Set();
    function dfs(seq, t, used, dmg, cc) {
      const key = seq.map((x) => x.name).join(">");
      if (seen.has(key)) return;
      seen.add(key);
      const score = dmg + cc * 40;
      if (score > best.dmg + best.cc * 40) best.dmg = dmg, best.cc = cc, best.seq = [...seq];
      if (t >= window) return;
      for (const it of items) {
        if (used.has(it.name)) continue;
        used.add(it.name);
        seq.push(it);
        let d = it.dmg;
        const prev = seq[seq.length - 2];
        if (prev && link.skillThenAutoBonus && prev.name !== "\u666E\u653B") d *= 1 + link.skillThenAutoBonus;
        dfs(seq, t + (it.cast || 0.3), used, dmg + d, cc + (it.cc || 0));
        if (link.skillThenAutoBonus) {
          seq.push(AUTO);
          const ad = atk * 0.8 * (1 + link.skillThenAutoBonus) + link.autoExtraFlat + atk * link.autoExtraPct;
          dfs(seq, t + AUTO.cast + 0.1, used, dmg + ad, cc);
          seq.pop();
        }
        seq.pop();
        used.delete(it.name);
      }
    }
    dfs([], 0, /* @__PURE__ */ new Set(), 0, 0);
    const corpusBonus = corpusCombosForHero.map((c) => ({ seq: c.seq, weight: c.weight, ctx: c.ctx }));
    const mine = best.seq.map((s) => s.name).join("\u2192");
    const hitCorpus = corpusBonus.find((c) => {
      const parts = c.seq.split("\u2192");
      return parts.every((p) => mine.includes(p)) || mine.split("\u2192").every((p) => c.seq.includes(p));
    });
    return {
      hero: heroName,
      sequence: best.seq.map((s, i) => ({ order: i + 1, name: s.name, dmg: s.dmg ?? Math.round(atk * 0.8), cast: s.cast, cc: s.cc, cd: s.effCd })),
      totalDamage: Math.round(best.dmg),
      totalCC: Math.round(best.cc * 10) / 10,
      windowSec: window,
      note: hitCorpus ? `\u8BED\u6599\u5B9E\u8BC1\u8FDE\u62DB\uFF1A${hitCorpus.seq}\uFF08\u63D0\u53CA\u6743\u91CD ${hitCorpus.weight}\uFF09` : "\u8BED\u6599\u672A\u89C1\u5B8C\u5168\u4E00\u81F4\u8FDE\u62DB\uFF0C\u672C\u5E8F\u5217\u4E3A\u6570\u503C\u6700\u4F18",
      corpusCombos: corpusBonus.slice(0, 5)
    };
  }
  function burstTable(atk = 120, ap = 120) {
    return Object.keys(SKILLS).map((h) => {
      const p = comboPlan(h, { atk, ap, windowSec: 4.5 });
      return { hero: h, damage: p.totalDamage, cc: p.totalCC, seq: p.sequence.map((s) => s.name).join("\u2192") };
    }).sort((a, b) => b.damage - a.damage);
  }

  // algo/timeline.mjs
  var ARENA_TIMELINE = {
    // 官方：至少10个选卡回合；每回合免费刷新1次；第9/10回合事件给第5张卡；第7回合后神秘任务绝版
    selectRounds: 10,
    freeRerollPerRound: 1,
    bonusCardRounds: [9, 10],
    questCardLastRound: 7,
    zone: [
      // 缩圈：最后安全区保留一个身位(2026-08-13)；毒圈间隔1→0.5s单次50%(2025-08-14)
      { phase: 0, label: "\u5916\u5708\u5BF9\u5CD9", urgency: 0.25 },
      { phase: 1, label: "\u4E2D\u5708\u538B\u7F29", urgency: 0.6 },
      { phase: 2, label: "\u6700\u7EC8\u5B89\u5168\u533A(\u4E00\u4E2A\u8EAB\u4F4D)", urgency: 0.95 }
    ],
    poisonTick: { intervalSec: 0.5, damageRatio: 0.5 }
  };
  function arenaRoundValue(state) {
    const R = state.round;
    const out = { notes: [], flags: {} };
    if (R <= 2) {
      out.notes.push("\u51C6\u5907\u671F\uFF1A\u4F18\u5148\u751F\u5B58\u4E0E\u6210\u957F\u5361\uFF08\u575A\u97E7\u8D77\u6E90/\u8282\u8282\u9AD8/\u751F\u673A\u52C3\u52C3/\u7ECF\u6D4E\u5361\uFF09\uFF0C\u4E3A\u540E\u671F\u57AB\u5C5E\u6027");
      out.flags.leaning = "growth";
    }
    if (R >= 3 && R <= 5) {
      out.notes.push("\u4E2D\u671F\uFF1A\u6838\u5FC3\u8F93\u51FA\u5361\u6210\u578B\u7A97\u53E3\uFF08\u5B98\u65B9\u6570\u503C\u5361\uFF1A\u70ED\u7194\u94BB\u5934/\u593A\u9B42\u4E4B\u9570/\u8109\u51B2\u5149\u7403\u7B49\uFF09");
      out.flags.leaning = "core";
    }
    if (R === 6 || R === 7) {
      out.notes.push("\u7B2C7\u56DE\u5408\u524D\u662F\u300C\u795E\u79D8\u4EFB\u52A1\u300D\u6700\u540E\u7A97\u53E3\uFF1A\u51FB\u67403/6\u4E2A\u2192\u81F3\u81FB/\u7D2B\u5361\uFF0C\u503C\u5F97\u4E3B\u52A8\u6362\u8840\u62A2\u51FB\u6740");
      out.flags.questWindow = true;
    }
    if (R >= 8) {
      out.notes.push("\u540E\u671F\uFF1A\u8F93\u51FA\u5361\u6536\u76CA\u8870\u51CF\u6162\u3001\u751F\u5B58\u5361\u4EF7\u503C\u56DE\u5347\uFF08\u5B98\u65B9\u7F29\u5708\u903C\u8FD1\uFF0C\u5BB9\u9519\u4F18\u5148\uFF09");
      out.flags.leaning = "survive";
    }
    if (R >= 9) {
      out.notes.push("\u7B2C9/10\u56DE\u5408\u4E8B\u4EF6\u7ED9\u7B2C5\u5F20\u5361\uFF1A\u7559\u5237\u65B0\u6B21\u6570\u4E0E\u91D1\u5E01");
      out.flags.saveReroll = true;
    }
    const zone = ARENA_TIMELINE.zone[Math.min(2, state.zonePhase || 0)];
    out.zone = zone;
    out.notes.push(`\u5F53\u524D\u5708\uFF1A${zone.label}\uFF08\u7D27\u8FEB\u5EA6 ${zone.urgency}\uFF09`);
    return out;
  }
  function brawlTimeValue(state) {
    const t = state.timeSec;
    const out = { notes: [], flags: {} };
    if (t < 120) {
      out.notes.push("\u5BF9\u7EBF\u671F(0-2min)\uFF1A\u8865\u517524\u91D1/\u8FD1\u6218\u5175\u3001\u4F18\u5148\u4E70\u7B2C\u4E00\u4EF6\u6838\u5FC3\uFF1B\u5B98\u65B910\u5206\u949F\u524D\u89C4\u5219\u4F7F\u524D\u671F\u63A8\u5854\u4EF7\u503C\u6700\u9AD8");
      out.flags.pushPriority = 1.2;
    } else if (t < 360) {
      out.notes.push("\u4E2D\u671F(2-6min)\uFF1A\u795E\u7B26\u4E89\u593A\u533A\u57DF\u4E0E\u5B9D\u7BB1\u602A\u662F\u4E3B\u8981\u8282\u594F\u70B9\uFF08\u5B98\u65B92025-09-26\u673A\u5236\uFF09\uFF1B\u71C3\u6599\u2192\u80FD\u91CF\u70AE\u8F66\u63A8\u8FDB");
      out.flags.objectivePriority = 1.4;
    } else {
      out.notes.push("\u540E\u671F(6min+)\uFF1A\u62B1\u56E2\u63A8\u8FDB\u57FA\u5730\uFF1B\u5B98\u65B9\u585430%\u62A4\u7532\u7A7F\u900F\uFF0C\u5766\u514B\u5148\u624B");
      out.flags.teamfight = 1.3;
    }
    const obj = state.objectives;
    if (obj.talismanSpawnSec != null) out.notes.push(`\u795E\u7B26\u5237\u65B0\u70B9\uFF1A${obj.talismanSpawnSec}s \u5185\u5230\u4F4D\uFF08\u795E\u7B26=\u9650\u65F6\u589E\u76CA\uFF0C\u62A2\u5230\u5373\u5F00\u56E2\u7A97\u53E3\uFF09`);
    if (obj.boxMonsterUp) out.notes.push("\u5B9D\u7BB1\u602A\u5B58\u6D3B\uFF1A\u51FB\u6740\u6389\u71C3\u6599\uFF083\u4EFD\u53EF\u5145\u80FD\u5DF1\u65B9\u80FD\u91CF\u70AE\u8F66\uFF09");
    if (obj.barrelCharged) out.notes.push("\u80FD\u91CF\u70AE\u8F66\u5DF2\u5145\u80FD\uFF1A\u7ACB\u5373\u62B1\u56E2\u63A8\u8FDB\uFF0C\u8FD9\u662F\u5B98\u65B9\u7ED9\u7684\u6700\u5F3A\u63A8\u8FDB\u7A97\u53E3");
    if (!state.towers.enemyT1 && state.towers.enemyT2) out.notes.push("\u5DF2\u7834\u4E00\u5854\uFF1A2\u5854\u670930s 30%\u51CF\u4F24\uFF08\u5B98\u65B9\uFF09\uFF0C\u7B49\u51CF\u4F24\u7ED3\u675F\u518D\u62532\u5854");
    return out;
  }
  function riskModel(state) {
    const hp = state.hpPct;
    const minAlly = Math.min(...state.alliesHpPct);
    const out = { retreatScore: 0, engageScore: 0, notes: [] };
    if (hp < 30) {
      out.retreatScore += 70;
      out.notes.push("\u81EA\u8EAB<30%\u751F\u547D\uFF1A\u64A4\u9000\u4F18\u5148\uFF08\u9664\u975E\u6709\u5723\u6811\u5E87\u4F51/\u65E0\u654C/\u6025\u6551\u7C7B\u5361\u5728\u624B\uFF09");
    } else if (hp < 55) {
      out.retreatScore += 25;
      out.notes.push("\u81EA\u8EAB\u534A\u8840\uFF1A\u907F\u514D\u5F00\u56E2\uFF0C\u62C9\u626F\u7B49\u6280\u80FDCD");
    } else {
      out.engageScore += 20;
    }
    if (minAlly < 35) {
      out.retreatScore += 30;
      out.notes.push("\u961F\u53CB\u6B8B\u8840\uFF1A\u5148\u4FDD\u4EBA\u4E0D\u5148\u5F00\u56E2");
    }
    if (state.kills - state.deaths >= 3) {
      out.engageScore += 25;
      out.notes.push("\u51FB\u6740\u9886\u5148\uFF1A\u4E3B\u52A8\u538B\u5236\uFF0C\u96EA\u7403\u5361\u4EF7\u503C\u2191");
    }
    if (state.deaths - state.kills >= 3) {
      out.retreatScore += 30;
      out.notes.push("\u6B7B\u4EA1\u9886\u5148\uFF1A\u907F\u6218\u53D1\u80B2\uFF0C\u7B49\u7EDD\u62DBCD");
    }
    if (state.myUltReady) out.engageScore += 18;
    else out.retreatScore += 12;
    const enemyUltUp = Object.values(state.enemyUltReady || {}).filter((v) => v).length;
    if (enemyUltUp >= 2) {
      out.retreatScore += 25;
      out.notes.push(`\u654C\u65B9${enemyUltUp}\u4EBA\u7EDD\u62DB\u53EF\u7528\uFF1A\u907F\u5176\u950B\u8292`);
    }
    return out;
  }

  // algo/pro_model.mjs
  var _tierMap = new Map(MINED_TIERS.map((r) => [r.hero, r]));
  function tierConsensus() {
    return _tierMap;
  }
  var PRO_SOURCES = [
    { name: "dya\u7687\u752B", credential: "\u7ADE\u6280\u573A\u6700\u9AD8314\u661F/\u5168\u56FD\u699C27\uFF1B\u8D85\u71C3\u6559\u5B66\u7CFB\u5217UP", weight: 3 },
    { name: "\u50F5\u5C38\u6559\u6388-", credential: "\u8D85\u71C3\u5168\u804C\u4E1A\u68AF\u5EA6\u6392\u884C\u5934\u90E8UP(\u767E\u4E07\u7C89)", weight: 2.8 },
    { name: "\u86CB\u5C0F\u5761", credential: "314\u661F\uFF1B\u65B0\u8D5B\u5B63\u4E13\u680F\u89E3\u8BFB", weight: 2.5 },
    { name: "\u8000\u8F9E_\u86CB\u4ED4\u6D3E\u5BF9", credential: '\u793E\u533A\u79F0"\u56FD\u670D\u8000\u8F9E"\uFF0C\u9AD8\u5206\u8DEF\u4EBA\u738B', weight: 2.2 },
    { name: "\u5E78\u8FD0\u4E0D\u60F3\u5760\u673A", credential: "\u51FA\u88C5\u6559\u5B66\u5934\u90E8(\u5355\u671F124\u4E07\u64AD\u653E)", weight: 2 },
    { name: "\u5927\u7B52\u6728\u72D7\u86CBGODER", credential: "\u5175\u6CD5\u7CBE\u8BFB\u7CFB\u5217", weight: 1.8 },
    { name: "\u55E8\u74DC\u86CB\u4ED4\u6D3E\u5BF9", credential: "\u51FA\u88C5\u6559\u5B66(\u5355\u671F149\u4E07\u64AD\u653E)", weight: 1.8 },
    { name: "\u7696\u5C0F\u9A6C_\u6E38\u620F\u7816\u5BB6", credential: "\u529F\u80FD\u5361\u4F24\u5BB3\u6392\u540D(43\u4E07\u64AD\u653E)", weight: 1.5 },
    { name: "\u843D\u98CE\u86CB\u4ED4/\u4E09\u4EA9\u661F/\u963F\u6C34\u86CB\u4ED4\u6D3E\u5BF9", credential: "\u6301\u7EED\u8D85\u71C3\u5185\u5BB9\u4EA7\u51FA", weight: 1.2 }
  ];
  var N_AUTHORITIES = PRO_SOURCES.length;
  var BAN_PRIORITY = {
    \u5927\u796D\u53F8\u6728\u897F\u6069: { votes: 4, note: '\u793E\u533A"\u8F6E\u6905"\u5171\u8BC6 + \u5B98\u65B9\u5766\u514B\u673A\u5236(\u6B7B\u8005\u65B0\u751F\u590D\u6D3B/\u7EF7\u5E26)\uFF0CBP\u4F18\u5148\u7EA7\u6700\u9AD8\uFF08\u63A8\u65AD\u7EA7\uFF09' },
    \u53CC\u9762\u6559\u5E08\u6797\u91CE: { votes: 3, note: "2026 \u540E\u671F\u8FDE\u7EED\u589E\u5F3A(\u5B98\u65B9 2026-02/08)\uFF0C\u9AD8\u5206\u6BB5\u5F3A\u52BF" },
    \u86CB\u5C0F\u7EA2: { votes: 3, note: "S\u7EA7\u5171\u8BC6(2025-2026 \u591A\u4E2A\u699C)\uFF0C\u5B98\u65B9\u6570\u503C\u602A" },
    \u9B54\u9B3C\u86CB: { votes: 2, note: "\u70ED\u5EA6\u6700\u9AD8(\u8BED\u6599 w=43k)\uFF0C\u51B2\u950B\u51CF\u4F24+\u6295\u6280" },
    DongDong\u7F8A: { votes: 2, note: "\u5C04\u624B\u4E2D\u552F\u4E00\u5F3A\u56E2\u961F\u80FD\u529B(dya\u7687\u752B\u8BED)" },
    \u4E27\u5FC3\u62A4\u58EB\u6D77\u745F: { votes: 2, note: "\u5B98\u65B92026-08\u91CD\u505A\u589E\u5F3A\uFF0C\u523A\u5BA2\u699CT0.5" }
  };
  function estimatePickRate(hero, meta = {}) {
    const heat = corpusHeroHeat(hero);
    const senti = corpusHeroSenti(hero);
    const ban = BAN_PRIORITY[hero];
    const tc = tierConsensus().get(hero);
    const aff = AFFINITY[hero] ? 1 : 0.6;
    const heatScore = Math.min(1, heat / 45e3);
    const sentiScore = Math.max(-0.4, Math.min(0.6, senti.power / 5e3));
    let tierScore = 0;
    if (tc?.consensus != null) tierScore = Math.max(-0.7, Math.min(0.9, 0.9 - tc.consensus * 0.4));
    let logit = -1.4 + heatScore * 2.6 + sentiScore * 1.8 + (ban ? ban.votes * 0.35 : 0) + tierScore * 1.2;
    if (meta.enemyCounters?.includes(hero)) logit -= 0.5;
    if (meta.myComp?.includes(hero)) logit += 0.2;
    const p = 1 / (1 + Math.exp(-logit));
    const band = [Math.max(0.02, p - 0.18), Math.min(0.95, p + 0.18)];
    return {
      pick: Math.round(p * 100) / 100,
      band: band.map((x) => Math.round(x * 100) / 100),
      basis: { corpusHeat: Math.round(heat), sentiPower: senti.power, banVotes: ban?.votes || 0, tierConsensus: tc?.consensusTier || null, tierEvidence: tc?.mentions || 0, authorityCount: N_AUTHORITIES }
    };
  }
  function estimateBuildAdoption(hero, cards) {
    const cardNames = cards.map((c) => typeof c === "string" ? c : c?.card?.name || c?.name).filter(Boolean);
    let hcSum = 0, cSum = 0, highEloMentions = 0, majorityMentions = 0;
    for (const c of cardNames) {
      hcSum += corpusHeroCardWeight(hero, c);
      cSum += corpusCardWeight(c);
    }
    for (const h of habitsFor("HighElo")) if (h.hero === hero && cardNames.some((c) => h.ctx.includes(c))) highEloMentions++;
    for (const h of habitsFor("Majority")) if (h.hero === hero && cardNames.some((c) => h.ctx.includes(c))) majorityMentions++;
    const aff = AFFINITY[hero];
    const formulaMatch = aff?.prefer && cardNames.every((c) => aff.prefer.some((p2) => c.includes(p2) || p2.includes(c))) ? 1 : 0.55;
    const evidence = Math.min(1, hcSum / 120 * 0.5 + Math.min(1, highEloMentions / 6) * 0.25 + Math.min(1, majorityMentions / 6) * 0.25);
    let p = 0.18 + evidence * 0.62 + formulaMatch * 0.1;
    if (!evidence) p = 0.14;
    const nEff = Math.max(1, N_AUTHORITIES * evidence);
    const halfBand = 0.12 + 0.18 / Math.sqrt(nEff);
    return {
      adoption: Math.round(p * 100) / 100,
      band: [Math.max(0.02, Math.round((p - halfBand) * 100) / 100), Math.min(0.96, Math.round((p + halfBand) * 100) / 100)],
      nAuthoritiesMatched: Math.round(nEff * 10) / 10,
      highEloMentions,
      majorityMentions,
      interpretation: evidence > 0.6 ? "\u591A\u6570\u653B\u7565\u578B\u8FBE\u4EBA\u91C7\u7528\uFF08\u9AD8\u5206\u6BB5\u4E3B\u6D41\uFF09" : evidence > 0.3 ? "\u76F8\u5F53\u90E8\u5206\u8FBE\u4EBA\u91C7\u7528\uFF08\u5E38\u89C1\u9009\u62E9\uFF09" : "\u5C11\u6570\u4EBA\u91C7\u7528 / \u8BED\u6599\u652F\u6491\u4E0D\u8DB3\uFF08\u4F4E\u7F6E\u4FE1\uFF09"
    };
  }
  function estimateActionAdoption(actionKey, state) {
    const table = {
      // 行动 → [基准一致率, 依据]
      contest_talisman: [0.78, '\u5B98\u65B9\u795E\u7B26=\u9650\u65F6\u589E\u76CA\uFF1B\u9AD8\u5206\u6BB5\u62A2\u8D44\u6E90\u5171\u8BC6(\u8BED\u6599"\u62A2"\u9AD8\u9891)'],
      charge_barrel_push: [0.82, "\u80FD\u91CF\u70AE\u8F66\u662F\u5B98\u65B9\u6700\u5F3A\u63A8\u8FDB\u7A97\u53E3\uFF1B\u89E3\u8BF4\u5171\u8BC6\u62B1\u56E2"],
      quest_fight_pre_round7: [0.7, "\u795E\u79D8\u4EFB\u52A1\u7B2C7\u56DE\u5408\u540E\u7EDD\u7248(\u5B98\u65B9)\uFF0C\u4E3B\u52A8\u6362\u8840\u62A2\u51FB\u6740\u5E38\u89C1"],
      retreat_low_hp: [0.88, "\u4F4E\u8840\u64A4\u9000\u662F\u6700\u666E\u9002\u9AD8\u5206\u4E60\u60EF"],
      avoid_enemy_ult_window: [0.84, "\u907F\u7EDD\u62DB\u7A97\u53E3\u662F\u57FA\u672C\u529F"],
      save_reroll_round9: [0.66, "\u5B98\u65B9\u7B2C9/10\u56DE\u5408\u7ED9\u7B2C5\u5F20\u5361\uFF0C\u7559\u5237\u65B0\u662F\u5E38\u89C1\u7B56\u7565(\u653B\u7565\u63D0\u53CA\u8F83\u5C11\u2192\u4E2D\u7F6E\u4FE1)"],
      growth_card_prep: [0.62, "\u51C6\u5907\u671F\u6210\u957F\u5361(\u575A\u97E7\u8D77\u6E90/\u8282\u8282\u9AD8)\u2014\u2014\u793E\u533A\u6709\u4E89\u8BAE\uFF0C\u975E\u6240\u6709\u4EBA\u90FD\u62FF"],
      core_damage_card_mid: [0.8, "\u4E2D\u671F\u6838\u5FC3\u8F93\u51FA\u5361\u6210\u578B\u662F\u7EDD\u5BF9\u4E3B\u6D41"],
      survive_card_late: [0.58, "\u540E\u671F\u8F6C\u751F\u5B58\u5361\u5728\u9AD8\u5206\u6BB5\u5206\u88C2\uFF1A\u5766\u514B\u62FF\u3001\u8F93\u51FA\u4F4D\u4E0D\u62FF"],
      tower_before_10min: [0.75, "\u5B98\u65B910\u5206\u949F\u524D\u4E8C\u5854\u6BC1\u7ED9\u57FA\u573030s\u51CF\u4F24\u2192\u524D\u671F\u63A8\u5854\u4EF7\u503C\u6700\u9AD8"],
      wait_tower_shield_expire: [0.72, "\u5B98\u65B91\u5854\u6BC1\u21922\u585430s\u51CF\u4F24\uFF0C\u7B49\u51CF\u4F24\u7ED3\u675F\u518D\u6253"],
      rotate_to_safe_zone: [0.86, "\u7F29\u5708\u8D70\u4F4D\u662F\u6700\u57FA\u672C\u5171\u8BC6\uFF1B\u6700\u540E\u5B89\u5168\u533A\u4EC5\u4E00\u4E2A\u8EAB\u4F4D(\u5B98\u65B9)"],
      engage_now: [0.55, "\u4E3B\u52A8\u5F00\u56E2\u5728\u9AD8\u5206\u6BB5\u5206\u5316\uFF1A\u4F18\u52BF\u5F00\u3001\u5747\u52BF\u8C28\u614E"],
      pick_growth_card: [0.6, "\u51C6\u5907\u671F\u6210\u957F\u5361\u5728\u653B\u7565\u4E2D\u5E38\u89C1\u4F46\u975E\u4E00\u81F4"],
      protect_low_ally_first: [0.8, "\u4FDD\u4EBA\u4F18\u5148\u4E8E\u5F00\u56E2\u662F\u8F85\u52A9/\u5766\u6838\u5171\u8BC6"]
    };
    const base = table[actionKey];
    if (!base) return { rate: 0.5, band: [0.3, 0.7], note: "\u65E0\u5148\u9A8C\u8868\u6761\u76EE\uFF0C\u7ED9\u4E2D\u6027\u4F30\u8BA1" };
    const mod = state.zonePhase === 2 && actionKey === "retreat_low_hp" ? 0.05 : 0;
    const p = Math.min(0.97, base[0] + mod);
    return { rate: p, band: [Math.max(0.05, p - 0.12), Math.min(0.98, p + 0.12)], note: base[1] };
  }

  // algo/team.mjs
  var SYNERGY_PAIRS = [
    { a: "\u86CB\u5C0F\u7EFF", b: "\u86CB\u5C0F\u7EA2", note: '\u9644\u8EAB+25\u53CC\u653B\xD7\u7834\u5200\u5F0F\u62A4\u76FE\uFF08\u793E\u533A"\u9644\u8EAB\u5C0F\u7EA2"\u4F53\u7CFB\uFF09', weight: 3 },
    { a: "\u86CB\u5C0F\u7EFF", b: "\u4ED4\u4ED4\u718A", note: '\u53CC\u8F85\u52A9"\u6BD2\u5708\u6D17\u6FA1"\uFF1A\u6CBB\u7597\u77E9\u9635+\u6CBB\u6108\u56DE\u54CD\u56DE\u73AF\uFF08\u8BED\u6599\u5B9E\u8BC1\uFF09', weight: 2.5 },
    { a: "\u9ED1\u62F3\u74E6\u683C\u7EB3", b: "\u86CB\u5C0F\u7EA2", note: '"\u7EA2\u7EFF\u706F"\u53CC\u6392\uFF08\u5B98\u65B9\u8F6C\u8F7D\u7A3F\uFF1A\u53CC\u6392\u65E0\u6CD5\u65E0\u5929\uFF09', weight: 3 },
    { a: "\u86CB\u5C0F\u7EFF", b: "\u9B54\u9B3C\u86CB", note: "\u9644\u8EAB+\u51B2\u950B-30%\u53D7\u4F24=\u9AD8\u5BB9\u9519\u5148\u624B", weight: 2 },
    { a: "\u4ED4\u4ED4\u718A", b: "\u86CB\u5C0F\u7EA2", note: "\u7EA2\u793C\u7269\u53CC\u653B+\u7231\u7684\u62B1\u62B1\u9632\u5FA1", weight: 2 },
    { a: "\u72F8\u732B\u5927\u529B", b: "\u5927\u796D\u53F8\u6728\u897F\u6069", note: "\u53CC\u524D\u6392\uFF1A\u8DEF\u969C\u5206\u5272+\u6B7B\u8005\u65B0\u751F\u590D\u6D3B\u9635\u5730\u6218", weight: 2 },
    { a: "\u86CB\u5C0F\u84DD", b: "\u86CB\u5C0F\u7EFF", note: "\u9644\u8EAB\u6CD5\u7A7F\u589E\u76CA+\u8D85\u80FD\u6FC0\u5149\u7206\u53D1", weight: 2 },
    { a: "\u9976\u820C\u8BD7\u4EBA", b: "\u4EFB\u610F\u8F93\u51FA", note: "dya\u7687\u752B\uFF1A\u9976\u820C\u9876\u5C16\u4F46\u9700\u961F\u53CB\u914D\u5408\uFF08\u7EC4\u6392\u5411\uFF09", weight: 1.5, any: true },
    { a: "DongDong\u7F8A", b: "\u4EFB\u610F\u524D\u6392", note: "\u5C04\u624B\u4E2D\u552F\u4E00\u5F3A\u56E2\u961F\u80FD\u529B\uFF08dya\u7687\u752B\u699C\u8BED\uFF09", weight: 1.5, any: true }
  ];
  var COUNTER_TIPS = [
    { vs: "\u523A\u5BA2", pick: ["\u5766\u514B", "\u8F85\u52A9"], note: "\u5BF9\u9762\u523A\u5BA2\u591A\u2192\u8865\u524D\u6392/\u4FDD\u4EBA" },
    { vs: "\u5C04\u624B", pick: ["\u523A\u5BA2"], note: "\u5BF9\u9762\u5C04\u624B\u65E0\u4F4D\u79FB\u2192\u523A\u5BA2\u5207\u5165" },
    { vs: "\u5766\u514B", pick: ["\u6CD5\u5E08"], note: "\u5BF9\u9762\u5766\u514B\u2192\u6CD5\u5E08\u767E\u5206\u6BD4/\u6CD5\u7A7F" },
    { vs: "\u6CD5\u5E08", pick: ["\u523A\u5BA2"], note: "\u5BF9\u9762\u6CD5\u5E08\u2192\u523A\u5BA2\u8FD1\u8EAB" }
  ];
  function recommendTeam({ allies = [], enemies = [], pool = HEROES, mode = "arena", size = 4 } = {}) {
    const allyObjs = allies.map((a) => byName[a] || HEROES.find((h) => a.includes(h.name))).filter(Boolean);
    const enemyObjs = enemies.map((e) => byName[e] || HEROES.find((h) => e.includes(h.name))).filter(Boolean);
    const slots = size - allyObjs.length;
    if (slots <= 0) return { full: true, notes: ["\u961F\u4F0D\u5DF2\u6EE1"], rec: [] };
    const coverOf = (objs) => {
      const c = {};
      for (const h of objs) c[h.cls] = (c[h.cls] || 0) + 1;
      return c;
    };
    const baseCover = coverOf(allyObjs);
    const results = [];
    for (const cand of pool) {
      if (allyObjs.some((a) => a.id === cand.id)) continue;
      if (BAN_PRIORITY[cand.name] && mode === "arena" && enemyObjs.length === 0) continue;
      let score = 0;
      const reasons = [];
      const missingBefore = CLASSES.filter((k) => !baseCover[k]);
      if (missingBefore.includes(cand.cls)) {
        score += 30;
        reasons.push(`\u8865\u9F50\u7F3A\u5931\u804C\u4E1A\u300C${cand.cls}\u300D`);
      } else if (["\u6CD5\u5E08", "\u5C04\u624B", "\u523A\u5BA2"].includes(cand.cls)) {
        score += 8;
        reasons.push(`\u8865\u5145\u8F93\u51FA\u4F4D`);
      }
      const c2 = { ...baseCover, [cand.cls]: (baseCover[cand.cls] || 0) + 1 };
      const missingAfter = CLASSES.filter((k) => !c2[k]);
      if (missingAfter.includes("\u5766\u514B")) score -= 10;
      if (missingAfter.includes("\u8F85\u52A9")) score -= 8;
      if ((c2["\u6CD5\u5E08"] || 0) + (c2["\u5C04\u624B"] || 0) + (c2["\u523A\u5BA2"] || 0) === 0) score -= 12;
      for (const s of SYNERGY_PAIRS) {
        if (s.any) {
          const okA = s.a === "\u4EFB\u610F\u8F93\u51FA" && ["\u6CD5\u5E08", "\u5C04\u624B", "\u523A\u5BA2"].includes(cand.cls);
          const okB = s.a === "\u4EFB\u610F\u524D\u6392" && ["\u5766\u514B", "\u6218\u58EB"].includes(cand.cls);
          if ((okA || okB) && allyObjs.some((a) => a.name === s.b)) {
            score += 12 * s.weight / 2;
            reasons.push(s.note);
          }
        } else if (s.a === cand.name && allyObjs.some((a) => a.name === s.b) || s.b === cand.name && allyObjs.some((a) => a.name === s.a)) {
          score += 14 * s.weight / 2;
          reasons.push(`\u534F\u540C\uFF1A${s.note}`);
        }
      }
      for (const e of enemyObjs) {
        for (const t of COUNTER_TIPS) {
          if (e.cls === t.vs && t.pick.includes(cand.cls)) {
            score += 16;
            reasons.push(`\u514B\u5236\u654C\u65B9${e.name}\uFF08${e.cls}\uFF09\uFF1A${t.note}`);
          }
        }
      }
      if (enemyObjs.some((e) => ["\u4ED4\u4ED4\u718A", "\u86CB\u5C0F\u7EFF", "\u50F5\u5C38\u535A\u58EB", "\u5931\u5FC3\u718A", "\u6668\u66E6\u9A91\u58EB\u857E\u5A1C"].includes(e.name)) && (AFFINITY[cand.name]?.scales?.ap || AFFINITY[cand.name]?.scales?.as)) {
        score += 8;
        reasons.push("\u5BF9\u9762\u6CBB\u7597\u591A\uFF1A\u9009\u666E\u653B\u6D41\u53EF\u914D\u788E\u661F\u5341\u5B57\u5F13\u51CF\u7597");
      }
      const heat = corpusHeroHeat(cand.name);
      const senti = corpusHeroSenti(cand.name);
      score += Math.min(25, heat / 2e3);
      score += Math.max(-12, Math.min(12, senti.power / 420));
      if (senti.power > 4e3) reasons.push(`\u8BED\u6599\u5F3A\u53E3\u7891(${senti.power})`);
      if (cand.cls === "\u5766\u514B" && cand.notes?.includes("\u6CD5\u7CFB")) reasons.push("\u5B98\u65B9\u5B9A\u4F4D\uFF1A\u6CD5\u7CFB\u7EED\u822A\u578B\u5766\u514B\uFF0C\u517C\u987E\u4F24\u5BB3");
      results.push({ hero: cand.name, cls: cand.cls, score: Math.round(score * 10) / 10, reasons: reasons.slice(0, 4) });
    }
    results.sort((a, b) => b.score - a.score);
    return {
      slots,
      allyNames: allyObjs.map((h) => h.name),
      enemyNames: enemyObjs.map((h) => h.name),
      rec: results.slice(0, 6),
      note: "\u8BC4\u5206=\u804C\u4E1A\u8986\u76D6(\xB130)+\u534F\u540C(\xB121)+\u514B\u5236(\xB116/\u654C)+\u8BED\u6599\u5F3A\u5EA6(\xB125)\uFF1Bban \u70ED\u95E8\u9ED8\u8BA4\u4E0D\u81EA\u9009"
    };
  }

  // algo/engine.mjs
  function decide(input) {
    const state = input.__isState ? input : makeState(input);
    const d = derive(state);
    const hero = byName[state.hero] || HEROES.find((h) => (state.hero || "").includes(h.name));
    if (!hero) throw new Error(`\u672A\u77E5\u82F1\u96C4\uFF1A${state.hero}`);
    const out = {
      hero: hero.name,
      cls: hero.cls,
      mode: state.mode,
      round: state.round,
      timeSec: state.timeSec,
      build: null,
      action: null,
      combo: null,
      team: null,
      pro: null,
      summoner: null
    };
    if (state.offers && state.offers.length) {
      const scored = evaluateOffers(state, d, { myLevelAdvantage: d.kdDiff >= 2 });
      out.build = {
        ranked: scored.slice(0, 6).map((s) => ({ card: s.card.name, type: s.card.type, score: s.score, why: s.reasons })),
        pick: scored[0] ? scored[0].card.name : null,
        skipIfNoneAbove: scored.length && scored[0].score < 25 ? "\u5F53\u524Doffer\u8D28\u91CF\u4F4E\uFF0C\u503E\u5411\u5237\u65B0/\u4FDD\u7559\u91D1\u5E01" : null
      };
      out.pro = { buildAdoption: estimateBuildAdoption(hero.name, scored.slice(0, 3).map((s) => s.card.name)) };
    }
    const risk = riskModel(state);
    const timeline = state.mode === "arena" ? arenaRoundValue(state) : brawlTimeValue(state);
    const actions = [];
    const push = (key, label, score, why, tag) => actions.push({ key, label, score: Math.round(score), why, tag });
    if (state.mode === "arena") {
      if (timeline.flags.questWindow && state.kills - state.deaths >= 0) push("quest_fight_pre_round7", "\u62A2\u795E\u79D8\u4EFB\u52A1\u51FB\u6740\uFF08\u6362\u8840\u503C\u5F97\uFF09", 78, "\u7B2C7\u56DE\u5408\u540E\u795E\u79D8\u4EFB\u52A1\u7EDD\u7248\uFF1B\u51FB\u67403/6\u7ED9\u81F3\u81FB/\u7D2B\u5361\uFF08\u5B98\u65B9\u673A\u5236\uFF09", "objective");
      if (state.zonePhase >= 1) push("rotate_to_safe_zone", `\u5411\u5B89\u5168\u533A\u9760\u62E2\uFF08${timeline.zone.label}\uFF09`, 60 + state.zonePhase * 15, "\u6BD2\u5708\u95F4\u96940.5s/\u5355\u6B2150%\uFF08\u5B98\u65B9\uFF09\uFF1B\u6700\u540E\u5B89\u5168\u533A\u4EC5\u4E00\u4E2A\u8EAB\u4F4D", "position");
      if (timeline.flags.saveReroll) push("save_reroll_round9", "\u7559\u5237\u65B0\u6B21\u6570\u7B49\u7B2C9/10\u56DE\u5408\u4E8B\u4EF6", 55, "\u7B2C9/10\u56DE\u5408\u4E8B\u4EF6\u7ED9\u7B2C5\u5F20\u5361\uFF08\u5B98\u65B9\uFF09", "cardEconomy");
      if (state.round <= 2) push("pick_growth_card", "\u51C6\u5907\u671F\u62FF\u6210\u957F/\u751F\u5B58\u5361", 62, "\u575A\u97E7\u8D77\u6E90/\u8282\u8282\u9AD8/\u751F\u673A\u52C3\u52C3\u4E3A\u540E\u671F\u57AB\u5C5E\u6027", "cardEconomy");
    }
    if (state.mode === "brawl") {
      if (state.objectives.talismanSpawnSec != null) push("contest_talisman", "\u62A2\u5360\u795E\u7B26\uFF08\u9650\u65F6\u589E\u76CA=\u5F00\u56E2\u7A97\u53E3\uFF09", 80, "\u5B98\u65B9\u795E\u7B26\u4F53\u7CFB\uFF1A\u62A2\u5230\u5373\u5F3A\u52BF\u671F", "objective");
      if (state.objectives.barrelCharged) push("charge_barrel_push", "\u80FD\u91CF\u70AE\u8F66\u5DF2\u5145\u80FD\uFF1A\u62B1\u56E2\u63A8\u8FDB", 88, "\u70AE\u8F66\u662F\u5B98\u65B9\u6700\u5F3A\u63A8\u8FDB\u7A97\u53E3\uFF082025-09-26\u673A\u5236\uFF09", "objective");
      if (state.objectives.boxMonsterUp) push("kill_box_monster", "\u6253\u5B9D\u7BB1\u602A\u6512\u71C3\u6599\uFF083\u4EFD=\u70AE\u8F66\uFF09", 70, "\u71C3\u6599\u2192\u80FD\u91CF\u70AE\u8F66\uFF08\u5B98\u65B9\uFF09", "objective");
      if (state.timeSec < 600 && state.towers.enemyT1) push("tower_before_10min", "10\u5206\u949F\u524D\u63A8\u5854\u4EF7\u503C\u6700\u9AD8", 72, "\u5B98\u65B9\uFF1A\u4E8C\u5854\u65E9\u671F\u88AB\u6BC1\u2192\u57FA\u573030s\u51CF\u4F24\u62A4\u76FE", "push");
      if (!state.towers.enemyT1 && state.towers.enemyT2) push("wait_tower_shield_expire", "\u7B492\u5854\u51CF\u4F24\u7ED3\u675F\u518D\u6253", 58, "\u5B98\u65B9\uFF1A1\u5854\u6BC1\u540E2\u585430s\u518530%\u51CF\u4F24", "push");
    }
    if (risk.retreatScore > 60) push("retreat_low_hp", "\u64A4\u9000\u4FDD\u547D", risk.retreatScore, risk.notes.slice(0, 2).join("\uFF1B"), "risk");
    else if (risk.engageScore > risk.retreatScore + 15) push("engage_now", "\u5F00\u56E2/\u538B\u5236", risk.engageScore, risk.notes.slice(0, 2).join("\uFF1B"), "risk");
    if (state.alliesHpPct.some((x) => x < 35) && ["\u8F85\u52A9", "\u5766\u514B"].includes(hero.cls)) push("protect_low_ally_first", "\u5148\u4FDD\u6B8B\u8840\u961F\u53CB", 76, "\u961F\u53CB<35%\u8840\uFF1B\u4FDD\u4EBA\u4F18\u5148\u4E8E\u5F00\u56E2", "team");
    actions.sort((a, b) => b.score - a.score);
    out.action = {
      top: actions.slice(0, 4),
      timelineNotes: timeline.notes,
      risk: { retreat: risk.retreatScore, engage: risk.engageScore, notes: risk.notes }
    };
    out.action.top.forEach((a) => {
      a.proMatch = estimateActionAdoption(a.key, state);
    });
    const ownedCards = state.owned.map((n) => resolveCard(n)?.name).filter(Boolean);
    const atkEst = estimateAttack(hero, ownedCards);
    const enemyTargets = state.enemies.map((e) => byName[e] || HEROES.find((h) => e.includes(h.name))).filter(Boolean);
    const combo = comboPlan(hero.name, {
      atk: atkEst.ad,
      ap: atkEst.sp,
      windowSec: state.myUltReady ? 5.5 : 3.5,
      owned: ownedCards,
      targetHp: enemyTargets[0] ? 520 : 500
    });
    if (combo) {
      combo.canKillTargets = enemyTargets.filter((t) => combo.totalDamage >= estEffectiveHp(t, ownedCards)).map((t) => t.name);
      out.combo = combo;
    }
    if (state.enemies.length || state.allies.length) {
      out.team = teamAnalysis(state, hero);
      if (out.team.allyNames.length + out.team.enemyNames.length) {
        out.team.rec = recommendTeam({ allies: out.team.allyNames, enemies: out.team.enemyNames, mode: state.mode }).rec;
      }
    }
    out.summoner = pickSummoner(hero, state, risk);
    return out;
  }
  function estimateAttack(hero, ownedCards) {
    let ad = 40 + (hero.cls === "\u6218\u58EB" || hero.cls === "\u523A\u5BA2" || hero.cls === "\u5C04\u624B" ? 25 : 8);
    let sp = 40 + (hero.cls === "\u6CD5\u5E08" ? 30 : 8);
    let hp = 420, ad_ = 20, rd_ = 20, as = 0, cdr = 0;
    for (const n of ownedCards) {
      const c = resolveCard(n);
      if (!c) continue;
      ad += c.stats.ap || 0;
      sp += c.stats.sp || 0;
      hp += c.stats.hp || 0;
      ad_ += c.stats.ad || 0;
      rd_ += c.stats.rd || 0;
      as += c.stats.as || 0;
      cdr += c.stats.cdr || 0;
    }
    const aff = AFFINITY[hero.name];
    if (aff?.scales?.hp && hp > 500) sp += Math.floor((hp - 420) / 20);
    return { ad, sp, hp, def: ad_, mdef: rd_, as, cdr };
  }
  function estEffectiveHp(heroCard, enemyOwned = []) {
    const base = 420 + (heroCard.cls === "\u5766\u514B" ? 220 : heroCard.cls === "\u8F85\u52A9" ? 90 : 0);
    return base * (1 + (heroCard.scalesHp || 0));
  }
  function teamAnalysis(state, myHero) {
    const allies = [myHero, ...state.allies.map((a) => byName[a] || HEROES.find((h) => a.includes(h.name)))].filter(Boolean);
    const enemies = state.enemies.map((e) => byName[e] || HEROES.find((h) => e.includes(h.name))).filter(Boolean);
    const cover = { \u6218\u58EB: 0, \u6CD5\u5E08: 0, \u5C04\u624B: 0, \u5766\u514B: 0, \u523A\u5BA2: 0, \u8F85\u52A9: 0 };
    for (const h of allies) cover[h.cls] = (cover[h.cls] || 0) + 1;
    const missing = Object.entries(cover).filter(([, n]) => n === 0).map(([k]) => k);
    const notes = [];
    const hasTank = cover["\u5766\u514B"] > 0, hasSup = cover["\u8F85\u52A9"] > 0, hasDmg = cover["\u6CD5\u5E08"] + cover["\u5C04\u624B"] + cover["\u523A\u5BA2"] >= 2;
    if (!hasTank && !hasSup) notes.push("\u7F3A\u524D\u6392\uFF1A\u5EFA\u8BAE\u8865\u5766\u514B/\u5766\u8F85\uFF08\u5B98\u65B9\u5766\u8F85\u53CC\u5B9A\u4F4D\uFF1A\u72F8\u732B\u5927\u529B\uFF09");
    if (!hasSup && allies.length >= 2) notes.push("\u7F3A\u6CBB\u7597/\u62A4\u76FE\uFF1A\u7EED\u822A\u4F53\u7CFB\u5F31\uFF08\u53EF\u62FF\u88C5\u7532\u5171\u632F/\u6CBB\u7597\u77E9\u9635\u5361\u8865\uFF09");
    if (!hasDmg) notes.push("\u8F93\u51FA\u4F4D\u4E0D\u8DB3\uFF1A\u81F3\u5C112\u4E2A\u8F93\u51FA\u804C\u4E1A");
    const combosKnown = [
      { names: ["\u86CB\u5C0F\u7EFF", "\u4ED4\u4ED4\u718A"], note: '\u53CC\u8F85\u52A9"\u6BD2\u5708\u6D17\u6FA1"\u4F53\u7CFB\uFF08\u8BED\u6599\uFF1A\u6E05\u7075\u4E4B\u6708\uFF09' },
      { names: ["\u9ED1\u62F3\u74E6\u683C\u7EB3", "\u86CB\u5C0F\u7EA2"], note: '"\u7EA2\u7EFF\u706F"\u7EC4\u5408\uFF08\u5B98\u65B9\u8F6C\u8F7D\u7A3F\uFF1A\u53CC\u6392\u65E0\u6CD5\u65E0\u5929\uFF09' },
      { names: ["\u86CB\u5C0F\u7EFF", "\u86CB\u5C0F\u7EA2"], note: "\u9644\u8EAB\u52A0\u653B\xD7\u6570\u503C\u602A\uFF08\u793E\u533A\u5171\u8BC6\uFF09" },
      { names: ["\u72F8\u732B\u5927\u529B", "\u5927\u796D\u53F8\u6728\u897F\u6069"], note: "\u53CC\u524D\u6392\u8DEF\u969C+\u590D\u6D3B\u9635\u5730\u6218\uFF08\u5B98\u65B9\u673A\u5236\uFF09" },
      { names: ["\u4ED4\u4ED4\u718A", "\u86CB\u5C0F\u7EA2"], note: "\u7EA2\u793C\u7269\u53CC\u653B+\u7834\u5200\u5F0F\u62A4\u76FE" }
    ];
    const synergyHits = combosKnown.filter((c) => c.names.every((n) => allies.some((a) => a.name === n)));
    const counters = [];
    for (const e of enemies) {
      if (e.cls === "\u5C04\u624B" && myHero.cls === "\u523A\u5BA2") counters.push(`${myHero.name}\u5207${e.name}\uFF1A\u523A\u5BA2\u9690\u8EAB/\u7A81\u8FDB\u514B\u5236\u65E0\u4F4D\u79FB\u5C04\u624B`);
      if (e.cls === "\u523A\u5BA2" && myHero.cls === "\u5766\u514B") counters.push(`${myHero.name}\u53CD\u5236${e.name}\uFF1A\u5766\u514B\u62A4\u76FE/\u51CF\u4F24\u5403\u523A\u5BA2\u7206\u53D1`);
      if (["\u4ED4\u4ED4\u718A", "\u86CB\u5C0F\u7EFF", "\u50F5\u5C38\u535A\u58EB", "\u5931\u5FC3\u718A", "\u857E\u5A1C"].includes(e.name)) counters.push(`\u961F\u4F0D\u5E94\u5E26\u51CF\u7597\uFF1A\u788E\u661F\u5341\u5B57\u5F13(\u5B98\u65B9\u666E\u653B\u51CF\u759740%)\u9488\u5BF9${e.name}`);
      if (e.cls === "\u5766\u514B") counters.push(`\u5BF9\u9762${e.name}\u662F\u5766\u514B\uFF1A\u5E26\u767E\u5206\u6BD4\u751F\u547D\u4F24\u5BB3\uFF08\u5DE8\u4EBA\u730E\u624B/\u5706\u5706\u5B50\u5F39\u8DF3/\u732B\u732B\u62F3\u771F\u4F24\uFF09`);
    }
    const banAdvice = Object.entries(BAN_PRIORITY).filter(([n]) => !allies.some((a) => a.name === n)).slice(0, 3).map(([n, v]) => ({ hero: n, note: v.note }));
    return { cover, missing, notes, synergy: synergyHits, counters, banAdvice, allyNames: allies.map((h) => h.name), enemyNames: enemies.map((h) => h.name) };
  }
  function pickSummoner(hero, state, risk) {
    const opts = [];
    const add = (name, why, score) => {
      const s = SUMMONERS.find((x) => x.name === name);
      if (s) opts.push({ name, cd: s.cd, effect: s.effect, why, score });
    };
    if (risk.retreatScore > 55) {
      add("\u75BE\u884C", "\u64A4\u9000\u673A\u52A8\uFF08\u5B98\u65B930%\u79FB\u901F6s\uFF09", 80);
      add("\u89E3\u63A7", "\u89E3\u63A7+1s\u514D\u63A7\uFF082026-09-17\u65B0\u589E\uFF09", 78);
    }
    if (risk.engageScore > 65) {
      add("\u8DF3\u6B65", "\u5148\u624B\u4F4D\u79FB", 82);
      add("\u865A\u5F31", "\u5F00\u56E2\u51CF\u5BF9\u65B960%\u4F24\u5BB3/50%\u51CF\u901F\uFF08\u5B98\u65B9\uFF09", 76);
    }
    if (hero.cls === "\u5766\u514B" || hero.cls === "\u8F85\u52A9") add("\u62A4\u76FE", "\u56E2\u961F\u5BB9\u9519", 70);
    if (hero.cls === "\u523A\u5BA2" || hero.cls === "\u5C04\u624B") add("\u65E0\u654C", "2.5s\u65E0\u654C\u8EB2\u7206\u53D1\uFF08\u5B98\u65B9\uFF09", 68);
    if (state.hpPct < 40) add("\u6CBB\u7597", "CD40s\u56DE\u590D", 74);
    opts.sort((a, b) => b.score - a.score);
    return opts.slice(0, 3);
  }
  function bpAdvice(pool = HEROES, state = null) {
    const rows = pool.map((h) => {
      const est = estimatePickRate(h.name);
      const senti = corpusHeroSenti(h.name);
      const banP = BAN_PRIORITY[h.name];
      const tierScore = est.basis.tierConsensus ? Math.max(-1, Math.min(1, 1 - (est.basis.tierConsensus === "T0" ? 0 : parseFloat(String(est.basis.tierConsensus).replace("T", "")) || 2) * 0.45)) : 0;
      const threat = (banP?.votes || 0) * 1.1 + tierScore * 1.6 + Math.min(0.8, senti.power / 6e3) + est.basis.tierEvidence / 20;
      return { hero: h.name, cls: h.cls, ...est, heat: corpusHeroHeat(h.name), senti, banP, threat: Math.round(threat * 100) / 100 };
    });
    const banFirst = rows.filter((r) => r.banP || r.basis.tierConsensus === "T0" || r.basis.tierConsensus === "T0.5").sort((a, b) => b.threat - a.threat).slice(0, 4);
    const banSet = new Set(banFirst.map((r) => r.hero));
    const pickPriority = rows.filter((r) => !banSet.has(r.hero)).sort((a, b) => b.threat * 0.7 + Math.min(1, b.heat / 45e3) * 0.6 - (a.threat * 0.7 + Math.min(1, a.heat / 45e3) * 0.6)).slice(0, 5);
    return { banFirst, pickPriority };
  }

  // algo/build_path.mjs
  function candidatePool(hero, mode) {
    const aff = AFFINITY[hero.name] || {};
    const prefer = aff.prefer || [];
    const pool = [];
    for (const c of CARDS) {
      if (c.mode === "brawl" && mode === "arena") continue;
      if (c.mode === "arena" && mode === "brawl") continue;
      const archMatch = (() => {
        const a = c.archetype;
        const cls = hero.cls;
        if (cls === "\u5766\u514B") return ["tank", "support", "utility"].includes(a);
        if (cls === "\u8F85\u52A9") return ["support", "tank", "utility", "mage"].includes(a);
        if (cls === "\u6CD5\u5E08") return ["mage", "utility", "assassin"].includes(a);
        if (cls === "\u5C04\u624B") return ["marksman", "bruiser", "utility"].includes(a);
        if (cls === "\u523A\u5BA2") return ["assassin", "bruiser", "marksman", "utility"].includes(a);
        return ["bruiser", "tank", "marksman", "utility"].includes(a);
      })();
      const corpusHit = corpusHeroCardWeight(hero.name, c.name) > 3;
      const preferHit = prefer.some((p) => c.name.includes(p) || p.includes(c.name));
      if (archMatch || corpusHit || preferHit) pool.push(c);
    }
    return pool;
  }
  function buildPath(heroName, { mode = "arena", enemies = [], verbose = true } = {}) {
    const hero = byName[heroName] || HEROES.find((h) => heroName.includes(h.name));
    if (!hero) throw new Error(`\u672A\u77E5\u82F1\u96C4 ${heroName}`);
    const pool = candidatePool(hero, mode);
    const rounds = mode === "arena" ? [1, 2, 4, 6, 8] : [30, 90, 180, 300, 480];
    const plan = [];
    const owned = [];
    const domain = (card) => {
      const s = card.stats || {};
      const dmg = (s.ap || 0) + (s.sp || 0) + (s.as || 0) + (s.pen || 0) + (s.mpen || 0) + (s.crit || 0) + (s.dmgAmp || 0) * 2;
      const surv = (s.hp || 0) / 4 + (s.ad || 0) + (s.rd || 0) + (s.shield || 0) / 2 + (s.regen || 0) * 2;
      const util = (s.cdr || 0) + (s.gold || 0) * 3 + (s.ms || 0) / 2 + (card.effect ? 6 : 0);
      return dmg >= surv && dmg >= util ? "\u4F24\u5BB3" : surv >= util ? "\u751F\u5B58" : "\u529F\u80FD";
    };
    for (let i = 0; i < 5; i++) {
      const round = rounds[i];
      const state = makeState({
        mode,
        round: mode === "arena" ? round : void 0,
        timeSec: mode === "brawl" ? round : void 0,
        hero: hero.name,
        enemies,
        owned: [...owned],
        hpPct: 80,
        kills: i * 2,
        zonePhase: i >= 3 ? 1 : 0,
        offers: pool.map((c) => c.name)
      });
      const d = derive(state);
      const scored = pool.filter((c) => !owned.includes(c.name)).map((c) => scoreCard(c.name, state, d)).filter(Boolean).sort((a, b) => b.score - a.score);
      let pick = scored[0];
      if (i >= 1) {
        const hasSurv = plan.some((p) => p.domain === "\u751F\u5B58");
        const hasUtil = plan.some((p) => p.domain === "\u529F\u80FD");
        if (!hasSurv && i >= 2) {
          const survBest = scored.find((s) => s.card && domain(s.card) === "\u751F\u5B58");
          if (survBest && survBest.score > pick.score * 0.5) pick = survBest;
        }
        if (!hasUtil && i >= 3) {
          const utilBest = scored.find((s) => s.card && domain(s.card) === "\u529F\u80FD");
          if (utilBest && utilBest.score > pick.score * 0.45) pick = utilBest;
        }
      }
      if (!pick) break;
      owned.push(pick.card.name);
      plan.push({ step: i + 1, when: mode === "arena" ? `\u7B2C${round}\u56DE\u5408` : `${round}s`, card: pick.card.name, type: pick.card.type, domain: domain(pick.card), score: pick.score, why: pick.reasons });
    }
    const adoption = estimateBuildAdoption(hero.name, owned);
    return {
      hero: hero.name,
      cls: hero.cls,
      mode,
      path: plan,
      final: owned,
      adoption,
      corpusBase: owned.map((n) => ({ name: n, heroW: corpusHeroCardWeight(hero.name, n), allW: corpusCardWeight(n) })),
      note: "\u987A\u5E8F=\u63A8\u8350\u83B7\u53D6\u6B21\u5E8F\uFF1B\u9886\u57DF\u7EA6\u675F\u4FDD\u8BC1 5 \u5361\u540C\u65F6\u8986\u76D6\u4F24\u5BB3/\u751F\u5B58/\u529F\u80FD\uFF08\u5168\u653B\u73BB\u7483\u6D41\u53EF\u7528 CLI --glass \u5173\u95ED\uFF09"
    };
  }

  // algo/browser_entry.mjs
  function opponentLikelyCards(enemyNames) {
    const out = [];
    for (const name of enemyNames || []) {
      const row = MINED_HERO_CARD.find((r) => r.hero === name);
      out.push({ hero: name, cards: row ? row.cards.slice(0, 5).map((c) => ({ card: c.card, weight: c.weight })) : [] });
    }
    return out;
  }
  return __toCommonJS(browser_entry_exports);
})();
