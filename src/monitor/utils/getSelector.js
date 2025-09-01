// 拼接目标元素的元素层级关系
export default function (event) {
    const clickedElement = event.target;
    let currentElement = clickedElement;
    const parents = [];
 
    // 遍历所有祖先元素
    while (currentElement !== document) {
        parents.push(currentElement);
        currentElement = currentElement.parentNode;
    }
    
    // 输出所有祖先元素，包括目标元素
    return parents.reverse().map((item) => {
        
        if (item.id) {
            return `${item.localName}#${item.id}`
        } else if (item.classList.length > 0) {
            return `${item.localName}.${Array.from(item.classList).join('')}`
        } else {
            return item.localName
        }
    }).join(' ')
}