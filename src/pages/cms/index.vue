<script setup lang="ts">
import type { Article, Category } from '@/types/news'
import * as newsApi from '@/api/cms'
import { useSaiAdmin } from '@/composables/useSaiAdmin'

definePage({
  name: 'cms',
  layout: 'tabbar',
  style: {
    navigationBarTitleText: '新闻',
  },
})

const router = useRouter()
const { dateStrFormat } = useSaiAdmin()

// Banner 数据
const bannerList = ref([])
const pagingRef = ref<ZPagingRef>()

// 分类数据
const categoryList = ref<Category[]>([])
const activeCategory = ref('') // 当前选中的分类ID
const categoryId = ref<number | undefined>(undefined) // 当前选中的分类ID

// 文章列表数据
const articleList = ref<Article[]>([])

// 加载 Banner 数据
async function loadBanners() {
  const res = await newsApi.getBannerList()
  bannerList.value = res.data || []
}

// 加载分类数据
async function loadCategories() {
  const res = await newsApi.getCategoryList()
  categoryList.value = res.data || []
}

// 加载数据
async function queryList(pageNo: number, pageSize: number) {
  const resp = await newsApi.getArticleList({
    page: pageNo,
    limit: pageSize,
    category_id: categoryId.value,
    orderField: 'create_time',
    orderType: 'desc',
  })
  pagingRef.value?.complete(resp.data.data)
}

// 切换分类
function handleCategoryChange(event: any) {
  categoryId.value = categoryList.value.find((item, index) => index === event.index)?.id
  queryList(1, 10)
}

// 点击文章
function handleArticleClick(article: Article) {
  router.push({
    name: 'cms-detail-index',
    params: { id: String(article.id) },
  })
}

// 页面加载时初始化
onMounted(() => {
  loadBanners()
  loadCategories()
})
</script>

<template>
  <view class="min-h-screen bg-gray-100 dark:bg-[var(--wot-dark-background)]">
    <z-paging ref="pagingRef" v-model="articleList" :auto="false" :empty-view-center="false" @query="queryList">
      <template #top>
        <!-- Banner 轮播 -->
        <view v-if="bannerList.length > 0" class="banner-section">
          <wd-swiper :list="bannerList" autoplay :interval="5000" indicator-position="bottom-right">
            <template #default="{ item }">
              <view v-if="typeof item === 'object'" class="banner-item">
                <image :src="item?.image" mode="aspectFill" class="banner-image" />
                <view v-if="item?.title" class="banner-title">
                  {{ item?.title }}
                </view>
              </view>
            </template>
          </wd-swiper>
        </view>

        <!-- 分类标签 -->
        <view v-if="categoryList.length > 0" class="category-section">
          <wd-tabs v-model="activeCategory" custom-class="py-1" auto-line-width @change="handleCategoryChange">
            <wd-tab
              v-for="category in categoryList"
              :key="category.id"
              :name="category.category_name"
              :title="category.category_name"
            />
          </wd-tabs>
        </view>
      </template>

      <!-- 文章列表 -->
      <view class="article-section">
        <view v-if="articleList.length > 0" class="article-list">
          <view
            v-for="article in articleList"
            :key="article.id"
            class="article-item"
            @click="handleArticleClick(article)"
          >
            <image :src="article.image" mode="aspectFill" class="article-cover" />
            <view class="article-content">
              <view class="article-title">
                <wd-tag v-if="article.is_hot === 1" type="danger" size="small" plain>
                  热门
                </wd-tag>
                {{ article.title }}
              </view>
              <view class="article-summary">
                {{ article.describe }}
              </view>
              <view class="article-meta">
                <view class="meta-item">
                  <wd-icon name="user" size="14px" />
                  <text>{{ article.author }}</text>
                </view>
                <view class="meta-item">
                  <wd-icon name="time" size="14px" />
                  <text>{{ dateStrFormat(article.create_time) }}</text>
                </view>
                <view class="meta-item">
                  <wd-icon name="view" size="14px" />
                  <text>{{ article.views }}</text>
                </view>
              </view>
            </view>
          </view>
        </view>
      </view>
    </z-paging>
  </view>
</template>

<style lang="scss" scoped>
.banner-section {
  margin-bottom: 12px;

  .banner-item {
    position: relative;
    width: 100%;
    height: 200px;
    overflow: hidden;

    .banner-image {
      width: 100%;
      height: 100%;
    }

    .banner-title {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      padding: 12px 16px;
      background: linear-gradient(to top, rgba(0, 0, 0, 0.6), transparent);
      color: #fff;
      font-size: 16px;
      font-weight: 500;
    }
  }
}

.category-section {
  margin-bottom: 12px;
}

.article-section {
  flex: 1;
}

.article-list {
  .article-item {
    display: flex;
    gap: 12px;
    padding: 16px;
    background-color: #fff;
    margin-bottom: 12px;

    :deep(.dark) & {
      background-color: var(--wot-dark-background2);
    }

    .article-cover {
      width: 120px;
      height: 90px;
      border-radius: 8px;
      flex-shrink: 0;
    }

    .article-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: space-between;

      .article-title {
        font-size: 16px;
        font-weight: 500;
        color: var(--wot-color-text);
        line-height: 1.4;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
        overflow: hidden;
        margin-bottom: 8px;

        :deep(.dark) & {
          color: var(--wot-dark-color);
        }
      }

      .article-summary {
        font-size: 14px;
        color: var(--wot-color-text-secondary);
        line-height: 1.4;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
        overflow: hidden;
        margin-bottom: 8px;

        :deep(.dark) & {
          color: var(--wot-dark-color2);
        }
      }

      .article-meta {
        display: flex;
        gap: 16px;
        font-size: 12px;
        color: var(--wot-color-text-placeholder);

        :deep(.dark) & {
          color: var(--wot-dark-color2);
        }

        .meta-item {
          display: flex;
          align-items: center;
          gap: 4px;
        }
      }
    }
  }
}
</style>
