<script setup lang="ts">
import { captchaApi, loginApi } from '@/api/index'

definePage({
  name: 'member-login-account',
  style: {
    navigationBarTitleText: '账号登录',
  },
})

const siteStore = useSiteStore()
const siteName = computed(() => siteStore.siteName)
const siteLogo = computed(() => siteStore.siteLogo)
const router = useRouter()
const toast = useToast()

const isCheck = ref(false)
const captchaCode = ref()
const disabled = ref(false)
const form = reactive({
  username: '',
  password: '',
  code: '',
  uuid: '',
  type: '1',
})

function refreshCaptcha() {
  form.code = ''
  form.uuid = ''
  captchaApi().then((res) => {
    if (res.code === 200) {
      captchaCode.value = res.data.image
      form.uuid = res.data.uuid
    }
  })
}

function formLogin() {
  if (!isCheck.value) {
    toast.warning('请先阅读并同意协议！')
    return false
  }
  if (form.username === '') {
    toast.warning('请输入账号！')
    return false
  }
  if (form.password === '') {
    toast.warning('请输入密码！')
    return false
  }
  if (form.code === '') {
    toast.warning('请输入验证码！')
    return false
  }
  disabled.value = true
  loginApi(form)
    .then((resp) => {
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
    .finally(() => {
      disabled.value = false
      refreshCaptcha()
    })
}

function handleNavigate(path: string) {
  router.push(path)
}

onMounted(() => {
  refreshCaptcha()
})
</script>

<template>
  <view class="min-h-screen bg-white dark:bg-[var(--wot-dark-background2)]">
    <view class="bg-box">
      <image :src="siteLogo || '/static/logo.png'" mode="widthFix" style="width: 200rpx" />
      <wd-text type="primary" bold :text="siteName" class="mt-2" />
    </view>
    <form :report-submit="true" @submit="formLogin">
      <view class="login-form">
        <view class="line-cell">
          <wd-icon name="user-circle" color="#6d7a87" size="36rpx" />
          <wd-input v-model="form.username" clearable class="form-input" placeholder="请输入账号" />
        </view>
        <view class="line-cell mt-4">
          <wd-icon name="lock-on" color="#6d7a87" size="36rpx" />
          <wd-input v-model="form.password" clearable class="form-input" placeholder="请输入密码" />
        </view>
        <view class="line-cell mt-4">
          <wd-icon name="keywords" color="#6d7a87" size="36rpx" />
          <wd-input v-model="form.code" clearable class="form-input" placeholder="请输入验证码" />
          <image
            :src="captchaCode"
            style="width: 240rpx; height: 72rpx; cursor: pointer"
            @click="refreshCaptcha"
          />
        </view>
        <view class="mt-4">
          <wd-button :disabled="disabled" form-type="submit" block>
            登录
          </wd-button>
        </view>
      </view>
    </form>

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

.form-input {
    font-size: 32rpx;
    flex: 1;
    display: inline-block;
    padding-left: 32rpx;
    box-sizing: border-box;
    overflow: hidden;
}

.line-cell {
    padding: 16rpx 0;
    display: -webkit-flex;
    display: flex;
    -webkiit-align-items: center;
    align-items: center;
    position: relative;
    box-sizing: border-box;
    overflow: hidden;
}
</style>
