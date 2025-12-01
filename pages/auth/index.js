const WXAPI = require('apifm-wxapi')

Page({
  data: { userWechat: '',
  userQQ: '',
  username:'',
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
  bindnameInput: function (e) {
    this.setData({
      username: e.detail.value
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
  
  register_simple(e) {
    if (!e.detail.userInfo) {
      // 你点了取消授权
      return;
    }
    // 检查是否至少填写了一项联系方式
  if (!this.data.userWechat && !this.data.userQQ && !this.data.userPhone) {
    wx.showToast({
      title: '请输入至少一项联系方式',
      icon: 'none'
    });
    return;
  }
    wx.login({
      success: function (res) {
        const code = res.code; // 微信登录接口返回的 code 参数，下面注册接口需要用到
        // 下面开始调用注册接口
        WXAPI.register_simple({
          code: code
        }).then(function (res) {
          // 注册接口返回结果
          console.log(res)
          if (res.code == 10000) {
            wx.showToast({
              title: '无需重复注册',
              icon: 'none'
            })
          } else if (res.code == 0) {
            wx.showToast({
              title: '注册成功',
              icon: 'success'
            })
          } else {
            wx.showToast({
              title: res.msg,
              icon: 'none'
            })
          }
        })
      }
    })
  },
  register_complex(e) {
    if (!e.detail.userInfo) {
      // 你点了取消授权
      return;
    }
    wx.login({
      success: function (res) {
        const code = res.code; // 微信登录接口返回的 code 参数，下面注册接口需要用到
        wx.getUserInfo({
          success: function (res) {
            const iv = res.iv;
            const encryptedData = res.encryptedData;
            // 下面开始调用注册接口
            WXAPI.register_complex({
              code: code,
              encryptedData: encryptedData,
              iv: iv
            }).then(function (res) {
              // 注册接口返回结果
              console.log(res)
              if (res.code == 10000) {
                wx.showToast({
                  title: '无需重复注册',
                  icon: 'none'
                })
              } else if (res.code == 0) {
                wx.showToast({
                  title: '注册成功',
                  icon: 'success'
                })
              } else {
                wx.showToast({
                  title: res.msg,
                  icon: 'none'
                })
              }
            })
          }
        })
      }
    })
  },
  goLogin() {
    if (!this.data.userWechat && !this.data.userQQ && !this.data.userPhone) {
        wx.showToast({
          title: '请输入至少一项联系方式',
          icon: 'none'
        });
        return;
      }
    // 存储用户输入的信息到本地
    wx.setStorageSync('userUniversity', this.data.userUniversity);
    wx.setStorageSync('userCollege', this.data.userCollege);
    wx.setStorageSync('userEducation', this.data.userEducation);
    wx.setStorageSync('userEntryYear', this.data.userEntryYear);
    wx.setStorageSync('userWechat', this.data.userWechat);
    wx.setStorageSync('userQQ', this.data.userQQ);
    wx.setStorageSync('userPhone', this.data.userPhone);
    wx.setStorageSync('username', this.data.username);
  
    wx.login({
      success: function (res) {
        const code = res.code; // 微信登录接口返回的 code 参数，下面登录接口需要用到
        WXAPI.login_wx(code).then(function (res) {
          // 登录接口返回结果
          console.log(res)
          if (res.code == 10000) {
            wx.showToast({
              title: '请先注册',
              icon: 'none'
            })
          } else if (res.code == 0) {
            wx.showToast({
              title: '登录成功',
              icon: 'success'
            })
            wx.setStorageSync('loginToken', res.data)
            wx.navigateBack()
          } else {
            wx.showToast({
              title: res.msg,
              icon: 'none'
            })
          }
        })
      }
    })
  },
  loginout(){
    const loginToken = wx.getStorageSync('loginToken')
    if (loginToken) {
      WXAPI.loginout(loginToken.token).then(res => {
        if (res.code == 0) {
          wx.showToast({
            title: '退出成功',
            icon: 'success'
          })
          wx.clearStorage()
        } else {
          wx.showToast({
            title: res.msg,
            icon: 'none'
          })
        }
      })
    } else {
      wx.showToast({
        title: '退出成功',
        icon: 'success'
      })
    }
  },
  idcardCheck(){
    wx.navigateTo({
      url: '/pages/idcardCheck/index'
    })
  },
  modifyUserInfo(){
    wx.navigateTo({
      url: '/pages/modifyUserInfo/index'
    })
  },
  shippingAddress(){
    wx.navigateTo({
      url: '/pages/shipping-address/list'
    })
  },
  openid(){
    const loginToken = wx.getStorageSync('loginToken')
    if (!loginToken) {
      wx.showToast({
        title: '请先登录',
        icon: 'none'
      })
      return
    }
    WXAPI.userWxinfo(loginToken.token).then(res => {
      console.log(res)
      wx.showToast({
        title: '查看控制台',
        icon: 'success'
      })
    })
  }
  
})