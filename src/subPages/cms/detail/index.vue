<script setup lang="ts">
import type { Article, ArticleDetail } from '@/types/news'
import * as newsApi from '@/api/cms'

definePage({
  name: 'cms-detail-index',
  style: {
    navigationBarTitleText: '文章详情',
  },
})

const router = useRouter()
const route = useRoute()

const articleId = computed(() => Number(route.query.id))
const article = ref<ArticleDetail | null>(null)

// 推荐文章（上下篇）
const surroundArticles = ref<{ prev: Article | null, next: Article | null }>({
  prev: null,
  next: null,
})

// 加载文章详情
async function loadArticleDetail() {
  const res = await newsApi.getArticleDetail(articleId.value)
  article.value = res.data
  // 加载推荐文章
  loadSurroundArticles()
}

// 加载推荐文章（上下篇）
async function loadSurroundArticles() {
  const res = await newsApi.getSurround(articleId.value)
  surroundArticles.value = res.data || { prev: null, next: null }
}

// 格式化时间
function formatTime(time: string) {
  return time.replace(/-/g, '/').split(' ')[0]
}

// 点击相关文章
function handleRelatedArticleClick(id: number) {
  router.replace({
    name: 'news-detail',
    query: { id: String(id) },
  })
  // 重新加载文章详情
  loadArticleDetail()
}

// 页面加载时初始化
onMounted(() => {
  loadArticleDetail()
})
</script>

<template>
  <view class="min-h-screen bg-gray-100 dark:bg-[var(--wot-dark-background)]">
    <view v-if="article" class="article-container">
      <!-- 文章头部 -->
      <view class="article-header">
        <view class="article-title">
          {{ article.title }}
        </view>

        <view class="article-meta">
          <view class="meta-left">
            <image
              v-if="article.avatar"
              :src="article.avatar"
              class="author-avatar"
            />
            <view class="author-info">
              <view class="author-name">
                {{ article.username }}
              </view>
            </view>
          </view>

          <view class="meta-right">
            <view class="meta-item">
              <wd-icon name="time" size="14px" />
              <text>{{ formatTime(article.create_time) }}</text>
            </view>
            <view class="meta-item">
              <text>{{ article.views }} 阅读</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 文章内容 -->
      <view class="article-content">
        <mp-html :content="article.content" />
      </view>

      <!-- 上下篇推荐 -->
      <view
        v-if="surroundArticles.prev || surroundArticles.next"
        class="surround-section"
      >
        <view class="section-title">
          推荐阅读
        </view>

        <view class="surround-list">
          <!-- 上一篇 -->
          <view
            v-if="surroundArticles.prev"
            class="surround-item"
            @click="handleRelatedArticleClick(surroundArticles.prev.id)"
          >
            <view class="surround-label">
              <wd-icon name="arrow-left" size="16px" />
              <text>上一篇</text>
            </view>
            <view class="surround-content">
              <image v-if="surroundArticles.prev.image" :src="surroundArticles.prev.image" mode="aspectFill" class="surround-cover" />
              <view class="surround-info">
                <view class="surround-title">
                  {{ surroundArticles.prev.title }}
                </view>
                <view class="surround-meta">
                  <text>{{ surroundArticles.prev.author }}</text>
                  <text>·</text>
                  <text>{{ surroundArticles.prev.views }} 阅读</text>
                </view>
              </view>
            </view>
          </view>

          <!-- 下一篇 -->
          <view
            v-if="surroundArticles.next"
            class="surround-item"
            @click="handleRelatedArticleClick(surroundArticles.next.id)"
          >
            <view class="surround-label">
              <text>下一篇</text>
              <wd-icon name="arrow-right" size="16px" />
            </view>
            <view class="surround-content">
              <image v-if="surroundArticles.next.image" :src="surroundArticles.next.image" mode="aspectFill" class="surround-cover" />
              <view class="surround-info">
                <view class="surround-title">
                  {{ surroundArticles.next.title }}
                </view>
                <view class="surround-meta">
                  <text>{{ surroundArticles.next.author }}</text>
                  <text>·</text>
                  <text>{{ surroundArticles.next.views }} 阅读</text>
                </view>
              </view>
            </view>
          </view>
        </view>
      </view>
    </view>

    <view v-else class="empty-container">
      <wd-status-tip image="content" tip="文章不存在" />
    </view>
  </view>
