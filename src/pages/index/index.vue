<script setup lang="ts">
definePage({
  name: 'home',
  layout: 'tabbar',
  style: {
    navigationBarTitleText: '首页',
  },
})

function openUrl(url: string) {
  window.open(url, '_blank')
}
</script>

<template>
  <view class="box-border py-3">
    <view class="mx-3 box-border rounded-3 bg-white px-4 py-6 text-center dark:bg-[var(--wot-dark-background2)]">
      <text class="mb-3 block text-left text-5 text-gray-800 font-bold dark:text-gray-200">
        SaiUser 6.x
      </text>
      <text class="mb-3 block text-left text-30rpx text-gray-600 leading-relaxed dark:text-gray-300">
        ⚡️ 基于 wot starter 整合 Wot UI 组件库的快速启动模板
      </text>
      <text class="mb-3 block text-left text-30rpx text-gray-600 leading-relaxed dark:text-gray-300">
        🌐 基于SaiAdmin6.x开发的用户系统，已经内置账号、手机号、微信小程序、微信公众号、企业微信、钉钉各大平台的登录
      </text>
      <text class="block text-left text-3 text-gray-400 leading-relaxed dark:text-gray-400">
        背靠 Uni Helper、Wot UI 团队，告别 HBuilderX ，拥抱现代前端开发工具链，让你拥有飞一般的开发体验
      </text>
    </view>

    <demo-block title="相关资料" transparent>
      <wd-cell-group border custom-class="rounded-2! overflow-hidden">
        <wd-cell title="🧩 WotUI组件库" is-link @click="openUrl('https://wot-ui.cn/')" />
        <wd-cell title="🧠 Wot Starter" is-link @click="openUrl('https://starter.wot-ui.cn/')" />
        <wd-cell title="🌱 Uni Helper" is-link @click="openUrl('https://uni-helper.cn/')" />

        <wd-cell title="🌐 SaiAdmin 官网" is-link @click="openUrl('https://saithink.top/')" />
        <wd-cell title="✨ SaiAdmin 插件市场" is-link @click="openUrl('https://saas.saithink.top/')" />
        <wd-cell title="💬 HBuilderX" is-link @click="openUrl('https://www.dcloud.io/')" />
      </wd-cell-group>
    </demo-block>
  </view>
</template>
