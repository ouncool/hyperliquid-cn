// Hyperliquid 产品中文映射字典
// key 为 Hyperliquid 上的基础 ticker（不含 -USDC/-USDT/-USDH 后缀）

const CN_NAMES = {
  // ===== 美股 Stocks =====
  NVDA: '英伟达',
  TSLA: '特斯拉',
  AAPL: '苹果',
  MSFT: '微软',
  GOOGL: '谷歌',
  META: 'Meta',
  AMZN: '亚马逊',
  AMD: '超微半导体',
  INTC: '英特尔',
  MU: '美光科技',
  ORCL: '甲骨文',
  COIN: 'Coinbase',
  MSTR: '微策略',
  RKLB: 'Rocket Lab',
  PLTR: 'Palantir',
  BABA: '阿里巴巴',
  TSM: '台积电',
  AVGO: '博通',
  NFLX: '奈飞',
  HOOD: 'Robinhood',
  CRCL: 'Circle',
  CBRS: 'Cyberus',
  DRAM: 'DRAM',
  SNDK: '闪迪',
  CRWV: 'CrowdStrike',
  SKHYNIX: 'SK海力士',
  SAMSUNG: '三星电子',
  LLY: '礼来',
  RIVN: 'Rivian',
  HIMS: 'Hims',
  MRVL: 'Marvell',
  LITE: 'Lumentum',
  USAR: 'USAR',
  BIRD: 'BIRD',
  TENCENT: '腾讯',
  PURRDAT: 'Purrdat',
  ZM: 'Zoom',
  MEGA: 'MEGA',
  VVV: 'VVV',
  VOL: 'VOL',

  // ===== 指数 Indices =====
  'S&P500': '标普500',
  XYZ100: '纳斯达克100',
  USA500: '标普500',
  US500: '标普500',
  MAG7: '科技七巨头',
  JP225: '日经225',
  KR200: '韩国KOSPI 200',
  USTECH100: '纳斯达克100',
  DEFENSE: '国防指数',
  SEMIS: '半导体指数',
  SEMI: '半导体指数',
  BIOTECH: '生物科技指数',
  NUCLEAR: '核能指数',
  INFOTECH: '信息技术指数',
  ENERGY: '能源指数',
  USENERGY: '美国能源指数',
  SMALL2000: '罗素2000',
  ROBOT: '机器人指数',
  EWT: '台湾指数',
  EWY: '韩国ETF',
  EWJ: '日本ETF',
  XLE: '能源ETF',
  GLDMINE: '金矿指数',
  GOLDJM: '黄金',
  SILVERJM: '白银',

  // ===== 大宗商品 Commodities =====
  CL: '原油',
  NATGAS: '天然气',

  // ===== 贵金属 Metals =====
  GOLD: '黄金',
  SILVER: '白银',
  COPPER: '铜',
  PLATINUM: '铂金',
  URNM: '铀矿',

  // ===== 外汇 Forex =====
  JPY: '日元',
  EUR: '欧元',

  // ===== 预上市 Pre-IPO =====
  SPCX: 'SpaceX',

  // ===== 主流加密货币 Crypto =====
  BTC: '比特币',
  ETH: '以太坊',
  SOL: 'Solana',
  HYPE: 'Hyperliquid',
  BNB: '币安币',
  XRP: '瑞波币',
  DOGE: '狗狗币',
  ADA: '艾达币',
  AVAX: 'Avalanche',
  DOT: '波卡',
  LINK: 'Chainlink',
  MATIC: 'Polygon',
  UNI: 'Uniswap',
  ATOM: 'Cosmos',
  LTC: '莱特币',
  NEAR: 'NEAR',
  APT: 'Aptos',
  ARB: 'Arbitrum',
  OP: 'Optimism',
  SUI: 'Sui',
  SEI: 'Sei',
  TIA: 'Celestia',
  JUP: 'Jupiter',
  WIF: 'dogwifhat',
  PEPE: 'Pepe',
  FLOKI: 'Floki',
  SHIB: '柴犬币',
  TRX: '波场',
  FTM: 'Fantom',
  ALGO: 'Algorand',
  FIL: 'Filecoin',
  AAVE: 'Aave',
  MKR: 'Maker',
  SNX: 'Synthetix',
  COMP: 'Compound',
  CRV: 'Curve',
  LDO: 'Lido DAO',
  RPL: 'Rocket Pool',
  RUNE: 'THORChain',
  INJ: 'Injective',
  TAO: 'Bittensor',
  RENDER: 'Render',
  FET: 'Fetch.ai',
  WORLD: 'Worldcoin',
  ENA: 'Ethena',
  EIGEN: 'EigenLayer',
  PYTH: 'Pyth',
  ONDO: 'Ondo',
  PENDLE: 'Pendle',
  MEME: 'MEME',
};

/**
 * 从交易对文本中提取基础 ticker
 * "NVDA-USDC" → "NVDA"
 * "S&P500-USDC" → "S&P500"
 * "cash:HOOD-USDT" → "HOOD"（去掉 cash: 前缀）
 * "HYPE" → "HYPE"（已经是基础名）
 */
function extractBaseTicker(text) {
  if (!text) return null;
  let t = text.trim();
  // 去掉已知前缀（如 "cash:"）
  t = t.replace(/^[a-z]+:/i, '');
  // 去掉已知后缀
  t = t.replace(/-(USDC|USDT|USDH)$/i, '');
  return t || null;
}

/**
 * 获取中文名称
 */
function getChineseName(text) {
  const ticker = extractBaseTicker(text);
  if (!ticker) return null;
  return CN_NAMES[ticker.toUpperCase()] || null;
}