</template>

<style lang="scss" scoped>
.article-detail-page {
  min-height: 100vh;
  background-color: var(--wot-color-bg-light);
}

.loading-container,
.empty-container {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 60px 0;
}

.article-container {
  background-color: #fff;

  :deep(.dark) & {
    background-color: var(--wot-dark-background2);
  }
}

.article-header {
  padding: 20px 16px;

  .article-title {
    font-size: 22px;
    font-weight: 600;
    color: var(--wot-color-text);
    line-height: 1.4;
    margin-bottom: 16px;

    :deep(.dark) & {
      color: var(--wot-dark-color);
    }
  }

  .article-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;

    .meta-left {
      display: flex;
      align-items: center;
      gap: 12px;

      .author-avatar {
        width: 40px;
        height: 40px;
        border-radius: 50%;
      }

      .author-info {
        .author-name {
          font-size: 14px;
          color: var(--wot-color-text);
          margin-bottom: 4px;

          :deep(.dark) & {
            color: var(--wot-dark-color);
          }
        }

        .publish-time {
          font-size: 12px;
          color: var(--wot-color-text-placeholder);

          :deep(.dark) & {
            color: var(--wot-dark-color2);
          }
        }
      }
    }

    .meta-right {
      display: flex;
      gap: 12px;

      .meta-item {
        display: flex;
        align-items: center;
        gap: 4px;
        font-size: 12px;
        color: var(--wot-color-text-secondary);

        :deep(.dark) & {
          color: var(--wot-dark-color2);
        }
      }
    }
  }

  .article-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
}

.article-cover {
  width: 100%;
  overflow: hidden;

  .cover-image {
    width: 100%;
    display: block;
  }
}

.article-content {
  padding: 0px 16px 20px 16px;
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

  :deep(p) {
    margin: 12px 0;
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

.surround-section {
  padding: 20px 16px;
  border-top: 8px solid var(--wot-color-bg-light);

  :deep(.dark) & {
    border-top-color: var(--wot-dark-background);
  }

  .section-title {
    font-size: 18px;
    font-weight: 600;
    color: var(--wot-color-text);
    margin-bottom: 16px;

    :deep(.dark) & {
      color: var(--wot-dark-color);
    }
  }

  .surround-list {
    display: flex;
    flex-direction: column;
    gap: 16px;

    .surround-item {
      background-color: #fff;
      border-radius: 8px;
      overflow: hidden;
      border: 1px solid var(--wot-color-border-light);

      :deep(.dark) & {
        background-color: var(--wot-dark-background3);
        border-color: var(--wot-dark-background);
      }

      .surround-label {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 12px 16px;
        background-color: var(--wot-color-bg-light);
        font-size: 14px;
        color: var(--wot-color-text-secondary);
        font-weight: 500;

        :deep(.dark) & {
          background-color: var(--wot-dark-background2);
          color: var(--wot-dark-color2);
        }
      }

      .surround-content {
        display: flex;
        gap: 12px;
        padding: 12px;

        .surround-cover {
          width: 80px;
          height: 60px;
          border-radius: 6px;
          flex-shrink: 0;
        }

        .surround-info {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: space-between;

          .surround-title {
            font-size: 14px;
            color: var(--wot-color-text);
            line-height: 1.4;
            display: -webkit-box;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 2;
            overflow: hidden;

            :deep(.dark) & {
              color: var(--wot-dark-color);
            }
          }

          .surround-meta {
            font-size: 12px;
            color: var(--wot-color-text-placeholder);
            display: flex;
            gap: 6px;
            align-items: center;

            :deep(.dark) & {
              color: var(--wot-dark-color2);
            }
          }
        }
      }

      &:active {
        opacity: 0.8;
      }
    }
  }
}
</style>
