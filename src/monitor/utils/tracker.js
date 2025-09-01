let host = 'cn-hangzhou.log.aliyuncs.com'
let project = 'xx-monitoring'
let logstoreName = 'xx-monitoring-store'
let UserAgent = require('user-agent')
function getExtraData() {
    return {
        title: document.title,
        url: location.href,
        timestamp: Date.now(),
        UserAgent: UserAgent.parse(navigator.userAgent).name, // 获取的当前浏览器
        // 用户信息
    }
}
class SendTracker {
    constructor() {
        this.url = `http://${project}.${host}/logstores/${logstoreName}/track`, // 上报的地址
        this.xhr = new XMLHttpRequest
    }
    send(data = {}) {
        const entraDate = getExtraData()
        const log = { ...entraDate, ...data }
        for (let key in log) {
            if (typeof log[key] === 'number') {
                log[key] = `${log[key]}`
            }
        }
        console.log('log信息', log);
        const body = JSON.stringify({
            "__topic__": log.title,
            "__source__": log.UserAgent,
            "__logs__": [log],
            "__tags__": {}
        })
        this.xhr.open('POST', this.url, true)
        this.xhr.setRequestHeader('Content-Type', 'application/json')
        this.xhr.setRequestHeader('x-log-apiversion', '0.6.0') // 阿里云服务器版本号
        this.xhr.setRequestHeader('x-log-bodyrawsize', body.length) // 请求体大小
        this.xhr.onload = function() {
            // console.log(this.xhr);
        }
        this.xhr.onerror = function(err) {
            console.log(err);
        }
        this.xhr.send(body)
    }
}

export default new SendTracker()