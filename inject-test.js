// 注入测试脚本
(function() {
    console.log('开始注入测试脚本...');
    
    // 读取测试脚本内容
    fetch(chrome.runtime.getURL('test-fixes.js'))
        .then(response => response.text())
        .then(scriptContent => {
            // 创建脚本元素
            const scriptElement = document.createElement('script');
            scriptElement.textContent = scriptContent;
            
            // 添加到页面
            document.head.appendChild(scriptElement);
            console.log('测试脚本已注入');
            
            // 创建一个通知元素
            const notification = document.createElement('div');
            notification.style.cssText = `
                position: fixed;
                top: 10px;
                left: 10px;
                background: rgba(0, 0, 255, 0.8);
                color: white;
                padding: 10px;
                border-radius: 5px;
                z-index: 999999;
                font-family: sans-serif;
            `;
            notification.textContent = '测试脚本已注入，测试结果将显示在控制台和右上角';
            
            // 添加到页面
            document.body.appendChild(notification);
            
            // 3秒后移除通知
            setTimeout(() => {
                notification.remove();
            }, 3000);
        })
        .catch(error => {
            console.error('注入测试脚本失败:', error);
            
            // 创建一个错误通知元素
            const errorNotification = document.createElement('div');
            errorNotification.style.cssText = `
                position: fixed;
                top: 10px;
                left: 10px;
                background: rgba(255, 0, 0, 0.8);
                color: white;
                padding: 10px;
                border-radius: 5px;
                z-index: 999999;
                font-family: sans-serif;
            `;
            errorNotification.textContent = `注入测试脚本失败: ${error.message}`;
            
            // 添加到页面
            document.body.appendChild(errorNotification);
            
            // 5秒后移除通知
            setTimeout(() => {
                errorNotification.remove();
            }, 5000);
        });
})(); 