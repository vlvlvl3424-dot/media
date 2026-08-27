import { Category, MediaItem } from '../types';

export const INITIAL_CATEGORIES: Category[] = [
  { id: 'cat-anime', name: '애니', color: 'bg-pink-300 text-pink-900 border-pink-400' },
  { id: 'cat-drama', name: '드라마', color: 'bg-rose-200 text-rose-900 border-rose-300' },
  { id: 'cat-movie', name: '영화', color: 'bg-amber-200 text-amber-900 border-amber-300' },
];

const today = new Date();
const formatDate = (d: Date) => d.toISOString().split('T')[0];

const d1 = new Date(today);
d1.setDate(today.getDate() - 2);

const d2 = new Date(today);
d2.setDate(today.getDate() - 5);

const d3 = new Date(today);
d3.setDate(today.getDate() - 1);

export const INITIAL_MEDIA_ITEMS: MediaItem[] = [
  {
    id: 'media-1',
    title: '장난을 잘 치는 타기 3기',
    categoryIds: ['cat-anime'],
    watchDate: formatDate(today),
    rating: 5,
    episode: '12화 (완결)',
    status: 'completed',
    review: '마지막화 연출이 너무 달달하고 귀여웠음! 초콜릿 케이크 먹으면서 보기 딱 좋은 애니메이션 🍫💕',
    createdAt: Date.now() - 3600000 * 24,
  },
  {
    id: 'media-2',
    title: '스위트 홈 - 초코 버젼',
    categoryIds: ['cat-drama', 'cat-movie'],
    watchDate: formatDate(d1),
    rating: 4,
    episode: '시즌 2 6화',
    status: 'watching',
    review: '긴장감 넘치면서도 중간중간 나오는 개그 포인트가 매력적. 주인공 연기가 일품이다.',
    createdAt: Date.now() - 3600000 * 48,
  },
  {
    id: 'media-3',
    title: '초콜릿 로맨스 파티',
    categoryIds: ['cat-movie'],
    watchDate: formatDate(d2),
    rating: 5,
    episode: '영화 본편',
    status: 'completed',
    review: '눈이 즐거워지는 파스텔톤 영상미와 달콤한 로맨스 스토리. 마음이 따뜻해지는 힐링 영화.',
    createdAt: Date.now() - 3600000 * 96,
  },
  {
    id: 'media-4',
    title: '시간을 달리는 소녀 리마스터',
    categoryIds: ['cat-anime', 'cat-movie'],
    watchDate: formatDate(d3),
    rating: 5,
    episode: '극장판',
    status: 'completed',
    review: '몇 번을 봐도 명작. 여름의 청량함과 아련함이 초콜릿 라떼처럼 진하게 남는다.',
    createdAt: Date.now() - 3600000 * 12,
  },
];
