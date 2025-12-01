// contactUs.js
Page({

    /**
     * 页面的初始数据
     */
    data: {
    email:'wq_050623@qq.com'
    },
  
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
    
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
  
    /**
     * 用户点击右上角分享
     */
    onShareAppMessage: function () {
    
    },
    copyemail: function() {
      this.copyText(this.data.email, '邮箱')
    },
  copyText: function(text, type) {
      const self = this
      
      wx.setClipboardData({
        data: text,
        success: function() {
          self.showToast(`已复制${type}: ${text}`)
        },
        fail: function() {
          self.showToast('复制失败，请重试')
        }
      })
    },
  
    // 显示提示消息
    showToast: function(text) {
      this.setData({
        showToast: true,
        toastText: text
      })
      
      // 2秒后自动隐藏
      setTimeout(() => {
        this.setData({
          showToast: false
        })
      }, 2000)
    }
  })