const app = getApp()

Page({
  data: {
    todayDate: '',
    checkinContent: '',
    imagePath: '',
    isAnonymous: true,
    stats: { totalTasks: 0, consecutiveDays: 0, totalPoints: 0 },
    history: []
  },

  onLoad() {
    const today = new Date()
    const dateStr = `${today.getMonth() + 1}月${today.getDate()}日`
    this.setData({ todayDate: dateStr })
    this.loadStats()
    this.loadHistory()

    const selectedTask = app.globalData.selectedTask
    if (selectedTask) {
      this.setData({ checkinContent: `完成了「${selectedTask.title}」任务：${selectedTask.description}` })
      app.globalData.selectedTask = null
    }
  },

  onShow() {
    this.loadStats()
    this.loadHistory()
  },

  loadStats() {
    const userInfo = app.globalData.userInfo
    this.setData({
      stats: {
        totalTasks: userInfo.completedTasks,
        consecutiveDays: userInfo.consecutiveDays,
        totalPoints: userInfo.points
      }
    })
  },

  loadHistory() {
    const history = app.globalData.checkinHistory.slice(0, 5).map(record => ({
      id: record.date,
      date: record.date.slice(5),
      level: '新手级',
      content: record.taskTitle,
      points: record.points,
      isAnonymous: true
    }))
    this.setData({ history })
  },

  onInput(e) {
    this.setData({ checkinContent: e.detail.value })
  },

  onPrivacyChange(e) {
    this.setData({ isAnonymous: e.detail.value })
  },

  chooseImage() {
    wx.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        this.setData({ imagePath: res.tempFilePaths[0] })
      }
    })
  },

  submitCheckin() {
    if (!this.data.checkinContent.trim()) {
      wx.showToast({ title: '请记录一下今日感受', icon: 'none' })
      return
    }
    const todayStr = app.getDateStr(0)
    const already = app.globalData.checkinHistory.some(r => r.date === todayStr)
    if (already) {
      wx.showToast({ title: '今日已完成打卡，明天再来~', icon: 'none' })
      return
    }

    let userInfo = app.globalData.userInfo
    const addPoints = 10
    userInfo.completedTasks += 1
    userInfo.points += addPoints
    const newConsecutive = app.getConsecutiveDays() + 1
    userInfo.consecutiveDays = newConsecutive
    app.updateUserInfo(userInfo)

    let taskTitle = this.data.checkinContent.substring(0, 15)
    app.addCheckinRecord(taskTitle, addPoints)

    wx.showToast({ title: '打卡成功！+10积分', icon: 'success' })
    this.setData({ checkinContent: '', imagePath: '' })
    this.loadStats()
    this.loadHistory()

    setTimeout(() => {
      wx.switchTab({ url: '/pages/index/index' })
    }, 1500)
  }
})