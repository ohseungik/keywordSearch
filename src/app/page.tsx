'use client';

import { useState } from 'react';
import SearchForm from '@/components/SearchForm';
import SearchResults from '@/components/SearchResults';
import { SearchType, SortType, SearchResponse, SearchItem } from '@/types/search';

export default function Home() {
  const [results, setResults] = useState<SearchResponse<SearchItem> | null>(null);
  const [searchType, setSearchType] = useState<SearchType>('blog');
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (
    searchQuery: string, 
    type: SearchType, 
    sort: SortType, 
    display: number
  ) => {
    setIsLoading(true);
    setError(null);
    setQuery(searchQuery);
    setSearchType(type);

    try {
      const params = new URLSearchParams({
        query: searchQuery,
        type,
        sort,
        display: String(display),
      });

      const response = await fetch(`/api/search?${params}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || '검색 중 오류가 발생했습니다.');
      }

      setResults(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : '검색 중 오류가 발생했습니다.');
      setResults(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="container">
      <header className="header">
        <h1>🔍 네이버 키워드 검색</h1>
        <p>블로그, 뉴스, 책, 쇼핑 등 다양한 분야에서 검색하세요</p>
      </header>

      <section className="search-section">
        <SearchForm onSearch={handleSearch} isLoading={isLoading} />
      </section>

      <section className="results-section">
        <SearchResults
          results={results}
          searchType={searchType}
          query={query}
          isLoading={isLoading}
          error={error}
        />
      </section>

      <footer className="footer">
        <p>Powered by 네이버 검색 API</p>
      </footer>

      <style jsx>{`
        .container {
          max-width: 900px;
          margin: 0 auto;
          padding: 40px 20px;
        }

        .header {
          text-align: center;
          margin-bottom: 32px;
        }

        .header h1 {
          font-size: 32px;
          color: #1a1a2e;
          margin-bottom: 8px;
        }

        .header p {
          font-size: 16px;
          color: #666;
        }

        .search-section {
          margin-bottom: 24px;
        }

        .results-section {
          margin-bottom: 40px;
        }

        .footer {
          text-align: center;
          padding: 20px;
          color: #888;
          font-size: 14px;
        }
      `}</style>
    </main>
  );
}
