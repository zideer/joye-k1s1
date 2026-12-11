export const chapters = [
  {
    id: 1,
    title: '我的名字叫佳宜',
    range: '01—07',
    storyIds: [1, 2, 3, 4, 5, 6, 7],
    dateRange: '2022 年 8 月 — 9 月',
    theme: '从家走向幼儿园的第一步',
    intro:
      '一个名字，一只小书包，一扇还没有走进去的大门。于佳宜的小班，从认识自己、也认识“上幼儿园”这件事开始。',
    cover: 'images/chapters/chapter-1.webp',
    alt: '佳宜背着小书包站在幼儿园门口，爸爸妈妈在身后微笑着看她',
    color: '#B98A3E',
    soft: '#FBF0D7'
  },
  {
    id: 2,
    title: '我认识了新朋友',
    range: '08—14',
    storyIds: [8, 9, 10, 11, 12, 13, 14],
    dateRange: '2022 年 9 月 — 10 月',
    theme: '一天一天，认识新的名字',
    intro:
      '安静的李文允、穿公主裙的魏佳悦、满脑子轮子的方嘉桐，还有总想变成英雄的张申浦。小一班的教室里，名字越来越多。',
    cover: 'images/chapters/chapter-2.webp',
    alt: '小一班的小朋友们围坐在小桌子旁，桌上摆着积木和小汽车',
    color: '#5B84A8',
    soft: '#E8F1F8'
  },
  {
    id: 3,
    title: '幼儿园真有趣',
    range: '15—21',
    storyIds: [15, 16, 17, 18, 19, 20, 21],
    dateRange: '2022 年 11 月 — 12 月',
    theme: '颜色、音乐和会转的轮子',
    intro:
      '颜料在水里开出新颜色，小脚丫跟着音乐跳舞，轮子转呀转。原来幼儿园里，每一天都藏着一个小小的“哇”。',
    cover: 'images/chapters/chapter-3.webp',
    alt: '孩子们在美工区画画，颜料盘里有红黄蓝三种颜色，阳光照在画纸上',
    color: '#C77B8B',
    soft: '#FBE9EC'
  },
  {
    id: 4,
    title: '小小麻烦不算什么',
    range: '22—28',
    storyIds: [22, 23, 24, 25, 26, 27, 28],
    dateRange: '2022 年 12 月 — 2023 年 1 月',
    theme: '想妈妈、穿反鞋和没打赢的怪兽',
    intro:
      '鞋子会穿反，小兔子会不见，有时候会有一点点想妈妈。小小麻烦来了，小一班的小朋友有小小的办法。',
    cover: 'images/chapters/chapter-4.webp',
    alt: '冬日的教室里，佳宜和朋友们坐在地毯上，窗外飘着细细的雨',
    color: '#6F8A63',
    soft: '#EDF2E8'
  },
  {
    id: 5,
    title: '我已经长大一点点',
    range: '29—35',
    storyIds: [29, 30, 31, 32, 33, 34, 35],
    dateRange: '2023 年 1 月',
    theme: '把一整个学期装进小口袋',
    intro:
      '爸爸的电脑里有“小虫子”，窗台上的小豆子还没发芽。冬天很冷，可是小一班的小口袋里，装满了暖乎乎的故事。',
    cover: 'images/chapters/chapter-5.webp',
    alt: '冬日的窗台上放着一只小花盆，四个小朋友趴在窗边看它',
    color: '#5E8B7D',
    soft: '#E9F2EF'
  }
];

export const getChapter = (id) => chapters.find((chapter) => chapter.id === Number(id));

export const getChapterOfStory = (storyId) =>
  chapters.find((chapter) => chapter.storyIds.includes(Number(storyId)));
