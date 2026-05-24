App({
  onLaunch: function () {
    console.log('校园轻连接小程序启动')
    this.initStorage()
  },

  initStorage: function () {
    let userInfo = wx.getStorageSync('userInfo')
    if (!userInfo) {
      userInfo = {
        nickname: '匿名用户',
        level: '新手级',
        completedTasks: 0,
        consecutiveDays: 0,
        points: 0
      }
      wx.setStorageSync('userInfo', userInfo)
    }
    this.globalData.userInfo = userInfo

    let checkinHistory = wx.getStorageSync('checkinHistory')
    if (!checkinHistory) {
      checkinHistory = []
      wx.setStorageSync('checkinHistory', checkinHistory)
    }
    this.globalData.checkinHistory = checkinHistory

    let communityPosts = wx.getStorageSync('communityPosts')
    if (!communityPosts) {
      communityPosts = [
        { id: 1, level: '新手级', content: '今天终于敢和快递小哥说谢谢了，好开心！迈出第一步的感觉真好~', date: '1小时前', likes: 0, isAnonymous: true, liked: false, comments: [] },
        { id: 2, level: '进阶级', content: '在图书馆借笔成功！原来真的没有那么难，同学很友好地借给我了', date: '2小时前', likes: 0, isAnonymous: true, liked: false, comments: [] },
        { id: 3, level: '新手级', content: '对同学点头示意，他也对我笑了，感觉心里暖暖的', date: '3小时前', likes: 0, isAnonymous: true, liked: false, comments: [] },
        { id: 4, level: '挑战级', content: '和不熟的同学聊了游戏，发现我们喜欢同一个角色！', date: '4小时前', likes: 0, isAnonymous: true, liked: false, comments: [] },
        { id: 5, level: '进阶级', content: '赞美了同学的书包，她很高兴，我也很开心！', date: '5小时前', likes: 0, isAnonymous: true, liked: false, comments: [] },
        { id: 6, level: '新手级', content: '记录今天的温暖瞬间：看到同学帮老奶奶拎东西，世界很美好', date: '昨天', likes: 0, isAnonymous: true, liked: false, comments: [] }
      ]
      wx.setStorageSync('communityPosts', communityPosts)
    } else {
      communityPosts = communityPosts.map(post => {
        if (!post.comments) post.comments = []
        if (post.liked === undefined) post.liked = false
        return post
      })
      wx.setStorageSync('communityPosts', communityPosts)
    }
    this.globalData.communityPosts = communityPosts

    let tasks = wx.getStorageSync('tasks')
    if (!tasks) {
      tasks = [
        { id: 1, level: '新手级', difficulty: '零压力', title: '微笑感谢', description: '对食堂阿姨或快递员说「谢谢」并微笑', points: 10, completedCount: 0 },
        { id: 2, level: '新手级', difficulty: '零压力', title: '穿搭点头', description: '给同学的穿搭点头示意，表示认可', points: 10, completedCount: 0 },
        { id: 3, level: '新手级', difficulty: '零压力', title: '温暖瞬间', description: '记录校园里的一个温暖瞬间', points: 15, completedCount: 0 },
        { id: 4, level: '进阶级', difficulty: '轻开口', title: '帽子搭话', description: '找一位戴帽子或眼镜的同学简短搭话', points: 25, completedCount: 0 },
        { id: 5, level: '进阶级', difficulty: '轻开口', title: '真诚赞美', description: '赞美陌生人的书包或毛衣', points: 20, completedCount: 0 },
        { id: 6, level: '进阶级', difficulty: '轻开口', title: '图书馆借笔', description: '在图书馆向陌生人借一支笔', points: 30, completedCount: 0 },
        { id: 7, level: '挑战级', difficulty: '浅连接', title: '兴趣闲聊', description: '和不熟的同学聊一句兴趣爱好', points: 40, completedCount: 0 },
        { id: 8, level: '挑战级', difficulty: '浅连接', title: '信息分享', description: '分享一个校园小信息（讲座/活动）给同学', points: 35, completedCount: 0 },
        { id: 9, level: '挑战级', difficulty: '浅连接', title: '小组互动', description: '在小组中主动发起一次轻互动', points: 50, completedCount: 0 }
      ]
      wx.setStorageSync('tasks', tasks)
    }
    this.globalData.tasks = tasks

    this.globalData.todayTask = {
      id: 1,
      level: '新手级',
      title: '今日专属社交任务',
      content: '对食堂阿姨说「谢谢」并微笑',
      hint: '可不开口、仅微笑点头也可完成，尊重彼此边界'
    }
  },

  getDateStr: function (daysAgo) {
    const date = new Date()
    date.setDate(date.getDate() - daysAgo)
    const year = date.getFullYear()
    const month = (date.getMonth() + 1).toString().padStart(2, '0')
    const day = date.getDate().toString().padStart(2, '0')
    return `${year}-${month}-${day}`
  },

  // 获取当天已打卡次数
  getTodayCheckinCount: function () {
    const today = this.getDateStr(0)
    const history = this.globalData.checkinHistory
    const todayRecords = history.filter(record => record.date === today)
    return todayRecords.length
  },

  // 检查今日是否还能打卡（最多6次）
  canCheckinToday: function () {
    return this.getTodayCheckinCount() < 6
  },

  updateUserInfo: function (newUserInfo) {
    this.globalData.userInfo = newUserInfo
    wx.setStorageSync('userInfo', newUserInfo)
  },

  incrementTaskCount: function (taskId) {
    const tasks = this.globalData.tasks
    const task = tasks.find(t => t.id === taskId)
    if (task) {
      task.completedCount += 1
      wx.setStorageSync('tasks', tasks)
      return true
    }
    return false
  },

  addCheckinRecord: function (taskTitle, points, taskId) {
    // 先检查次数，调用前应已检查
    const today = this.getDateStr(0)
    const newRecord = { date: today, taskTitle, points, taskId }
    const history = this.globalData.checkinHistory
    history.unshift(newRecord)
    this.globalData.checkinHistory = history
    wx.setStorageSync('checkinHistory', history)
    if (taskId) {
      this.incrementTaskCount(taskId)
    }
    return true
  },

  getWeeklyCheckinCounts: function () {
    const history = this.globalData.checkinHistory
    const counts = []
    for (let i = 6; i >= 0; i--) {
      const targetDate = this.getDateStr(i)
      const found = history.find(record => record.date === targetDate)
      counts.push(found ? 1 : 0)
    }
    return counts
  },

  getConsecutiveDays: function () {
    let consecutive = 0
    for (let i = 0; i < 30; i++) {
      const checkDate = this.getDateStr(i)
      const hasRecord = this.globalData.checkinHistory.some(record => record.date === checkDate)
      if (hasRecord) consecutive++
      else break
    }
    return consecutive
  },

  globalData: {
    userInfo: null,
    todayTask: null,
    communityPosts: null,
    checkinHistory: null,
    tasks: null,
    selectedTask: null
  }
})