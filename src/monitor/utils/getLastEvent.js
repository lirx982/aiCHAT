let lastEvente;
// click：当鼠标单击时触发 
// touchstart：当手指触摸屏幕时触发。
// mousedown: 当鼠标按下时触发
// keydown：当按下键盘上的任何键时触发
// mouseover：当鼠标指针位于元素上方时触发。
['click', 'touchstart', 'mousedown', 'keydown', 'mouseover'].forEach(evnetType => {
    window.addEventListener(evnetType, (event) => {
        lastEvente = event
    },{
        capture: true, // 捕获阶段
        passive: true, // 默认不阻止默认事件
    })
})
export default function() {
    return lastEvente
}