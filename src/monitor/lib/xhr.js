import tracker from '../utils/tracker';
export function injectXHR() {
    let XMLHttpRequest = window.XMLHttpRequest
    let oldOpen = XMLHttpRequest.prototype.open
    XMLHttpRequest.prototype.open = function (method, url, asyunc) {
        // 上报请求不做拦截
        if (!url.match(/logstores/)) {
            this.logData = { method, url, asyunc }
        }
        return oldOpen.apply(this, arguments)
    }
    let oldSend = XMLHttpRequest.prototype.send
    let startTime
    XMLHttpRequest.prototype.send = function (body) {
        if (this.logData) {
            startTime = Date.now() // 发送之前记录开始的时间
            let handler = (type) => (event) => {
                console.log(event);
                
                let durstion = Date.now() - startTime
                let status = this.status // 200 500
                let statusText = this.statusText // ok server Error
                tracker.send({
                    kind: 'stability',
                    type: 'xhr',
                    eventType: type, //load error abort
                    pathname: this.logData.url, // 请求路径
                    status: status + '-' + statusText, // 状态码
                    durstion, // 持续时间
                    response: this.response ? JSON.stringify(this.response) : '', // 响应体
                    parame: body || ''
                })
            }
            this.addEventListener('load', handler('load'), false)
            this.addEventListener('error', handler('error'), false)
            this.addEventListener('abort', handler('abort'), false)
        }
        return oldSend.apply(this, arguments)
    }
}