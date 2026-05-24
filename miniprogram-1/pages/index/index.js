const app = getApp()

Page({
  data: {
    userInfo: {},
    todayTask: {},
    levelClass: 'tag-beginner',
    chartData: [],
    communityPosts: []
  },

  onLoad() {
    this.refreshData()
  },

  onShow() {
    this.refreshData()
  },

  refreshData() {
    const userInfo = app.globalData.userInfo
    const consecutive = app.getConsecutiveDays()
    if (userInfo.consecutiveDays !== consecutive) {
      userInfo.consecutiveDays = consecutive
      app.updateUserInfo(userInfo)
    }
    this.setData({
      userInfo,
      todayTask: app.globalData.todayTask,
      communityPosts: (app.globalData.communityPosts || []).slice(0, 3)
    })
    this.setLevelClass()
    this.loadChartData()
  },

  setLevelClass() {
    const level = this.data.todayTask.level
    let levelClass = 'tag-beginner'
    if (level === '新手级') levelClass = 'tag-beginner'
    else if (level === '进阶级') levelClass = 'tag-intermediate'
    else if (level === '挑战级') levelClass = 'tag-challenge'
    this.setData({ levelClass })
  },

  loadChartData() {
    const counts = app.getWeeklyCheckinCounts()
    const heights = counts.map(c => (c * 100) + '%')
    this.setData({ chartData: heights })
  },

  goToTaskDetail() {
    wx.switchTab({ url: '/pages/tasks/tasks' })
  },

  goToCheckin() {
    wx.switchTab({ url: '/pages/checkin/checkin' })
  },

  goToTasks() {
    wx.switchTab({ url: '/pages/tasks/tasks' })
  },

  goToMall() {
    wx.showToast({ title: '积分商城开发中', icon: 'none' })
  },

  goToScience() {
    wx.showToast({ title: '心理科普开发中', icon: 'none' })
  },

  goToReport() {
    wx.navigateTo({ url: '/pages/report/report' })
  },

  goToCommunity() {
    wx.switchTab({ url: '/pages/community/community' })
  }
})