Page({
  data: {
    tabOptions: [
      { name: "热门", active: true },
      { name: "足球" },
      { name: "篮球" }
    ],
    subTabs: [
      { name: "竞足", active: true },
      { name: "传统" },
      { name: "北单" },
      { name: "全部" }
    ],
    currentDate: "2025-11-19 周三",
    matchList: [
      {
        id: 1,
        time: "03:45",
        home: "瑞典",
        away: "斯洛文尼亚",
        homeScore: 1,
        awayScore: 1,
        homeFlag: "🇸🇪",
        awayFlag: "🇸🇮",
        tag: "集锦回放",
        status: "finished"
      },
      {
        id: 2,
        time: "08:00",
        home: "美国",
        away: "乌拉圭",
        homeScore: 5,
        awayScore: 1,
        homeFlag: "🇺🇸",
        awayFlag: "🇺🇾",
        tag: "已结束",
        status: "finished"
      },
      {
        id: 3,
        time: "09:00",
        home: "火箭",
        away: "骑士",
        homeFlag: "🏀",
        awayFlag: "🏀",
        tag: "7 预测",
        status: "upcoming"
      }
    ]
  },

  handleTab(e) {
    const tabOptions = this.data.tabOptions.map((tab, idx) => ({
      ...tab,
      active: idx === e.currentTarget.dataset.index
    }));
    this.setData({ tabOptions });
  },

  handleSubTab(e) {
    const subTabs = this.data.subTabs.map((tab, idx) => ({
      ...tab,
      active: idx === e.currentTarget.dataset.index
    }));
    this.setData({ subTabs });
  }
});
