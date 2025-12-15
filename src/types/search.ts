// 네이버 검색 API 타입 정의

// 검색 타입 정의
export type SearchType = 
  | 'blog'        // 블로그
  | 'news'        // 뉴스
  | 'book'        // 책
  | 'encyc'       // 백과사전
  | 'cafearticle' // 카페글
  | 'kin'         // 지식iN
  | 'local'       // 지역
  | 'webkr'       // 웹문서
  | 'image'       // 이미지
  | 'shop'        // 쇼핑
  | 'doc';        // 전문자료

// 검색 타입 정보
export const SEARCH_TYPES: Record<SearchType, { name: string; icon: string }> = {
  blog: { name: '블로그', icon: '📝' },
  news: { name: '뉴스', icon: '📰' },
  book: { name: '책', icon: '📚' },
  encyc: { name: '백과사전', icon: '📖' },
  cafearticle: { name: '카페글', icon: '☕' },
  kin: { name: '지식iN', icon: '💡' },
  local: { name: '지역', icon: '📍' },
  webkr: { name: '웹문서', icon: '🌐' },
  image: { name: '이미지', icon: '🖼️' },
  shop: { name: '쇼핑', icon: '🛒' },
  doc: { name: '전문자료', icon: '📄' },
};

// 정렬 옵션
export type SortType = 'sim' | 'date';

export const SORT_OPTIONS: Record<SortType, string> = {
  sim: '정확도순',
  date: '날짜순',
};

// 검색 파라미터
export interface SearchParams {
  query: string;
  searchType: SearchType;
  display?: number;  // 기본값: 10, 최대: 100
  start?: number;    // 기본값: 1, 최대: 1000
  sort?: SortType;   // 기본값: sim
}

// 공통 검색 결과 응답
export interface SearchResponse<T> {
  lastBuildDate: string;
  total: number;
  start: number;
  display: number;
  items: T[];
}

// 블로그 검색 결과 항목
export interface BlogItem {
  title: string;
  link: string;
  description: string;
  bloggername: string;
  bloggerlink: string;
  postdate: string;
}

// 뉴스 검색 결과 항목
export interface NewsItem {
  title: string;
  originallink: string;
  link: string;
  description: string;
  pubDate: string;
}

// 책 검색 결과 항목
export interface BookItem {
  title: string;
  link: string;
  image: string;
  author: string;
  discount: string;
  publisher: string;
  pubdate: string;
  isbn: string;
  description: string;
}

// 백과사전 검색 결과 항목
export interface EncycItem {
  title: string;
  link: string;
  description: string;
  thumbnail: string;
}

// 카페글 검색 결과 항목
export interface CafeArticleItem {
  title: string;
  link: string;
  description: string;
  cafename: string;
  cafeurl: string;
}

// 지식iN 검색 결과 항목
export interface KinItem {
  title: string;
  link: string;
  description: string;
}

// 지역 검색 결과 항목
export interface LocalItem {
  title: string;
  link: string;
  category: string;
  description: string;
  telephone: string;
  address: string;
  roadAddress: string;
  mapx: string;
  mapy: string;
}

// 웹문서 검색 결과 항목
export interface WebItem {
  title: string;
  link: string;
  description: string;
}

// 이미지 검색 결과 항목
export interface ImageItem {
  title: string;
  link: string;
  thumbnail: string;
  sizeheight: string;
  sizewidth: string;
}

// 쇼핑 검색 결과 항목
export interface ShopItem {
  title: string;
  link: string;
  image: string;
  lprice: string;
  hprice: string;
  mallName: string;
  productId: string;
  productType: string;
  brand: string;
  maker: string;
  category1: string;
  category2: string;
  category3: string;
  category4: string;
}

// 전문자료 검색 결과 항목
export interface DocItem {
  title: string;
  link: string;
  description: string;
}

// 검색 결과 항목 유니온 타입
export type SearchItem = 
  | BlogItem 
  | NewsItem 
  | BookItem 
  | EncycItem 
  | CafeArticleItem 
  | KinItem 
  | LocalItem 
  | WebItem 
  | ImageItem 
  | ShopItem 
  | DocItem;
