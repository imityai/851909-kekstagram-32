const PICTURE_COUNT = 25;
const LIKE_MIN_COUNT = 15;
const LIKE_MAX_COUNT = 200;
const COMMENT_MIN_COUNT = 0;
const COMMENT_MAX_COUNT = 30;
const AVATAR_MIN_COUNT = 1;
const AVATAR_MAX_COUNT = 6;
const MESSAGE_MIN_COUNT = 1;
const MESSAGE_MAX_COUNT = 2;
const DESCRIPTIONS = [
  'быстрый старт',
  'мягкий свет',
  'тихий вечер',
  'свежий ветер',
  'глубокий синий',
  'лёгкое движение',
  'тёплый песок',
  'яркий акцент',
  'чистая линия',
  'спокойный ритм',
  'тонкий аромат',
  'медленный шаг',
  'чёткая форма',
  'живой интерес',
  'сильный контраст',
  'мягкая тень',
  'ровный баланс',
  'лёгкий намёк',
  'свободный стиль',
  'гладкая поверхность',
  'естественный переход',
  'ясный фокус',
  'плавное течение',
  'насыщенный цвет',
  'простая идея'
];
const NAMES = [
  'Саша',
  'Петя',
  'Маша',
  'Даша',
  'Полина',
  'Никита',
  'Митя',
  'Вова',
  'Марина'
];
const COMMENT_LINE = [
  'Всё отлично!',
  'В целом всё неплохо.',
  'Но не всё.',
  'Когда вы делаете фотографию, хорошо бы убирать палец из кадра.',
  'В конце концов это просто непрофессионально.',
  'Моя бабушка случайно чихнула с фотоаппаратом в руках и у неё получилась фотография лучше.',
  'Я поскользнулся на банановой кожуре и уронил фотоаппарат на кота и у меня получилась фотография лучше.',
  'Лица у людей на фотке перекошены, как будто их избивают.',
  'Как можно было поймать такой неудачный момент?!',
];
const getRandomInteger = (a, b) => {
  const lower = Math.ceil(Math.min(a, b));
  const upper = Math.floor(Math.max(a, b));
  const result = Math.random() * (upper - lower + 1) + lower;
  return Math.floor(result);
};


const getRandomArrayElement = (elements) =>
  elements[getRandomInteger(0, elements.length - 1)];

const createIdGenerator = () =>{
  let lastId = 0;

  return () => {
    lastId += 1;

    return lastId;
  };
};

const generateRandomID = createIdGenerator();

const generateMessage = (messages) =>
  Array.from(
    { length: getRandomInteger(MESSAGE_MIN_COUNT, MESSAGE_MAX_COUNT) },
    () => getRandomArrayElement(messages)
  ).join(' ');

const createComment = () => ({
  id: generateRandomID(),
  avatar: `img/avatar-${getRandomInteger(AVATAR_MIN_COUNT, AVATAR_MAX_COUNT)}.svg`,
  message: generateMessage(COMMENT_LINE),
  name: getRandomArrayElement(NAMES),
});

const createPhotoData = (index) => ({
  id: index,
  url: `photos/${index}.jpg`,
  description: getRandomArrayElement(DESCRIPTIONS),
  likes: getRandomInteger(LIKE_MIN_COUNT, LIKE_MAX_COUNT),
  comments: Array.from(
    { length: getRandomInteger(COMMENT_MIN_COUNT, COMMENT_MAX_COUNT) },
    createComment
  ),
});

const photoData = () => Array.from({ length: PICTURE_COUNT },
  (_, index) => createPhotoData(index + 1)
);

photoData();
