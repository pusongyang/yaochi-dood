// 检查是否已经定义了类和实例
if (!window.UKYO_aiService_CLASS) {
    console.log('定义UKYO_aiService_CLASS类');
    // 定义UKYO_aiService类
    window.UKYO_aiService_CLASS = class UKYO_aiService {
        constructor() {
            console.log('UKYO_aiService构造函数被调用');
            this.initialized = false;
            this.settings = null;
            this.retryCount = 0;
            this.maxRetries = 3;
        }

        async initialize() {
            try {
                console.log('UKYO_aiService.initialize被调用');
                if (this.initialized) {
                    console.log('AI服务已经初始化');
                    return true;
                }

                console.log('开始初始化AI服务...');
                
                // 如果是重试，添加延迟
                if (this.retryCount > 0) {
                    const delay = Math.min(1000 * Math.pow(2, this.retryCount - 1), 5000);
                    console.log(`初始化第 ${this.retryCount} 次重试，等待 ${delay}ms...`);
                    await new Promise(resolve => setTimeout(resolve, delay));
                }

                await this.loadSettings();
                
                if (!this.settings) {
                    throw new Error('无法加载AI服务设置');
                }

                this.initialized = true;
                this.retryCount = 0; // 重置重试计数
                console.log('AI服务初始化完成');
                return true;
            } catch (error) {
                console.error('AI服务初始化失败:', error);
                this.initialized = false;

                // 处理初始化失败的情况
                if (error.message.includes('Extension context invalidated') || 
                    error.message.includes('chrome.runtime') ||
                    error.message.includes('无法加载AI服务设置')) {
                    if (this.retryCount < this.maxRetries) {
                        this.retryCount++;
                        console.log(`初始化失败，准备第 ${this.retryCount} 次重试...`);
                        return this.initialize();
                    } else {
                        console.error(`已达到最大重试次数 ${this.maxRetries}`);
                    }
                }

                throw error;
            }
        }

        async loadSettings() {
            try {
                console.log('正在加载AI服务设置...');
                
                // 检查扩展上下文是否有效
                if (!chrome.runtime) {
                    if (this.retryCount < this.maxRetries) {
                        this.retryCount++;
                        console.log(`扩展上下文无效，等待重试 (${this.retryCount}/${this.maxRetries})...`);
                        await new Promise(resolve => setTimeout(resolve, 500));
                        return this.loadSettings();
                    } else {
                        throw new Error('扩展上下文不可用，已达到最大重试次数');
                    }
                }

                // 如果是重试，添加延迟
                if (this.retryCount > 0) {
                    const delay = Math.min(1000 * Math.pow(2, this.retryCount - 1), 5000);
                    console.log(`第 ${this.retryCount} 次重试，等待 ${delay}ms...`);
                    await new Promise(resolve => setTimeout(resolve, delay));
                }

                // 从background.js获取全局设置
                const response = await chrome.runtime.sendMessage({ action: 'getGlobalSettings' });
                
                if (!response || !response.success) {
                    throw new Error('获取全局设置失败');
                }
                
                this.settings = response.settings;
                console.log('成功加载AI服务设置:', this.settings);
                return this.settings;
            } catch (error) {
                console.error('加载AI服务设置失败:', error);
                
                // 如果是网络错误或扩展上下文无效，尝试重试
                if (error.message.includes('Failed to fetch') || 
                    error.message.includes('chrome.runtime') ||
                    error.message.includes('获取全局设置失败')) {
                    if (this.retryCount < this.maxRetries) {
                        this.retryCount++;
                        console.log(`加载设置失败，准备第 ${this.retryCount} 次重试...`);
                        return this.loadSettings();
                    } else {
                        console.error(`已达到最大重试次数 ${this.maxRetries}`);
                    }
                }
                
                throw error;
            }
        }

        async chat(message, context = []) {
            let retryCount = 0;
            const maxRetries = 3;

            const attemptChat = async () => {
                try {
                    // 确保settings已加载
                    if (!this.settings) {
                        console.log('设置未加载，尝试加载设置...');
                        await this.loadSettings();
                    }
                    
                    // 验证settings是否有效
                    if (!this.settings || !this.settings.aiType) {
                        console.error('无效的设置:', this.settings);
                        throw new Error('设置无效，请检查配置。确保已在设置面板中配置AI服务。');
                    }
                    
                    // 根据不同的AI类型验证必需的设置
                    switch (this.settings.aiType) {
                        case 'ollama':
                            if (!this.settings.ollamaUrl || !this.settings.ollamaModel) {
                                throw new Error('Ollama设置不完整，请配置服务地址和模型');
                            }
                            break;
                        case 'openai':
                            if (!this.settings.openaiKey || !this.settings.openaiModel) {
                                throw new Error('OpenAI设置不完整，请配置API密钥和模型');
                            }
                            break;
                        case 'custom':
                            if (!this.settings.customUrl || !this.settings.customKey) {
                                throw new Error('自定义API设置不完整，请配置API地址和密钥');
                            }
                            break;
                        default:
                            throw new Error('未配置AI服务类型');
                    }
                    
                    console.log('使用设置:', {
                        aiType: this.settings.aiType,
                        model: this.settings[`${this.settings.aiType}Model`],
                        hasKey: this.settings[`${this.settings.aiType}Key`] ? '已设置' : '未设置'
                    });
                    
                    try {
                        switch (this.settings.aiType) {
                            case 'ollama':
                                return await this.ollamaChat(message, context);
                            case 'openai':
                                return await this.openaiChat(message, context);
                            case 'custom':
                                return await this.customChat(message, context);
                            default:
                                throw new Error('未配置AI服务类型');
                        }
                    } catch (error) {
                        // 处理API调用错误
                        if (error.message.includes('Extension context invalidated')) {
                            if (retryCount < maxRetries) {
                                retryCount++;
                                const delay = Math.min(1000 * Math.pow(2, retryCount - 1), 5000);
                                console.log(`聊天失败，等待 ${delay}ms 后重试 (${retryCount}/${maxRetries})...`);
                                await new Promise(resolve => setTimeout(resolve, delay));
                                return attemptChat();
                            } else {
                                throw new Error('重试次数已达上限，请刷新页面重试');
                            }
                        }
                        throw error;
                    }
                } catch (error) {
                    console.error('聊天错误:', error);
                    throw new Error(`聊天服务错误: ${error.message}`);
                }
            };

            return attemptChat();
        }

        async ollamaChat(message, context) {
            let retryCount = 0;
            const maxRetries = 3;

            const attemptRequest = async () => {
                try {
                    // 检查扩展上下文是否有效
                    if (!chrome.runtime) {
                        console.log('扩展上下文无效，等待重试...');
                        await new Promise(resolve => setTimeout(resolve, 500));
                        throw new Error('Extension context invalidated');
                    }

                    console.log('发送请求到Ollama:', {
                        url: this.settings.ollamaUrl,
                        model: this.settings.ollamaModel,
                        message,
                        context
                    });

                    // 通过background.js发送请求
                    const response = await chrome.runtime.sendMessage({
                        action: 'queryOllama',
                        prompt: message,
                        context: context,
                        settings: {
                            ollamaUrl: this.settings.ollamaUrl,
                            ollamaModel: this.settings.ollamaModel,
                            systemPrompt: this.settings.systemPrompt
                        }
                    });

                    if (!response) {
                        throw new Error('未收到响应');
                    }

                    if (!response.success) {
                        throw new Error(response.error || 'Ollama API调用失败');
                    }

                    return {
                        text: response.data,
                        operation: this.extractOperation(response.data)
                    };
                } catch (error) {
                    console.error(`Ollama聊天错误 (重试 ${retryCount + 1}/${maxRetries}):`, error);

                    // 处理特定错误
                    if (error.message.includes('Failed to fetch')) {
                        throw new Error('无法连接到Ollama服务，请确保：\n1. Ollama服务已启动\n2. 服务地址配置正确\n3. 没有网络限制');
                    }

                    // 处理扩展上下文失效
                    if (error.message.includes('Extension context invalidated')) {
                        if (retryCount < maxRetries) {
                            retryCount++;
                            const delay = Math.min(1000 * Math.pow(2, retryCount - 1), 5000);
                            console.log(`等待 ${delay}ms 后重试...`);
                            await new Promise(resolve => setTimeout(resolve, delay));
                            return attemptRequest();
                        } else {
                            throw new Error('扩展上下文重试次数已达上限，请刷新页面重试');
                        }
                    }

                    throw error;
                }
            };

            return attemptRequest();
        }

        async openaiChat(message, context) {
            try {
                // 通过background.js发送请求
                const response = await chrome.runtime.sendMessage({
                    action: 'queryOpenAI',
                    prompt: message,
                    context: context,
                    settings: {
                        openaiKey: this.settings.openaiKey,
                        openaiModel: this.settings.openaiModel,
                        systemPrompt: this.settings.systemPrompt
                    }
                });

                if (!response.success) {
                    throw new Error(response.error || 'OpenAI API调用失败');
                }

                return {
                    text: response.data,
                    operation: this.extractOperation(response.data)
                };
            } catch (error) {
                console.error('OpenAI chat error:', error);
                throw error;
            }
        }

        async customChat(message, context) {
            try {
                // 通过background.js发送请求
                const response = await chrome.runtime.sendMessage({
                    action: 'queryCustom',
                    prompt: message,
                    context: context,
                    settings: {
                        customUrl: this.settings.customUrl,
                        customKey: this.settings.customKey,
                        systemPrompt: this.settings.systemPrompt
                    }
                });

                if (!response.success) {
                    throw new Error(response.error || '自定义API调用失败');
                }

                return {
                    text: response.data,
                    operation: this.extractOperation(response.data)
                };
            } catch (error) {
                console.error('Custom chat error:', error);
                throw error;
            }
        }

        extractOperation(text) {
            // 从AI响应中提取操作指令
            const operations = {
                click: /点击.*?[""](.*?)[""]|click.*?[""](.*?)[""]|点击.*?元素.*?[""](.*?)[""]/.exec(text),
                getText: /获取.*?文本.*?[""](.*?)[""]|get.*?text.*?[""](.*?)[""]/.exec(text),
                setValue: /设置.*?值.*?[""](.*?)[""].*?为.*?[""](.*?)[""]|set.*?value.*?[""](.*?)[""].*?to.*?[""](.*?)[""]/.exec(text),
                navigate: /导航.*?[""](.*?)[""]|navigate.*?[""](.*?)[""]/.exec(text)
            };

            for (const [operation, match] of Object.entries(operations)) {
                if (match) {
                    const params = match.slice(1).filter(Boolean);
                    return { operation, params };
                }
            }

            return null;
        }
    }
}

// 创建服务实例
if (!window.UKYO_aiService) {
    console.log('创建AI服务实例...');
    window.UKYO_aiService = new window.UKYO_aiService_CLASS();
    window.UKYO_aiService.initialize().catch(error => {
        console.error('AI服务初始化失败:', error);
    });
} else {
    console.log('AI服务实例已存在，跳过创建');
} 