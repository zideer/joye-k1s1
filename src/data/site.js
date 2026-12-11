export const site = {
  title: '于佳宜的成长日记',
  english: "Joye's Little Big World",
  tagline: '记录一个普通女孩不普通的成长。',
  description:
    '原创中文儿童成长故事系列。三岁女孩于佳宜的幼儿园小班上学期，35 篇小日记：名字、小书包、午睡、新朋友、颜料、初雪，还有窗台上的一颗小豆子。',
  semester: '幼儿园小班上学期',
  semesterCode: 'K1-S1',
  schoolYear: '2022—2023 学年',
  kindergarten: '星光国际幼儿园',
  className: '小一班',
  storyCount: 35,
  chapterCount: 5,
  friendCount: 5,
  baseUrl: 'https://zideer.github.io/joye-k1s1',
  repoName: 'joye-k1s1',
  copyrightYear: 2022,
  ageRange: '3—4 岁 · 亲子共读',
  theme: '让每一次小小的勇敢，都算数。',
  motto: '你好，幼儿园！我是于佳宜。'
};

const stagePlan = [
  { stage: '幼儿园', grades: ['K1', 'K2', 'K3'] },
  { stage: '小学', grades: ['G1', 'G2', 'G3', 'G4', 'G5', 'G6'] }
];

const chineseNames = {
  K1: '小班',
  K2: '中班',
  K3: '大班',
  G1: '一年级',
  G2: '二年级',
  G3: '三年级',
  G4: '四年级',
  G5: '五年级',
  G6: '六年级'
};

export const seriesPlan = stagePlan.flatMap(({ stage, grades }) =>
  grades.flatMap((grade) =>
    ['S1', 'S2'].map((half, halfIndex) => {
      const code = `${grade}-${half}`;
      const done = code === 'K1-S1';
      const name = `${chineseNames[grade]}${halfIndex === 0 ? '上' : '下'}学期`;
      return {
        code,
        stage,
        grade: chineseNames[grade],
        semester: name,
        status: done ? 'done' : 'planned',
        stories: done ? 35 : null,
        note: done ? '已发布' : '规划中'
      };
    })
  )
);
