import { useSaiAdmin } from '@/composables/useSaiAdmin'

/** 站点信息 */
export function siteInfoApi() {
  return useSaiAdmin().request('/common/index/siteInfo', 'get')
}

/** 字典信息 */
export function dictDataApi(params = {}) {
  return useSaiAdmin().request('/common/index/dictData', 'get', params)
}

/** 协议 */
export function protocolApi(type: string | number) {
  return useSaiAdmin().request(`/common/index/protocol?type=${type}`, 'get')
}

/** 验证码 */
export function captchaApi(params = {}) {
  return useSaiAdmin().request('/common/index/captcha', 'get', params)
}

/** 登录 */
export function loginApi(params = {}) {
  return useSaiAdmin().request('/common/index/accountLogin', 'post', params)
}

/** 发送短信验证码 */
export function sendCodeApi(params = {}) {
  return useSaiAdmin().request('/common/index/sendCode', 'post', params)
}

/** 手机号登录 */
export function phoneLoginApi(params = {}) {
  return useSaiAdmin().request('/common/index/phoneLogin', 'post', params)
}

/** 小程序登录 */
export function mnpLoginApi(params = {}) {
  return useSaiAdmin().request('/common/index/mnpLogin', 'post', params)
}

/** 微信公众号-构造OAuth 链接 */
export function wechatOauthApi(params = {}) {
  return useSaiAdmin().request('/common/index/wechatOauth', 'post', params)
}

/** 微信公众号-登录 */
export function wechatLoginApi(params = {}) {
  return useSaiAdmin().request('/common/index/wechatLogin', 'post', params)
}

/** 企业微信-构造OAuth 链接 */
export function workOauthApi(params = {}) {
  return useSaiAdmin().request('/common/index/workOauth', 'post', params)
}

/** 企业微信-登录 */
export function workLoginApi(params = {}) {
  return useSaiAdmin().request('/common/index/workLogin', 'post', params)
}

/** 钉钉-获取CorpId */
export function dingtalkCropIdApi(params = {}) {
  return useSaiAdmin().request('/common/index/dingtalkCropId', 'post', params)
}

/** 钉钉-登录 */
export function dingtalkLoginApi(params = {}) {
  return useSaiAdmin().request('/common/index/dingtalkLogin', 'post', params)
}
