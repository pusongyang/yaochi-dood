// 侧边栏组件测试脚本
console.log('开始执行侧边栏测试...');

// 测试DOM元素选择器
function testDOMSelectors() {
    console.log('测试DOM元素选择器...');
    
    const selectors = {
        sidebar: '#ai-assistant-sidebar',
        toggle: '#ai-assistant-toggle',
        sendButton: '.ai-assistant-send',
        input: 'input[type="text"]',
        messagesContainer: '.ai-assistant-messages',
        settingsButton: '.ai-assistant-settings',
        closeButton: '.ai-assistant-close'
    };
    
    const results = {};
    let allFound = true;
    
    for (const [name, selector] of Object.entries(selectors)) {
        const element = document.querySelector(selector);
        results[name] = {
            found: !!element,
            element: element
        };
        
        if (!element) {
            allFound = false;
            console.error(`未找到元素: ${name} (${selector})`);
        } else {
            console.log(`找到元素: ${name}`, element);
        }
    }
    
    return {
        success: allFound,
        results: results
    };
}

// 测试事件绑定
function testEventBinding() {
    console.log('测试事件绑定...');
    
    const sendButton = document.querySelector('.ai-assistant-send');
    if (!sendButton) {
        console.error('未找到发送按钮，无法测试事件绑定');
        return { success: false, error: '未找到发送按钮' };
    }
    
    // 创建一个模拟的点击事件监听器
    let clickHandled = false;
    const originalAddEventListener = sendButton.addEventListener;
    
    sendButton.addEventListener = function(type, handler, options) {
        console.log(`添加事件监听器: ${type}`);
        if (type === 'click') {
            clickHandled = true;
        }
        return originalAddEventListener.call(this, type, handler, options);
    };
    
    // 触发一次初始化
    if (typeof initializeEvents === 'function') {
        const sidebar = document.querySelector('#ai-assistant-sidebar');
        const toggle = document.querySelector('#ai-assistant-toggle');
        initializeEvents(sidebar, toggle);
    } else {
        console.warn('initializeEvents函数不可用，跳过事件绑定测试');
    }
    
    // 恢复原始方法
    sendButton.addEventListener = originalAddEventListener;
    
    return {
        success: clickHandled,
        clickHandled: clickHandled
    };
}

// 测试发送按钮点击
function testSendButtonClick() {
    console.log('测试发送按钮点击...');
    
    const sendButton = document.querySelector('.ai-assistant-send');
    const input = document.querySelector('input[type="text"]');
    
    if (!sendButton || !input) {
        console.error('未找到发送按钮或输入框，无法测试点击');
        return { success: false, error: '未找到必要元素' };
    }
    
    // 设置测试消息
    input.value = '测试消息 ' + Date.now();
    
    // 记录原始状态
    const originalDisabled = sendButton.disabled;
    const originalInnerHTML = sendButton.innerHTML;
    const messagesContainer = document.querySelector('.ai-assistant-messages');
    const originalChildCount = messagesContainer ? messagesContainer.childElementCount : 0;
    
    console.log('点击前状态:', {
        inputValue: input.value,
        buttonDisabled: originalDisabled,
        messagesCount: originalChildCount
    });
    
    // 模拟点击
    console.log('模拟点击发送按钮...');
    sendButton.click();
    
    // 检查点击后的状态变化
    setTimeout(() => {
        const newChildCount = messagesContainer ? messagesContainer.childElementCount : 0;
        const stateChanged = sendButton.disabled !== originalDisabled || 
                            sendButton.innerHTML !== originalInnerHTML ||
                            newChildCount !== originalChildCount;
        
        console.log('点击后状态:', {
            buttonDisabled: sendButton.disabled,
            stateChanged: stateChanged,
            messagesCount: newChildCount,
            messagesAdded: newChildCount - originalChildCount
        });
        
        return {
            success: stateChanged,
            stateChanged: stateChanged,
            messagesAdded: newChildCount - originalChildCount
        };
    }, 500);
}

// 测试AI服务初始化
function testAIServiceInitialization() {
    console.log('测试AI服务初始化...');
    
    if (!window.UKYO_aiService) {
        console.error('AI服务未初始化');
        return { success: false, error: 'AI服务未初始化' };
    }
    
    console.log('AI服务状态:', {
        exists: !!window.UKYO_aiService,
        initialized: window.UKYO_aiService.initialized,
        settings: window.UKYO_aiService.settings
    });
    
    return {
        success: !!window.UKYO_aiService,
        initialized: window.UKYO_aiService.initialized,
        hasSettings: !!window.UKYO_aiService.settings
    };
}

// 测试消息处理流程
async function testMessageProcessing() {
    console.log('测试消息处理流程...');
    
    if (!window.UKYO_aiService) {
        console.error('AI服务未初始化，无法测试消息处理');
        return { success: false, error: 'AI服务未初始化' };
    }
    
    try {
        // 测试消息
        const testMessage = '测试消息 ' + Date.now();
        
        // 直接调用chat方法
        console.log('直接调用AI服务的chat方法...');
        const response = await window.UKYO_aiService.chat(testMessage, []);
        
        console.log('AI服务响应:', response);
        
        return {
            success: !!response && !!response.text,
            response: response
        };
    } catch (error) {
        console.error('消息处理测试失败:', error);
        return {
            success: false,
            error: error.message
        };
    }
}

