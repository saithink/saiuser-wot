<script setup lang="ts">
import { updateProfileApi } from '@/api/user'
import { useSaiAdmin } from '@/composables/useSaiAdmin'

definePage({
  name: 'member-setting-index',
  style: {
    navigationBarTitleText: '账号设置',
  },
})

const userStore = useUserStore()
const toast = useGlobalToast()
const userInfo = computed(() => userStore.userInfo)

const formData = reactive({
  nickname: userInfo.value?.nickname || '',
  avatar: userInfo.value?.avatar || '',
})

/**
 * 修改资料
 */
async function saveProfile() {
  updateProfileApi({
    nickname: formData.nickname,
    avatar: formData.avatar,
  }).then((res) => {
    if (res.code === 200) {
      userStore.refreshUserInfo()
      toast.success('保存成功')
    }
  })
}

/**
 * 上传头像
 */
function uploadAvatar() {
  uni.chooseImage({
    count: 1,
    success: async (res) => {
      const avatar = await useSaiAdmin().uploadFile('image', res.tempFilePaths[0])
      formData.avatar = avatar
    },
  })
}
</script>

<template>
  <view>
    <div class="p-4">
      <!-- 头像上传 -->
      <div class="mb-8 flex flex-col items-center">
        <div class="relative mb-3" @click="uploadAvatar">
          <wd-avatar :src="formData.avatar || '/static/avatar.png'" size="large" />
        </div>
        <span class="text-sm text-gray-500 font-medium">点击更换头像</span>
      </div>

      <!-- 表单区域 -->
      <div class="space-y-5">
        <!-- 昵称 -->
        <div class="rounded-xl bg-white p-4 shadow-sm">
          <label class="mb-1 block text-xs text-gray-500">昵称</label>
          <input
            v-model="formData.nickname"
            placeholder="请输入昵称"
            class="w-full border-0 p-0 text-gray-800 font-medium focus:outline-none focus:ring-0"
          >
        </div>
      </div>
    </div>

    <!-- 保存按钮 -->
    <view class="p-4">
      <wd-button form-type="submit" block @click="saveProfile">
        保存
      </wd-button>
    </view>
  </view>
</template>
