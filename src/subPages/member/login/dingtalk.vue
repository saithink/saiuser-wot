<script setup lang="ts">
// #ifdef H5
import * as dd from 'dingtalk-jsapi'
import { dingtalkCropIdApi, dingtalkLoginApi } from '@/api/index'

definePage({
  name: 'member-login-dingtalk',
  style: {
    navigationBarTitleText: '钉钉登录',
  },
})

const router = useRouter()
const toast = useToast()

onMounted(async () => {
  if (dd.env.platform !== 'notInDingTalk') {
    const response = await dingtalkCropIdApi()
    if (response.code === 200) {
      dd.ready(() => {
        dd.runtime.permission.requestAuthCode({
          corpId: response.data, // 企业id
          onSuccess: (info: any) => {
            const code = info.code
            dingtalkLoginApi({ code }).then((resp) => {
              if (resp.code === 200) {
                const userStore = useUserStore()
                userStore.setToken(resp.data)
                userStore.refreshUserInfo()
                toast.success('登录成功')
                setTimeout(() => {
                  router.replaceAll('/pages/profile/index')
                }, 500)
              }
            })
          },
          onFail: (err: any) => {
            toast.error(err.errMsg || err)
          },
        })
      })
    }
  }
  else {
    toast.error('请在钉钉中打开应用')
  }
})
// #endif
</script>

<template>
  <view class="min-h-screen bg-white pt-10 text-center dark:bg-[var(--wot-dark-background2)]">
    <wd-loading />
  </view>
</template>
