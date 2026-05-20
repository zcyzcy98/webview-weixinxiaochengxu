export default defineAppConfig({
  pages: [
    'pages/webview/index',
    'pages/index/index',
    'pages/save-image/index',
  ],
  permission: {
    'scope.writePhotosAlbum': {
      desc: '保存辟谣图片到您的相册',
    },
  },
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#fff',
    navigationBarTitleText: 'WeApp',
    navigationBarTextStyle: 'black',
  },
})
