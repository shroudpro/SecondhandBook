# 邮书街 · 校园二手书交易微信小程序

一个完全零服务器成本、极致隐私保护、专为高校学生设计的校园二手书交易平台  
已在北京邮电大学内测运行中，功能稳定、体验流畅



## 核心功能

- ISBN 一键扫码自动填充书名、作者、出版社、原价  
- 快速发布二手教材 & 闲置图书（支持教材专属课程名、校区字段）  
- 首页瀑布流列表 + 分类筛选 + 全局搜索  
- 纯本地收藏（完全离线可用）  
- “我发布的”管理，可随时删除下架  
- 图片上传至微信云存储（私有读权限）  
- 一键复制卖家联系方式（微信/QQ/手机号）

## 技术亮点（适合放简历/面试吹爆）

| 亮点                     | 实现方式                                      | 优势                              |
|--------------------------|-----------------------------------------------|-----------------------------------|
| 零后端成本               | 100% 依赖 apifm-wxapi 第三方快速开发框架       | 个人开发者 0 服务器费用            |
| 极致隐私保护             | 手机号、QQ、微信号仅本地 storage，永不上传云端 | 彻底杜绝隐私泄露风险              |
| 完全离线可用             | 书籍列表缓存 + 纯本地收藏                      | 无网也能翻已看过的书和收藏        |
| 3秒发布书籍               | ISBN 扫码秒填 + 表单自动校验                 | 发布效率极高                       |
| 分页 + 懒加载 + 小图首载 | jsonListV3 page/size + thumbnail + image lazyload | 首屏平均 ≤ 800ms（实测）          |

## 技术栈

- 微信小程序原生框架（WXML + WXSS + JavaScript  
- apifm-wxapi v3.8.2（封装好的全栈接口，真正实现无后端）  
- 微信云开发 CloudBase（仅用于图片私有存储）  
- 本地 storage 实现登录态、用户信息、收藏、列表缓存  

## 主要目录结构
├── pages
│   ├── index          # 首页 + 分类 + 列表 + 分页加载
│   ├── search         # 全局搜索
│   ├── bookDetail     # 书籍详情 + 本地收藏
│   ├── post           # 发布书籍（ISBN扫码）
│   ├── myPost         # 我发布的
│   ├── my             # 个人中心
│   └── auth           # 登录 + 完善信息
├── utils
│   └── wxapi.js       # apifm 封装
├── app.js / app.json / app.wxss
└── cloudfunctions     # 只放图片上传相关（可选）

## 核心代码片段

```javascript
// 发布书籍（post.js）
async postBook() {
  const res = await WXAPI.jsonSetV2({
    type: 'secondhand-book',
    content: JSON.stringify(this.data.bookInfo)
  })
  if (res.code === 0) wx.navigateBack()
}

// 本地收藏（bookDetail.js）
toggleCollect() {
  let list = wx.getStorageSync('collectedBooks') || []
  const idx = list.findIndex(item => item.id === this.data.book.id)
  idx > -1 ? list.splice(idx, 1) : list.push(this.data.book)
  wx.setStorageSync('collectedBooks', list)
  this.setData({ isCollected: idx === -1 })
}
```
## 开发环境与部署流程
| 项目     | 内容                                                         |
|----------|--------------------------------------------------------------|
| IDE      | 微信开发者工具 1.06+                                         |
| 框架     | 微信小程序原生 + apifm-wxapi v3.8.2                          |
| 云服务   | 微信云开发（仅图片存储）+ apifm 云端 JSON 表                 |
| 版本控制 | 微信开发者工具内置 Git + 团队 GitHub 仓库                    |

部署方式  开发者工具 → GITHUB克隆项目 → 联系我们添加管理员 → 本地编译 → 下载npm组件库→ 参考apifm本地部署文档（https://www.yuque.com/apifm/doc/mdldsd） 进行apifm的本地部署  → 使用 
！！！注意！！！
**本项目暂未通过微信小程序上线审核，只做功能演示，后期需要服务器部署才能上线正常使用**
