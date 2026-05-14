const app = getApp()

Page({
  data: {
    userInfo: {},
    badges: []
  },

  onLoad: function () {
    this.setData({
      userInfo: app.globalData.userInfo
    })
    this.loadBadges()
  },

  loadBadges: function () {
    const badges = [
      { id: 1, name: '微笑使者', icon: '😊' },
      { id: 2, name: '轻连接达人', icon: '🤝' },
      { id: 3, name: '社交勇士', icon: '⚔️' }
    ]
    this.setData({ badges })
  },

  goToHistory: function () {
    wx.showToast({
      title: '打卡历史功能开发中',
      icon: 'none'
    })
  },

  goToRewards: function () {
    wx.showToast({
      title: '积分商城功能开发中',
      icon: 'none'
    })
  },

  goToScience: function () {
    wx.showToast({
      title: '心理科普功能开发中',
      icon: 'none'
    })
  },

  goToSettings: function () {
    wx.showToast({
      title: '隐私设置功能开发中',
      icon: 'none'
    })
  },

  goToAbout: function () {
    wx.showToast({
      title: '关于我们功能开发中',
      icon: 'none'
    })
  }
})