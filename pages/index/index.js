const app = getApp()

Page({
  data: {
    userInfo: {},
    todayTask: {},
    communityPosts: [],
    levelClass: 'tag-beginner'
  },

  onLoad: function () {
    this.setData({
      userInfo: app.globalData.userInfo,
      todayTask: app.globalData.todayTask,
      communityPosts: app.globalData.communityPosts
    })
    
    this.setLevelClass()
  },

  setLevelClass: function () {
    const level = this.data.todayTask.level
    let levelClass = 'tag-beginner'
    
    switch (level) {
      case '新手级':
        levelClass = 'tag-beginner'
        break
      case '进阶级':
        levelClass = 'tag-intermediate'
        break
      case '挑战级':
        levelClass = 'tag-challenge'
        break
    }
    
    this.setData({ levelClass })
  },

  goToTaskDetail: function () {
    wx.showToast({
      title: '任务详情功能开发中',
      icon: 'none'
    })
  },

  goToCheckin: function () {
    wx.switchTab({
      url: '/pages/checkin/checkin'
    })
  },

  goToTasks: function () {
    wx.switchTab({
      url: '/pages/tasks/tasks'
    })
  },

  goToMall: function () {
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

  goToReport: function () {
    wx.showToast({
      title: '成长报告功能开发中',
      icon: 'none'
    })
  },

  goToCommunity: function () {
    wx.switchTab({
      url: '/pages/community/community'
    })
  }
})