import type { PageParams } from './globals'
import { useSaiAdmin } from '@/composables/useSaiAdmin'

/** 基本信息 */
export function userInfoApi() {
  return useSaiAdmin().request('/user/user/userInfo', 'get', {}, false, true)
}

/** 清理缓存 */
export function clearCacheApi() {
  return useSaiAdmin().request('/user/user/clearCache', 'get', {}, false, true)
}

/** 修改资料 */
export function updateProfileApi(params: Record<string, any> = {}) {
  return useSaiAdmin().request('/user/user/updateProfile', 'post', params)
}

/** 日志详情 */
export function logsDetailApi(params: PageParams = { page: 1, limit: 10 }) {
  return useSaiAdmin().request('/user/user/logsDetail', 'get', params)
}

/** 积分日志 */
export function getPointsLogs(params: PageParams = { page: 1, limit: 10 }) {
  return useSaiAdmin().request('/user/user/pointsDetail', 'get', params)
}

/** 获取当前积分 */
export function getIntegral() {
  return useSaiAdmin().request('/user/user/getIntegral', 'get', {}, false, true)
}
