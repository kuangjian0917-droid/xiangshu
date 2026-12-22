// 只有原站可发起收款、授权和管理请求。更换域名时须同步核对 Worker 的 ORIGIN。
export const previewOnly = location.origin !== 'https://haitangai.localhost.cc'
export const apiURL = 'https://haitang-xiangshu.kuangjian0917.workers.dev/api/'
