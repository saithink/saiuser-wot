// 分页响应类型
export interface ApiPage<T> {
  current_page: number
  data: T[]
  per_page: number
  total: number
}

// 统一API响应类型
export interface ApiResponse<T = unknown> {
  code?: number
  data?: T
  message?: string
  // 兼容多种返回格式
  list?: T
}

// 基础记录类型
export interface BaseRecord {
  id?: string | number
  create_time?: string
  update_time?: string
  [key: string]: unknown
}

// 分页请求参数
export interface PageParams {
  page?: number
  limit?: number
  [key?: string]: unknown
}
