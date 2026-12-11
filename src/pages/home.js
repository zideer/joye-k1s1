import { chapters } from '../data/chapters.js';
import { friends } from '../data/characters.js';
import { categories } from '../data/categories.js';
import { site, seriesPlan } from '../data/site.js';
import { stories, getStoryOfDay } from '../data/stories/index.js';
import { miniStoryCard, storyCard } from '../components/story-card.js';
import { asset } from '../utils/asset.js';
import { escapeHTML, formatDate } from '../utils/dom.js';
import { icon } from '../utils/icons.js';
import { readCount } from '../utils/storage.js';

const hero = () => `
  <section class="hero">
    <div class="hero__text">
      <p class="eyebrow"><span class="eyebrow__line"></span>星光国际幼儿园 · 小一班 · 2022—2023</p>
      <h1 class="hero__title">你好，幼儿园！<br /><span class="hero__name">我是于佳宜。</span></h1>
      <p class="hero__subtitle">这是我三岁时的故事，也是我和好朋友们第一次相遇的地方。</p>
      <div class="hero__actions">
        <a class="button button--primary" href="#/stories">${icon('book')} 打开我的成长日记</a>
        <a class="button button--ghost" href="#/stories/1">${icon('play')} 从第一篇开始读</a>
      </div>
      <div class="hero__stats" aria-label="系列数据">
        <div><strong>35</strong><span>篇成长日记</span></div>
        <div><strong>5</strong><span>个故事章节</span></div>
        <div><strong>5</strong><span>位好朋友们</span></div>
      </div>
      <div class="hero__progress">
        <div class="hero__progress-head">
          <span>我的阅读足迹</span>
          <span><strong data-read-count>${readCount()}</strong> / ${stories.length}</span>
        </div>
        <div class="progress-track"><span class="progress-bar" data-read-bar style="width:${(readCount() / stories.length) * 100}%"></span></div>
      </div>
    </div>

    <div class="hero__visual">
      <div class="hero__image-wrap">
        <img src="${asset('images/hero/hero.webp')}" alt="开学第一天，佳宜背着姜黄色小书包站在星光国际幼儿园门口，林老师弯腰迎接，妈妈在身后微笑" width="1792" height="1024" fetchpriority="high" />
        <span class="hero__sticker hero__sticker--top">${icon('sun')} 幼儿园，我来啦</span>
        <span class="hero__sticker hero__sticker--bottom">${icon('clover')} 小一班</span>
      </div>
      <div class="hero__quote">
        ${icon('quote')}
        <p>“妈妈说，这里会有很多很多新朋友。”</p>
        <span>—— 于佳宜，3 岁</span>
      </div>
    </div>
  </section>
`;

const joyeIntro = () => {
  const joye = friends[0];
  return `
    <section class="section intro" id="joye">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>日记的主人</p>
        <h2>一个还很小，但每天都在长大一点点的女孩</h2>
        <p>她喜欢小书包、滑梯和画画。她会想妈妈，会着急，也会在害怕的时候，再试一次。</p>
      </div>
      <div class="intro__grid">
        <figure class="intro__portrait">
          <img src="${asset(joye.image)}" alt="${escapeHTML(joye.alt)}" width="900" height="1200" loading="lazy" />
          <figcaption>于佳宜 · Joye · 3 岁</figcaption>
        </figure>
        <div class="intro__copy">
          <span class="tag" style="--tag-color:${joye.color};--tag-soft:${joye.soft}">${joye.badge}</span>
          <h3>${escapeHTML(joye.tagline)}</h3>
          <p>${escapeHTML(joye.description)}</p>
          <blockquote class="intro__quote">
            ${icon('quote')}
            <p>“${escapeHTML(joye.quote)}”</p>
          </blockquote>
          <ul class="trait-list" aria-label="佳宜的性格关键词">
            ${joye.traits.map((trait) => `<li>${trait}</li>`).join('')}
          </ul>
          <div class="intro__facts">
            <div><span>擅长</span><p>${escapeHTML(joye.strengths)}</p></div>
            <div><span>还在练习</span><p>${escapeHTML(joye.weakness)}</p></div>
          </div>
          <a class="text-link" href="#/characters">认识小一班的朋友们 ${icon('arrowRight')}</a>
        </div>
      </div>
    </section>
  `;
};

