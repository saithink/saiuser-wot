import { useGlobalLoading } from '@/composables/useGlobalLoading'
import { useGlobalToast } from '@/composables/useGlobalToast'
import { useUserStore } from '@/store/userStore'

const toast = useGlobalToast()
const loading = useGlobalLoading()
const env = import.meta.env

/**
 * SaiAdmin 工具函数集合
 * 提供网络请求、文件上传、日期格式化、权限判断等功能
 */
export function useSaiAdmin(prefix: string = '') {
  const apiPrefix = prefix || '/app/saiuser/api'
  const userStore = useUserStore()

  /**
   * 获取接口基础地址
   */
  const getInterfaceUrl = (): string => {
    return env.VITE_APP_OPEN_PROXY === 'true'
      ? env.VITE_API_BASE_URL + apiPrefix
      : env.VITE_PROXY_TARGET + apiPrefix
  }

  /**
   * 网络请求
   * @param url 请求地址
   * @param method 请求方式
   * @param data 请求数据
   * @param showLoadingTip 是否显示加载提示
   * @param hideError 是否隐藏错误提示
   */
  const request = async <T = any>(
    url: string,
    method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'get' | 'post' | 'put' | 'delete' = 'GET',
    data?: any,
    showLoadingTip: boolean = false,
    hideError: boolean = false,
  ): Promise<T> => {
    let isLoading = false

    if (showLoadingTip) {
      isLoading = true
      loading.loading('加载中...')
    }

    const headers: Record<string, string> = {
      'content-type': 'application/json',
    }

    // 添加认证 token
    if (userStore.isLoggedIn) {
      headers.Authorization = `Bearer ${userStore.accessToken}`
    }

    return new Promise((resolve, reject) => {
      uni.request({
        url: getInterfaceUrl() + url,
        data,
        header: headers,
        method: method.toUpperCase() as any,
        dataType: 'json',
        success: (res: any) => {
          if (isLoading && showLoadingTip) {
            loading.close()
          }

          // 服务器错误
          if (res.statusCode === 500) {
            reject(res)
            return
          }

          // 业务错误
          if (!hideError && (res.data.code === 400 || res.data.code === 500)) {
            toast.error(res.data.msg || res.data.message)
          }

          // 未授权，跳转登录页
          if (res.data.code === 401) {
            const loginPage = env.VITE_LOGIN_PAGE || '/subPages/member/login/index'
            uni.reLaunch({
              url: loginPage,
            })
            reject(res)
            return
          }

          resolve(res.data)
        },
        fail: (res) => {
          if (isLoading && showLoadingTip) {
            loading.close()
          }
          toast.error('网络不给力，请稍后再试~')
          reject(res)
        },
      })
    })
  }

  /**
   * 上传文件
   * @param type 上传类型 'image' | 'file'
   * @param filePath 文件路径
   */
  const uploadFile = async (
    type: 'image' | 'file',
    filePath: string,
  ): Promise<string> => {
    if (!filePath) {
      return ''
    }

    if (!['image', 'file'].includes(type)) {
      toast.error('上传类型错误')
      throw new Error('Invalid upload type')
    }

    loading.loading('上传中...')

    const headers: Record<string, string> = {}

    // 添加认证 token
    if (userStore.isLoggedIn) {
      headers.Authorization = `Bearer ${userStore.accessToken}`
    }

    return new Promise((resolve, reject) => {
      uni.uploadFile({
        url: `${getInterfaceUrl()}/user/user/${type === 'image' ? 'uploadImage' : 'uploadFile'}`,
        filePath,
        name: type,
        header: headers,
        success(res) {
          loading.close()
          const data = JSON.parse(res.data)
          if (data.code === 200) {
            resolve(data.data.url)
          }
          else {
            toast.error(data.message)
            reject(new Error(data.message))
          }
        },
        fail(res) {
          loading.close()
          toast.error('出现错误，上传失败')
          reject(res)
        },
      })
    })
  }

  /**
   * 登录后跳转
   * @param url 跳转地址
   */
  const authHref = (url: string) => {
    const loginPage = env.VITE_LOGIN_PAGE || '/subPages/member/login/index'

    if (!userStore.isLoggedIn) {
      toast.error('请先登录')
      setTimeout(() => {
        uni.reLaunch({
          url: loginPage,
        })
      }, 500)
      return
    }
    uni.navigateTo({
      url,
    })
  }

  /**
   * 日期格式化
   * @param date 日期（时间戳或日期对象）
   * @param format 格式字符串
   * @param defaultValue 默认值
   */
  const dateFormat = (
    date: number | Date | string,
    format: string = 'yyyy-MM-dd hh:mm:ss',
    defaultValue: string = '-',
  ): string => {
    let timestamp: number

    if (!date) {
      timestamp = Number(new Date())
    }
    else if (typeof date === 'string') {
      timestamp = new Date(date).getTime()
    }
    else if (typeof date === 'number') {
      // 如果是秒级时间戳，转换为毫秒
      timestamp = date.toString().length === 10 ? date * 1000 : date
    }
    else {
      timestamp = date.getTime()
    }

    const dateObj = new Date(timestamp)

    if (dateObj.valueOf() < 1) {
      return defaultValue
    }

    const formatMap: Record<string, number> = {
      'M+': dateObj.getMonth() + 1, // 月份
      'd+': dateObj.getDate(), // 日
      'h+': dateObj.getHours(), // 小时
      'm+': dateObj.getMinutes(), // 分
      's+': dateObj.getSeconds(), // 秒
      'q+': Math.floor((dateObj.getMonth() + 3) / 3), // 季度
      'S': dateObj.getMilliseconds(), // 毫秒
    }

    let result = format

    // 替换年份
    result = result.replace(/(y+)/g, (match) => {
      const year = String(dateObj.getFullYear())
      return match.length === 4 ? year : year.slice(-match.length)
    })

    // 替换其他格式
    for (const k in formatMap) {
      const pattern = new RegExp(`(${k})`, 'g')
      result = result.replace(pattern, (match) => {
        const value = String(formatMap[k])
        return match.length === 1 ? value : value.padStart(2, '0')
      })
    }

    return result
  }

  /**
   * 日期字符串格式化
   * @param dateStr 日期字符串
   * @param format 格式类型
   * @param defaultValue 默认值
   */
  const dateStrFormat = (
    dateStr: string,
    format: 'day' | 'time' = 'day',
    defaultValue: string = '-',
  ): string => {
    if (!dateStr) {
      return defaultValue
    }

    if (format === 'day') {
      return dateStr.slice(0, 10)
    }

    if (format === 'time') {
      return dateStr.slice(0, 16)
    }

    return defaultValue
  }

  /**
   * 获取字典数据
   * @param code 字典编码
   */
  const getDictData = async (code: string): Promise<any[]> => {
    try {
      const resp = await request('/app/saiuser/index/dictData', 'get', { code })
      if (resp.code === 200) {
        return resp.data
      }
      return []
    }
    catch (error) {
      console.error('获取字典数据失败:', error)
      return []
    }
  }

  /**
   * 获取字典数据标签
   * @param dictData 字典数据数组
   * @param value 字典值
   */
  const getDictLabel = (dictData: any[], value: any): string => {
    const item = dictData.find(item => item.value === value)
    return item?.label || ''
  }

  return {
    // 工具方法
    getInterfaceUrl,

    // 网络请求
    request,
    uploadFile,
    authHref,

    // 日期处理
    dateFormat,
    dateStrFormat,

    // 字典数据
    getDictData,
    getDictLabel,
  }
}
