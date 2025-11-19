Page({
  data: {
    stats: [
      { name: "已阅预测", value: 0 },
      { name: "已阅快讯", value: 0 },
      { name: "能量余额", value: 0 }
    ],
    tools: [
      { name: "邀请好友", icon: "💌" },
      { name: "意见反馈", icon: "🎧" },
      { name: "设置", icon: "⚙️" }
    ]
  },

  getEnergy() {
    wx.showToast({
      title: "能量 +1",
      icon: "success"
    });
  },

  openVip() {
    wx.showModal({
      title: "VIP 服务",
      content: "敬请期待"
    });
  }
});
