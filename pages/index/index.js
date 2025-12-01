// pages/index/index.js
const WXAPI = require('apifm-wxapi')

Page({
  data: {
    autosize: {
      minHeight: 100
    },
    jsonList: [],
    bookType: 0, // 默认选第一个分类
    bookTypes: ["通用", "考研", "网安", "机械", "计算机", "文学", "法学", "哲学", "其他"], // 图书类型数组
    username: '',
    filteredJsonList: [],
  },
  onLoad: function (options) {
    this.setData({
      username: wx.getStorageSync('username') || '未知',
    })
    this.jsonList()
  },
  onShow: function () {
    this.jsonList()
  },
  goRegist() {
    wx.navigateTo({
      url: '/pages/auth/index'
    })
  },
  inputChange(e) {
    this.setData({
      content: e.detail.value
    })
  },
  jsonList() {
    const loginToken = wx.getStorageSync('loginToken')
    if (!loginToken) {
      wx.showToast({
        title: '请先登录',
        icon: 'none'
      })
      this.goRegist()
      return
    }
    WXAPI.jsonListV3({
  token: loginToken.token,
  type: 'secondhand-book'
}).then(res => {
  if (res.code === 0 && res.data.result) {
    // 关键：写缓存
    wx.setStorageSync('jsonList', res.data.result);
    this.setData({
      jsonList: res.data.result
    });
    this.filterBooksByType();
  } else {
    this.setData({ jsonList: [] });
  }
})
  },
  filterBooksByType() {
    const { jsonList, bookType, bookTypes } = this.data
    let filteredBooks
    if (bookType === '' || bookTypes[bookType] === undefined) {
      filteredBooks = jsonList
    } else {
      filteredBooks = jsonList.filter(item => item.content.type === bookTypes[bookType])
    }
    this.setData({
      filteredJsonList: filteredBooks
    })
  },
  bindBookTypeChange(e) {
    const selectedType = e.currentTarget.dataset.index
    this.setData({
      bookType: selectedType
    })
    this.filterBooksByType()
  },
  goSearch() {
    wx.navigateTo({
      url: '/pages/search/search'
    })
  },
  goRequest() {
    wx.navigateTo({
      url: '/pages/Requests/Requests'
    })
  },
  goBookDetail(e) { 
    const bookId = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/bookDetail/bookDetail?id=${bookId}`
    });
  }
})
