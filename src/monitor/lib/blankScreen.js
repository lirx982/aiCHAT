import tracker from "../utils/tracker"
import onLoad from '../utils/onLoad';
export function blankScreen() {
    let wrapperElements = ['html', 'body', '#container', '.content']
    let emptyPoints = 0
    function getSelector(element) {
        
        if (element?.id) {
            return `#${element.id}`
        } else if (element?.className) {
            return `.${element.className.split(' ').filter(item => !!item).join(".")}`
        } else {
            
            return element?.nodeName.toLowerCase()
        }
    }
    function isErapper(element) {
        let selector = getSelector(element)
        if (wrapperElements.indexOf(selector) != -1) {
            emptyPoints++
        }
    }
    onLoad(function () {
        for (let i = 0; i < 9; i++) {
            let xElements = document.elementsFromPoint(
                window.innerWidth * i / 10, window.innerHeight / 2
            )
            let yElements = document.elementsFromPoint(
                window.innerWidth / 2, window.innerHeight * i / 10
            )
            if (i !== 5) {
                isErapper(yElements[0])
            }
            isErapper(xElements[0])
        }
        
        if (emptyPoints >= 17) {
            console.log('检查后为白屏');
            let conterElements = document.elementFromPoint(
                window.innerWidth / 2, window.innerHeight / 2
            )
            tracker.send({
                kind: 'stability',
                type: 'blank',
                emptyPoints, // 空白元素的数量点
                screen: `${window.screen.width}X${window.screen.height}`,
                viewPoint: `${window.innerWidth}X${window.innerHeight}`,
                selector: getSelector(conterElements[0])
            })
        }
    })
}