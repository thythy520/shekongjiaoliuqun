Page({
  data: {
    todayDate: '',
    checkinContent: '',
    imagePath: '',
    isAnonymous: true,
    stats: {
      totalTasks: 12,
      consecutiveDays: 7,
      totalPoints: 360
    },
    history: []
  },

  onLoad: function () {
    const today = new Date()
    const dateStr = `${today.getMonth() + 1}月${today.getDate()}日`
    this.setData({ todayDate: dateStr })
    this.loadHistory()
  },

  loadHistory: function () {
    const history = [
      {
        id: 1,
        date: '5月1日',
        level: '新手级',
        content: '今天对食堂阿姨说谢谢了，她对我笑了！',
        points: 10,
        isAnonymous: true
      },
      {
        id: 2,
        date: '4月30日',
        level: '进阶级',
        content: '在图书馆借到了笔，同学很友好',
        points: 30,
        isAnonymous: true
      },
      {
        id: 3,
        date: '4月29日',
        level: '新手级',
        content: '记录了校园里的温暖瞬间',
        points: 15,
        isAnonymous: false
      }
    ]
    this.setData({ history })
  },

  onInput: function (e) {
    this.setData({ checkinContent: e.detail.value })
  },

  onPrivacyChange: function (e) {
    this.setData({ isAnonymous: e.detail.value })
  },

  chooseImage: function () {
    wx.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        this.setData({ imagePath: res.tempFilePaths[0] })
      }
    })
  },

  submitCheckin: function () {
    if (!this.data.checkinContent.trim()) {
      wx.showToast({
        title: '请记录一下今日感受',
        icon: 'none'
      })
      return
    }
    
    wx.showToast({
      title: '打卡成功！+10积分',
      icon: 'success'
    })
    
    this.setData({
      checkinContent: '',
      imagePath: ''
    })
  }
})