const characterCards = () => `
  <section class="section characters-preview">
    <div class="section-heading section-heading--split">
      <div>
        <p class="eyebrow"><span class="eyebrow__line"></span>小一班的朋友们</p>
        <h2>五个人，五种小小的样子</h2>
        <p>他们不一样，所以在一起的时候，一天会变得长一点，也会变得好玩一点。</p>
      </div>
      <a class="text-link" href="#/characters">看看他们的故事 ${icon('arrowRight')}</a>
    </div>
    <div class="character-grid character-grid--five">
      ${friends
        .slice(1)
        .map(
          (friend) => `
        <a class="character-card" href="#/characters#${friend.id}" style="--character-color:${friend.color};--character-soft:${friend.soft}">
          <div class="character-card__image">
            <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" loading="lazy" />
            <span class="character-card__badge">${friend.badge}</span>
          </div>
          <div class="character-card__body">
            <h3>${friend.name}<small>${friend.age}</small></h3>
            <p>${escapeHTML(friend.tagline)}</p>
            <span class="character-card__more">${icon('arrowRight')}</span>
          </div>
        </a>
      `
        )
        .join('')}
    </div>
  </section>
`;

const chapterNav = () => `
  <section class="section chapters-preview" id="chapters">
    <div class="section-heading">
      <p class="eyebrow"><span class="eyebrow__line"></span>五个章节</p>
      <h2>幼儿园小班上学期，分成五段小路</h2>
      <p>每一段都有自己的天气、问题和长大一点点的地方。</p>
    </div>
    <div class="chapter-grid">
      ${chapters
        .map(
          (chapter) => `
        <a class="chapter-card" href="#/chapters/${chapter.id}" style="--chapter-color:${chapter.color};--chapter-soft:${chapter.soft}">
          <div class="chapter-card__cover">
            <img src="${asset(chapter.cover)}" alt="${escapeHTML(chapter.alt)}" width="1536" height="1024" loading="lazy" />
            <span class="chapter-card__range">${chapter.range}</span>
          </div>
          <div class="chapter-card__body">
            <div class="chapter-card__meta"><span>第 ${chapter.id} 章</span><span>${chapter.dateRange}</span></div>
            <h3>${chapter.title}</h3>
            <p>${escapeHTML(chapter.intro)}</p>
            <span class="chapter-card__theme">${chapter.theme}</span>
          </div>
        </a>
      `
        )
        .join('')}
    </div>
  </section>
`;

const storyEntrance = () => `
  <section class="section story-entrance" id="stories">
    <div class="section-heading section-heading--split">
      <div>
        <p class="eyebrow"><span class="eyebrow__line"></span>35 篇小日记</p>
        <h2>一整个学期，一眼看见</h2>
        <p>从第一只小书包，到冬天窗台上的小豆子。每一个小格子，都是一天。</p>
      </div>
      <a class="text-link" href="#/stories">进入全部故事 ${icon('arrowRight')}</a>
    </div>
    <div class="story-wall" aria-label="35 篇故事快速导航">
      ${stories.map((story) => miniStoryCard(story)).join('')}
    </div>
    <div class="story-entrance__bottom">
      <div>
        <strong>从一个名字开始</strong>
        <p>如果你不知道从哪里读起，可以从第一篇，也可以随手翻开一页。</p>
      </div>
      <div class="story-entrance__actions">
        <a class="button button--primary" href="#/stories/1">从第 1 篇开始</a>
        <button class="button button--ghost" type="button" data-random-story>${icon('shuffle')} 随手翻一篇</button>
      </div>
    </div>
    <div class="latest-stories">
      <div class="latest-stories__head">
        <h3>最近的三篇</h3>
        <span>冬天到了，小豆子还在窗台上等春天</span>
      </div>
      <div class="story-grid story-grid--three">
        ${stories.slice(-3).map((story) => storyCard(story)).join('')}
      </div>
    </div>
  </section>
`;

const recommendation = () => {
  const story = getStoryOfDay();
  const category = categories[story.category] ?? { label: '故事', color: '#8D735D', soft: '#FBF0D7' };
  return `
    <section class="section recommendation">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>今天翻到这一页</p>
          <h2>今日推荐</h2>
          <p>如果今天只读一篇，就读这个小故事吧。</p>
        </div>
        <button class="button button--ghost button--small" type="button" data-random-story>${icon('shuffle')} 换一篇</button>
      </div>
      <article class="recommend-card" style="--recommend-color:${category.color};--recommend-soft:${category.soft}">
        <a class="recommend-card__image" href="#/stories/${story.id}">
          <img src="${asset(story.cover.src)}" alt="${escapeHTML(story.cover.alt)}" width="1024" height="768" loading="lazy" />
        </a>
        <div class="recommend-card__body">
          <div class="recommend-card__meta">
            <span class="tag" style="--tag-color:${category.color};--tag-soft:${category.soft}">${category.label}</span>
            <span>第 ${story.id} 篇</span>
            <time datetime="${story.date}">${formatDate(story.date)}</time>
          </div>
          <h3><a href="#/stories/${story.id}">${escapeHTML(story.title)}</a></h3>
          <p>${escapeHTML(story.summary)}</p>
          <div class="recommend-card__actions">
            <a class="button button--primary" href="#/stories/${story.id}">${icon('book')} 读这一篇</a>
            <a class="text-link" href="#/stories">看看全部 ${icon('arrowRight')}</a>
          </div>
        </div>
      </article>
    </section>
  `;
};

