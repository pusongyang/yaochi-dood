// 全局状态管理
const globalState = {
    activeTabIds: new Set(), // 记录已激活的标签页ID
    conversations: {}, // 存储每个标签页的对话历史
    settings: null, // 全局设置
};

// 加载全局设置
async function loadGlobalSettings() {
    return new Promise((resolve) => {
        chrome.storage.sync.get({
            // 设置默认值
            aiType: 'ollama',
            ollamaModel: 'deepseek-r1',
            ollamaUrl: 'http://localhost:11434',
            openaiKey: '',
            openaiModel: 'gpt-3.5-turbo',
            customUrl: '',
            customKey: '',
            systemPrompt: '你是一个页面助手，可以帮助用户操作网页元素。'
        }, (data) => {
            console.log('成功加载全局设置:', data);
            globalState.settings = data;
            resolve(data);
        });
    });
}

// 保存全局设置
async function saveGlobalSettings(settings) {
    return new Promise((resolve) => {
        chrome.storage.sync.set(settings, () => {
            console.log('成功保存全局设置:', settings);
            globalState.settings = { ...globalState.settings, ...settings };
            // 广播设置变更到所有活跃标签页
            broadcastToAllTabs({ action: 'settingsUpdated', settings: globalState.settings });
            resolve(true);
        });
    });
}

// 广播消息到所有活跃标签页
async function broadcastToAllTabs(message) {
    console.log('广播消息到所有活跃标签页:', message);
    console.log('当前活跃标签页:', Array.from(globalState.activeTabIds));
    
    for (const tabId of globalState.activeTabIds) {
        try {
            await chrome.tabs.sendMessage(tabId, message).catch(err => {
                console.error(`向标签页 ${tabId} 发送消息失败:`, err);
                // 如果发送失败，可能标签页已关闭，从活跃列表中移除
                globalState.activeTabIds.delete(tabId);
            });
        } catch (error) {
            console.error(`向标签页 ${tabId} 广播消息失败:`, error);
            // 如果发送失败，可能标签页已关闭，从活跃列表中移除
            globalState.activeTabIds.delete(tabId);
        }
    }
}

// 更新标签页对话历史
function updateConversationHistory(tabId, history) {
    globalState.conversations[tabId] = history;
    // 可以选择是否将对话历史保存到storage
    // chrome.storage.local.set({ [`conversation_${tabId}`]: history });
}

// 获取标签页对话历史
function getConversationHistory(tabId) {
    return globalState.conversations[tabId] || [];
}

// 检查页面是否可以注入脚本
async function canInjectScripts(tabId) {
    try {
        const tab = await chrome.tabs.get(tabId);
        
        // 检查页面URL
        if (!tab.url || tab.url.startsWith('chrome://') || tab.url.startsWith('chrome-error://')) {
            console.log('Cannot inject scripts into this page type:', tab.url);
            return false;
        }

        // 检查页面状态
        if (tab.status !== 'complete') {
            console.log('Page is not ready for script injection, status:', tab.status);
            return false;
        }

        return true;
    } catch (error) {
        console.error('Error checking tab:', error);
        return false;
    }
}

// 检查页面是否已准备好
async function checkPageReady(tabId) {
    try {
        const [{ result }] = await chrome.scripting.executeScript({
            target: { tabId },
            func: () => {
                console.log('Checking page components:', {
                    hasAiService: window.hasOwnProperty('UKYO_aiService'),
                    aiServiceInstance: window.UKYO_aiService,
                    hasSidebar: document.getElementById('ai-assistant-sidebar') !== null,
                    hasOperator: window.hasOwnProperty('UKYO_OPERATOR'),
                    readyState: document.readyState
                });
                return {
                    hasAiService: window.hasOwnProperty('UKYO_aiService'),
                    hasSidebar: document.getElementById('ai-assistant-sidebar') !== null,
                    hasOperator: window.hasOwnProperty('UKYO_OPERATOR'),
                    readyState: document.readyState
                };
            }
        });
        console.log('Page ready check result:', result);
        return result;
    } catch (error) {
        console.error('Error checking page ready:', error);
        return null;
    }
}

