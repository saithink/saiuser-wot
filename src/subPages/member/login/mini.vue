<script setup lang="ts">
import { mnpLoginApi } from '@/api/index'

definePage({
  name: 'member-login-mini',
  style: {
    navigationBarTitleText: '小程序登录',
  },
})

const router = useRouter()
const toast = useToast()

const isCheck = ref(false)

// 获取手机号码
async function miniLogin() {
  if (!isCheck.value) {
    toast.warning('请先阅读并同意协议！')
    return false
  }
  const wxInfo = await wx.login()
  mnpLoginApi({ code: wxInfo.code }).then((resp) => {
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
}

function handleNavigate(path: string) {
  router.push(path)
}
</script>

<template>
  <view class="min-h-screen bg-white dark:bg-[var(--wot-dark-background2)]">
    <view class="bg-box">
      <image src="/static/logo.png" mode="widthFix" style="width: 200rpx" />
      <wd-text type="primary" bold text="SaiAdmin" class="mt-2" />
    </view>

    <view class="login-form">
      <wd-button block @click="miniLogin">
        微信一键登录
      </wd-button>
    </view>

    <view class="mt-2 flex items-center justify-center p-4 text-xs">
      <wd-checkbox v-model="isCheck" size="small">
        已阅读并同意
      </wd-checkbox>
      <text class="text-red-500" @click="handleNavigate('/subPages/member/agreement/index?id=1')">
        《用户协议》
      </text>
      <text>与</text>
      <text class="text-red-500" @click="handleNavigate('/subPages/member/agreement/index?id=2')">
        《隐私协议》
      </text>
    </view>
  </view>
</template>

<style scoped>
.bg-box {
    padding-top: 60rpx;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
}

.login-form {
    width: 100%;
    padding: 100rpx 60rpx 0 60rpx;
    box-sizing: border-box;
}
</style>
