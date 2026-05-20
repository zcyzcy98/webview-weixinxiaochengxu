import { View, Text, Image, Button } from '@tarojs/components'
import Taro, { useRouter, useLoad } from '@tarojs/taro'
import { useState } from 'react'

type Status = 'saving' | 'success' | 'error'

export default function SaveImage() {
  const router = useRouter()
  const [status, setStatus] = useState<Status>('saving')
  const [errorMsg, setErrorMsg] = useState('')
  const isPreview = router.params.mode === 'preview'

  useLoad(() => {
    const rawUrl = router.params.url
    if (!rawUrl) {
      setStatus('error')
      setErrorMsg('图片地址无效')
      return
    }
    const imageUrl = decodeURIComponent(rawUrl)

    if (isPreview) {
      // 预览模式：直接显示图片，不自动保存
      setStatus('success')
      return
    }

    // 保存模式：自动下载并存入相册
    Taro.getSetting({
      success: (settingRes) => {
        if (settingRes.authSetting['scope.writePhotosAlbum']) {
          downloadAndSave(imageUrl)
        } else {
          Taro.authorize({
            scope: 'scope.writePhotosAlbum',
            success: () => downloadAndSave(imageUrl),
            fail: () => {
              Taro.showModal({
                title: '需要相册权限',
                content: '请在设置中开启相册权限，才能保存图片',
                confirmText: '去设置',
                success: (modalRes) => {
                  if (modalRes.confirm) {
                    Taro.openSetting({
                      success: (openRes) => {
                        if (openRes.authSetting['scope.writePhotosAlbum']) {
                          downloadAndSave(imageUrl)
                        } else {
                          setStatus('error')
                          setErrorMsg('未获得相册权限，无法保存')
                        }
                      },
                    })
                  } else {
                    setStatus('error')
                    setErrorMsg('需要相册权限才能保存图片')
                  }
                },
              })
            },
          })
        }
      },
    })
  })

  function downloadAndSave(imageUrl: string) {
    Taro.downloadFile({
      url: imageUrl,
      success: (res) => {
        if (res.statusCode === 200) {
          Taro.saveImageToPhotosAlbum({
            filePath: res.tempFilePath,
            success: () => {
              Taro.showToast({ title: '已保存到相册', icon: 'success', duration: 1500 })
              setTimeout(() => Taro.navigateBack(), 1600)
            },
            fail: () => {
              setStatus('error')
              setErrorMsg('保存失败，请重试')
            },
          })
        } else {
          setStatus('error')
          setErrorMsg('图片下载失败')
        }
      },
      fail: () => {
        setStatus('error')
        setErrorMsg('下载失败，请检查网络')
      },
    })
  }

  const imageUrl = router.params.url ? decodeURIComponent(router.params.url) : ''

  if (isPreview) {
    return (
      <View style={{ background: '#000', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <Image
          src={imageUrl}
          mode='widthFix'
          style={{ width: '100%' }}
        />
        <Button
          style={{ marginTop: '24px', background: '#fff', color: '#333', borderRadius: '24px', padding: '10px 40px' }}
          onClick={() => {
            downloadAndSave(imageUrl)
            setStatus('saving')
          }}
        >
          保存到相册
        </Button>
        <Text
          style={{ color: '#999', fontSize: '14px', marginTop: '16px' }}
          onClick={() => Taro.navigateBack()}
        >
          返回
        </Text>
      </View>
    )
  }

  return (
    <View style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', gap: '16px' }}>
      {status === 'saving' && <Text>正在保存图片...</Text>}
      {status === 'success' && <Text>已保存到相册</Text>}
      {status === 'error' && (
        <>
          <Text>{errorMsg || '保存失败'}</Text>
          <Text style={{ color: '#999', fontSize: '14px' }} onClick={() => Taro.navigateBack()}>
            返回
          </Text>
        </>
      )}
    </View>
  )
}
