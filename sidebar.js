// 注入Tailwind配置
function injectTailwindConfig() {
    const style = document.createElement('style');
    style.textContent = `
        /* 基础样式 */
        .fixed { position: fixed !important; }
        .top-0 { top: 0 !important; }
        .right-0 { right: 0; }
        .flex { display: flex; }
        .hidden { display: none; }
        .h-full { height: 100%; }
        .h-screen { height: 100vh !important; }
        .w-full { width: 100%; }
        .w-5 { width: 1.25rem; }
        .w-6 { width: 1.5rem; }
        .h-5 { height: 1.25rem; }
        .h-6 { height: 1.5rem; }
        .flex-1 { flex: 1 1 0%; }
        .flex-col { flex-direction: column; }
        .items-center { align-items: center; }
        .justify-between { justify-content: space-between; }
        .justify-end { justify-content: flex-end; }
        .space-x-2 > * + * { margin-left: 0.5rem; }
        .space-y-2 > * + * { margin-top: 0.5rem; }
        .space-y-4 > * + * { margin-top: 1rem; }
        .space-y-6 > * + * { margin-top: 1.5rem; }
        .overflow-y-auto { overflow-y: auto; }
        .rounded-lg { border-radius: 0.5rem; }
        .rounded-xl { border-radius: 0.75rem; }
        .rounded-full { border-radius: 9999px; }
        .border { border-width: 1px; }
        .border-t { border-top-width: 1px; }
        .border-b { border-bottom-width: 1px; }
        .border-slate-200 { border-color: rgb(226, 232, 240); }
        .bg-white { background-color: #ffffff !important; }
        .bg-slate-50 { background-color: rgb(248, 250, 252); }
        .bg-blue-500 { background-color: rgb(59, 130, 246); }
        .bg-green-500 { background-color: rgb(34, 197, 94); }
        .bg-red-500 { background-color: rgb(239, 68, 68); }
        .text-white { color: #ffffff; }
        .text-slate-600 { color: rgb(71, 85, 105); }
        .text-slate-700 { color: rgb(51, 65, 85); }
        .text-slate-800 { color: rgb(30, 41, 59); }
        .font-medium { font-weight: 500; }
        .font-semibold { font-weight: 600; }
        .text-sm { font-size: 0.875rem; }
        .text-lg { font-size: 1.125rem; }
        .p-2 { padding: 0.5rem; }
        .p-3 { padding: 0.75rem; }
        .p-4 { padding: 1rem; }
        .px-3 { padding-left: 0.75rem; padding-right: 0.75rem; }
        .px-4 { padding-left: 1rem; padding-right: 1rem; }
        .px-6 { padding-left: 1.5rem; padding-right: 1.5rem; }
        .py-2 { padding-top: 0.5rem; padding-bottom: 0.5rem; }
        .shadow-lg { box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1) !important; }
        .transition-all { transition-property: all; }
        .transition-colors { transition-property: color, background-color, border-color; }
        .duration-300 { transition-duration: 300ms; }
        .z-[999998] { z-index: 999998 !important; }
        .z-[999999] { z-index: 999999 !important; }
        .focus\\:outline-none:focus { outline: 2px solid transparent; outline-offset: 2px; }
        .focus\\:ring-2:focus { box-shadow: 0 0 0 2px rgb(59, 130, 246); }
        .focus\\:ring-blue-500:focus { --tw-ring-color: rgb(59, 130, 246); }
        .focus\\:ring-offset-2:focus { --tw-ring-offset-width: 2px; }
        .hover\\:bg-slate-200:hover { background-color: rgb(226, 232, 240); }
        .hover\\:bg-blue-600:hover { background-color: rgb(37, 99, 235); }
        .hover\\:text-slate-800:hover { color: rgb(30, 41, 59); }
        .-translate-y-1\\/2 { transform: translateY(-50%); }
        .ml-auto { margin-left: auto; }
        .mr-auto { margin-right: auto; }
        .max-w-\\[85\\%\\] { max-width: 85%; }
        .w-\\[400px\\] { width: 400px; }
        .right-\\[-400px\\] { right: -400px; }
        
        /* 新增样式 */
        .bg-gradient-to-r { background-image: linear-gradient(to right, var(--tw-gradient-stops)); }
        .from-blue-500 { --tw-gradient-from: rgb(59, 130, 246); --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to, rgb(59 130 246 / 0)); }
        .to-indigo-600 { --tw-gradient-to: rgb(79, 70, 229); }
        .backdrop-blur-sm { backdrop-filter: blur(4px); }
        .bg-opacity-90 { --tw-bg-opacity: 0.9; }
        .bg-opacity-95 { --tw-bg-opacity: 0.95; }
        .shadow-md { box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1); }
        .shadow-inner { box-shadow: inset 0 2px 4px 0 rgb(0 0 0 / 0.05); }
        .ring-1 { --tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color); --tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color); box-shadow: var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow, 0 0 #0000); }
        .ring-slate-200 { --tw-ring-color: rgb(226, 232, 240); }
        .ring-opacity-50 { --tw-ring-opacity: 0.5; }
        .scale-95 { transform: scale(.95); }
        .scale-100 { transform: scale(1); }
        .transform { transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y)); }
        .cursor-pointer { cursor: pointer; }
        .select-none { user-select: none; }
        .resize-none { resize: none; }
        .truncate { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .opacity-0 { opacity: 0; }
        .opacity-100 { opacity: 1; }
        .transition { transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1); transition-duration: 150ms; }
        .ease-in-out { transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1); }
        .duration-200 { transition-duration: 200ms; }
        .animate-pulse { animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: .5; } }
        
        /* 暗色模式支持 */
        .dark\\:bg-slate-800 { background-color: rgb(30, 41, 59); }
        .dark\\:text-white { color: #ffffff; }
        .dark\\:border-slate-700 { border-color: rgb(51, 65, 85); }
        .dark\\:bg-slate-700 { background-color: rgb(51, 65, 85); }
        .dark\\:hover\\:bg-slate-600:hover { background-color: rgb(71, 85, 105); }
    `;
    document.head.appendChild(style);
    
    // 添加调试样式
    const debugStyle = document.createElement('style');
    debugStyle.textContent = `
        #ai-assistant-sidebar {
            pointer-events: auto !important;
            transform: none !important;
            backface-visibility: visible !important;
            perspective: none !important;
            contain: none !important;
        }
    `;
    document.head.appendChild(debugStyle);
}