// 检查脚本是否已注入
async function checkScriptsInjected(tabId) {
    try {
        const [{ result }] = await chrome.scripting.executeScript({
            target: { tabId },
            func: () => {
                return {
                    hasAiService: window.hasOwnProperty('UKYO_aiService'),
                    hasSidebar: document.getElementById('ai-assistant-sidebar') !== null,
                    hasOperator: window.hasOwnProperty('UKYO_OPERATOR')
                };
            }
        });
        return result.hasAiService && result.hasSidebar && result.hasOperator;
    } catch (error) {
        console.error('Error checking scripts:', error);
        return false;
    }
}

// 注入所需的脚本
async function injectScripts(tabId) {
    try {
        // 首先检查页面是否可以注入脚本
        if (!await canInjectScripts(tabId)) {
            throw new Error('页面当前不支持脚本注入');
        }

        // 检查脚本是否已注入
        if (await checkScriptsInjected(tabId)) {
            console.log('脚本已注入，跳过注入');
            return true;
        }

        // 按顺序注入JS
        const scripts = ['ai.js', 'content.js', 'sidebar.js'];
        for (const script of scripts) {
            console.log(`准备注入脚本: ${script}`);
            try {
                await chrome.scripting.executeScript({
                    target: { tabId },
                    files: [script]
                });
                console.log(`成功注入脚本: ${script}`);
                // 增加注入后的延迟，确保脚本有足够时间初始化
                await new Promise(resolve => setTimeout(resolve, 500));
            } catch (error) {
                console.error(`注入脚本 ${script} 失败:`, error);
                throw error;
            }
        }

        // 最后检查所有组件是否都已正确初始化
        const isInjected = await checkScriptsInjected(tabId);
        if (!isInjected) {
            throw new Error('组件初始化不完整');
        }

        return true;
    } catch (error) {
        console.error('脚本注入失败:', error);
        return false;
    }
}

// 等待页面准备就绪
async function waitForPageReady(tabId, maxAttempts = 10) {
    try {
        // 首先检查页面是否可以注入脚本
        if (!await canInjectScripts(tabId)) {
            console.error('页面不支持脚本注入');
            return false;
        }

        for (let i = 0; i < maxAttempts; i++) {
            console.log(`尝试初始化页面 (${i + 1}/${maxAttempts})`);
            const status = await checkPageReady(tabId);
            console.log('页面状态:', status);
            
            if (status && status.hasAiService && status.hasSidebar && status.hasOperator) {
                console.log('所有组件初始化成功');
                return true;
            }
            
            if (status && status.readyState === 'complete') {
                console.log('页面已加载，注入脚本...');
                const injected = await injectScripts(tabId);
                if (!injected) {
                    console.error('脚本注入失败，尝试重试...');
                }
            }
            
            // 增加重试间隔
            const delay = 500 * (i + 1);
            console.log(`等待 ${delay}ms 后重试...`);
            await new Promise(resolve => setTimeout(resolve, delay));
        }
        
        console.error('多次尝试后页面初始化失败');
        return false;
    } catch (error) {
        console.error('等待页面就绪时出错:', error);
        return false;
    }
}

// 处理扩展图标点击
async function handleIconClick(tab) {
    try {
        // 检查页面是否可以注入脚本
        if (!await canInjectScripts(tab.id)) {
            console.log('当前页面不支持脚本注入');
            return;
        }

        // 检查脚本是否已注入
        const isInjected = await checkScriptsInjected(tab.id);
        
        // 如果脚本未注入，先注入脚本
        if (!isInjected) {
            console.log('脚本未注入，开始注入...');
            const success = await injectScripts(tab.id);
            if (!success) {
                console.error('脚本注入失败');
                return;
            }
        }

        // 发送切换侧边栏消息
        chrome.tabs.sendMessage(tab.id, { 
            action: 'toggleSidebar',
            timestamp: Date.now()
        }).catch(error => {
            console.error('发送切换消息失败:', error);
        });
    } catch (error) {
        console.error('处理图标点击事件时出错:', error);
    }
}