// 测试发送消息函数
async function testSendMessageFunction() {
    console.log('测试sendMessage函数...');
    
    // 查找sendMessage函数
    if (typeof sendMessage !== 'function' && typeof window.sendMessage !== 'function') {
        // 尝试从侧边栏脚本中提取sendMessage函数
        console.error('sendMessage函数不可用，尝试从DOM中提取');
        
        // 创建一个临时函数来模拟sendMessage
        window.testSendMessage = async function() {
            const input = document.querySelector('input[type="text"]');
            const sendButton = document.querySelector('.ai-assistant-send');
            const messagesContainer = document.querySelector('.ai-assistant-messages');
            
            if (!input || !sendButton || !messagesContainer) {
                console.error('未找到必要元素，无法测试sendMessage');
                return { success: false, error: '未找到必要元素' };
            }
            
            // 设置测试消息
            const testMessage = '测试消息 ' + Date.now();
            input.value = testMessage;
            
            // 记录原始状态
            const originalChildCount = messagesContainer.childElementCount;
            
            // 模拟点击
            console.log('模拟点击发送按钮...');
            sendButton.click();
            
            // 等待处理
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            // 检查结果
            const newChildCount = messagesContainer.childElementCount;
            const messagesAdded = newChildCount - originalChildCount;
            
            return {
                success: messagesAdded > 0,
                messagesAdded: messagesAdded
            };
        };
        
        try {
            const result = await window.testSendMessage();
            console.log('测试sendMessage结果:', result);
            return result;
        } catch (error) {
            console.error('测试sendMessage失败:', error);
            return {
                success: false,
                error: error.message
            };
        }
    } else {
        const sendMessageFunc = typeof sendMessage === 'function' ? sendMessage : window.sendMessage;
        
        try {
            // 设置测试环境
            const input = document.querySelector('input[type="text"]');
            if (input) {
                input.value = '测试消息 ' + Date.now();
            }
            
            // 调用函数
            console.log('直接调用sendMessage函数...');
            await sendMessageFunc();
            
            return {
                success: true,
                called: true
            };
        } catch (error) {
            console.error('调用sendMessage失败:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }
}

// 运行所有测试
async function runAllTests() {
    console.log('开始运行所有测试...');
    
    const results = {
        domSelectors: testDOMSelectors(),
        eventBinding: testEventBinding(),
        aiService: testAIServiceInitialization()
    };
    
    // 异步测试
    try {
        results.sendButtonClick = await testSendButtonClick();
        results.messageProcessing = await testMessageProcessing();
        results.sendMessageFunction = await testSendMessageFunction();
    } catch (error) {
        console.error('运行异步测试时出错:', error);
    }
    
    console.log('所有测试完成，结果:', results);
    return results;
}

// 修复发送按钮点击问题
function fixSendButtonClick() {
    console.log('尝试修复发送按钮点击问题...');
    
    const sendButton = document.querySelector('.ai-assistant-send');
    const input = document.querySelector('input[type="text"]');
    
    if (!sendButton || !input) {
        console.error('未找到发送按钮或输入框，无法修复');
        return { success: false, error: '未找到必要元素' };
    }
    
    // 移除所有现有事件监听器
    const newSendButton = sendButton.cloneNode(true);
    sendButton.parentNode.replaceChild(newSendButton, sendButton);
    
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
                messageElement.innerHTML = `<div class="ai-assistant-message-content">${message}</div>`;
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
                        await window.UKYO_aiService.initialize();
                    }
                    
                    // 调用AI服务
                    const response = await window.UKYO_aiService.chat(message, []);
                    
                    // 添加AI响应到界面
                    if (messagesContainer && response && response.text) {
                        const responseElement = document.createElement('div');
                        responseElement.className = 'ai-assistant-message assistant';
                        responseElement.innerHTML = `<div class="ai-assistant-message-content">${response.text.replace(/\n/g, '<br>')}</div>`;
                        messagesContainer.appendChild(responseElement);
                        messagesContainer.scrollTop = messagesContainer.scrollHeight;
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
                // 添加测试响应
                if (messagesContainer) {
                    const testResponseElement = document.createElement('div');
                    testResponseElement.className = 'ai-assistant-message assistant';
                    testResponseElement.innerHTML = `<div class="ai-assistant-message-content">这是一个测试响应，AI服务未初始化。</div>`;
                    messagesContainer.appendChild(testResponseElement);
                    messagesContainer.scrollTop = messagesContainer.scrollHeight;
                }
            }
        } finally {
            // 恢复发送按钮状态
            newSendButton.disabled = false;
            newSendButton.innerHTML = originalHTML;
        }
    });
    
    console.log('发送按钮修复完成');
    return { success: true };
}

// 导出测试函数
window.sidebarTests = {
    runAllTests,
    testDOMSelectors,
    testEventBinding,
    testSendButtonClick,
    testAIServiceInitialization,
    testMessageProcessing,
    testSendMessageFunction,
    fixSendButtonClick
};

// 自动运行测试
runAllTests().then(results => {
    console.log('测试结果摘要:');
    for (const [testName, result] of Object.entries(results)) {
        console.log(`${testName}: ${result.success ? '✅ 通过' : '❌ 失败'}`);
    }
    
    // 如果发送按钮测试失败，尝试修复
    if (results.sendButtonClick && !results.sendButtonClick.success) {
        console.log('发送按钮测试失败，尝试修复...');
        fixSendButtonClick();
    }
}); 