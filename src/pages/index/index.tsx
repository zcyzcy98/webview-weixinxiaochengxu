import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import './index.scss'

export default function Index() {
  const handleOpenWebView = (url: string, title: string) => {
    Taro.navigateTo({
      url: `/pages/webview/index?url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`,
    })
  }

  return (
    <View className='index'>
      <View className='header'>
        <Text className='title'>Analysis Case</Text>
        <Text className='subtitle'>数据分析案例平台</Text>
      </View>

      <View className='menu'>
        <View
          className='menu-item'
          onClick={() => handleOpenWebView('https://example.com', '案例一')}
        >
          <Text className='menu-item__title'>案例一</Text>
          <Text className='menu-item__arrow'>›</Text>
        </View>

        <View
          className='menu-item'
          onClick={() => handleOpenWebView('https://example.com', '案例二')}
        >
          <Text className='menu-item__title'>案例二</Text>
          <Text className='menu-item__arrow'>›</Text>
        </View>
      </View>
    </View>
  )
}
