import { defineStore } from 'pinia'

/**
 * 站点信息类型
 */
export interface SiteInfo {
  /** 站点名称 */
  site_name?: string
  /** 站点Logo */
  site_logo?: string
  /** 站点描述 */
  site_desc?: string
  /** 站点关键词 */
  site_keywords?: string
  /** 版权信息 */
  site_copyright?: string
  /** 备案号 */
  site_record_number?: string
  /** 联系电话 */
  contact?: string
  /** 其他自定义字段 */
  [key: string]: any
}

/**
 * 站点状态类型
 */
interface SiteState {
  siteInfo: SiteInfo | null
  loading: boolean
  error: Error | null
}

/**
 * 站点信息状态管理
 * 管理站点基本配置信息
 */
export const useSiteStore = defineStore('site', {
  state: (): SiteState => ({
    siteInfo: null,
    loading: false,
    error: null,
  }),

  getters: {
    /**
     * 判断站点信息是否已加载
     */
    isLoaded: state => state.siteInfo !== null,

    /**
     * 获取站点名称
     */
    siteName: state => state.siteInfo?.site_name || '',

    /**
     * 获取站点Logo
     */
    siteLogo: state => state.siteInfo?.site_logo || '',

    /**
     * 获取站点描述
     */
    siteDesc: state => state.siteInfo?.site_desc || '',

    /**
     * 是否有错误
     */
    hasError: state => state.error !== null,
  },

  actions: {
    /**
     * 设置站点信息
     * @param info 站点信息数据
     */
    setSiteInfo(info: SiteInfo | null) {
      this.siteInfo = info
    },

    /**
     * 获取站点信息
     * 从服务器获取站点信息
     */
    async fetchSiteInfo() {
      // 如果已加载，直接返回
      if (this.siteInfo) {
        return this.siteInfo
      }

      this.loading = true
      this.error = null
      try {
        const { siteInfoApi } = await import('@/api/index')
        const resp = await siteInfoApi()
        if (resp.code === 200) {
          this.siteInfo = resp.data
          return resp.data
        }
      }
      catch (err) {
        this.error = err as Error
        console.error('获取站点信息失败:', err)
        throw err
      }
      finally {
        this.loading = false
      }
    },

    /**
     * 强制刷新站点信息
     * 清除缓存并重新获取
     */
    async refreshSiteInfo() {
      this.siteInfo = null
      return this.fetchSiteInfo()
    },

    /**
     * 重置状态
     */
    reset() {
      this.$reset()
    },
  },
})
