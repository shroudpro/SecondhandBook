const WXAPI = require('apifm-wxapi')

Page({
  data: {
    searchQuery: '',
    allBooks: [],
    searchResults: []
  },
  onLoad: function (options) {
    this.loadBooks()
  },
  async loadBooks() {
    const loginToken = wx.getStorageSync('loginToken');
    if (!loginToken) {
      wx.showToast({
        title: '请先登录',
        icon: 'none'
      });
      wx.navigateTo({
        url: '/pages/auth/index'
      });
      return;
    }
    wx.showLoading({
      title: '加载中',
    })
    const res = await WXAPI.jsonListV3({
      token: loginToken.token,
      type: 'secondhand-book'
    })
    wx.hideLoading()
    if (res.code == 0) {
      this.setData({
        allBooks: res.data.result // 存储所有书籍信息
      });
    } else {
      this.setData({
        allBooks: []
      });
      wx.showToast({
        title: res.msg,
        icon: 'none'
      })
    }
  },
  inputChange(e) {
    this.setData({
      searchQuery: e.detail.value
    })
    this.filterBooks()
  },
  filterBooks() {
    const query = this.data.searchQuery.toLowerCase()
    const allBooks = this.data.allBooks
    const results = allBooks.filter(book => {
      const content = book.content
      return (content.title && content.title.toLowerCase().includes(query)) ||
             (content.isbn && content.isbn.toLowerCase().includes(query))
    })
    this.setData({
      searchResults: results
    })
  },
  goRegist() {
    wx.navigateTo({
      url: '/pages/auth/index'
    })
  }
})
