// 注入修复脚本
(function() {
    console.log('开始注入修复脚本...');
    
    // 读取修复脚本内容
    fetch(chrome.runtime.getURL('fix-send-button.js'))
        .then(response => response.text())
        .then(scriptContent => {
            // 创建脚本元素
            const scriptElement = document.createElement('script');
            scriptElement.textContent = scriptContent;
            
            // 添加到页面
            document.head.appendChild(scriptElement);
            console.log('修复脚本已注入');
            
            // 创建一个通知元素
            const notification = document.createElement('div');
            notification.style.cssText = `
                position: fixed;
                top: 10px;
                left: 10px;
                background: rgba(0, 0, 0, 0.8);
                color: white;
                padding: 10px;
                border-radius: 5px;
                z-index: 999999;
                font-family: sans-serif;
            `;
            notification.textContent = '修复脚本已注入，请尝试使用发送按钮';
            
            // 添加到页面
            document.body.appendChild(notification);
            
            // 3秒后移除通知
            setTimeout(() => {
                notification.remove();
            }, 3000);
        })
        .catch(error => {
            console.error('注入修复脚本失败:', error);
            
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
            errorNotification.textContent = `注入修复脚本失败: ${error.message}`;
            
            // 添加到页面
            document.body.appendChild(errorNotification);
            
            // 5秒后移除通知
            setTimeout(() => {
                errorNotification.remove();
            }, 5000);
        });
})(); 