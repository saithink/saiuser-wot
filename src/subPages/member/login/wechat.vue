<script setup lang="ts">
import { wechatLoginApi, wechatOauthApi } from '@/api/index'

definePage({
  name: 'member-login-wechat',
  style: {
    navigationBarTitleText: '微信公众号登录',
  },
})

const route = useRoute()
const router = useRouter()
const toast = useToast()

/** 获取微信登录code */
function getWechatCode() {
  const obj = location.search.match(/[?&]code=([^&]+)/i)
  if (obj && obj[1]) {
    return obj[1]
  }
  else {
    if (route.query && route.query.code) {
      return route.query.code
    }
    return false
  }
}

/** 微信公众号Oauth */
async function wechatOauth() {
  const resp = await wechatOauthApi({ url: encodeURIComponent(window.location.href) })
  if (resp.code === 200) {
    window.location.href = resp.data
  }
}

/** 微信公众号登录 */
async function onMnpLogin() {
  const code = getWechatCode()
  if (code === false) {
    wechatOauth()
    return false
  }
  const resp = await wechatLoginApi({ code })
  if (resp.code === 200) {
    const userStore = useUserStore()
    userStore.setToken(resp.data)
    userStore.refreshUserInfo()
    toast.success('登录成功')
    setTimeout(() => {
      router.replaceAll('/pages/profile/index')
    }, 500)
  }
}

onMounted(() => {
  onMnpLogin()
})
</script>

<template>
  <view class="min-h-screen bg-white pt-10 text-center dark:bg-[var(--wot-dark-background2)]">
    <wd-loading />
  </view>
</template>
