App({
  onLaunch: function () {
    console.log('校园轻连接小程序启动')
  },
  
  globalData: {
    userInfo: {
      nickname: '匿名用户',
      level: '新手级',
      completedTasks: 12,
      consecutiveDays: 7,
      points: 360
    },
    
    todayTask: {
      id: 1,
      level: '新手级',
      title: '今日专属社交任务',
      content: '对食堂阿姨说「谢谢」并微笑',
      hint: '可不开口、仅微笑点头也可完成，尊重彼此边界'
    },
    
    communityPosts: [
      { id: 1, content: '今天终于敢和快递小哥说谢谢了，好开心！' },
      { id: 2, content: '在图书馆借笔成功，原来没那么难' },
      { id: 3, content: '对同学点头示意，他也对我笑了，温暖~' }
    ]
  }
})