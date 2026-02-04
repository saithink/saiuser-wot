/*
 * @Author: AI Assistant
 * @Date: 2026-01-29
 * @Description: 新闻模块类型定义
 */

/**
 * Banner 数据类型
 */
export interface Banner {
  /** Banner ID */
  id: number
  /** Banner 标题 */
  title: string
  /** Banner 图片地址 */
  image: string
  /** 跳转链接（可选） */
  url?: string
  /** 是否跳转 */
  is_href: number
  /** 其他参数 */
  [key: string]: any
}

/**
 * 文章分类类型
 */
export interface Category {
  /** 分类ID */
  id: number
  /** 分类名称 */
  category_name: string
  /** 分类描述 */
  describe?: string
  /** 分类图片 */
  image?: string
  /** 其他参数 */
  [key: string]: any
}

/**
 * 文章列表项类型
 */
export interface Article {
  /** 文章ID */
  id: number
  /** 文章标题 */
  title: string
  /** 文章摘要 */
  describe: string
  /** 封面图 */
  image: string
  /** 分类ID */
  category_id: number
  /** 分类名称 */
  category_name: string
  /** 作者 */
  author: string
  /** 浏览量 */
  views: number
  /** 创建时间 */
  create_time: string
  /** 其他参数 */
  [key: string]: any
}

/**
 * 文章详情类型
 */
export interface ArticleDetail extends Article {
  /** 文章内容（富文本HTML） */
  content: string
  /** 标签列表 */
  tags: string[]
  /** 相关文章推荐 */
  relatedArticles?: Article[]
}

/**
 * 文章列表查询参数
 */
export interface ArticleListParams {
  /** 当前页码 */
  page?: number
  /** 每页数量 */
  pageSize?: number
  /** 排序字段：publishTime-发布时间, viewCount-浏览量 */
  orderBy?: 'publishTime' | 'viewCount'
  /** 排序方式：asc-升序, desc-降序 */
  orderType?: 'asc' | 'desc'
  /** 其它参数 */
  [key: string]: any
}

/**
 * 分页响应数据类型
 */
export interface PageResponse<T> {
  /** 数据列表 */
  data: T[]
  /** 总记录数 */
  total: number
  /** 当前页码 */
  page: number
  /** 每页数量 */
  pageSize: number
  /** 是否还有更多数据 */
  hasMore: boolean
}
