//my.js
var app = getApp()
Page({

  /**
   * 页面的初始数据
   */
  data: {
    userInfo: null,
    username: '',
    canIUseAvatar: wx.canIUse('button.open-type.chooseAvatar') 
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad() {
    const cachedUserInfo = wx.getStorageSync('userInfo') || {};
    const username = wx.getStorageSync('username') || '';
  
    // 如果已有缓存头像，直接使用
    if (cachedUserInfo.avatarUrl) {
      this.setData({
        userInfo: cachedUserInfo,
        username: username
      });
    } else {
      // 否则尝试获取微信头像
      this.getUserInfo();
    }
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
    const cachedUserInfo = wx.getStorageSync('userInfo') || {};
    const username = wx.getStorageSync('username') || '';
  
    // 如果本地已有头像（用户选择过），不再调用微信授权
    if (cachedUserInfo.avatarUrl) {
      this.setData({
        userInfo: cachedUserInfo,
        username: username
      });
    } else {
      // 否则尝试获取微信授权头像
      wx.getSetting({
        success: (res) => {
          if (res.authSetting['scope.userInfo']) {
            this.getUserInfo();
          } else {
            this.setData({
              userInfo: cachedUserInfo,
              username: username
            });
          }
        }
      });
    }
  },
  getUserInfo: function() {
    wx.getUserInfo({
      success: res => {
        const userInfo = res.userInfo;
        this.setData({ userInfo });
        wx.setStorageSync('userInfo', userInfo); // 保存完整用户信息
      },
      fail: err => {
        console.log('获取用户信息失败', err);
        // 失败时从缓存读取
        const cachedUserInfo = wx.getStorageSync('userInfo') || {};
        this.setData({ userInfo: cachedUserInfo });
      }
    });
  },
  
  onChooseAvatar(e) {
    const { avatarUrl } = e.detail;
    const userInfo = {
      ...this.data.userInfo,
      avatarUrl: avatarUrl
    };
    
    this.setData({ userInfo });
    wx.setStorageSync('userInfo', userInfo); // 保存完整用户信息
  },
  
  
  // 添加 getUserInfo 方法
  getUserInfo: function() {
    wx.getUserInfo({
      success: res => {
        this.setData({
          userInfo: res.userInfo
        })
      },
      fail: err => {
        console.log('获取用户信息失败', err);
      }
    });
  },
  
  onChooseAvatar(e) {
    const { avatarUrl } = e.detail;
    const userInfo = {
      ...this.data.userInfo,
      avatarUrl: avatarUrl
    };
    
    // 更新数据并保存到本地
    this.setData({ userInfo });
    wx.setStorageSync('userInfo', userInfo); 

  },
  
  
  onHide: function () {

  },

  onUnload: function () {

  },

  // 点击昵称修改用户名
  modifyUsername: function () {
    wx.showModal({
      title: '修改用户名',
      content: '请输入新的用户名',
      editable: true,
      success: (res) => {
        if (res.confirm) {
          const newUsername = res.content
          this.setData({
            username: newUsername
          })
          wx.setStorageSync('username', newUsername)
        }
      }
    })
  }

})
