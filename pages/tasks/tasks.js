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

  onLoad: function () {
    this.loadTasks()
  },

  loadTasks: function () {
    const tasks = [
      {
        id: 1,
        level: '新手级',
        difficulty: '零压力',
        title: '微笑感谢',
        description: '对食堂阿姨或快递员说「谢谢」并微笑',
        points: 10,
        completedCount: 156
      },
      {
        id: 2,
        level: '新手级',
        difficulty: '零压力',
        title: '穿搭点头',
        description: '给同学的穿搭点头示意，表示认可',
        points: 10,
        completedCount: 128
      },
      {
        id: 3,
        level: '新手级',
        difficulty: '零压力',
        title: '温暖瞬间',
        description: '记录校园里的一个温暖瞬间',
        points: 15,
        completedCount: 98
      },
      {
        id: 4,
        level: '进阶级',
        difficulty: '轻开口',
        title: '帽子搭话',
        description: '找一位戴帽子或眼镜的同学简短搭话',
        points: 25,
        completedCount: 67
      },
      {
        id: 5,
        level: '进阶级',
        difficulty: '轻开口',
        title: '真诚赞美',
        description: '赞美陌生人的书包或毛衣',
        points: 20,
        completedCount: 89
      },
      {
        id: 6,
        level: '进阶级',
        difficulty: '轻开口',
        title: '图书馆借笔',
        description: '在图书馆向陌生人借一支笔',
        points: 30,
        completedCount: 45
      },
      {
        id: 7,
        level: '挑战级',
        difficulty: '浅连接',
        title: '兴趣闲聊',
        description: '和不熟的同学聊一句兴趣爱好',
        points: 40,
        completedCount: 32
      },
      {
        id: 8,
        level: '挑战级',
        difficulty: '浅连接',
        title: '信息分享',
        description: '分享一个校园小信息（讲座/活动）给同学',
        points: 35,
        completedCount: 41
      },
      {
        id: 9,
        level: '挑战级',
        difficulty: '浅连接',
        title: '小组互动',
        description: '在小组中主动发起一次轻互动',
        points: 50,
        completedCount: 23
      }
    ]

    this.setData({ tasks })
  },

  setLevel: function (level) {
    this.setData({ activeLevel: level })
  },

  startTask: function (task) {
    wx.showToast({
      title: `开始「${task.title}」任务`,
      icon: 'none'
    })
  }
})