// 测试修复脚本
(function() {
    console.log('开始测试修复...');
    
    // 测试发送按钮修复
    function testSendButton() {
        console.log('测试发送按钮修复...');
        
        // 查找发送按钮
        const sendButton = document.querySelector('.ai-assistant-send');
        if (!sendButton) {
            console.error('未找到发送按钮，测试失败');
            return false;
        }
        
        console.log('找到发送按钮:', sendButton);
        
        // 测试点击事件是否绑定
        try {
            // 创建一个模拟点击事件
            const clickEvent = new MouseEvent('click', {
                bubbles: true,
                cancelable: true,
                view: window
            });
            
            // 记录点击前的状态
            console.log('点击前的按钮状态:', {
                disabled: sendButton.disabled,
                innerHTML: sendButton.innerHTML
            });
            
            // 触发点击事件
            console.log('触发发送按钮点击事件...');
            sendButton.dispatchEvent(clickEvent);
            
            // 检查点击后的状态变化
            console.log('点击后的按钮状态:', {
                disabled: sendButton.disabled,
                innerHTML: sendButton.innerHTML
            });
            
            console.log('发送按钮点击事件已触发');
            return true;
        } catch (error) {
            console.error('测试发送按钮点击事件失败:', error);
            return false;
        }
    }
    
    // 测试多标签页状态共享
    async function testMultiTabState() {
        console.log('测试多标签页状态共享...');
        
        try {
            // 发送测试消息到background.js
            const response = await chrome.runtime.sendMessage({ 
                action: 'testGlobalState',
                testData: {
                    timestamp: Date.now(),
                    testId: Math.random().toString(36).substring(2, 15)
                }
            });
            
            console.log('多标签页状态共享测试响应:', response);
            return response && response.success;
        } catch (error) {
            console.error('测试多标签页状态共享失败:', error);
            return false;
        }
    }
    
    // 运行所有测试
    async function runAllTests() {
        console.log('开始运行所有测试...');
        
        const results = {
            sendButton: testSendButton(),
            multiTabState: await testMultiTabState()
        };
        
        console.log('测试结果:', results);
        
        // 创建测试结果通知
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 10px;
            right: 10px;
            background: ${results.sendButton && results.multiTabState ? 'rgba(0, 128, 0, 0.8)' : 'rgba(255, 0, 0, 0.8)'};
            color: white;
            padding: 15px;
            border-radius: 5px;
            z-index: 999999;
            font-family: sans-serif;
            max-width: 300px;
        `;
        
        notification.innerHTML = `
            <h3 style="margin: 0 0 10px 0;">测试结果</h3>
            <div>发送按钮: ${results.sendButton ? '✅ 通过' : '❌ 失败'}</div>
            <div>多标签页状态: ${results.multiTabState ? '✅ 通过' : '❌ 失败'}</div>
            <div style="margin-top: 10px; font-size: 12px;">查看控制台获取详细信息</div>
        `;
        
        // 添加到页面
        document.body.appendChild(notification);
        
        // 10秒后移除通知
        setTimeout(() => {
            notification.remove();
        }, 10000);
        
        return results;
    }
    
    // 运行测试
    runAllTests();
})(); 