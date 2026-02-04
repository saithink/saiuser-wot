<script setup lang="ts">
import { workLoginApi, workOauthApi } from '@/api/index'

definePage({
  name: 'member-login-work',
  style: {
    navigationBarTitleText: '企业微信登录',
  },
})

const route = useRoute()
const router = useRouter()
const toast = useToast()

/** 获取企业微信code */
function getWorkCode() {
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

/** 企业微信Oauth */
async function workOauth() {
  const resp = await workOauthApi({ url: encodeURIComponent(window.location.href) })
  if (resp.code === 200) {
    window.location.href = resp.data
  }
}

/** 企业微信登录 */
async function onWorkLogin() {
  const code = getWorkCode()
  if (code === false) {
    workOauth()
    return false
  }
  const resp = await workLoginApi({ code })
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
  onWorkLogin()
})
</script>

<template>
  <view class="min-h-screen bg-white pt-10 text-center dark:bg-[var(--wot-dark-background2)]">
    <wd-loading />
  </view>
</template>
