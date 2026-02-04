<script setup lang="ts">
definePage({
  name: 'member-login-index',
  style: {
    navigationBarTitleText: '登录',
  },
})

const router = useRouter()

function handleNavigate(path: string) {
  router.push(path)
}
</script>

<template>
  <view class="box-border py-3">
    <!-- 登录介绍 -->
    <view class="mx-3 box-border rounded-3 bg-white px-4 py-6 text-center dark:bg-[var(--wot-dark-background2)]">
      <text class="mb-3 block text-left text-5 text-gray-800 font-bold dark:text-gray-200">
        SaiAdmin 移动端登录中心
      </text>
      <text class="block text-left text-30rpx text-gray-600 leading-relaxed dark:text-gray-300">
        ⚡️ 系统已经集成了各种常用的登录方式，请选择不同的登录方式进行登录
      </text>
    </view>

    <!-- 登录方式 -->
    <demo-block transparent>
      <wd-cell-group border custom-class="rounded-2! overflow-hidden">
        <wd-cell
          title="账号登录"
          title-width="200px"
          label="通过注册的账号直接登录！"
          is-link
          @click="handleNavigate('/subPages/member/login/account')"
        />
        <wd-cell
          title="手机登录"
          title-width="200px"
          label="通过手机号验证码登录！"
          is-link
          @click="handleNavigate('/subPages/member/login/phone')"
        />
        <wd-cell
          title="小程序登录"
          title-width="200px"
          label="通过微信小程序登录！"
          is-link
          @click="handleNavigate('/subPages/member/login/mini')"
        />
        <wd-cell
          title="公众号登录"
          title-width="200px"
          label="通过微信公众号登录！"
          is-link
          @click="handleNavigate('/subPages/member/login/wechat')"
        />
        <wd-cell
          title="企业微信登录"
          title-width="200px"
          label="通过企业微信登录！"
          is-link
          @click="handleNavigate('/subPages/member/login/work')"
        />
        <wd-cell
          title="钉钉登录"
          title-width="200px"
          label="通过钉钉登录！"
          is-link
          @click="handleNavigate('/subPages/member/login/dingtalk')"
        />
      </wd-cell-group>
    </demo-block>
  </view>
</template>
