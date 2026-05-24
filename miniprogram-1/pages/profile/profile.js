const app = getApp()

Page({
  data: {
    userInfo: {
      nickname: '加载中...',
      level: '新手级',
      completedTasks: 0,
      consecutiveDays: 0,
      points: 0
    },
    badges: [],
    showEditModal: false,
    editNickname: '',
    editLevel: ''
  },

  onLoad() {
    this.loadData()
  },

  onShow() {
    this.loadData()
  },

  loadData() {
    let userInfo = app.globalData.userInfo
    if (!userInfo) {
      const stored = wx.getStorageSync('userInfo')
      if (stored) {
        userInfo = stored
        app.globalData.userInfo = stored
      } else {
        userInfo = {
          nickname: '匿名用户',
          level: '新手级',
          completedTasks: 12,
          consecutiveDays: 7,
          points: 360
        }
        app.globalData.userInfo = userInfo
        wx.setStorageSync('userInfo', userInfo)
      }
    }
    const consecutive = app.getConsecutiveDays()
    if (userInfo.consecutiveDays !== consecutive) {
      userInfo.consecutiveDays = consecutive
      app.updateUserInfo(userInfo)
    }
    this.setData({ userInfo })
    this.loadBadges()
  },

  loadBadges() {
    const badges = [
      { id: 1, name: '微笑使者', icon: '😊' },
      { id: 2, name: '轻连接达人', icon: '🤝' },
      { id: 3, name: '社交勇士', icon: '⚔️' }
    ]
    this.setData({ badges })
  },

  editProfile() {
    this.setData({
      showEditModal: true,
      editNickname: this.data.userInfo.nickname,
      editLevel: this.data.userInfo.level
    })
  },

  closeEditModal() {
    this.setData({ showEditModal: false })
  },

  onNicknameInput(e) {
    this.setData({ editNickname: e.detail.value })
  },

  onLevelChange(e) {
    this.setData({ editLevel: e.detail.value })
  },

  saveProfile() {
    if (!this.data.editNickname.trim()) {
      wx.showToast({ title: '昵称不能为空', icon: 'none' })
      return
    }
    const newUserInfo = { 
      ...this.data.userInfo, 
      nickname: this.data.editNickname, 
      level: this.data.editLevel 
    }
    app.updateUserInfo(newUserInfo)
    this.setData({ 
      userInfo: newUserInfo, 
      showEditModal: false 
    })
    wx.showToast({ title: '保存成功', icon: 'success' })
  },

  goToHistory() { wx.showToast({ title: '打卡历史开发中', icon: 'none' }) },
  goToRewards() { wx.showToast({ title: '积分商城开发中', icon: 'none' }) },
  goToScience() { wx.showToast({ title: '心理科普开发中', icon: 'none' }) },
  goToSettings() { wx.showToast({ title: '隐私设置开发中', icon: 'none' }) },
  goToAbout() { wx.showToast({ title: '关于我们开发中', icon: 'none' }) }
})