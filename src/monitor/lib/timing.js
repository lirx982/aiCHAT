import tracker from '../utils/tracker';
import onLoad from '../utils/onLoad';
export function timing() {
    let FMP, LCP
    new PerformanceObserver((entryList, observer) => {
        let perfEntries = entryList.getEntries()
        FMP = perfEntries
        observer.disconnect() // 不在观察了
    }).observe({ entryTypes: ['element'] }) // 观察页面中的有意义的元素

    new PerformanceObserver((entryList, observer) => {
        let perfEntries = entryList.getEntries()
        LCP = perfEntries
        observer.disconnect() // 不在观察了
    }).observe({ entryTypes: ['largest-contentful-paint'] }) // 观察页面中的有意义的元素

    onLoad(function () {
        setTimeout(() => {
            // 获取 PerformanceNavigationTiming 对象
            const [navigationTiming] = performance.getEntriesByType('navigation');
            tracker.send({
                kind: 'experience', // 用户体验指标
                type: 'timing', // 统计每个阶段的时间
                connectTime: navigationTiming.connectEnd - navigationTiming.connectStart, // TCP Connection Time
                ttfbTime:  navigationTiming.responseStart - navigationTiming.requestStart,
                redponseTime: navigationTiming.responseEnd - navigationTiming.responseStart, // 响应的读取时间
                pareseDOMTime: navigationTiming.domInteractive - navigationTiming.responseEnd, // DOM解析的时间
                domContentLoadedTime: navigationTiming.domContentLoadedEventEnd - navigationTiming.startTime, // dom内容加载时间
                timeToInteractive: navigationTiming.domInteractive - navigationTiming.fetchStart, // 首次可交互时间
                loadTime: navigationTiming.loadEventStart - navigationTiming.fetchStart, // 完整的加载时间
            })

            
        }, 3000)
    })
}