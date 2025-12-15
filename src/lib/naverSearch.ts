/**
 * 네이버 검색 API 클라이언트
 * 
 * 지원하는 검색 분야:
 * - 블로그, 뉴스, 책, 백과사전, 카페글, 지식iN, 지역, 웹문서, 이미지, 쇼핑, 전문자료
 */

import { SearchParams, SearchType, SearchResponse, SearchItem } from '@/types/search';

// 네이버 API 설정
const NAVER_API_BASE_URL = 'https://openapi.naver.com/v1/search';
const CLIENT_ID = process.env.NAVER_CLIENT_ID;
const CLIENT_SECRET = process.env.NAVER_CLIENT_SECRET;

// 검색 타입별 API 엔드포인트
const SEARCH_ENDPOINTS: Record<SearchType, string> = {
  blog: '/blog.json',
  news: '/news.json',
  book: '/book.json',
  encyc: '/encyc.json',
  cafearticle: '/cafearticle.json',
  kin: '/kin.json',
  local: '/local.json',
  webkr: '/webkr.json',
  image: '/image.json',
  shop: '/shop.json',
  doc: '/doc.json',
};

/**
 * 네이버 검색 API 호출 함수
 */
export async function searchNaver(params: SearchParams): Promise<SearchResponse<SearchItem>> {
  const { query, searchType, display = 10, start = 1, sort = 'sim' } = params;

  // API 키 확인
  if (!CLIENT_ID || !CLIENT_SECRET) {
    throw new Error('네이버 API 키가 설정되지 않았습니다. .env.local 파일을 확인해주세요.');
  }

  // 엔드포인트 확인
  const endpoint = SEARCH_ENDPOINTS[searchType];
  if (!endpoint) {
    throw new Error(`지원하지 않는 검색 타입입니다: ${searchType}`);
  }

  // URL 구성
  const url = new URL(`${NAVER_API_BASE_URL}${endpoint}`);
  url.searchParams.append('query', query);
  url.searchParams.append('display', String(Math.min(display, 100)));
  url.searchParams.append('start', String(Math.min(start, 1000)));
  url.searchParams.append('sort', sort);

  try {
    const response = await fetch(url.toString(), {
      method: 'GET',
      headers: {
        'X-Naver-Client-Id': CLIENT_ID,
        'X-Naver-Client-Secret': CLIENT_SECRET,
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const errorMessage = getErrorMessage(response.status, errorData);
      throw new Error(errorMessage);
    }

    const data = await response.json();
    
    return {
      lastBuildDate: data.lastBuildDate,
      total: data.total,
      start: data.start,
      display: data.display,
      items: data.items || [],
    };
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('네이버 검색 API 호출 중 오류가 발생했습니다.');
  }
}

/**
 * HTTP 상태 코드에 따른 에러 메시지 반환
 */
function getErrorMessage(status: number, errorData: Record<string, unknown>): string {
  const errorCode = errorData.errorCode as string;
  
  const errorMessages: Record<string, string> = {
    SE01: '잘못된 쿼리 요청입니다.',
    SE02: '부적절한 display 값입니다. (1~100 사이 값을 입력해주세요)',
    SE03: '부적절한 start 값입니다. (1~1000 사이 값을 입력해주세요)',
    SE04: '부적절한 sort 값입니다.',
    SE05: '존재하지 않는 검색 API입니다.',
    SE06: '잘못된 형식의 인코딩입니다.',
    SE99: '시스템 오류가 발생했습니다.',
  };

  if (errorCode && errorMessages[errorCode]) {
    return errorMessages[errorCode];
  }

  switch (status) {
    case 400:
      return '잘못된 요청입니다. 검색어와 파라미터를 확인해주세요.';
    case 401:
      return '인증 오류입니다. API 키를 확인해주세요.';
    case 403:
      return 'API 권한이 없습니다. 네이버 개발자센터에서 검색 API 사용 설정을 확인해주세요.';
    case 404:
      return '요청한 리소스를 찾을 수 없습니다.';
    case 429:
      return 'API 호출 한도를 초과했습니다. 잠시 후 다시 시도해주세요.';
    case 500:
      return '서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.';
    default:
      return `검색 중 오류가 발생했습니다. (상태 코드: ${status})`;
  }
}

/**
 * 모든 검색 타입에서 동시에 검색
 */
export async function searchAll(
  query: string, 
  display: number = 5
): Promise<Record<SearchType, SearchResponse<SearchItem> | null>> {
  const searchTypes: SearchType[] = [
    'blog', 'news', 'book', 'encyc', 'cafearticle', 
    'kin', 'local', 'webkr', 'image', 'shop', 'doc'
  ];

  const results = await Promise.allSettled(
    searchTypes.map(searchType => 
      searchNaver({ query, searchType, display })
    )
  );

  const resultMap: Record<SearchType, SearchResponse<SearchItem> | null> = {} as Record<SearchType, SearchResponse<SearchItem> | null>;
  
  searchTypes.forEach((type, index) => {
    const result = results[index];
    resultMap[type] = result.status === 'fulfilled' ? result.value : null;
  });

  return resultMap;
}
