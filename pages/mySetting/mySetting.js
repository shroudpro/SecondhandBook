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
      entryYear: ["2025", "2024", "2023", "2022", "2021", "2020"],
      entryYearIndex: 3
    },
  
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function () {
      this.setData({
        userUniversity: wx.getStorageSync('userUniversity') || this.data.university[0],
        userCollege: wx.getStorageSync('userCollege') || this.data.college[0],
        userEducation: wx.getStorageSync('userEducation') || this.data.education[0],
        userEntryYear: wx.getStorageSync('userEntryYear') || this.data.entryYear[3],
        userWechat: wx.getStorageSync('userWechat') || '',
        userQQ: wx.getStorageSync('userQQ') || '',
        userPhone: wx.getStorageSync('userPhone') || ''
      });
    },
  
    editUniversity: function () {
      this.showPicker('university', 'universityIndex', this.data.university, 'userUniversity', '学校');
    },
  
    editCollege: function () {
      this.showPicker('college', 'collegeIndex', this.data.college, 'userCollege', '学院');
    },
  
    editEducation: function () {
      this.showPicker('education', 'educationIndex', this.data.education, 'userEducation', '学历');
    },
  
    editEntryYear: function () {
      this.showPicker('entryYear', 'entryYearIndex', this.data.entryYear, 'userEntryYear', '入学年份');
    },
  
    editWechat: function () {
      this.showInputDialog('userWechat', '微信号');
    },
  
    editQQ: function () {
      this.showInputDialog('userQQ', 'QQ号');
    },
  
    editPhone: function () {
      this.showInputDialog('userPhone', '手机号');
    },
  
    showPicker: function (pickerName, indexName, rangeArray, dataName, label) {
      wx.showActionSheet({
        itemList: rangeArray,
        success: (res) => {
          const selectedIndex = res.tapIndex;
          this.setData({
            [indexName]: selectedIndex,
            [dataName]: rangeArray[selectedIndex]
          });
          wx.setStorageSync(dataName, rangeArray[selectedIndex]);
        },
        fail: (res) => {
          console.log(res.errMsg);
        }
      });
    },
  
    showInputDialog: function (dataName, label) {
      wx.showModal({
        title: '修改' + label,
        content: '请输入新的' + label,
        editable: true,
        placeholderText: '请输入' + label,
        success: (res) => {
          if (res.confirm) {
            const newValue = res.content;
            this.setData({
              [dataName]: newValue
            });
            wx.setStorageSync(dataName, newValue);
          }
        }
      });
    },
  
    bindSubmit: function () {
      var that = this;
      this.setData({
        buttonLoading: true
      });
  
      var User = Bmob.Object.extend("_User");
      var query = new Bmob.Query(User);
      query.get(Bmob.User.current().id, {
        success: function (result) {
          console.log('点击按钮', result);
          result.set("wechatId", that.data.userWechat);
          result.set("QQ", that.data.userQQ);
          result.set("mobilePhoneNumber", that.data.userPhone);
          result.set("university", that.data.userUniversity);
          result.set("college", that.data.userCollege);
          result.set("education", that.data.userEducation);
          result.set("entryYear", that.data.userEntryYear);
          result.save();
          that.setData({
            buttonLoading: false
          });
          wx.showToast({
            title: '修改成功',
            icon: 'success',
            duration: 3000
          });
        },
        error: function (object, error) {
          console.log('失败', object, error);
          that.setData({
            buttonLoading: false
          });
        }
      });
    }
  });
  