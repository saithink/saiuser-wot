<script setup lang="ts">
import { logsDetailApi } from '@/api/user'

definePage({
  name: 'member-loginlog-index',
  style: {
    navigationBarTitleText: '日志记录',
  },
})

const activeTab = ref('全部')
const login_result = ref<number | string>('')
const pagingRef = ref<ZPagingRef>()
const dataList = ref<Record<string, any>[]>([])

function handleTabClick({ index }: { index: number }) {
  login_result.value = index === 0 ? '' : index === 1 ? 1 : 0
  pagingRef.value?.reload()
}

async function queryList(pageNo: number, pageSize: number) {
  const resp = await logsDetailApi({
    page: pageNo,
    limit: pageSize,
    login_result: login_result.value,
  })
  pagingRef.value?.complete(resp.data.data)
}

onMounted(async () => {
  queryList(1, 10)
})
</script>

<template>
  <view class="box-border">
    <z-paging ref="pagingRef" v-model="dataList" :auto="false" :empty-view-center="false" @query="queryList">
      <template #top>
        <!-- 筛选标签 -->
        <wd-tabs v-model="activeTab" auto-line-width @click="handleTabClick">
          <wd-tab title="全部" />
          <wd-tab title="成功" />
          <wd-tab title="失败" />
        </wd-tabs>
      </template>

      <view class="mt-3">
        <block v-for="item in dataList" :key="item.id">
          <wd-card>
            <template #title>
              <view class="flex items-center justify-between">
                <view>时间：{{ item.create_time }}</view>
                <view :class="item.login_result === 1 ? 'text-green-500' : 'text-red-500'">
                  {{ item.login_result === 1 ? '成功' : '失败' }}
                </view>
              </view>
            </template>
            <view class="pb-4">
              <view>登录IP：{{ item.login_ip }}</view>
              <view>登录位置：{{ item.login_location }}</view>
            </view>
          </wd-card>
        </block>
      </view>

      <template #bottom>
        <wd-gap :height="20" />
      </template>
    </z-paging>
  </view>
</template>
