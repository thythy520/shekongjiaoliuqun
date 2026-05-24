const app = getApp()

Page({
  data: {
    activeLevel: 'beginner',
    levelClassMap: {
      '新手级': 'tag-beginner',
      '进阶级': 'tag-intermediate',
      '挑战级': 'tag-challenge'
    },
    tasks: []
  },

  onLoad() {
    this.loadTasks()
  },

  onShow() {
    // 每次显示时重新加载，以便显示最新的完成次数
    this.loadTasks()
  },

  loadTasks() {
    const tasks = app.globalData.tasks || []
    this.setData({ tasks })
  },

  setLevel(e) {
    const level = e.currentTarget.dataset.level
    this.setData({ activeLevel: level })
  },

  startTask(e) {
    const task = e.currentTarget.dataset.task
    app.globalData.selectedTask = task
    wx.switchTab({ url: '/pages/checkin/checkin' })
  }
})