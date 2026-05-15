import { WebView } from '@tarojs/components'
import Taro, { useRouter, useReady } from '@tarojs/taro'

export default function WebViewPage() {
  const router = useRouter()
  const { url = 'https://zuiti-dawang.midonghub.com', title = '' } = router.params

  useReady(() => {
    if (title) {
      Taro.setNavigationBarTitle({ title: decodeURIComponent(title) })
    }
  })

  const decodedUrl = decodeURIComponent(url)

  return <WebView src={decodedUrl} />
}
