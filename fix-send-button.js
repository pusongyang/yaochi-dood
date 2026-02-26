// 修复发送按钮点击问题
console.log('开始修复发送按钮点击问题...');

// 查找发送按钮和输入框
const sendButton = document.querySelector('.ai-assistant-send');
const input = document.querySelector('input[type="text"]');

if (!sendButton || !input) {
    console.error('未找到发送按钮或输入框，无法修复');
    throw new Error('未找到必要元素');
}

console.log('找到发送按钮和输入框:', {
    sendButton,
    input
});

// 移除所有现有事件监听器
const newSendButton = sendButton.cloneNode(true);
sendButton.parentNode.replaceChild(newSendButton, sendButton);
console.log('已替换发送按钮，移除所有现有事件监听器');

// 添加新的事件监听器
newSendButton.addEventListener('click', async function(e) {
    console.log('发送按钮被点击（修复版）', e);
    
    const message = input.value.trim();
    if (!message) {
        console.log('消息为空，不发送');
        return;
    }
    
    // 禁用发送按钮，显示加载状态
    newSendButton.disabled = true;
    const originalHTML = newSendButton.innerHTML;
    newSendButton.innerHTML = `
        <svg class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
    `;
    
    try {
        // 添加用户消息到界面
        const messagesContainer = document.querySelector('.ai-assistant-messages');
        if (messagesContainer) {
            const messageElement = document.createElement('div');
            messageElement.className = 'ai-assistant-message user';
            const contentDiv = document.createElement('div');
            contentDiv.className = 'ai-assistant-message-content';
            contentDiv.textContent = message;
            messageElement.appendChild(contentDiv);
            messagesContainer.appendChild(messageElement);
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }
        
        // 清空输入框
        input.value = '';
        
        // 如果AI服务可用，调用它
        if (window.UKYO_aiService) {
            try {
                // 确保AI服务已初始化
                if (!window.UKYO_aiService.initialized) {
                    console.log('AI服务未初始化，尝试初始化...');
                    await window.UKYO_aiService.initialize();
                }
                
                // 获取对话历史
                let history = [];
                try {
                    const response = await chrome.runtime.sendMessage({ action: 'getConversationHistory' });
                    if (response && response.success) {
                        history = response.history || [];
                    }
                } catch (historyError) {
                    console.error('获取对话历史失败:', historyError);
                }
                
                // 调用AI服务
                console.log('调用AI服务处理消息:', message);
                const response = await window.UKYO_aiService.chat(message, history);
                
                // 添加AI响应到界面
                if (messagesContainer && response && response.text) {
                    const responseElement = document.createElement('div');
                    responseElement.className = 'ai-assistant-message assistant';
                    const contentDiv = document.createElement('div');
                    contentDiv.className = 'ai-assistant-message-content';
                    contentDiv.textContent = response.text;
                    responseElement.appendChild(contentDiv);
                    messagesContainer.appendChild(responseElement);
                    messagesContainer.scrollTop = messagesContainer.scrollHeight;
                    
                    // 更新对话历史
                    history.push({ role: 'user', content: message });
                    history.push({ role: 'assistant', content: response.text });
                    
                    // 限制历史记录长度
                    const maxHistoryLength = 20;
                    if (history.length > maxHistoryLength) {
                        history = history.slice(history.length - maxHistoryLength);
                    }
                    
                    // 保存对话历史
                    try {
                        await chrome.runtime.sendMessage({ 
                            action: 'updateConversationHistory', 
                            history 
                        });
                    } catch (saveError) {
                        console.error('保存对话历史失败:', saveError);
                    }
                }
            } catch (aiError) {
                console.error('AI服务调用失败:', aiError);
                
                // 添加错误消息
                if (messagesContainer) {
                    const errorElement = document.createElement('div');
                    errorElement.className = 'ai-assistant-message assistant error';
                    errorElement.innerHTML = `<div class="ai-assistant-message-content"><div class="error-message">错误: ${aiError.message}</div></div>`;
                    messagesContainer.appendChild(errorElement);
                    messagesContainer.scrollTop = messagesContainer.scrollHeight;
                }
            }
        } else {
            console.error('AI服务不可用');
            
            // 添加错误消息
            if (messagesContainer) {
                const errorElement = document.createElement('div');
                errorElement.className = 'ai-assistant-message assistant error';
                errorElement.innerHTML = `<div class="ai-assistant-message-content"><div class="error-message">错误: AI服务未初始化</div></div>`;
                messagesContainer.appendChild(errorElement);
                messagesContainer.scrollTop = messagesContainer.scrollHeight;
            }
        }
    } finally {
        // 恢复发送按钮状态
        newSendButton.disabled = false;
        newSendButton.innerHTML = originalHTML;
    }
});

// 添加回车键发送功能
input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        console.log('输入框回车键被按下');
        newSendButton.click();
    }
});

console.log('发送按钮修复完成');

// 创建一个通知元素
const notification = document.createElement('div');
notification.style.cssText = `
    position: fixed;
    top: 10px;
    right: 10px;
    background: rgba(0, 0, 0, 0.8);
    color: white;
    padding: 10px;
    border-radius: 5px;
    z-index: 999999;
    font-family: sans-serif;
`;
notification.textContent = '发送按钮已修复，现在可以正常使用了';

// 添加到页面
document.body.appendChild(notification);

// 3秒后移除通知
setTimeout(() => {
    notification.remove();
}, 3000); 