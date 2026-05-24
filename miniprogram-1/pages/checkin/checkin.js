const app = getApp()

Page({
  data: {
    todayDate: '',
    checkinContent: '',
    imagePath: '',
    isAnonymous: true,
    stats: { totalTasks: 0, consecutiveDays: 0, totalPoints: 0 },
    history: [],
    todayCheckinCount: 0  // 新增：今日已打卡次数
  },

  onLoad() {
    const today = new Date()
    const dateStr = `${today.getMonth() + 1}月${today.getDate()}日`
    this.setData({ todayDate: dateStr })
    this.loadStats()
    this.loadHistory()
    this.loadTodayCount()

    const selectedTask = app.globalData.selectedTask
    if (selectedTask) {
      this.setData({ checkinContent: `完成了「${selectedTask.title}」任务：${selectedTask.description}` })
    }
  },

  onShow() {
    this.loadStats()
    this.loadHistory()
    this.loadTodayCount()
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

  loadTodayCount() {
    const count = app.getTodayCheckinCount()
    this.setData({ todayCheckinCount: count })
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

    // 检查今日打卡次数是否已达上限（6次）
    if (!app.canCheckinToday()) {
      wx.showToast({ title: '今日打卡已达上限（6次）', icon: 'none' })
      return
    }

    // 获取当前选中的任务
    const selectedTask = app.globalData.selectedTask
    let taskId = null
    let taskTitle = '日常打卡'
    let taskPoints = 10

    if (selectedTask) {
      taskId = selectedTask.id
      taskTitle = selectedTask.title
      taskPoints = selectedTask.points
    } else {
      taskTitle = this.data.checkinContent.substring(0, 15)
    }

    // 更新用户信息
    let userInfo = app.globalData.userInfo
    userInfo.completedTasks += 1
    userInfo.points += taskPoints
    // 注意：连续打卡天数不能简单+1，需要重新计算
    const newConsecutive = app.getConsecutiveDays() + 1
    userInfo.consecutiveDays = newConsecutive
    app.updateUserInfo(userInfo)

    // 添加打卡记录（内部会递增任务完成次数）
    app.addCheckinRecord(taskTitle, taskPoints, taskId)

    // 清除选中的任务
    app.globalData.selectedTask = null

    // 更新页面显示的今日打卡次数
    this.loadTodayCount()

    wx.showToast({ title: `打卡成功！+${taskPoints}积分`, icon: 'success' })
    this.setData({ checkinContent: '', imagePath: '' })
    this.loadStats()
    this.loadHistory()
  }
})