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
        completedTasks: 12,
        consecutiveDays: 7,
        points: 360
      }
      wx.setStorageSync('userInfo', userInfo)
    }
    this.globalData.userInfo = userInfo

    let checkinHistory = wx.getStorageSync('checkinHistory')
    if (!checkinHistory || checkinHistory.length === 0) {
      checkinHistory = [
        { date: this.getDateStr(6), taskTitle: '微笑感谢', points: 10 },
        { date: this.getDateStr(5), taskTitle: '穿搭点头', points: 10 },
        { date: this.getDateStr(4), taskTitle: '温暖瞬间', points: 15 },
        { date: this.getDateStr(3), taskTitle: '帽子搭话', points: 25 },
        { date: this.getDateStr(2), taskTitle: '真诚赞美', points: 20 },
        { date: this.getDateStr(1), taskTitle: '图书馆借笔', points: 30 },
        { date: this.getDateStr(0), taskTitle: '兴趣闲聊', points: 40 }
      ]
      wx.setStorageSync('checkinHistory', checkinHistory)
    }
    this.globalData.checkinHistory = checkinHistory

    let communityPosts = wx.getStorageSync('communityPosts')
    if (!communityPosts) {
      communityPosts = [
        { id: 1, level: '新手级', content: '今天终于敢和快递小哥说谢谢了，好开心！迈出第一步的感觉真好~', date: '1小时前', likes: 128, isAnonymous: true, liked: false, comments: [] },
        { id: 2, level: '进阶级', content: '在图书馆借笔成功！原来真的没有那么难，同学很友好地借给我了', date: '2小时前', likes: 96, isAnonymous: true, liked: false, comments: [] },
        { id: 3, level: '新手级', content: '对同学点头示意，他也对我笑了，感觉心里暖暖的', date: '3小时前', likes: 74, isAnonymous: true, liked: false, comments: [] },
        { id: 4, level: '挑战级', content: '和不熟的同学聊了游戏，发现我们喜欢同一个角色！', date: '4小时前', likes: 156, isAnonymous: true, liked: false, comments: [] },
        { id: 5, level: '进阶级', content: '赞美了同学的书包，她很高兴，我也很开心！', date: '5小时前', likes: 88, isAnonymous: true, liked: false, comments: [] },
        { id: 6, level: '新手级', content: '记录今天的温暖瞬间：看到同学帮老奶奶拎东西，世界很美好', date: '昨天', likes: 203, isAnonymous: true, liked: false, comments: [] }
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

  updateUserInfo: function (newUserInfo) {
    this.globalData.userInfo = newUserInfo
    wx.setStorageSync('userInfo', newUserInfo)
  },

  addCheckinRecord: function (taskTitle, points) {
    const today = this.getDateStr(0)
    const history = this.globalData.checkinHistory
    const already = history.some(record => record.date === today)
    if (already) return false
    const newRecord = { date: today, taskTitle, points }
    history.unshift(newRecord)
    this.globalData.checkinHistory = history
    wx.setStorageSync('checkinHistory', history)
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
    selectedTask: null
  }
})