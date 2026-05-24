const app = getApp()

Page({
  data: {
    weeklyCounts: [],
    weekLabels: [],
    totalTasks: 0,
    consecutiveDays: 0,
    totalPoints: 0
  },

  onLoad() {
    this.loadReportData()
  },

  loadReportData() {
    const userInfo = app.globalData.userInfo
    const counts = app.getWeeklyCheckinCounts()
    const labels = []
    const now = new Date()
    for (let i = 6; i >= 0; i--) {
      const d = new Date()
      d.setDate(now.getDate() - i)
      labels.push(`${d.getMonth()+1}/${d.getDate()}`)
    }
    this.setData({
      weeklyCounts: counts,
      weekLabels: labels,
      totalTasks: userInfo.completedTasks,
      consecutiveDays: userInfo.consecutiveDays,
      totalPoints: userInfo.points
    })
  },

  goBack() {
    wx.navigateBack()
  }
})