const entryTimeline = () => {
  const milestones = [
    { date: '2022-08-06', title: '名字被打印出来', text: '爸爸写的程序里，第一次出现“于佳宜”。', href: '#/stories/1' },
    { date: '2022-08-20', title: '有了自己的小书包', text: '姜黄色，挂着一颗小太阳。', href: '#/stories/2' },
    { date: '2022-08-27', title: '认一认去幼儿园的路', text: '林老师在门口，送了一颗太阳贴纸。', href: '#/stories/3' },
    { date: '2022-08-31', title: '练习说再见', text: '手心亲一下，就是妈妈一直陪着的意思。', href: '#/stories/4' },
    { date: '2022-09-01', title: '入园第一天', text: '哭了，也找到了贴太阳的小柜子。', href: '#/stories/5' },
    { date: '2023-01-20', title: '学期最后一天', text: '成长小口袋里，装着一整个学期。', href: '#/stories/35' }
  ];
  return `
    <section class="section timeline-section">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>入园时间线</p>
        <h2>从“要不要去幼儿园”，到“不想放假”</h2>
        <p>一个三岁小孩走进一扇门，用了整整一个学期。</p>
      </div>
      <ol class="timeline">
        ${milestones
          .map(
            (item, index) => `
          <li class="timeline__item" style="--timeline-color:${index === milestones.length - 1 ? '#5E8B7D' : '#B98A3E'}">
            <span class="timeline__dot">${String(index + 1).padStart(2, '0')}</span>
            <div class="timeline__content">
              <span class="timeline__date">${formatDate(item.date)}</span>
              <h3><a href="${item.href}">${item.title}</a></h3>
              <p>${item.text}</p>
            </div>
          </li>
        `
          )
          .join('')}
      </ol>
    </section>
  `;
};

const lifeGallery = () => {
  const scenes = [
    { src: 'images/decorations/gate.webp', label: '幼儿园门口', note: '开学第一天，风把落叶吹到脚边' },
    { src: 'images/decorations/classroom.webp', label: '小一班教室', note: '门口贴着一棵全班一起画的小树' },
    { src: 'images/decorations/nap-room.webp', label: '午睡室', note: '小床在窗边，被子叠成小方块' },
    { src: 'images/decorations/playground.webp', label: '操场和滑梯', note: '冬天很冷，也要再滑最后一次' },
    { src: 'images/decorations/art-room.webp', label: '美工区', note: '颜料、围裙和一整墙的画' },
    { src: 'images/decorations/home.webp', label: '家里的书桌', note: '爸爸的电脑，妈妈的牛奶，我的蜡笔' },
    { src: 'images/decorations/piano-room.webp', label: '李老师的琴房', note: '《小星星》就是在这里学会的' },
    { src: 'images/decorations/winter-window.webp', label: '冬天的窗台', note: '小豆子的杯子，排成一排' }
  ];
  return `
    <section class="section life-gallery" id="places">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>幼儿园生活插画</p>
        <h2>一个三岁小孩的世界，其实很小也很满</h2>
        <p>一扇门、一张小床、一个窗台。故事就发生在这些地方。</p>
      </div>
      <div class="scene-gallery">
        ${scenes
          .map(
            (scene) => `<figure class="scene-card">
              <img src="${asset(scene.src)}" alt="${escapeHTML(scene.label)}：${escapeHTML(scene.note)}" width="1024" height="768" loading="lazy" />
              <figcaption><strong>${scene.label}</strong><span>${scene.note}</span></figcaption>
            </figure>`
          )
          .join('')}
      </div>
    </section>
  `;
};

