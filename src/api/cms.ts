import { useSaiAdmin } from '@/composables/useSaiAdmin'

/**
 * 获取 Banner 列表
 */
export function getBannerList() {
  return useSaiAdmin().request('/cms/article/banner', 'get')
}

/**
 * 获取分类列表
 */
export function getCategoryList() {
  return useSaiAdmin().request('/cms/article/category', 'get')
}

/**
 * 获取文章列表
 * @param params 查询参数
 */
export function getArticleList(params?: Record<string, any>) {
  return useSaiAdmin().request('/cms/article/articles', 'get', params)
}

/**
 * 获取文章详情
 * @param id 文章ID
 */
export function getArticleDetail(id: number) {
  return useSaiAdmin().request(`/cms/article/article?id=${id}`, 'get')
}

/**
 * 获取热门文章列表
 */
export function getHotArticles() {
  return useSaiAdmin().request('/cms/article/hotArticles', 'get')
}

/**
 * 获取上下篇文章
 * @param id 文章ID
 */
export function getSurround(id: number) {
  return useSaiAdmin().request(`/cms/article/articleAround?id=${id}`, 'get')
}
