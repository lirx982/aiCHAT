import getLastEvent from '../utils/getLastEvent.js';
import getSelector from '../utils/getSelector.js';
import SendTracker from '../utils/tracker.js';

export function injectJsError() {
    window.addEventListener('error', function (error) { // 错误事件对象
        console.log('error', error);
        
        let lastEvente = getLastEvent()
        let log
        // 资源加载异常捕获 js css img
        if (error.target && (error.target.src || error.target.href)) {
            log = {
                kind: 'stability', // 监控指标的大类
                type: error.type, // 小类型 这是一个报错
                errorType: 'resourceError', // js或者css资源加载报错
                filename: error.target.src || error.target.href, // 那个文件报错啦
                tagName: error.target.tagName, // 堆栈信息
                selector: lastEvente ? getSelector(lastEvente) : '', // 代表操作的最后一个操作的元素
            }
        } else {
            // 捕获js执行中的异常
            log = {
                kind: 'stability', // 监控指标的大类
                type: error.type, // 小类型 这是一个报错
                errorType: 'jsError', // js执行报错
                message: error.message, // 报错信息
                filename: error.filename, // 那个文件报错啦
                position: `${error.lineno}:${error.colno}`, // 报错位置
                stack: getLines(error.error.stack), // 堆栈信息
                selector: lastEvente ? getSelector(lastEvente) : '', // 代表操作的最后一个操作的元素
            }
        }
        SendTracker.send(log)
    }, true)

    window.addEventListener('unhandledrejection', function (error) { // 错误事件对象
        console.log(error);
        let lastEvente = getLastEvent()
        let reason = error.reason
        let message
        let filename
        let lineno
        let colno
        let stack
        if (typeof reason === 'string') {
            message = reason
        } else if (typeof reason === 'object') {
            // at http://localhost:9000/:21:38\n 
            if (reason.stack) {
                let matchReault = reason.stack.match(/at\s+(.+):(\d+):(\d+)/)
                filename = matchReault[1]
                lineno = matchReault[2]
                colno = matchReault[3]
            }
            message = reason.message
            stack = getLines(reason.stack)
        }
        let log = {
            kind: 'stability', // 监控指标的大类
            type: error.type, // 小类型 这是一个报错
            errorType: 'promiseError', // js执行报错
            url: this.location.pathname, // 访问那个路径 报错
            message, // 报错信息
            filename, // 那个文件报错啦
            position: `${lineno}:${colno}`, // 报错位置
            stack, // 堆栈信息
            selector: lastEvente ? getSelector(lastEvente) : '', // 代表操作的最后一个操作的元素
        }
        SendTracker.send(log)
    })

    function getLines(stack) {
        return stack.split('\n').slice(1).map(item => item.replace(/^\s+at\s+/g, '^')).join('')
    }
}
