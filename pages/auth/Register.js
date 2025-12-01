
Page({
    data: {
      userWechat: '',
      userQQ: '',
      userPhone: '',
      userUniversity: '',
      userCollege: '',
      userEducation: '',
      userEntryYear: '',
      buttonLoading: false,
      university: ["北京邮电大学"],
      universityIndex: 0,
      college: ["信息与通信工程学院",
          "电子工程学院",
          "计算机学院（国家示范性软件学院）",
          "网络空间安全学院",
          "人工智能学院",
          "智能工程与自动化学院",
          "集成电路学院",
          "经济管理学院",
          "数学科学学院",
          "物理科学与技术学院",
          "未来学院",
          "人文学院",
          "数字媒体与设计艺术学院",
          "马克思主义学院",
          "国际学院",
          "应急管理学院",
          "网络教育学院（继续教育学院）",
          "玛丽女王海南学院",
          "卓越工程师学院"],
      collegeIndex: 0,
      education: ["本科生", "硕士研究生", "博士研究生"],
      educationIndex: 0,
      entryYear: ["2025", "2024", "2023", "2022", "2021","2020"],
      entryYearIndex: 3
    },
  
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function () {
      var that = this
      this.setData({
        userUniversity: this.data.university[0],
        userCollege: this.data.college[0],
        userEducation: this.data.education[0],
        userEntryYear: this.data.entryYear[3],
        userWechat: '',
        userQQ: '',
        userPhone: ''
      })
    },
  
    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onReady: function () {
  
    },
  
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {
  
    },
  
    /**
     * 生命周期函数--监听页面隐藏
     */
    onHide: function () {
  
    },
  
    /**
     * 生命周期函数--监听页面卸载
     */
    onUnload: function () {
  
    },
  
    /**
     * 页面相关事件处理函数--监听用户下拉动作
     */
    onPullDownRefresh: function () {
  
    },
  
    /**
     * 页面上拉触底事件的处理函数
     */
    onReachBottom: function () {
  
    },
  
    bindUniversityChange: function (e) {
      this.setData({
        universityIndex: e.detail.value,
        userUniversity: this.data.university[this.data.universityIndex]
      })
    },
  
    bindCollegeChange: function (e) {
      this.setData({
        collegeIndex: e.detail.value,
        userCollege: this.data.college[this.data.collegeIndex]
      })
    },
    bindEducationChange: function (e) {
      this.setData({
        educationIndex: e.detail.value,
        userEducation: this.data.education[this.data.educationIndex]
      })
    },
    bindEntryYearChange: function (e) {
      this.setData({
        entryYearIndex: e.detail.value,
        userEntryYear: this.data.entryYear[this.data.entryYearIndex]
      })
    },
    bindWechatInput: function (e) {
      this.setData({
        userWechat: e.detail.value
      })
    },
    bindQQInput: function (e) {
      this.setData({
        userQQ: e.detail.value
      })
    },
    bindPhoneInput: function (e) {
      this.setData({
        userPhone: e.detail.value
      })
    },
    
  })