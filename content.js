// 使用立即执行函数避免变量污染
(function() {
    // 清理已存在的实例和样式
    function cleanup() {
        // 移除已存在的样式
        const existingStyle = document.querySelector('style[data-ukyo-operator]');
        if (existingStyle) {
            existingStyle.remove();
        }

        // 移除已存在的消息监听器
        if (window.UKYO_removeMessageListener) {
            window.UKYO_removeMessageListener();
        }
    }

    // 执行清理
    cleanup();

    // 创建全局OPERATOR对象
    window.UKYO_OPERATOR = {
        // 页面导航
        navigate: (url) => {
            window.location.href = url;
        },
        
        // 获取元素
        querySelector: (selector) => {
            return document.querySelector(selector);
        },
        
        // 获取多个元素
        querySelectorAll: (selector) => {
            return Array.from(document.querySelectorAll(selector));
        },
        
        // 点击元素
        click: (selector) => {
            const element = document.querySelector(selector);
            if (element) {
                // 添加点击高亮效果
                const highlightClass = 'ukyo-operator-highlight-click';
                element.classList.add(highlightClass);
                setTimeout(() => {
                    element.classList.remove(highlightClass);
                }, 500);
                element.click();
                return true;
            }
            return false;
        },
        
        // 设置元素值
        setValue: (selector, value) => {
            const element = document.querySelector(selector);
            if (element) {
                element.value = value;
                // 添加输入高亮效果
                const highlightClass = 'ukyo-operator-highlight-input';
                element.classList.add(highlightClass);
                setTimeout(() => {
                    element.classList.remove(highlightClass);
                }, 500);
                
                // 触发input事件
                const event = new Event('input', { bubbles: true });
                element.dispatchEvent(event);
                
                // 触发change事件
                const changeEvent = new Event('change', { bubbles: true });
                element.dispatchEvent(changeEvent);
                
                return true;
            }
            return false;
        },
        
        // 获取元素文本
        getText: (selector) => {
            const element = document.querySelector(selector);
            if (element) {
                // 添加读取高亮效果
                const highlightClass = 'ukyo-operator-highlight-read';
                element.classList.add(highlightClass);
                setTimeout(() => {
                    element.classList.remove(highlightClass);
                }, 500);
                return element.textContent;
            }
            return null;
        },
        
        // 获取元素属性
        getAttribute: (selector, attributeName) => {
            const element = document.querySelector(selector);
            if (element) {
                // 添加读取高亮效果
                const highlightClass = 'ukyo-operator-highlight-read';
                element.classList.add(highlightClass);
                setTimeout(() => {
                    element.classList.remove(highlightClass);
                }, 500);
                return element.getAttribute(attributeName);
            }
            return null;
        },
        
        // 设置元素属性
        setAttribute: (selector, attributeName, value) => {
            const element = document.querySelector(selector);
            if (element) {
                element.setAttribute(attributeName, value);
                // 添加输入高亮效果
                const highlightClass = 'ukyo-operator-highlight-input';
                element.classList.add(highlightClass);
                setTimeout(() => {
                    element.classList.remove(highlightClass);
                }, 500);
                return true;
            }
            return false;
        },
        
        // 监听元素变化
        observe: (selector, callback) => {
            const target = document.querySelector(selector);
            if (!target) return false;
            
            // 添加观察高亮效果
            const highlightClass = 'ukyo-operator-highlight-observe';
            target.classList.add(highlightClass);
            
            const observer = new MutationObserver((mutations) => {
                callback(mutations);
            });
            
            observer.observe(target, {
                attributes: true,
                childList: true,
                subtree: true
            });
            
            return true;
        },
        
        // 等待元素出现
        waitForElement: (selector, timeout = 5000) => {
            return new Promise((resolve, reject) => {
                const element = document.querySelector(selector);
                if (element) {
                    // 添加读取高亮效果
                    const highlightClass = 'ukyo-operator-highlight-read';
                    element.classList.add(highlightClass);
                    setTimeout(() => {
                        element.classList.remove(highlightClass);
                    }, 500);
                    resolve(element);
                    return;
                }
                
                const observer = new MutationObserver((mutations, obs) => {
                    const element = document.querySelector(selector);
                    if (element) {
                        obs.disconnect();
                        // 添加读取高亮效果
                        const highlightClass = 'ukyo-operator-highlight-read';
                        element.classList.add(highlightClass);
                        setTimeout(() => {
                            element.classList.remove(highlightClass);
                        }, 500);
                        resolve(element);
                    }
                });
                
                observer.observe(document.body, {
                    childList: true,
                    subtree: true
                });
                
                // 设置超时
                setTimeout(() => {
                    observer.disconnect();
                    reject(new Error(`等待元素 ${selector} 超时`));
                }, timeout);
            });
        },
        
        // 执行滚动
        scrollTo: (selector) => {
            const element = document.querySelector(selector);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                // 添加高亮效果
                const highlightClass = 'ukyo-operator-highlight-click';
                element.classList.add(highlightClass);
                setTimeout(() => {
                    element.classList.remove(highlightClass);
                }, 500);
                return true;
            }
            return false;
        },
        
        // 获取页面信息
        getPageInfo: () => {
            return {
                title: document.title,
                url: window.location.href,
                domain: window.location.hostname,
                readyState: document.readyState
            };
        },
        
        // 执行JavaScript
        executeScript: (code) => {
            try {
                return eval(code);
            } catch (error) {
                return { error: error.message };
            }
        },
        
        // 显示提示
        showTooltip: (element, text) => {
            const tooltip = document.createElement('div');
            tooltip.className = 'ukyo-operator-tooltip';
            tooltip.textContent = text;
            
            document.body.appendChild(tooltip);
            
            const updatePosition = () => {
                const rect = element.getBoundingClientRect();
                tooltip.style.top = `${rect.top - tooltip.offsetHeight - 5}px`;
                tooltip.style.left = `${rect.left + (rect.width - tooltip.offsetWidth) / 2}px`;
            };
            
            updatePosition();
            setTimeout(() => tooltip.remove(), 2000);
        }
    };

    // 创建并注入样式
    function injectStyles() {
        const styleElement = document.createElement('style');
        styleElement.setAttribute('data-ukyo-operator', 'true');
        styleElement.textContent = `
            /* 全局样式 */
            :root {
                font-size: 12px;
            }

            /* 推理过程容器 */
            .think-container {
                position: relative;
                margin: 0.5rem 0;
                background-color: rgb(249, 250, 251);
                border-radius: 0.5rem;
                overflow: hidden;
            }

            /* 推理过程内容 */
            .think-content {
                font-size: 0.9rem;
                color: rgb(75, 85, 99);
                padding: 0.75rem;
            }

            /* 折叠状态 */
            .think-container.collapsed .think-content {
                display: none;
            }

            /* 展开/折叠按钮 */
            .think-toggle {
                display: flex;
                align-items: center;
                justify-content: space-between;
                width: 100%;
                padding: 0.5rem 0.75rem;
                font-size: 0.875rem;
                color: rgb(55, 65, 81);
                background-color: rgb(243, 244, 246);
                cursor: pointer;
                transition: background-color 0.2s;
            }

            .think-toggle:hover {
                background-color: rgb(229, 231, 235);
            }

            /* 展开/折叠图标 */
            .think-toggle-icon {
                width: 1rem;
                height: 1rem;
                transition: transform 0.2s;
            }

            .think-container.collapsed .think-toggle-icon {
                transform: rotate(180deg);
            }

            /* 原有的高亮样式 */
            .ukyo-operator-highlight-click {
                outline: 2px solid #3B82F6 !important;
                outline-offset: 2px !important;
                transition: outline-color 0.3s ease !important;
            }
            
            .ukyo-operator-highlight-input {
                outline: 2px solid #10B981 !important;
                outline-offset: 2px !important;
                transition: outline-color 0.3s ease !important;
            }
            
            .ukyo-operator-highlight-read {
                outline: 2px solid #F59E0B !important;
                outline-offset: 2px !important;
                transition: outline-color 0.3s ease !important;
            }
            
            .ukyo-operator-highlight-observe {
                outline: 2px solid #8B5CF6 !important;
                outline-offset: 2px !important;
                transition: outline-color 0.3s ease !important;
            }

            /* 新的高亮动画效果 */
            .ukyo-operator-highlight-click {
                position: relative !important;
                animation: ukyo-pulse-click 0.8s cubic-bezier(0, 0, 0.2, 1) !important;
                z-index: 9999 !important;
            }
            
            .ukyo-operator-highlight-input {
                position: relative !important;
                animation: ukyo-pulse-input 0.8s cubic-bezier(0, 0, 0.2, 1) !important;
                z-index: 9999 !important;
            }
            
            .ukyo-operator-highlight-read {
                position: relative !important;
                animation: ukyo-pulse-read 0.8s cubic-bezier(0, 0, 0.2, 1) !important;
                z-index: 9999 !important;
            }
            
            .ukyo-operator-highlight-observe {
                position: relative !important;
                box-shadow: 0 0 0 2px rgba(139, 92, 246, 0.5) !important;
                animation: ukyo-pulse-observe 2s infinite !important;
                z-index: 9999 !important;
            }
            
            @keyframes ukyo-pulse-click {
                0%, 100% {
                    box-shadow: 0 0 0 0 rgba(59, 130, 246, 0) !important;
                }
                50% {
                    box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.5) !important;
                }
            }
            
            @keyframes ukyo-pulse-input {
                0%, 100% {
                    box-shadow: 0 0 0 0 rgba(16, 185, 129, 0) !important;
                }
                50% {
                    box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.5) !important;
                }
            }
            
            @keyframes ukyo-pulse-read {
                0%, 100% {
                    box-shadow: 0 0 0 0 rgba(245, 158, 11, 0) !important;
                }
                50% {
                    box-shadow: 0 0 0 4px rgba(245, 158, 11, 0.5) !important;
                }
            }
            
            @keyframes ukyo-pulse-observe {
                0%, 100% {
                    box-shadow: 0 0 0 2px rgba(139, 92, 246, 0.3) !important;
                }
                50% {
                    box-shadow: 0 0 0 2px rgba(139, 92, 246, 0.8) !important;
                }
            }
            
            .ukyo-operator-tooltip {
                position: fixed;
                background-color: #3B82F6;
                color: white;
                padding: 4px 8px;
                border-radius: 4px;
                font-size: 14px;
                z-index: 999999;
                pointer-events: none;
            }
        `;
        document.head.appendChild(styleElement);
    }

    // 注入样式
    injectStyles();

    // 创建消息处理函数
    function messageHandler(request, sender, sendResponse) {
        if (request.type === 'executeOperation') {
            const { operation, params } = request;
            if (operation in window.UKYO_OPERATOR) {
                try {
                    const result = window.UKYO_OPERATOR[operation](...params);
                    sendResponse({ success: true, result });
                } catch (error) {
                    sendResponse({ success: false, error: error.message });
                }
            } else {
                sendResponse({ success: false, error: 'Operation not found' });
            }
        }
        return true;
    }

    // 添加消息监听器
    chrome.runtime.onMessage.addListener(messageHandler);

    // 保存移除监听器的函数
    window.UKYO_removeMessageListener = () => {
        chrome.runtime.onMessage.removeListener(messageHandler);
    };
})(); 