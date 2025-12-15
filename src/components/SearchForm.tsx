'use client';

import { useState } from 'react';
import { SearchType, SortType, SEARCH_TYPES, SORT_OPTIONS } from '@/types/search';

interface SearchFormProps {
  onSearch: (query: string, searchType: SearchType, sort: SortType, display: number) => void;
  isLoading: boolean;
}

export default function SearchForm({ onSearch, isLoading }: SearchFormProps) {
  const [query, setQuery] = useState('');
  const [searchType, setSearchType] = useState<SearchType>('blog');
  const [sort, setSort] = useState<SortType>('sim');
  const [display, setDisplay] = useState(10);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim(), searchType, sort, display);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="search-form">
      <div className="form-row">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="검색어를 입력하세요"
          className="search-input"
          disabled={isLoading}
        />
        <button type="submit" className="search-button" disabled={isLoading || !query.trim()}>
          {isLoading ? '검색 중...' : '🔍 검색'}
        </button>
      </div>

      <div className="form-options">
        <div className="option-group">
          <label>검색 분야</label>
          <select 
            value={searchType} 
            onChange={(e) => setSearchType(e.target.value as SearchType)}
            disabled={isLoading}
          >
            {Object.entries(SEARCH_TYPES).map(([key, { name, icon }]) => (
              <option key={key} value={key}>
                {icon} {name}
              </option>
            ))}
          </select>
        </div>

        <div className="option-group">
          <label>정렬</label>
          <select 
            value={sort} 
            onChange={(e) => setSort(e.target.value as SortType)}
            disabled={isLoading}
          >
            {Object.entries(SORT_OPTIONS).map(([key, name]) => (
              <option key={key} value={key}>{name}</option>
            ))}
          </select>
        </div>

        <div className="option-group">
          <label>결과 수</label>
          <select 
            value={display} 
            onChange={(e) => setDisplay(Number(e.target.value))}
            disabled={isLoading}
          >
            {[10, 20, 30, 50, 100].map((num) => (
              <option key={num} value={num}>{num}개</option>
            ))}
          </select>
        </div>
      </div>

      <div className="search-type-buttons">
        {Object.entries(SEARCH_TYPES).map(([key, { name, icon }]) => (
          <button
            key={key}
            type="button"
            className={`type-button ${searchType === key ? 'active' : ''}`}
            onClick={() => setSearchType(key as SearchType)}
            disabled={isLoading}
          >
            {icon} {name}
          </button>
        ))}
      </div>

      <style jsx>{`
        .search-form {
          background: white;
          border-radius: 16px;
          padding: 24px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
        }

        .form-row {
          display: flex;
          gap: 12px;
          margin-bottom: 20px;
        }

        .search-input {
          flex: 1;
          padding: 14px 20px;
          font-size: 16px;
          border: 2px solid #e0e0e0;
          border-radius: 12px;
          outline: none;
          transition: border-color 0.2s;
        }

        .search-input:focus {
          border-color: #03C75A;
        }

        .search-input:disabled {
          background: #f5f5f5;
        }

        .search-button {
          padding: 14px 28px;
          font-size: 16px;
          font-weight: 600;
          color: white;
          background: #03C75A;
          border: none;
          border-radius: 12px;
          cursor: pointer;
          transition: background 0.2s;
        }

        .search-button:hover:not(:disabled) {
          background: #02b351;
        }

        .search-button:disabled {
          background: #ccc;
          cursor: not-allowed;
        }

        .form-options {
          display: flex;
          gap: 16px;
          margin-bottom: 20px;
          flex-wrap: wrap;
        }

        .option-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .option-group label {
          font-size: 13px;
          color: #666;
          font-weight: 500;
        }

        .option-group select {
          padding: 10px 14px;
          font-size: 14px;
          border: 2px solid #e0e0e0;
          border-radius: 8px;
          outline: none;
          cursor: pointer;
          background: white;
        }

        .option-group select:focus {
          border-color: #03C75A;
        }

        .search-type-buttons {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }

        .type-button {
          padding: 8px 14px;
          font-size: 13px;
          border: 2px solid #e0e0e0;
          border-radius: 20px;
          background: white;
          cursor: pointer;
          transition: all 0.2s;
        }

        .type-button:hover:not(:disabled) {
          border-color: #03C75A;
          background: #f0fdf4;
        }

        .type-button.active {
          border-color: #03C75A;
          background: #03C75A;
          color: white;
        }

        .type-button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
      `}</style>
    </form>
  );
}