const twoWorlds = () => `
  <section class="section two-worlds">
    <div class="section-heading">
      <p class="eyebrow"><span class="eyebrow__line"></span>两个小世界</p>
      <h2>家里和幼儿园，各有一半的故事</h2>
      <p>名字是爸爸取的，书包是妈妈挑的。门是有点怕的，朋友是坐在旁边的。</p>
    </div>
    <div class="world-grid">
      <article class="world-card">
        <div class="world-card__image">
          <img src="${asset('images/decorations/home.webp')}" alt="家里的书桌：爸爸的笔记本电脑、一杯温牛奶和佳宜的蜡笔" width="1024" height="768" loading="lazy" />
        </div>
        <div class="world-card__body">
          <span class="tag" style="--tag-color:#B98A3E;--tag-soft:#FBF0D7">在家里</span>
          <h3>一个会讲“小虫子”的爸爸，一个会蹲下来抱我的妈妈</h3>
          <p>“佳”是美好，“宜”是刚刚好。佳宜的名字里，住着爸爸妈妈最简单的愿望。家里有温牛奶、有被藏进书包的小汽车，也有一台会出错的电脑。</p>
          <a class="text-link" href="#/stories/1">读《我的名字叫于佳宜》 ${icon('arrowRight')}</a>
        </div>
      </article>
      <article class="world-card">
        <div class="world-card__image">
          <img src="${asset('images/decorations/gate.webp')}" alt="星光国际幼儿园的门口，林老师弯腰迎接背着小书包的孩子们" width="1024" height="768" loading="lazy" />
        </div>
        <div class="world-card__body">
          <span class="tag" style="--tag-color:#5F7A57;--tag-soft:#EDF2E8">在幼儿园</span>
          <h3>一扇门，一间教室，一群每天都要见的人</h3>
          <p>小一班在门口贴着一棵全班一起画的小树。林老师不急着说“不许哭”，何老师会掖好被角。玩具角、午睡室、美工区，慢慢都变成认识的地方。</p>
          <a class="text-link" href="#/stories/3">读《幼儿园在哪里呀》 ${icon('arrowRight')}</a>
        </div>
      </article>
    </div>
  </section>
`;

const philosophy = () => `
  <section class="section philosophy">
    <div class="philosophy__intro">
      <p class="eyebrow"><span class="eyebrow__line"></span>亲子共读理念</p>
      <h2>我们想写的，不是“完美小孩”</h2>
      <p>佳宜会想妈妈，会把鞋子穿反，会因为朋友不开心而不知道怎么办。故事不急着讲道理，只把一个三岁小孩的一天认真记录下来，给大人留一把一起聊天的椅子。</p>
      <a class="text-link" href="#/about">读完整的创作手记 ${icon('arrowRight')}</a>
    </div>
    <div class="principles">
      <article class="principle-card">
        <span class="principle-card__icon">${icon('clover')}</span>
        <h3>原创的人物与世界</h3>
        <p>星光国际幼儿园、小一班、于佳宜和她的朋友们，都是为这个系列独立创作的角色与场景。不复制、不仿写任何已有儿童文学的人物、语言和插画。</p>
      </article>
      <article class="principle-card">
        <span class="principle-card__icon">${icon('leaf')}</span>
        <h3>从三岁小孩的小事出发</h3>
        <p>一只穿反的鞋、一块掉在地上的饼干、一次没打赢的游戏。成长很少惊天动地，它更多藏在一个午睡、一句“我可以帮你吗”里。</p>
      </article>
      <article class="principle-card">
        <span class="principle-card__icon">${icon('book')}</span>
        <h3>给亲子共读留一把椅子</h3>
        <p>每篇故事后面有两个问题，不是考试，而是聊天的入口。参考答案只是大人的扶手，孩子自己的回答，才是故事的另一半。</p>
      </article>
    </div>
    <div class="series-strip">
      <div class="series-strip__text">
        <strong>十八个学期，六百三十个小故事</strong>
        <p>目前完整发布的是 K1-S1（幼儿园小班上学期）。其余学期只做规划，不提前用大纲或占位故事冒充正文。</p>
      </div>
      <div class="series-strip__pills">
        ${seriesPlan
          .map(
            (semester) => `<span class="series-pill ${semester.status === 'done' ? 'is-done' : ''}">${semester.code}${semester.status === 'done' ? ' · 已完成' : ''}</span>`
          )
          .join('')}
      </div>
    </div>
  </section>
`;

export const homePage = {
  title: '',
  description: site.description,
  render: () => `
    <div class="page page--home">
      ${hero()}
      <div class="page-shell">
        ${joyeIntro()}
        ${characterCards()}
        ${chapterNav()}
        ${storyEntrance()}
        ${recommendation()}
        ${entryTimeline()}
        ${philosophy()}
        ${lifeGallery()}
        ${twoWorlds()}
      </div>
    </div>
  `
};
