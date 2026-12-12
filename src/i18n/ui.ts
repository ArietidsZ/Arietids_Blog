/** Blog interface strings. */
const zh = {
  'copy.failed': '复制失败',

  'nav.label': '主导航',
  'nav.skip': '跳到正文',
  'nav.menu': '菜单',
  'nav.close': '关闭菜单',
  'nav.home': '首页',

  'theme.toggle': '切换日夜主题',
  'motion.pause': '暂停动画',
  'lang.switch': 'English',
  'lang.short': 'EN',

  'notes.title': '观测手记',
  'notes.lede': '我在上海交通大学读人工智能专业。这里记下做工具时遇到的难题、课堂上没算完的例子，以及读论文时留下的问题。',
  'notes.latest': '读最新一篇',
  'notes.elsewhere': '从这里开始',
  'notes.draft': '待审批',
  'notes.back': '全部文章',
  'notes.updated': '更新于',
  'notes.otherLang': '英文版',
  'notes.all': '全部',
  'notes.categories': '博客分类',
  'notes.rss': '订阅 RSS',
  'notes.count': '{n} 篇文章',
  'notes.none': '文章正在准备中。这里有一些已经公开的作品。',
  'notes.noneInCategory': '这个分类还没有文章。可以先看看相关作品。',
  'notes.contents': '目录',
  'notes.tags': '标签',
  'notes.older': '上一篇',
  'notes.newer': '下一篇',
  'notes.articles': '文章导航',
  'notes.minutes': '{n} 分钟读完',
  'notes.homepage': '个人主页',
  'code.copy': '复制代码',
  'code.copied': '已复制',

  'footer.top': '回到顶部',

  'preview.label': '预览模式',
  'preview.pending': '{n} 项待确认',
  'preview.marks': '标记',
  'preview.hint': '虚线框里的内容还没确认公开，生产构建不会包含它们。',

  '404.title': '页面不存在',
  '404.body': '这个地址没有公开的内容。',
  '404.home': '回到首页',
  '404.echo': '无回波',
} as const;

export type UiKey = keyof typeof zh;

const en: Record<UiKey, string> = {
  'copy.failed': 'Copy failed',

  'nav.label': 'Main',
  'nav.skip': 'Skip to content',
  'nav.menu': 'Menu',
  'nav.close': 'Close menu',
  'nav.home': 'Home',

  'theme.toggle': 'Switch between night and day',
  'motion.pause': 'Pause animation',
  'lang.switch': '中文',
  'lang.short': '中文',

  'notes.title': 'Field Notes',
  'notes.lede': 'I study AI at Shanghai Jiao Tong University. I write about bugs I’ve tracked down, examples worth working through and questions left open by papers.',
  'notes.latest': 'Read the latest',
  'notes.elsewhere': 'Start here',
  'notes.draft': 'Awaiting approval',
  'notes.back': 'All posts',
  'notes.updated': 'Updated',
  'notes.otherLang': 'Chinese version',
  'notes.all': 'All',
  'notes.categories': 'Blog categories',
  'notes.rss': 'Subscribe via RSS',
  'notes.count': '{n} articles',
  'notes.none': 'The first posts are in progress. In the meantime, explore my published work.',
  'notes.noneInCategory': 'No posts in this category yet. Here’s a related piece of work.',
  'notes.contents': 'On this page',
  'notes.tags': 'Tags',
  'notes.older': 'Older',
  'notes.newer': 'Newer',
  'notes.articles': 'Article navigation',
  'notes.minutes': '{n} min read',
  'notes.homepage': 'Personal site',
  'code.copy': 'Copy code',
  'code.copied': 'Copied',

  'footer.top': 'Back to top',

  'preview.label': 'Preview',
  'preview.pending': '{n} items awaiting approval',
  'preview.marks': 'Marks',
  'preview.hint': 'Dashed outlines mark content that is not approved yet. Production builds leave it out.',

  '404.title': 'Page not found',
  '404.body': 'Nothing is published at this address.',
  '404.home': 'Back home',
  '404.echo': 'No echo',
};

export const ui = { zh, en } as const;
