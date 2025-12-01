// pages/bookDetail/bookDetail.js
Page({
    data: {
      book: null,
      sellerWechat: '',
      sellerQQ: '',
      sellerPhone: '',
      isCollected: false
    },
    onLoad: function (options) {
    console.log('bookDetail onLoad options=', options);
      const jsonList = wx.getStorageSync('jsonList') || [];
      const bookId = Number(options.id);          // 统一转成数字
    console.log('目标id', bookId, '缓存条数', jsonList.length);
      jsonList.slice(0, 2).forEach((item, idx) =>
    console.log('第', idx, '条 id=', item.id, '类型', typeof item.id)
    );
      const book = jsonList.find(item => item.id == bookId);
      console.log('匹配结果', book);
      if (book) {
        const collectedBooks = wx.getStorageSync('collectedBooks') || [];
        const isCollected = collectedBooks.some(item => item.id === book.id);
        this.setData({
          book: book,
          sellerWechat: wx.getStorageSync('userWechat') || '未知',
          sellerQQ: wx.getStorageSync('userQQ') || '未知',
          sellerPhone: wx.getStorageSync('userPhone') || '未知',
          sellername: wx.getStorageSync('username') || '未知',
          isCollected: isCollected
        });
      } else {
        wx.showToast({
          title: '未找到书籍信息',
          icon: 'none'
        });
        //wx.navigateBack();
      }
    },
    toggleCollect: function() {
    const book = this.data.book;
    let collectedBooks = wx.getStorageSync('collectedBooks') || [];
    const isCollected = this.data.isCollected;
  
  if (isCollected) {
    // 取消收藏
    collectedBooks = collectedBooks.filter(item => item.id !== book.id);
    wx.showToast({
      title: '已取消收藏',
      icon: 'none'
    });
  } else {
    // 添加收藏
    collectedBooks.unshift(book); // 新收藏的放在前面
    wx.showToast({
      title: '收藏成功',
      icon: 'none'
    });
  }
  
  wx.setStorageSync('collectedBooks', collectedBooks);
  this.setData({
    isCollected: !isCollected
  });
},
    copyQQ: function() {
        this.copyText(this.data.sellerQQ, 'QQ号码')
      },
    
      // 复制微信号
      copyWechat: function() {
        this.copyText(this.data.sellerWechat, '微信号')
      },
    
      // 复制手机号
      copyPhone: function() {
        this.copyText(this.data.sellerPhone, '手机号')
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
      },
  })
  