// 创建侧边栏HTML结构
function createSidebar() {
    // 注入Tailwind样式
    injectTailwindConfig();
    
    // 检查是否已经存在
    const existingSidebar = document.getElementById('ai-assistant-sidebar');
    const existingToggle = document.getElementById('ai-assistant-toggle');
    
    if (existingSidebar && existingToggle) {
        return { sidebar: existingSidebar, toggle: existingToggle };
    }

    // 如果已存在部分元素，先移除
    if (existingSidebar) existingSidebar.remove();
    if (existingToggle) existingToggle.remove();

    const sidebar = document.createElement('div');
    sidebar.id = 'ai-assistant-sidebar';
    sidebar.className = 'fixed top-0 h-screen bg-white shadow-lg z-[999999] flex flex-col';
    sidebar.style.cssText = `
        width: 400px;
        right: -400px;
        transition: right 0.3s ease-in-out;
        display: flex !important;
        visibility: visible !important;
        opacity: 1 !important;
        position: fixed !important;
        z-index: 999999 !important;
        pointer-events: auto !important;
        transform: none !important;
        backface-visibility: visible !important;
        perspective: none !important;
        contain: none !important;
    `;
    
    // 添加调试信息
    console.log('创建侧边栏:', {
        element: sidebar,
        style: sidebar.style.cssText,
        computedStyle: window.getComputedStyle(sidebar),
        boundingRect: sidebar.getBoundingClientRect(),
        offsetParent: sidebar.offsetParent,
        parentElement: sidebar.parentElement
    });
    
    sidebar.innerHTML = `
        <div class="flex flex-col h-full">
            <!-- 主聊天界面 -->
            <div class="chat-panel flex flex-col h-full">
                <div class="flex items-center justify-between p-4 bg-gradient-to-r from-blue-500 to-indigo-600 border-b border-slate-200">
                    <div class="text-lg font-semibold text-white">AI页面助手</div>
                    <div class="flex items-center space-x-2">
                        <button class="ai-assistant-theme p-2 rounded-lg hover:bg-white hover:bg-opacity-20 text-white transition-colors duration-200" title="切换主题">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>
                            </svg>
                        </button>
                        <button class="ai-assistant-settings p-2 rounded-lg hover:bg-white hover:bg-opacity-20 text-white transition-colors duration-200" title="设置">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                            </svg>
                        </button>
                        <button class="ai-assistant-close p-2 rounded-lg hover:bg-white hover:bg-opacity-20 text-white transition-colors duration-200" title="关闭">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                            </svg>
                        </button>
                    </div>
                </div>
                <div class="ai-assistant-messages flex-1 overflow-y-auto p-4 bg-slate-50 space-y-4 shadow-inner"></div>
                <div class="p-4 bg-white border-t border-slate-200">
                    <div class="flex items-center space-x-2">
                        <input type="text" 
                            class="flex-1 px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
                            placeholder="输入你的指令...">
                        <button class="ai-assistant-send px-6 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg hover:opacity-90 transition-all duration-200 shadow-sm flex items-center">
                            <span>发送</span>
                            <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
                            </svg>
                        </button>
                    </div>
                    <div class="flex items-center justify-between mt-2 text-xs text-slate-600">
                        <div class="flex items-center">
                            <span class="ai-connection-status inline-block w-2 h-2 rounded-full bg-green-500 mr-1"></span>
                            <span class="ai-connection-text">已连接</span>
                        </div>
                        <div class="ai-assistant-clear-chat cursor-pointer hover:text-blue-500 transition-colors duration-200">
                            清空对话
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- 设置面板 -->
            <div class="settings-panel hidden flex-col h-full">
                <div class="flex items-center justify-between p-4 bg-gradient-to-r from-blue-500 to-indigo-600 border-b border-slate-200">
                    <div class="text-lg font-semibold text-white">设置</div>
                    <button class="settings-back p-2 rounded-lg hover:bg-white hover:bg-opacity-20 text-white transition-colors duration-200">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
                        </svg>
                    </button>
                </div>
                <div class="flex-1 overflow-y-auto p-4 bg-slate-50 space-y-6">
                    <div class="space-y-2">
                        <h3 class="font-medium text-slate-800">AI模型设置</h3>
                        <div class="p-4 bg-white rounded-lg shadow-sm border border-slate-200">
                            <div class="space-y-4">
                                <div>
                                    <label class="block text-sm font-medium text-slate-700 mb-1">AI类型</label>
                                    <select class="ai-type-select w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                        <option value="ollama">Ollama (本地)</option>
                                        <option value="openai">OpenAI</option>
                                    </select>
                                </div>
                                
                                <div class="ollama-settings">
                                    <div class="space-y-4">
                                        <div>
                                            <label class="block text-sm font-medium text-slate-700 mb-1">Ollama 端点</label>
                                            <input type="text" class="ollama-endpoint w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" value="http://localhost:11434">
                                        </div>
                                        <div>
                                            <label class="block text-sm font-medium text-slate-700 mb-1">Ollama 模型</label>
                                            <input type="text" class="ollama-model w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" value="llama3">
                                        </div>
                                        <button class="test-ollama-connection px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors w-full">
                                            测试连接
                                        </button>
                                        <div class="ollama-connection-status text-sm mt-1 text-slate-500"></div>
                                    </div>
                                </div>
                                
                                <div class="openai-settings hidden">
                                    <div class="space-y-4">
                                        <div>
                                            <label class="block text-sm font-medium text-slate-700 mb-1">OpenAI API Key</label>
                                            <input type="password" class="openai-api-key w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                        </div>
                                        <div>
                                            <label class="block text-sm font-medium text-slate-700 mb-1">OpenAI 模型</label>
                                            <select class="openai-model w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                                <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
                                                <option value="gpt-4">GPT-4</option>
                                                <option value="gpt-4-turbo">GPT-4 Turbo</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="space-y-2">
                        <h3 class="font-medium text-slate-800">界面设置</h3>
                        <div class="p-4 bg-white rounded-lg shadow-sm border border-slate-200">
                            <div class="flex items-center justify-between">
                                <label class="text-sm font-medium text-slate-700">暗色模式</label>
                                <div class="theme-toggle relative inline-block w-10 h-5 rounded-full bg-slate-200 cursor-pointer transition-colors duration-200">
                                    <div class="theme-toggle-dot absolute left-0.5 top-0.5 w-4 h-4 rounded-full bg-white shadow-sm transform transition-transform duration-200"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="p-4 bg-white border-t border-slate-200">
                    <button class="save-settings w-full px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg hover:opacity-90 transition-all duration-200 shadow-sm">
                        保存设置
                    </button>
                </div>
            </div>
        </div>
    `;
    
    // 创建切换按钮
    const toggle = document.createElement('div');
    toggle.id = 'ai-assistant-toggle';
    toggle.className = 'fixed top-1/2 bg-blue-500 text-white p-3 cursor-pointer rounded-l-lg shadow-lg z-[999998] hover:bg-blue-600';
    toggle.style.cssText = `
        transform: translateY(-50%);
        right: 0;
        transition: right 0.3s ease-in-out;
        display: block;
        visibility: visible;
        opacity: 1;
    `;
    toggle.innerHTML = `
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h8M8 14h8M8 18h8M12 22L4 22V2h16v20h-8z"/>
        </svg>
    `;
    
    // 确保body存在并设置正确的样式
    if (document.body) {
        document.body.style.position = 'relative';
        document.body.appendChild(sidebar);
        document.body.appendChild(toggle);
        
        // 检查是否正确添加到DOM
        requestAnimationFrame(() => {
            const sidebarEl = document.getElementById('ai-assistant-sidebar');
            if (sidebarEl) {
                console.log('侧边栏已添加到DOM:', {
                    exists: !!sidebarEl,
                    parentNode: sidebarEl.parentNode,
                    computedStyle: window.getComputedStyle(sidebarEl),
                    boundingRect: sidebarEl.getBoundingClientRect()
                });
            }
        });
    } else {
        // 如果body不存在，等待DOM加载完成
        document.addEventListener('DOMContentLoaded', () => {
            document.body.style.position = 'relative';
            document.body.appendChild(sidebar);
            document.body.appendChild(toggle);
        });
    }
    
    // 确保样式正确应用
    requestAnimationFrame(() => {
        const sidebarEl = document.getElementById('ai-assistant-sidebar');
        const toggleEl = document.getElementById('ai-assistant-toggle');
        
        if (sidebarEl && toggleEl) {
            console.log('侧边栏样式检查:', {
                width: sidebarEl.offsetWidth,
                height: sidebarEl.offsetHeight,
                right: sidebarEl.style.right,
                display: window.getComputedStyle(sidebarEl).display,
                position: window.getComputedStyle(sidebarEl).position,
                zIndex: window.getComputedStyle(sidebarEl).zIndex
            });
        }
    });
    
    return { sidebar, toggle };
}

