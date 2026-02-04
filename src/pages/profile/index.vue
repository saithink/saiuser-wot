<script setup lang="ts">
import { getIntegral } from '@/api/user'
import { useSaiAdmin } from '@/composables/useSaiAdmin'

definePage({
  name: 'profile',
  layout: 'tabbar',
  style: {
    navigationBarTitleText: '我的',
    navigationStyle: 'custom',
  },
})

const toast = useToast()
const message = useGlobalMessage()
const router = useRouter()
const userStore = useUserStore()
const userPoints = ref(0)
const {
  theme,
  toggleTheme,
  currentThemeColor,
  showThemeColorSheet,
  themeColorOptions,
  openThemeColorPicker,
  closeThemeColorPicker,
  selectThemeColor,
  setFollowSystem,
} = useManualTheme()

const isDark = computed({
  get() {
    return theme.value === 'dark'
  },
  set() {
    toggleTheme()
  },
})

const userInfo = computed(() => {
  return userStore.userInfo
})

// 菜单列表
const menuItems = [
  {
    icon: 'setting',
    title: '账号设置',
    path: '/subPages/member/setting/index',
  },
  {
    icon: 'money-circle',
    title: '积分记录',
    path: '/subPages/member/pointslog/index',
  },
  {
    icon: 'history',
    title: '日志记录',
    path: '/subPages/member/loginlog/index',
  },
  {
    icon: 'tips',
    title: '用户协议',
    path: '/subPages/member/agreement/index?id=1',
  },
  {
    icon: 'lock-on',
    title: '隐私协议',
    path: '/subPages/member/agreement/index?id=2',
  },
]

// 处理主题色选择
function handleThemeColorSelect(option: any) {
  selectThemeColor(option)
}

// 页面跳转
function handleNavigate(path: string) {
  useSaiAdmin().authHref(path)
}

// 常规跳转
function handleJump(path: string) {
  router.push(path)
}

// 退出登录
function handleLogout() {
  message.confirm({
    title: '确定要退出登录吗？',
    success: (res) => {
      if (res.action === 'confirm') {
        userStore.logout()
      }
    },
    fail: () => {
      console.log('用户取消退出登录')
    },
  })
}

// 清理缓存
function handleClearCache() {
  message.confirm({
    title: '确定要清理缓存吗？',
    success: (res) => {
      if (res.action === 'confirm') {
        userStore.clearCache()
        toast.success('清理缓存成功')
      }
    },
    fail: () => {
      console.log('用户取消清理缓存')
    },
  })
}

onMounted(() => {
  getIntegral().then((resp) => {
    if (resp.code === 200) {
      userPoints.value = resp.data
    }
  })
})
</script>

<template>
  <view class="box-border">
    <!-- 用户信息卡片 (Full width header) -->
    <view
      class="relative w-full overflow-hidden pb-10 pt-16 shadow-sm transition-colors duration-300"
      :style="{ backgroundColor: currentThemeColor.primary }"
    >
      <!-- 背景装饰 (可选，保留一点纹理但用同色系或白色透明) -->
      <view class="absolute right-0 top-0 h-40 w-40 bg-white opacity-10 blur-3xl" />
      <view class="absolute bottom-0 left-0 h-40 w-40 bg-white opacity-10 blur-3xl" />

      <!-- 主要内容容器 -->
      <view class="relative z-10 flex flex-col items-center px-4">
        <!-- 头像 -->
        <wd-avatar :src="userInfo?.avatar || '/static/avatar.png'" size="large" />

        <!-- 用户名 -->
        <text v-if="userStore.isLoggedIn" class="mt-3 text-lg text-white font-bold">
          {{ userInfo?.nickname || userInfo?.username }}
        </text>

        <text v-else class="mt-3 text-lg text-white font-bold" @click="handleJump('/subPages/member/login/index')">
          立即登录
        </text>

        <!-- ID 标签 -->
        <view v-if="userStore.isLoggedIn" class="mt-2 flex items-center gap-2">
          <view class="rounded-full bg-white/20 px-3 py-0.5 text-xs text-white backdrop-blur-sm">
            账户: {{ userInfo?.username }}
          </view>
          <view class="rounded-full bg-white/20 px-3 py-0.5 text-xs text-white backdrop-blur-sm">
            积分: {{ userPoints }}
          </view>
        </view>
      </view>
    </view>

    <view>
      <!-- 菜单列表 -->
      <demo-block transparent>
        <wd-cell-group border custom-class="rounded-2! overflow-hidden">
          <block v-for="menu in menuItems" :key="menu.path">
            <wd-cell :title="menu.title" :icon="menu.icon" is-link @click="handleNavigate(menu.path)" />
          </block>
          <wd-cell v-if="userStore.isLoggedIn" title="清理缓存" icon="clear" is-link @click="handleClearCache" />
          <wd-cell v-if="userStore.isLoggedIn" title="退出登录" icon="logout" is-link @click="handleLogout" />
        </wd-cell-group>
      </demo-block>

      <!-- 系统设置 -->
      <demo-block transparent>
        <wd-cell-group border custom-class="rounded-2! overflow-hidden">
          <wd-cell title="暗黑模式">
            <wd-switch v-model="isDark" size="18px" />
          </wd-cell>
          <wd-cell title="跟随系统">
            <wd-button size="small" @click="setFollowSystem">
              跟随系统
            </wd-button>
          </wd-cell>
          <wd-cell title="选择主题色" is-link @click="openThemeColorPicker">
            <view class="flex items-center justify-end gap-2">
              <view
                class="h-4 w-4 rounded-full"
                :style="{ backgroundColor: currentThemeColor.primary }"
              />
              <text>{{ currentThemeColor.name }}</text>
            </view>
          </wd-cell>
        </wd-cell-group>
      </demo-block>

      <!-- 主题色选择 ActionSheet -->
      <wd-action-sheet
        v-model="showThemeColorSheet"
        title="选择主题色"
        :close-on-click-action="true"
        @cancel="closeThemeColorPicker"
      >
        <view class="px-4 pb-4">
          <view
            v-for="option in themeColorOptions"
            :key="option.value"
            class="flex items-center justify-between border-b border-gray-100 py-3 last:border-b-0 dark:border-gray-700"
            @click="handleThemeColorSelect(option)"
          >
            <view class="flex items-center gap-3">
              <view
                class="h-6 w-6 border-2 border-gray-200 rounded-full dark:border-gray-600"
                :style="{ backgroundColor: option.primary }"
              />
              <text class="text-4 text-gray-800 dark:text-gray-200">
                {{ option.name }}
              </text>
            </view>
            <wd-icon
              v-if="currentThemeColor.value === option.value"
              name="check"
              :color="option.primary"
              size="20px"
            />
          </view>
        </view>
        <wd-gap :height="50" />
      </wd-action-sheet>
    </view>
  </view>
</template>
