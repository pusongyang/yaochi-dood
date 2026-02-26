// 移除 React 依赖，改用原生 JavaScript
function createThinkProcess(content) {
  // 创建容器元素
  const container = document.createElement('div');
  container.className = 'mt-3 mb-4 bg-slate-50 rounded-lg overflow-hidden border border-slate-200 shadow-sm transition-all duration-200 max-h-10';
  
  // 创建标题栏
  const header = document.createElement('div');
  header.className = 'flex items-center justify-between w-full px-3 py-2 text-sm text-slate-700 bg-slate-100 cursor-pointer hover:bg-slate-200 transition-colors duration-200 select-none';
  
  const title = document.createElement('span');
  title.className = 'font-medium';
  title.textContent = '推理过程';
  
  const icon = document.createElement('svg');
  icon.className = 'w-4 h-4 text-slate-600 transition-transform duration-200';
  icon.setAttribute('viewBox', '0 0 20 20');
  icon.setAttribute('fill', 'currentColor');
  
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('fill-rule', 'evenodd');
  path.setAttribute('d', 'M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z');
  path.setAttribute('clip-rule', 'evenodd');
  
  icon.appendChild(path);
  header.appendChild(title);
  header.appendChild(icon);
  
  // 创建内容区域
  const contentWrapper = document.createElement('div');
  contentWrapper.className = 'overflow-y-auto transition-all duration-200 h-0 opacity-0';
  
  const contentDiv = document.createElement('div');
  contentDiv.className = 'text-xs text-slate-600 p-3 whitespace-pre-wrap leading-relaxed';
  contentDiv.textContent = content;
  
  contentWrapper.appendChild(contentDiv);
  
  // 添加到容器
  container.appendChild(header);
  container.appendChild(contentWrapper);
  
  // 添加点击事件
  let isCollapsed = true;
  header.addEventListener('click', () => {
    isCollapsed = !isCollapsed;
    
    if (isCollapsed) {
      container.className = 'mt-3 mb-4 bg-slate-50 rounded-lg overflow-hidden border border-slate-200 shadow-sm transition-all duration-200 max-h-10';
      contentWrapper.className = 'overflow-y-auto transition-all duration-200 h-0 opacity-0';
      icon.className = 'w-4 h-4 text-slate-600 transition-transform duration-200';
    } else {
      container.className = 'mt-3 mb-4 bg-slate-50 rounded-lg overflow-hidden border border-slate-200 shadow-sm transition-all duration-200 max-h-[500px]';
      contentWrapper.className = 'overflow-y-auto transition-all duration-200 opacity-100';
      icon.className = 'w-4 h-4 text-slate-600 transition-transform duration-200 transform rotate-180';
    }
  });
  
  return container;
}

// 使用传统方式导出函数
window.UKYO_createThinkProcess = createThinkProcess; 