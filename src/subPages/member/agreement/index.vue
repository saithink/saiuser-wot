<script setup lang="ts">
import { protocolApi } from '@/api/index'

definePage({
  name: 'member-agreement-index',
  style: {
    navigationBarTitleText: '协议详情',
  },
})

const route = useRoute()

const articleId = computed(() => Number(route.query.id))
const article = ref({
  id: 0,
  content: '',
})

// 加载文章详情
async function loadArticleDetail() {
  const res = await protocolApi(articleId.value)
  article.value = res.data
}

// 页面加载时初始化
onMounted(() => {
  loadArticleDetail()
})
</script>

<template>
  <view class="min-h-screen bg-white dark:bg-[var(--wot-dark-background)]">
    <!-- 文章内容 -->
    <view v-if="article && article.content" class="article-content">
      <mp-html :content="article.content" />
    </view>

    <view v-else class="empty-container">
      <wd-status-tip image="content" tip="没有内容" />
    </view>
  </view>
</template>

<style lang="scss" scoped>
.empty-container {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 60px 0;
}

.article-content {
  padding: 16px 16px 20px 16px;
  font-size: 16px;
  line-height: 1.8;
  color: var(--wot-color-text);

  :deep(.dark) & {
    color: var(--wot-dark-color);
  }

  :deep(img) {
    max-width: 100%;
    border-radius: 8px;
    margin: 12px 0;
  }

  :deep(h2) {
    font-size: 20px;
    font-weight: 600;
    margin: 24px 0 12px;
  }

  :deep(h3) {
    font-size: 18px;
    font-weight: 600;
    margin: 20px 0 12px;
  }

  :deep(ul),
  :deep(ol) {
    padding-left: 20px;
    margin: 12px 0;
  }

  :deep(li) {
    margin: 8px 0;
  }

  :deep(blockquote) {
    border-left: 4px solid var(--wot-color-theme);
    padding-left: 16px;
    margin: 16px 0;
    color: var(--wot-color-text-secondary);
    font-style: italic;
  }

  :deep(pre) {
    background-color: var(--wot-color-bg-light);
    padding: 12px;
    border-radius: 8px;
    overflow-x: auto;
    margin: 12px 0;
  }

  :deep(.dark pre) {
    background-color: var(--wot-dark-background3);
  }

  :deep(code) {
    font-family: 'Courier New', Courier, monospace;
    font-size: 14px;
  }
}
</style>
