// pages/myCollection/myCollection.js
Page({
    data: {
      collectedBooks: []
    },
  
    onLoad: function() {
      this.loadCollectedBooks();
    },
  
    onShow: function() {
      this.loadCollectedBooks();
    },
  
    loadCollectedBooks: function() {
      const collectedBooks = wx.getStorageSync('collectedBooks') || [];
      this.setData({
        collectedBooks: collectedBooks
      });
    },
  
    navigateToDetail: function(e) {
      const bookId = e.currentTarget.dataset.id;
      wx.navigateTo({
        url: `/pages/bookDetail/bookDetail?id=${bookId}`
      });
    }
  });
  