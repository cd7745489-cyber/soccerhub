Page({
  data: {
    liveMatches: [
      { league: "NBA", home: "火箭", away: "骑士", time: "明日 08:00" },
      { league: "NBA", home: "勇士", away: "热火", time: "明日 08:30" },
      { league: "CBA", home: "广东", away: "辽宁", time: "11-21 19:35" }
    ],
    aiTags: [
      { name: "热门", active: true },
      { name: "比赛分析" },
      { name: "知识科普" },
      { name: "趣味测评" }
    ],
    commands: [
      { title: "比分预测", desc: "GPT和体育模型的完美呈现", use: 84375 },
      { title: "胜平负预测", desc: "Margin模型给出结果", use: 52240 },
      { title: "总进球预测", desc: "柏松模型提供总进球分析", use: 25610 }
    ],
    news: [
      { time: "21:25", title: "100米栏 刘景扬摘金", content: "个人最佳12秒81力压吴艳妮夺冠" },
      { time: "21:24", title: "冯彬铁饼夺冠", content: "山东选手冯彬第四投掷出65米46" },
      { time: "21:22", title: "徐卓一110米栏夺冠", content: "跑出13秒12锁定金牌" }
    ],
    hotList: [
      { name: "张本智和 vs 林昀儒", heat: 147285 },
      { name: "国足跌至第94位", heat: 94368 },
      { name: "刘维伟出轨", heat: 49322 },
      { name: "向鹏 vs 张禹珍", heat: 49148 },
      { name: "杨鸣", heat: 45461 }
    ]
  },

  handleSign() {
    wx.showToast({
      title: "签到成功",
      icon: "success"
    });
  }
});
