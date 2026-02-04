import { defineStore } from 'pinia'

/**
 * 用户 Token 类型
 */
export interface UserToken {
  access_token: string
  expires_in?: number
  refresh_token?: string
  token_type?: string
}

/**
 * 用户信息类型
 */
export interface UserInfo {
  id: number | string
  username?: string
  nickname?: string
  avatar?: string
  email?: string
  phone?: string
  [key: string]: any
}

/**
 * 用户状态类型
 */
interface UserState {
  token: UserToken | null
  userInfo: UserInfo | null
}

/**
 * 用户状态管理
 * 管理用户登录状态、Token 和用户信息
 */
export const useUserStore = defineStore('user', {
  state: (): UserState => ({
    token: null,
    userInfo: null,
  }),

  getters: {
    /**
     * 判断用户是否已登录
     */
    isLoggedIn: state => !!state.token?.access_token,

    /**
     * 获取访问令牌
     */
    accessToken: state => state.token?.access_token || '',
  },

  actions: {
    /**
     * 设置用户 Token
     * @param token Token 数据
     */
    setToken(token: UserToken | null) {
      this.token = token
    },

    /**
     * 设置用户信息
     * @param userInfo 用户信息数据
     */
    setUserInfo(userInfo: UserInfo | null) {
      this.userInfo = userInfo
    },

    /**
     * 刷新用户信息
     * 从服务器获取最新的用户信息
     */
    async refreshUserInfo() {
      try {
        const { userInfoApi } = await import('@/api/user')
        const resp = await userInfoApi()
        if (resp.code === 200) {
          this.setUserInfo(resp.data)
          return resp.data
        }
      }
      catch (error) {
        console.error('刷新用户信息失败:', error)
        throw error
      }
    },

    /**
     * 清理缓存
     * 从服务器获取最新的用户信息
     */
    async clearCache() {
      try {
        const { clearCacheApi } = await import('@/api/user')
        const resp = await clearCacheApi()
        if (resp.code === 200) {
          await this.refreshUserInfo()
        }
      }
      catch (error) {
        console.error('清理缓存失败:', error)
        throw error
      }
    },

    /**
     * 清除 Token
     */
    clearToken() {
      this.token = null
    },

    /**
     * 清除用户信息
     */
    clearUserInfo() {
      this.userInfo = null
    },

    /**
     * 退出登录
     * 清除所有用户相关数据
     */
    logout() {
      this.clearToken()
      this.clearUserInfo()
    },
  },
})