// 监听扩展图标点击事件
chrome.action.onClicked.addListener(handleIconClick);

// 监听来自popup或content script的消息
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    console.log('Background received message:', request);
    
    // 如果消息来自标签页，记录该标签页ID为活跃状态
    if (sender.tab && sender.tab.id) {
        globalState.activeTabIds.add(sender.tab.id);
        console.log('更新活跃标签页列表:', Array.from(globalState.activeTabIds));
    }
    
    // 处理重新加载脚本的请求
    if (request.action === 'reloadScripts') {
        console.log('收到重新加载脚本的请求');
        if (sender.tab) {
            waitForPageReady(sender.tab.id)
                .then(success => {
                    console.log('脚本重新加载结果:', success);
                    sendResponse({ success });
                })
                .catch(error => {
                    console.error('重新加载脚本时出错:', error);
                    sendResponse({ success: false, error: error.message });
                });
            return true; // 保持消息通道开放
        }
    }
    
    // 处理获取全局设置的请求
    if (request.action === 'getGlobalSettings') {
        console.log('收到获取全局设置的请求');
        if (!globalState.settings) {
            loadGlobalSettings().then(settings => {
                sendResponse({ success: true, settings });
            });
        } else {
            sendResponse({ success: true, settings: globalState.settings });
        }
        return true;
    }
    
    // 处理保存全局设置的请求
    if (request.action === 'saveGlobalSettings') {
        console.log('收到保存全局设置的请求:', request.settings);
        saveGlobalSettings(request.settings).then(() => {
            sendResponse({ success: true });
        });
        return true;
    }
    
    // 处理更新对话历史的请求
    if (request.action === 'updateConversationHistory' && sender.tab) {
        console.log('收到更新对话历史的请求:', request.history);
        updateConversationHistory(sender.tab.id, request.history);
        sendResponse({ success: true });
        return true;
    }
    
    // 处理获取对话历史的请求
    if (request.action === 'getConversationHistory' && sender.tab) {
        console.log('收到获取对话历史的请求');
        const history = getConversationHistory(sender.tab.id);
        sendResponse({ success: true, history });
        return true;
    }
    
    // 处理Ollama查询请求
    if (request.action === 'queryOllama') {
        queryOllama(request)
            .then(response => sendResponse(response))
            .catch(error => sendResponse({
                success: false, 
                error: error.message || '调用Ollama API失败'
            }));
        return true; // 保持消息通道开放
    }
    
    // 处理OpenAI查询请求
    if (request.action === 'queryOpenAI') {
        queryOpenAI(request)
            .then(response => sendResponse(response))
            .catch(error => sendResponse({
                success: false, 
                error: error.message || '调用OpenAI API失败'
            }));
        return true;
    }
    
    // 处理自定义API查询请求
    if (request.action === 'queryCustom') {
        queryCustom(request)
            .then(response => sendResponse(response))
            .catch(error => sendResponse({
                success: false, 
                error: error.message || '调用自定义API失败'
            }));
        return true;
    }
    
    // 处理测试全局状态的消息
    if (request.action === 'testGlobalState') {
        console.log('处理测试全局状态消息:', request.testData);
        
        // 将测试数据存储到全局状态
        globalState.testData = request.testData;
        
        // 广播测试数据到所有标签页
        broadcastToAllTabs({
            action: 'globalStateUpdated',
            key: 'testData',
            value: request.testData
        });
        
        // 返回成功响应
        sendResponse({
            success: true,
            message: '测试全局状态成功',
            globalState
        });
        
        return true;
    }
});