// 初始化事件监听
function initializeEvents(sidebar, toggle) {
    if (!sidebar || !toggle) {
        console.error('Sidebar or toggle not found');
        return;
    }

    // 等待DOM完全加载
    const initElements = () => {
        const elements = {
            closeButton: sidebar.querySelector('.ai-assistant-close'),
            settingsButton: sidebar.querySelector('.ai-assistant-settings'),
            themeButton: sidebar.querySelector('.ai-assistant-theme'),
            settingsBackButton: sidebar.querySelector('.settings-back'),
            input: sidebar.querySelector('input[type="text"]'),
            sendButton: sidebar.querySelector('.ai-assistant-send'),
            messagesContainer: sidebar.querySelector('.ai-assistant-messages'),
            chatPanel: sidebar.querySelector('.chat-panel'),
            settingsPanel: sidebar.querySelector('.settings-panel'),
            aiTypeSelect: sidebar.querySelector('.ai-type-select'),
            ollamaSettings: sidebar.querySelector('.ollama-settings'),
            openaiSettings: sidebar.querySelector('.openai-settings'),
            saveSettingsButton: sidebar.querySelector('.save-settings'),
            testButton: sidebar.querySelector('#test-model'),
            testPrompt: sidebar.querySelector('#test-prompt'),
            testResult: sidebar.querySelector('#test-result'),
            testStatus: sidebar.querySelector('#test-status'),
            testSpinner: sidebar.querySelector('.test-spinner'),
            testOllamaButton: sidebar.querySelector('.test-ollama-connection'),
            themeToggle: sidebar.querySelector('.theme-toggle'),
            themeToggleDot: sidebar.querySelector('.theme-toggle-dot'),
            clearChatButton: sidebar.querySelector('.ai-assistant-clear-chat')
        };

        // 检查所有必需的元素是否存在
        const missingElements = Object.entries(elements)
            .filter(([key, element]) => !element && !key.startsWith('test'))
            .map(([key]) => key);

        if (missingElements.length > 0) {
            console.error('Missing required elements:', missingElements.join(', '));
            return null;
        }

        return elements;
    };

    // 获取所有元素
    const elements = initElements();
    if (!elements) {
        console.error('Failed to initialize elements');
        return;
    }

    // 切换侧边栏
    function toggleSidebar() {
        const sidebar = document.getElementById('ai-assistant-sidebar');
        const toggle = document.getElementById('ai-assistant-toggle');
        
        if (!sidebar || !toggle) {
            console.error('找不到侧边栏或切换按钮元素');
            return;
        }
        
        const isVisible = sidebar.style.right === '0px';
        const computedStyle = window.getComputedStyle(sidebar);
        
        console.log('切换前状态:', {
            isVisible,
            sidebarRight: sidebar.style.right,
            computedRight: computedStyle.right,
            toggleRight: toggle.style.right,
            display: computedStyle.display,
            visibility: computedStyle.visibility,
            opacity: computedStyle.opacity
        });
        
        if (isVisible) {
            sidebar.style.right = '-400px';
            toggle.style.right = '0px';
        } else {
            sidebar.style.right = '0px';
            toggle.style.right = '400px';
        }
        
        // 确保样式变化已应用
        requestAnimationFrame(() => {
            const newComputedStyle = window.getComputedStyle(sidebar);
            console.log('切换后状态:', {
                sidebarRight: sidebar.style.right,
                computedRight: newComputedStyle.right,
                toggleRight: toggle.style.right,
                display: newComputedStyle.display,
                visibility: newComputedStyle.visibility,
                opacity: newComputedStyle.opacity
            });
        });
    }
    
    // 切换设置面板
    function toggleSettings() {
        elements.chatPanel.classList.toggle('hidden');
        elements.settingsPanel.classList.toggle('hidden');
    }
    
    // 切换AI服务类型设置
    function updateAITypeSettings() {
        const type = elements.aiTypeSelect.value;
        elements.ollamaSettings.classList.toggle('hidden', type !== 'ollama');
        elements.openaiSettings.classList.toggle('hidden', type !== 'openai');
    }
    
    // 加载设置
    async function loadSettings() {
        try {
            console.log('从全局设置加载设置');
            
            // 从background.js获取全局设置
            const response = await chrome.runtime.sendMessage({ action: 'getGlobalSettings' });
            
            if (!response || !response.success) {
                throw new Error('获取全局设置失败');
            }
            
            const settings = response.settings;
            console.log('成功加载全局设置:', settings);
            
            // 更新UI
            elements.aiTypeSelect.value = settings.aiType;
            updateAITypeSettings();
            
            // 根据AI类型显示不同的设置面板
            if (settings.aiType === 'ollama') {
                const ollamaModel = sidebar.querySelector('.ollama-model');
                const ollamaUrl = sidebar.querySelector('.ollama-endpoint');
                if (ollamaModel) ollamaModel.value = settings.ollamaModel;
                if (ollamaUrl) ollamaUrl.value = settings.ollamaUrl;
            } else if (settings.aiType === 'openai') {
                const openaiKey = sidebar.querySelector('.openai-api-key');
                const openaiModel = sidebar.querySelector('.openai-model');
                if (openaiKey) openaiKey.value = settings.openaiKey;
                if (openaiModel) openaiModel.value = settings.openaiModel;
            } else if (settings.aiType === 'custom') {
                const customUrl = sidebar.querySelector('.custom-url');
                const customKey = sidebar.querySelector('.custom-key');
                if (customUrl) customUrl.value = settings.customUrl;
                if (customKey) customKey.value = settings.customKey;
            }
            
            const systemPrompt = sidebar.querySelector('.system-prompt');
            if (systemPrompt) systemPrompt.value = settings.systemPrompt;
            
            return settings;
        } catch (error) {
            console.error('加载设置失败:', error);
            showToast('加载设置失败: ' + error.message, 'error');
            return null;
        }
    }
    
    // 保存设置
    async function saveSettings() {
        try {
            const systemPrompt = sidebar.querySelector('.system-prompt');
            const settings = {
                aiType: elements.aiTypeSelect.value,
                systemPrompt: systemPrompt ? systemPrompt.value : ''
            };
            
            // 根据AI类型获取不同的设置
            if (settings.aiType === 'ollama') {
                const ollamaModel = sidebar.querySelector('.ollama-model');
                const ollamaUrl = sidebar.querySelector('.ollama-endpoint');
                settings.ollamaModel = ollamaModel ? ollamaModel.value : 'llama3';
                settings.ollamaUrl = ollamaUrl ? ollamaUrl.value : 'http://localhost:11434';
            } else if (settings.aiType === 'openai') {
                const openaiKey = sidebar.querySelector('.openai-api-key');
                const openaiModel = sidebar.querySelector('.openai-model');
                settings.openaiKey = openaiKey ? openaiKey.value : '';
                settings.openaiModel = openaiModel ? openaiModel.value : 'gpt-3.5-turbo';
            } else if (settings.aiType === 'custom') {
                const customUrl = sidebar.querySelector('.custom-url');
                const customKey = sidebar.querySelector('.custom-key');
                settings.customUrl = customUrl ? customUrl.value : '';
                settings.customKey = customKey ? customKey.value : '';
            }
            
            console.log('保存设置到全局:', settings);
            
            // 保存到background.js的全局设置
            const response = await chrome.runtime.sendMessage({ 
                action: 'saveGlobalSettings', 
                settings 
            });
            
            if (!response || !response.success) {
                throw new Error('保存全局设置失败');
            }
            
            // 如果AI服务已初始化，重新加载设置
            if (window.UKYO_aiService) {
                await window.UKYO_aiService.loadSettings();
            }
            
            showToast('设置已保存');
            toggleSettings(); // 返回聊天界面
            
            return true;
        } catch (error) {
            console.error('保存设置失败:', error);
            showToast('保存设置失败: ' + error.message, 'error');
            return false;
        }
    }
    
    // 显示提示信息
    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `fixed bottom-4 right-4 px-4 py-2 rounded-lg shadow-lg z-[999999] ${
            type === 'success' ? 'bg-green-500' : 'bg-red-500'
        } text-white`;
        toast.textContent = message;
        
        // 确保移除之前的toast
        const existingToast = document.querySelector('.toast-message');
        if (existingToast) {
            existingToast.remove();
        }
        
        toast.classList.add('toast-message');
        document.body.appendChild(toast);
        
        // 添加淡出动画
        toast.style.transition = 'opacity 0.5s ease-in-out';
        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 500);
        }, 2000);
    }
    
    // 获取对话历史
    async function getConversationHistory() {
        try {
            console.log('从全局获取对话历史');
            
            // 从background.js获取全局对话历史
            const response = await chrome.runtime.sendMessage({ action: 'getConversationHistory' });
            
            if (!response || !response.success) {
                console.warn('获取全局对话历史失败，使用空历史');
                return [];
            }
            
            console.log('成功获取全局对话历史:', response.history);
            return response.history || [];
        } catch (error) {
            console.error('获取对话历史失败:', error);
            return [];
        }
    }
    
    // 添加消息到对话
    async function addMessage(text, isUser = false, type = 'normal') {
        // 创建消息元素
        const messageElement = document.createElement('div');
        messageElement.className = `ai-assistant-message ${isUser ? 'user' : 'assistant'} ${type}`;
        
        // 设置消息内容
        const contentElement = document.createElement('div');
        contentElement.className = 'ai-assistant-message-content';
        
        // 处理不同类型的消息
        if (type === 'error') {
            const errorDiv = document.createElement('div');
            errorDiv.className = 'error-message';
            errorDiv.textContent = text;
            contentElement.appendChild(errorDiv);
        } else if (type === 'loading') {
            contentElement.innerHTML = `
                <div class="loading-message">
                    <div class="loading-dots">
                        <span></span><span></span><span></span>
                    </div>
                </div>
            `;
        } else {
            contentElement.textContent = text;
        }
        
        messageElement.appendChild(contentElement);
        elements.messagesContainer.appendChild(messageElement);
        
        // 滚动到底部
        elements.messagesContainer.scrollTop = elements.messagesContainer.scrollHeight;
        
        // 更新对话历史并同步到全局
        try {
            // 获取当前对话历史
            const history = await getConversationHistory();
            
            // 添加新消息（除非是错误或加载消息）
            if (type !== 'error' && type !== 'loading') {
                history.push({
                    role: isUser ? 'user' : 'assistant',
                    content: text
                });
                
                // 限制历史记录长度，保留最近的20条消息
                const maxHistoryLength = 20;
                if (history.length > maxHistoryLength) {
                    history.splice(0, history.length - maxHistoryLength);
                }
                
                // 更新全局对话历史
                await chrome.runtime.sendMessage({ 
                    action: 'updateConversationHistory', 
                    history 
                });
            }
        } catch (error) {
            console.error('更新对话历史失败:', error);
        }
        
        return messageElement;
    }
    
    // 发送消息
    async function sendMessage() {
        console.log('sendMessage函数被调用');
        console.log('发送按钮状态:', {
            disabled: elements.sendButton.disabled,
            innerHTML: elements.sendButton.innerHTML,
            eventListeners: '无法直接查看，但已绑定'
        });
        
        const message = elements.input.value.trim();
        if (!message) {
            console.log('消息为空，不发送');
            return;
        }
        
        // 禁用发送按钮，显示加载状态
        elements.sendButton.disabled = true;
        elements.sendButton.innerHTML = `
            <svg class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
        `;
        
        // 添加用户消息
        addMessage(message, true);
        elements.input.value = '';
        
        try {
            // 检查AI服务是否已初始化
            if (!window.UKYO_aiService) {
                console.error('AI服务未初始化，尝试重新创建实例...');
                
                // 尝试重新创建AI服务实例
                if (window.UKYO_aiService_CLASS) {
                    console.log('找到UKYO_aiService_CLASS，创建实例');
                    window.UKYO_aiService = new window.UKYO_aiService_CLASS();
                    console.log('AI服务实例已创建:', window.UKYO_aiService);
                    
                    // 初始化新创建的实例
                    await window.UKYO_aiService.initialize();
                } else {
                    // 如果找不到类定义，尝试通知background.js重新注入脚本
                    console.error('找不到UKYO_aiService_CLASS，尝试重新注入脚本');
                    await chrome.runtime.sendMessage({ action: 'reloadScripts' });
                    throw new Error('AI服务未初始化，请重试');
                }
            }

            // 确保AI服务已经初始化
            if (!window.UKYO_aiService.initialized) {
                console.log('正在初始化AI服务...');
                try {
                    await window.UKYO_aiService.initialize();
                } catch (initError) {
                    console.error('AI服务初始化失败:', initError);
                    throw new Error(`AI服务初始化失败: ${initError.message}`);
                }
            }

            // 检查初始化状态
            if (!window.UKYO_aiService.initialized) {
                throw new Error('AI服务初始化失败');
            }

            console.log('开始处理消息:', message);
            
            // 获取对话历史
            const history = await getConversationHistory();
            console.log('对话历史:', history);
            
            // 调用AI服务处理消息
            const response = await window.UKYO_aiService.chat(message, history);
            
            if (!response || !response.text) {
                throw new Error('AI返回的响应格式不正确');
            }

            addMessage(response.text);
            console.log('AI返回的响应:', response);
            
            // 如果AI返回了操作指令，执行它
            if (response.operation) {
                const { operation, params } = response.operation;
                const result = await executeOperation(operation, params);
                
                if (!result.success) {
                    addMessage(`操作失败: ${result.error}`);
                }
            }
        } catch (error) {
            console.error('Send message error:', error);
            let errorMessage = error.message;
            
            // 根据错误类型显示不同的错误信息
            if (error.message.includes('Failed to fetch')) {
                errorMessage = '无法连接到AI服务，请检查：\n1. 服务是否已启动\n2. 网络连接是否正常\n3. 服务地址是否正确';
            } else if (error.message.includes('API错误')) {
                errorMessage = `AI服务返回错误：${error.message}`;
            }
            
            addMessage(`错误: ${errorMessage}`, false, 'error');
        } finally {
            // 恢复发送按钮状态
            elements.sendButton.disabled = false;
            elements.sendButton.innerHTML = `
                <span>发送</span>
                <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
                </svg>
            `;
        }
    }
    
    // 测试模型功能
    async function testModel() {
        // 检查测试相关元素是否存在
        if (!elements.testPrompt || !elements.testButton || !elements.testSpinner || 
            !elements.testStatus || !elements.testResult) {
            console.error('测试相关元素不存在，无法执行测试');
            return;
        }
        
        const prompt = elements.testPrompt.value.trim();
        if (!prompt) return;
        
        try {
            // 显示加载状态
            elements.testButton.disabled = true;
            elements.testSpinner.classList.remove('hidden');
            elements.testStatus.textContent = '测试中...';
            elements.testResult.classList.add('hidden');
            
            const startTime = performance.now();
            
            // 获取当前设置
            const settings = {
                aiType: elements.aiTypeSelect.value,
                ollamaModel: sidebar.querySelector('.ollama-model').value,
                ollamaUrl: sidebar.querySelector('.ollama-endpoint').value,
                openaiKey: elements.openaiSettings.querySelector('.openai-api-key').value,
                openaiModel: elements.openaiSettings.querySelector('.openai-model').value,
                customUrl: sidebar.querySelector('.custom-url').value,
                customKey: sidebar.querySelector('.custom-key').value
            };
            
            let data;
            switch (settings.aiType) {
                case 'ollama':
                    const ollamaResponse = await chrome.runtime.sendMessage({
                        action: 'queryOllama',
                        prompt: prompt,
                        settings: {
                            ollamaUrl: settings.ollamaUrl,
                            ollamaModel: settings.ollamaModel
                        }
                    });
                    if (!ollamaResponse.success) {
                        throw new Error(ollamaResponse.error);
                    }
                    data = { message: { content: ollamaResponse.data } };
                    break;
                    
                case 'openai':
                    const openaiResponse = await fetch('https://api.openai.com/v1/chat/completions', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${settings.openaiKey}`
                        },
                        body: JSON.stringify({
                            model: settings.openaiModel,
                            messages: [{ role: 'user', content: prompt }]
                        })
                    });
                    if (!openaiResponse.ok) {
                        throw new Error(`API错误: ${openaiResponse.statusText}`);
                    }
                    data = await openaiResponse.json();
                    break;
                    
                case 'custom':
                    const customResponse = await fetch(settings.customUrl, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${settings.customKey}`
                        },
                        body: JSON.stringify({
                            messages: [{ role: 'user', content: prompt }]
                        })
                    });
                    if (!customResponse.ok) {
                        throw new Error(`API错误: ${customResponse.statusText}`);
                    }
                    data = await customResponse.json();
                    break;
            }
            
            const endTime = performance.now();
            const responseTime = ((endTime - startTime) / 1000).toFixed(2);
            
            // 显示结果
            elements.testResult.classList.remove('hidden');
            elements.testResult.querySelector('.bg-slate-50').textContent = settings.aiType === 'openai' 
                ? data.choices[0].message.content
                : data.message?.content || data.response;
            
            elements.testResult.querySelector('.response-time').textContent = `${responseTime}s`;
            elements.testResult.querySelector('.token-count').textContent = data.usage?.total_tokens || 'N/A';
            
            elements.testStatus.textContent = '测试成功';
            elements.testStatus.className = 'text-xs text-green-500';
            
        } catch (error) {
            console.error('Test error:', error);
            elements.testStatus.textContent = `测试失败: ${error.message}`;
            elements.testStatus.className = 'text-xs text-red-500';
            elements.testResult.classList.add('hidden');
        } finally {
            elements.testButton.disabled = false;
            elements.testSpinner.classList.add('hidden');
        }
    }

    // 测试Ollama连接
    async function testOllamaConnection() {
        // 检查测试按钮是否存在
        if (!elements.testOllamaButton) {
            console.error('测试Ollama连接按钮不存在，无法执行测试');
            return;
        }
        
        const ollamaUrl = sidebar.querySelector('.ollama-endpoint').value;
        const statusElement = sidebar.querySelector('.ollama-connection-status');
        const testButton = sidebar.querySelector('.test-ollama-connection');
        
        try {
            testButton.disabled = true;
            statusElement.textContent = '测试中...';
            statusElement.className = 'ollama-connection-status text-sm mt-1 text-slate-500';
            
            const response = await chrome.runtime.sendMessage({
                action: 'queryOllama',
                prompt: '你好'
            });
            
            if (response.success) {
                statusElement.textContent = '连接成功！';
                statusElement.className = 'ollama-connection-status text-sm mt-1 text-green-500';
                showToast('Ollama连接测试成功', 'success');
            } else {
                throw new Error(response.error || '连接失败');
            }
        } catch (error) {
            console.error('Ollama connection test failed:', error);
            statusElement.textContent = `连接失败: ${error.message}`;
            statusElement.className = 'ollama-connection-status text-sm mt-1 text-red-500';
            showToast('Ollama连接测试失败', 'error');
        } finally {
            testButton.disabled = false;
        }
    }

    // 添加暗色模式切换功能
    function toggleDarkMode() {
        const isDarkMode = sidebar.classList.toggle('dark-mode');
        
        // 更新UI元素
        if (isDarkMode) {
            sidebar.querySelectorAll('.bg-white').forEach(el => {
                el.classList.remove('bg-white');
                el.classList.add('dark:bg-slate-800');
            });
            
            sidebar.querySelectorAll('.bg-slate-50').forEach(el => {
                el.classList.remove('bg-slate-50');
                el.classList.add('dark:bg-slate-700');
            });
            
            sidebar.querySelectorAll('.text-slate-800, .text-slate-700, .text-slate-600').forEach(el => {
                el.classList.add('dark:text-white');
            });
            
            sidebar.querySelectorAll('.border-slate-200').forEach(el => {
                el.classList.add('dark:border-slate-700');
            });
            
            // 更新主题切换按钮
            if (elements.themeToggleDot) {
                elements.themeToggleDot.style.transform = 'translateX(1.25rem)';
                elements.themeToggle.classList.remove('bg-slate-200');
                elements.themeToggle.classList.add('bg-blue-500');
            }
        } else {
            sidebar.querySelectorAll('.dark\\:bg-slate-800').forEach(el => {
                el.classList.add('bg-white');
                el.classList.remove('dark:bg-slate-800');
            });
            
            sidebar.querySelectorAll('.dark\\:bg-slate-700').forEach(el => {
                el.classList.add('bg-slate-50');
                el.classList.remove('dark:bg-slate-700');
            });
            
            sidebar.querySelectorAll('.dark\\:text-white').forEach(el => {
                el.classList.remove('dark:text-white');
            });
            
            sidebar.querySelectorAll('.dark\\:border-slate-700').forEach(el => {
                el.classList.remove('dark:border-slate-700');
            });
            
            // 更新主题切换按钮
            if (elements.themeToggleDot) {
                elements.themeToggleDot.style.transform = 'translateX(0)';
                elements.themeToggle.classList.add('bg-slate-200');
                elements.themeToggle.classList.remove('bg-blue-500');
            }
        }
        
        // 保存主题设置
        chrome.storage.local.set({ darkMode: isDarkMode });
    }
    
    // 初始化主题
    function initTheme() {
        chrome.storage.local.get(['darkMode'], function(result) {
            if (result.darkMode) {
                toggleDarkMode();
            }
        });
    }
    
    // 绑定主题切换事件
    if (elements.themeButton) {
        elements.themeButton.addEventListener('click', toggleDarkMode);
    }
    
    if (elements.themeToggle) {
        elements.themeToggle.addEventListener('click', toggleDarkMode);
    }
    
    // 清空聊天记录
    if (elements.clearChatButton) {
        elements.clearChatButton.addEventListener('click', () => {
            elements.messagesContainer.innerHTML = '';
            showToast('聊天记录已清空');
        });
    }
    
    // 初始化主题
    initTheme();
    
    // Store event handlers for proper cleanup
    const handlers = {
        toggleSidebar: toggleSidebar,
        toggleSettings: toggleSettings,
        updateAITypeSettings: updateAITypeSettings,
        saveSettings: saveSettings,
        testModel: testModel,
        testOllamaConnection: testOllamaConnection,
        sendButtonClick: function(e) {
            console.log('发送按钮被点击', e);
            sendMessage();
        },
        inputKeypress: (e) => {
            if (e.key === 'Enter') {
                console.log('输入框回车键被按下');
                sendMessage();
            }
        }
    };
    
    // 清理现有事件监听器
    const cleanupEvents = () => {
        console.log('清理现有事件监听器');
        toggle?.removeEventListener('click', handlers.toggleSidebar);
        elements.closeButton?.removeEventListener('click', handlers.toggleSidebar);
        elements.settingsButton?.removeEventListener('click', handlers.toggleSettings);
        elements.settingsBackButton?.removeEventListener('click', handlers.toggleSettings);
        elements.aiTypeSelect?.removeEventListener('change', handlers.updateAITypeSettings);
        elements.saveSettingsButton?.removeEventListener('click', handlers.saveSettings);
        elements.testButton?.removeEventListener('click', handlers.testModel);
        elements.sendButton?.removeEventListener('click', handlers.sendButtonClick);
        elements.input?.removeEventListener('keypress', handlers.inputKeypress);
        elements.testOllamaButton?.removeEventListener('click', handlers.testOllamaConnection);
    };

    // 添加新的事件监听器
    cleanupEvents();
    console.log('开始添加新的事件监听器');
    
    toggle.addEventListener('click', handlers.toggleSidebar);
    elements.closeButton.addEventListener('click', handlers.toggleSidebar);
    elements.settingsButton.addEventListener('click', handlers.toggleSettings);
    elements.settingsBackButton.addEventListener('click', handlers.toggleSettings);
    elements.aiTypeSelect.addEventListener('change', handlers.updateAITypeSettings);
    elements.saveSettingsButton.addEventListener('click', handlers.saveSettings);
    if (elements.testButton) {
        elements.testButton.addEventListener('click', handlers.testModel);
    }
    
    // 确保发送按钮事件绑定正确
    console.log('绑定发送按钮点击事件');
    elements.sendButton.addEventListener('click', handlers.sendButtonClick);
    
    if (elements.testOllamaButton) {
        elements.testOllamaButton.addEventListener('click', handlers.testOllamaConnection);
    }
    
    // 确保输入框回车事件绑定正确
    elements.input.addEventListener('keypress', handlers.inputKeypress);

    // 添加欢迎消息
    if (!elements.messagesContainer.hasChildNodes()) {
        addMessage("你好！我是你的页面助手，有什么可以帮你的吗？");
    }
    
    // 加载设置
    loadSettings();
    
    // 返回清理函数
    return cleanupEvents;
}

