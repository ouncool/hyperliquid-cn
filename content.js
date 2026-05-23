// content.js — Hyperliquid 中文标注注入逻辑

const INJECTED_ATTR = 'data-cn-injected';
const CN_TEXT_ATTR = 'data-cn-text'; // 记录注入时的 ticker，用于检测变化
const CN_SPAN_CLASS = 'hl-cn-name';

/**
 * 创建中文标注 span
 */
function createCnSpan(cnName) {
  const span = document.createElement('span');
  span.className = CN_SPAN_CLASS;
  span.textContent = cnName;
  return span;
}

/**
 * 在目标元素后插入或更新中文标注
 * 支持文本变化时的更新
 */
function injectAfter(el, cnName) {
  if (!el) return;

  const currentText = el.textContent.trim();

  // 已注入且文本未变化 → 跳过
  if (el.hasAttribute(INJECTED_ATTR) && el.getAttribute(CN_TEXT_ATTR) === currentText) {
    return;
  }

  // 标记已注入，记录当前 ticker
  el.setAttribute(INJECTED_ATTR, '1');
  el.setAttribute(CN_TEXT_ATTR, currentText);

  // 移除旧的中文标注
  const oldSpan = el.nextElementSibling;
  if (oldSpan && oldSpan.classList.contains(CN_SPAN_CLASS)) {
    oldSpan.remove();
  }

  const span = createCnSpan(cnName);
  el.insertAdjacentElement('afterend', span);
}

/**
 * 扫描并注入所有目标位置
 */
function scanAndInject() {
  // 1. 市场列表表格中的交易对名称
  // 结构: tr > td > div(flex) > div(纯文本 "NVDA-USDC")
  injectMarketList();

  // 2. 顶部交易对名称（当前选中的交易对）
  injectHeaderPair();

  // 3. 下单区的币种名
  injectOrderArea();

  // 4. 市场搜索弹窗中的名称
  injectSearchModal();
}

/**
 * 注入市场列表表格
 */
function injectMarketList() {
  // 找到所有纯文本的 div，内容匹配交易对格式
  const allDivs = document.querySelectorAll('div');
  for (const div of allDivs) {
    if (div.children.length !== 0) continue;

    const text = div.textContent.trim();
    // 匹配交易对格式: XXX-USDC / XXX-USDT / XXX-USDH（也支持 cash:HOOD 等前缀）
    if (/^[A-Z0-9&.\-:]+-(USDC|USDT|USDH)$/i.test(text)) {
      const cnName = getChineseName(text);
      if (cnName) {
        injectAfter(div, cnName);
      }
    }
  }
}

/**
 * 注入顶部当前交易对名称
 */
function injectHeaderPair() {
  // 顶部: div.sc-bjfHbI 内含 "HYPE-USDC" 等
  const headerDivs = document.querySelectorAll('div.sc-bjfHbI, div[class*="sc-bjfHbI"]');
  for (const div of headerDivs) {
    if (div.children.length !== 0) continue;

    const text = div.textContent.trim();
    if (/^[A-Z0-9&.\-:]+-(USDC|USDT|USDH)$/i.test(text)) {
      const cnName = getChineseName(text);
      if (cnName) {
        injectAfter(div, cnName);
      }
    }
  }
}

/**
 * 注入下单区币种名（仅基础 ticker 如 "HYPE"）
 */
function injectOrderArea() {
  // 下单区: div.sc-gikAfH 内含 "HYPE" 等
  const orderDivs = document.querySelectorAll('div.sc-gikAfH, div[class*="sc-gikAfH"]');
  for (const div of orderDivs) {
    if (div.children.length !== 0) continue;

    const text = div.textContent.trim();
    // 仅大写字母/数字 ticker，不含 "-" 后缀
    if (/^[A-Z0-9&.]{2,10}$/.test(text)) {
      const cnName = getChineseName(text);
      if (cnName) {
        injectAfter(div, cnName);
      }
    }
  }
}

/**
 * 注入搜索弹窗
 */
function injectSearchModal() {
  // 搜索弹窗的结构可能与市场列表不同
  // 先用通用方式扫描
  const modalDivs = document.querySelectorAll('[class*="Modal"] div, [class*="modal"] div, [class*="dialog"] div');
  for (const div of modalDivs) {
    if (div.hasAttribute(INJECTED_ATTR)) continue;
    if (div.children.length !== 0) continue;

    const text = div.textContent.trim();
    if (/^[A-Z0-9&.]+-(USDC|USDT|USDH)$/i.test(text)) {
      const cnName = getChineseName(text);
      if (cnName) {
        injectAfter(div, cnName);
      }
    }
  }
}

/**
 * MutationObserver: 监听 DOM 变化，自动注入新增/变更元素
 */
const observer = new MutationObserver((mutations) => {
  let shouldScan = false;
  for (const mutation of mutations) {
    if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
      shouldScan = true;
      break;
    }
    // SPA 只改文本内容（如切换交易对），需要重新检查
    if (mutation.type === 'characterData') {
      shouldScan = true;
      break;
    }
  }
  if (shouldScan) {
    requestAnimationFrame(scanAndInject);
  }
});

// 启动
function start() {
  // 初始扫描
  scanAndInject();

  // 观察整个 body 的子树变化
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true, // 监听文本内容变化
  });
}

// 等 DOM 就绪后启动
if (document.readyState === 'complete' || document.readyState === 'interactive') {
  // 延迟一点让 Hyperliquid 的 React 渲染完成
  setTimeout(start, 1500);
} else {
  document.addEventListener('DOMContentLoaded', () => {
    setTimeout(start, 1500);
  });
}