// 调用Ollama API的函数
async function queryOllama(request) {
    try {
        const settings = request.settings || await chrome.storage.sync.get({
            ollamaUrl: 'http://localhost:11434',
            ollamaModel: 'deepseek-r1'
        });

        // 构建消息数组
        const messages = [
            { role: 'system', content: request.settings?.systemPrompt || '你是一个页面助手' },
            ...(request.context || []),
            { role: 'user', content: request.prompt }
        ];

        console.log('发送请求到Ollama:', {
            url: settings.ollamaUrl,
            model: settings.ollamaModel,
            messages: messages
        });

        const response = await fetch(`${settings.ollamaUrl}/api/generate`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Methods': 'POST, OPTIONS',
                'Access-Control-Allow-Headers': 'Content-Type, Authorization',
                'Origin': chrome.runtime.getURL('')
            },
            mode: 'cors',
            credentials: 'omit',
            body: JSON.stringify({
                model: settings.ollamaModel,
                prompt: request.prompt,
                system: request.settings?.systemPrompt || '你是一个页面助手',
                stream: false
            })
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error('Ollama API 错误:', {
                status: response.status,
                statusText: response.statusText,
                error: errorText
            });
            
            let errorMessage = '';
            switch (response.status) {
                case 403:
                    errorMessage = '无法访问 Ollama 服务，请检查：\n' +
                        '1. 是否已在 manifest.json 中添加正确的 host permissions\n' +
                        '2. 是否已允许扩展访问该地址';
                    break;
                case 404:
                    errorMessage = '请检查 Ollama 服务是否已启动，或模型是否存在';
                    break;
                case 400:
                    errorMessage = '请求参数错误，请检查模型名称是否正确';
                    break;
                case 500:
                    errorMessage = 'Ollama 服务内部错误';
                    break;
                default:
                    errorMessage = `Ollama 服务返回错误: ${response.status} ${response.statusText}\n${errorText}`;
            }
            throw new Error(errorMessage);
        }

        const data = await response.json();
        if (!data.response) {
            throw new Error('Ollama 返回的数据格式不正确');
        }

        return {
            success: true,
            data: data.response
        };

    } catch (error) {
        console.error('调用 Ollama 出错:', error);
        
        // 根据错误类型返回更友好的错误信息
        let errorMessage = error.message;
        if (error.message.includes('Failed to fetch')) {
            errorMessage = '无法连接到 Ollama 服务，请检查：\n' +
                '1. Ollama 服务是否已启动\n' +
                '2. 服务地址是否正确\n' +
                '3. 是否允许扩展访问该地址';
        }

        return {
            success: false,
            error: errorMessage
        };
    }
}

// 调用OpenAI API的函数
async function queryOpenAI(request) {
    try {
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${request.settings.openaiKey}`
            },
            body: JSON.stringify({
                model: request.settings.openaiModel,
                messages: [
                    { role: 'system', content: request.settings.systemPrompt },
                    ...(request.context || []),
                    { role: 'user', content: request.prompt }
                ]
            })
        });

        if (!response.ok) {
            throw new Error(`OpenAI API错误: ${response.statusText}`);
        }

        const data = await response.json();
        return {
            success: true,
            data: data.choices[0].message.content
        };
    } catch (error) {
        console.error('Error querying OpenAI:', error);
        return {
            success: false,
            error: error.message || '调用OpenAI API失败'
        };
    }
}

// 调用自定义API的函数
async function queryCustom(request) {
    try {
        const response = await fetch(request.settings.customUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${request.settings.customKey}`
            },
            body: JSON.stringify({
                messages: [
                    { role: 'system', content: request.settings.systemPrompt },
                    ...(request.context || []),
                    { role: 'user', content: request.prompt }
                ]
            })
        });

        if (!response.ok) {
            throw new Error(`自定义API错误: ${response.statusText}`);
        }

        const data = await response.json();
        return {
            success: true,
            data: data.response
        };
    } catch (error) {
        console.error('Error querying custom API:', error);
        return {
            success: false,
            error: error.message || '调用自定义API失败'
        };
    }
} 