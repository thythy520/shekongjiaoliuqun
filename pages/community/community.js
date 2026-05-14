Page({
  data: {
    levelClassMap: {
      '新手级': 'tag-beginner',
      '进阶级': 'tag-intermediate',
      '挑战级': 'tag-challenge'
    },
    posts: []
  },

  onLoad: function () {
    this.loadPosts()
  },

  loadPosts: function () {
    const posts = [
      {
        id: 1,
        level: '新手级',
        content: '今天终于敢和快递小哥说谢谢了，好开心！迈出第一步的感觉真好~',
        date: '1小时前',
        likes: 128,
        isAnonymous: true
      },
      {
        id: 2,
        level: '进阶级',
        content: '在图书馆借笔成功！原来真的没有那么难，同学很友好地借给我了',
        date: '2小时前',
        likes: 96,
        isAnonymous: true
      },
      {
        id: 3,
        level: '新手级',
        content: '对同学点头示意，他也对我笑了，感觉心里暖暖的',
        date: '3小时前',
        likes: 74,
        isAnonymous: true
      },
      {
        id: 4,
        level: '挑战级',
        content: '和不熟的同学聊了游戏，发现我们喜欢同一个角色！',
        date: '4小时前',
        likes: 156,
        isAnonymous: true
      },
      {
        id: 5,
        level: '进阶级',
        content: '赞美了同学的书包，她很高兴，我也很开心！',
        date: '5小时前',
        likes: 88,
        isAnonymous: true
      },
      {
        id: 6,
        level: '新手级',
        content: '记录今天的温暖瞬间：看到同学帮老奶奶拎东西，世界很美好',
        date: '昨天',
        likes: 203,
        isAnonymous: true
      }
    ]
    this.setData({ posts })
  },

  likePost: function (post) {
    wx.showToast({
      title: '已点赞',
      icon: 'success'
    })
  },

  commentPost: function (post) {
    wx.showToast({
      title: '鼓励功能开发中',
      icon: 'none'
    })
  },

  showCompose: function () {
    wx.showToast({
      title: '发布功能开发中',
      icon: 'none'
    })
  }
})