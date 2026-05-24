const app = getApp()

Page({
  data: {
    levelClassMap: {
      '新手级': 'tag-beginner',
      '进阶级': 'tag-intermediate',
      '挑战级': 'tag-challenge'
    },
    posts: [],
    showPublishModal: false,
    publishContent: '',
    publishAnonymous: true,
    publishLevel: '新手级',
    showCommentModal: false,
    currentPostId: null,
    commentContent: '',
    commentAnonymous: true
  },

  onLoad() {
    this.loadPosts()
  },

  onShow() {
    this.loadPosts()
  },

  loadPosts() {
    const posts = app.globalData.communityPosts || []
    this.setData({ posts })
  },

  likePost(e) {
    const postId = e.currentTarget.dataset.id
    let posts = this.data.posts
    const index = posts.findIndex(p => p.id === postId)
    if (index === -1) return
    const post = posts[index]
    if (!post.liked) {
      post.liked = true
      post.likes += 1
    } else {
      post.liked = false
      post.likes -= 1
    }
    this.setData({ posts })
    app.globalData.communityPosts = posts
    wx.setStorageSync('communityPosts', posts)
  },

  showComment(e) {
    const postId = e.currentTarget.dataset.id
    this.setData({
      showCommentModal: true,
      currentPostId: postId,
      commentContent: '',
      commentAnonymous: true
    })
  },

  closeCommentModal() {
    this.setData({ showCommentModal: false, currentPostId: null, commentContent: '' })
  },

  onCommentInput(e) {
    this.setData({ commentContent: e.detail.value })
  },

  onCommentAnonymousChange(e) {
    this.setData({ commentAnonymous: e.detail.value })
  },

  submitComment() {
    const content = this.data.commentContent.trim()
    if (!content) {
      wx.showToast({ title: '请输入评论内容', icon: 'none' })
      return
    }

    const postId = this.data.currentPostId
    let posts = this.data.posts
    const postIndex = posts.findIndex(p => p.id === postId)
    if (postIndex === -1) return

    const newComment = {
      id: Date.now(),
      content: content,
      date: '刚刚',
      isAnonymous: this.data.commentAnonymous,
      author: this.data.commentAnonymous ? '匿名用户' : '同学'
    }

    if (!posts[postIndex].comments) {
      posts[postIndex].comments = []
    }
    posts[postIndex].comments.unshift(newComment)

    this.setData({ posts, showCommentModal: false, commentContent: '' })
    app.globalData.communityPosts = posts
    wx.setStorageSync('communityPosts', posts)
    wx.showToast({ title: '评论成功', icon: 'success' })
  },

  showCompose() {
    this.setData({
      showPublishModal: true,
      publishContent: '',
      publishAnonymous: true,
      publishLevel: '新手级'
    })
  },

  closeModal() {
    this.setData({ showPublishModal: false })
  },

  onPublishInput(e) {
    this.setData({ publishContent: e.detail.value })
  },

  onPublishAnonymousChange(e) {
    this.setData({ publishAnonymous: e.detail.value })
  },

  onPublishLevelChange(e) {
    this.setData({ publishLevel: e.detail.value })
  },

  submitPublish() {
    const content = this.data.publishContent.trim()
    if (!content) {
      wx.showToast({ title: '请输入分享内容', icon: 'none' })
      return
    }

    const newPost = {
      id: Date.now(),
      level: this.data.publishLevel,
      content: content,
      date: '刚刚',
      likes: 0,
      isAnonymous: this.data.publishAnonymous,
      liked: false,
      comments: []
    }

    let currentPosts = app.globalData.communityPosts || []
    currentPosts = [newPost, ...currentPosts]
    app.globalData.communityPosts = currentPosts
    wx.setStorageSync('communityPosts', currentPosts)

    this.setData({
      posts: currentPosts,
      showPublishModal: false,
      publishContent: ''
    })
    wx.showToast({ title: '发布成功', icon: 'success' })
  }
})