// 初始化侧边栏
function initializeSidebar() {
    try {
        console.log('initializeSidebar函数被调用');
        
        // 检查AI服务是否已初始化
        if (!window.UKYO_aiService) {
            console.log('AI服务未初始化，尝试创建实例');
            if (window.UKYO_aiService_CLASS) {
                console.log('找到UKYO_aiService_CLASS，创建实例');
                window.UKYO_aiService = new window.UKYO_aiService_CLASS();
                console.log('AI服务实例已创建:', window.UKYO_aiService);
            } else {
                console.error('找不到UKYO_aiService_CLASS，无法创建AI服务实例');
            }
        } else {
            console.log('AI服务已存在:', window.UKYO_aiService);
        }
        
        // 确保在DOM加载完成后再创建侧边栏
        if (document.readyState === 'loading') {
            console.log('等待DOM加载完成...');
            document.addEventListener('DOMContentLoaded', () => {
                console.log('DOM加载完成，开始创建侧边栏...');
                const { sidebar, toggle } = createSidebar();
                const cleanup = initializeEvents(sidebar, toggle);
                window._aiAssistantCleanup = cleanup;
                setupMessageListeners();
            });
        } else {
            console.log('DOM已加载，直接创建侧边栏...');
            const { sidebar, toggle } = createSidebar();
            const cleanup = initializeEvents(sidebar, toggle);
            window._aiAssistantCleanup = cleanup;
            setupMessageListeners();
        }
    } catch (error) {
        console.error('初始化侧边栏失败:', error);
    }
}

