<script setup lang="ts">
import { getPointsLogs } from '@/api/user'

definePage({
  name: 'member-pointslog-index',
  style: {
    navigationBarTitleText: '积分记录',
  },
})

const activeTab = ref('全部')
const operate_type = ref<number | string>('')
const pagingRef = ref<ZPagingRef>()
const dataList = ref<Record<string, any>[]>([])

function handleTabClick({ index }: { index: number }) {
  operate_type.value = index === 0 ? '' : index
  pagingRef.value?.reload()
}

async function queryList(pageNo: number, pageSize: number) {
  const resp = await getPointsLogs({
    page: pageNo,
    limit: pageSize,
    operate_type: operate_type.value,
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
          <wd-tab title="充值" />
          <wd-tab title="消费" />
        </wd-tabs>
      </template>

      <view class="mt-3">
        <block v-for="item in dataList" :key="item.id">
          <wd-card>
            <template #title>
              <view class="flex items-center justify-between">
                <view>时间：{{ item.create_time }}</view>
                <view :class="item.operate_type === 1 ? 'text-green-500' : 'text-red-500'">
                  {{ item.operate_type === 1 ? '充值' : '消费' }}
                </view>
              </view>
            </template>
            <view class="pb-4">
              <view>交易内容：{{ item.operate_desc }}</view>
              <view>积分变化：{{ item.points_change }}</view>
              <view>积分余额：{{ item.points_after }}</view>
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
