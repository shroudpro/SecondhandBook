// post.js
const WXAPI = require('apifm-wxapi')
var app = getApp()

Page({
  data: {
    // 图书基础信息
    bookISBN: '',
    bookImg: '',
    bookName: '',
    bookAuthor: '',
    bookPress: '',
    bookPrice: '',
    bookType: '', // 新增图书类型属性
    bookTypes: ["通用", "考研", "网安", "机械", "计算机", "文学", "法学", "哲学", "其他"], // 新增图书类型数组

    // 教材相关
    isTextbook: false,
    courseName: '',

    // 成色、校区
    conditions: ["全新", "几乎全新", "少量笔记", "较多笔记", "不影响阅读"],
    conditionIndex: 2,
    campus: ["北京邮电大学宏福校区", "北京邮电大学西土城校区", "北京邮电大学海南校区", "北京邮电大学沙河校区"],
    campusIndex: 3,

    // 售卖
    currentPrice: '',
    postRemark: '',

    // 按钮状态
    buttonLoading: false
  },

  // 输入/绑定事件
  inputBookISBN(e) { this.setData({ bookISBN: e.detail.value }) },
  bindBookNameInput(e) { this.setData({ bookName: e.detail.value }) },
  bindBookAuthorInput(e) { this.setData({ bookAuthor: e.detail.value }) },
  bindBookPressInput(e) { this.setData({ bookPress: e.detail.value }) },
  bindBookPriceInput(e) { this.setData({ bookPrice: e.detail.value }) },
  bindNeedCourse(e) {
    this.setData({ isTextbook: e.detail.value })
    if (!this.data.isTextbook) this.setData({ courseName: '' })
  },
  bindCourseInput(e) { this.setData({ courseName: e.detail.value }) },
  bindConditionChange(e) { this.setData({ conditionIndex: e.detail.value }) },
  bindCampusChange(e) { this.setData({ campusIndex: e.detail.value }) },
  bindCurrentPriceInput(e) { this.setData({ currentPrice: e.detail.value }) },
  bindPostRemarkInput(e) { this.setData({ postRemark: e.detail.value }) },
  bindBookTypeChange(e) { this.setData({ bookType: e.detail.value }) }, // 新增图书类型变化事件

  // 扫码输入 ISBN
  scanBookISBN() {
    wx.scanCode({
      success: (res) => {
        this.setData({ bookISBN: res.result })
      }
    })
  },

  // 提交按钮
  async bindSubmit() {
    const loginToken = wx.getStorageSync('loginToken')
    if (!loginToken) {
      wx.showToast({ title: '请先登录', icon: 'none' })
      return
    }

    this.setData({ buttonLoading: true })

    // 构造上传 JSON
    const bookData = {
      isbn: this.data.bookISBN,
      title: this.data.bookName,
      author: this.data.bookAuthor,
      publisher: this.data.bookPress,
      price: this.data.bookPrice,
      img: this.data.bookImg,
      isTextbook: this.data.isTextbook,
      courseName: this.data.courseName,
      condition: this.data.conditions[this.data.conditionIndex],
      campus: this.data.campus[this.data.campusIndex],
      sellPrice: this.data.currentPrice,
      remark: this.data.postRemark,
      type: this.data.bookTypes[this.data.bookType]
    }

    wx.showLoading({ title: '发布中...' })
    const res = await WXAPI.jsonSetV2({
      type: 'secondhand-book',    // 固定书籍类型
      token: loginToken.token,
      content: JSON.stringify(bookData)
    })
    wx.hideLoading()
    this.setData({ buttonLoading: false })

    if (res.code == 0) {
      wx.showToast({
        title: '发布成功',
        icon: 'success'
      })
      // 清空表单
      this.setData({
        bookISBN: '',
        bookImg: '',
        bookName: '',
        bookAuthor: '',
        bookPress: '',
        bookPrice: '',
        isTextbook: false,
        courseName: '',
        conditionIndex: 2,
        campusIndex: 3,
        currentPrice: '',
        postRemark: '',
        bookType: '' // 清空图书类型
      })
    } else {
      wx.showToast({
        title: res.msg,
        icon: 'none'
      })
    }
  }
})
