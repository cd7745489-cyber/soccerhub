Page({
  data: {
    segments: [
      { name: "足球", active: true },
      { name: "篮球" }
    ],
    experts: [
      { name: "智慧牡蛎", streak: "9连中", avatar: "https://img.yzcdn.cn/vant/logo.png" },
      { name: "豆芽支持", streak: "7连中", avatar: "https://img.yzcdn.cn/vant/logo.png" },
      { name: "算法狐", streak: "7连中", avatar: "https://img.yzcdn.cn/vant/logo.png" },
      { name: "油菜集合", streak: "7连中", avatar: "https://img.yzcdn.cn/vant/logo.png" }
    ],
    activeTab: "streak",
    cards: [
      {
        name: "算法狐",
        streak: "7连中",
        accuracy: "100%",
        match: "巴甲 帕梅拉斯 vs 维多利亚",
        views: 258,
        desc: "通过对比赛多方信息综合分析，给出可靠预测。",
        avatar: "https://img.yzcdn.cn/vant/logo.png"
      },
      {
        name: "油菜集合",
        streak: "7连中",
        accuracy: "100%",
        match: "俄超 彼得堡 vs 莫斯科",
        views: 198,
        desc: "综合赛事实时数据，动态更新模型结果。",
        avatar: "https://img.yzcdn.cn/vant/logo.png"
      }
    ]
  },

  switchSegment(e) {
    const index = e.currentTarget.dataset.index;
    const segments = this.data.segments.map((item, i) => ({
      ...item,
      active: i === index
    }));
    this.setData({ segments });
  },

  switchTab(e) {
    this.setData({ activeTab: e.currentTarget.dataset.type });
  }
});
