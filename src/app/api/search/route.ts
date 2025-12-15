export const runtime = 'edge';

import { NextRequest, NextResponse } from 'next/server';
import { searchNaver } from '@/lib/naverSearch';
import { SearchType, SortType } from '@/types/search';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  
  const query = searchParams.get('query');
  const searchType = searchParams.get('type') as SearchType || 'blog';
  const display = parseInt(searchParams.get('display') || '10', 10);
  const start = parseInt(searchParams.get('start') || '1', 10);
  const sort = searchParams.get('sort') as SortType || 'sim';

  if (!query) {
    return NextResponse.json(
      { error: '검색어를 입력해주세요.' },
      { status: 400 }
    );
  }

  try {
    const result = await searchNaver({
      query,
      searchType,
      display,
      start,
      sort,
    });

    return NextResponse.json(result);
  } catch (error) {
    console.error('검색 API 오류:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : '검색 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