// 设置消息监听器
function setupMessageListeners() {
    chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
        console.log('收到消息:', request);
        if (request.action === 'toggleSidebar') {
            // 每次都重新获取DOM元素
            const sidebar = document.getElementById('ai-assistant-sidebar');
            const toggle = document.getElementById('ai-assistant-toggle');
            
            if (!sidebar || !toggle) {
                console.error('找不到侧边栏或切换按钮元素');
                sendResponse({ success: false, error: 'Elements not found' });
                return true;
            }

            // 获取当前计算样式
            const computedStyle = window.getComputedStyle(sidebar);
            const isVisible = sidebar.style.right === '0px';
            
            console.log('切换前状态:', {
                isVisible,
                sidebarRight: sidebar.style.right,
                computedRight: computedStyle.right,
                toggleRight: toggle.style.right,
                display: computedStyle.display,
                visibility: computedStyle.visibility,
                opacity: computedStyle.opacity
            });

            // 强制设置显示属性
            sidebar.style.display = 'flex';
            sidebar.style.visibility = 'visible';
            sidebar.style.opacity = '1';
            
            if (isVisible) {
                sidebar.style.right = '-400px';
                toggle.style.right = '0px';
            } else {
                sidebar.style.right = '0px';
                toggle.style.right = '400px';
            }

            // 使用 requestAnimationFrame 确保样式已应用
            requestAnimationFrame(() => {
                const newComputedStyle = window.getComputedStyle(sidebar);
                console.log('切换后状态:', {
                    sidebarRight: sidebar.style.right,
                    computedRight: newComputedStyle.right,
                    toggleRight: toggle.style.right,
                    display: newComputedStyle.display,
                    visibility: newComputedStyle.visibility,
                    opacity: newComputedStyle.opacity
                });
            });

            sendResponse({ success: true });
        }
        return true;
    });
}

// 清理现有实例
if (window._aiAssistantCleanup) {
    console.log('清理现有侧边栏实例...');
    window._aiAssistantCleanup();
}

// 启动初始化
console.log('开始初始化侧边栏...');
initializeSidebar(); 