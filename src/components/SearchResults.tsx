'use client';

import { 
  SearchType, 
  SearchResponse, 
  SearchItem,
  BlogItem,
  NewsItem,
  BookItem,
  ShopItem,
  LocalItem,
  ImageItem,
  SEARCH_TYPES 
} from '@/types/search';

interface SearchResultsProps {
  results: SearchResponse<SearchItem> | null;
  searchType: SearchType;
  query: string;
  isLoading: boolean;
  error: string | null;
}

// HTML 태그 제거 함수
function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '');
}

// 날짜 포맷 함수
function formatDate(dateStr: string): string {
  if (dateStr.length === 8) {
    return `${dateStr.slice(0, 4)}-${dateStr.slice(4, 6)}-${dateStr.slice(6, 8)}`;
  }
  return dateStr;
}

export default function SearchResults({ 
  results, 
  searchType, 
  query, 
  isLoading, 
  error 
}: SearchResultsProps) {
  if (isLoading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>검색 중...</p>
        <style jsx>{`
          .loading {
            text-align: center;
            padding: 60px 20px;
            color: #666;
          }
          .spinner {
            width: 40px;
            height: 40px;
            border: 4px solid #e0e0e0;
            border-top-color: #03C75A;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin: 0 auto 16px;
          }
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error">
        <p>❌ {error}</p>
        <style jsx>{`
          .error {
            text-align: center;
            padding: 40px 20px;
            color: #dc2626;
            background: #fef2f2;
            border-radius: 12px;
          }
        `}</style>
      </div>
    );
  }

  if (!results) {
    return (
      <div className="empty">
        <p>🔍 키워드를 입력하고 검색 버튼을 눌러주세요</p>
        <style jsx>{`
          .empty {
            text-align: center;
            padding: 60px 20px;
            color: #666;
          }
        `}</style>
      </div>
    );
  }

  const { name, icon } = SEARCH_TYPES[searchType];

  return (
    <div className="results">
      <div className="results-header">
        <h2>{icon} {name} 검색 결과: &quot;{query}&quot;</h2>
        <p className="total-count">총 {results.total.toLocaleString()}개 중 {results.display}개 표시</p>
      </div>

      {results.items.length === 0 ? (
        <div className="no-results">
          <p>검색 결과가 없습니다.</p>
        </div>
      ) : (
        <ul className="results-list">
          {results.items.map((item, index) => (
            <li key={index} className="result-item">
              {renderItem(item, searchType)}
            </li>
          ))}
        </ul>
      )}

      <style jsx>{`
        .results {
          background: white;
          border-radius: 16px;
          padding: 24px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
        }

        .results-header {
          border-bottom: 2px solid #f0f0f0;
          padding-bottom: 16px;
          margin-bottom: 20px;
        }

        .results-header h2 {
          font-size: 20px;
          color: #333;
          margin: 0 0 8px;
        }

        .total-count {
          font-size: 14px;
          color: #666;
          margin: 0;
        }

        .no-results {
          text-align: center;
          padding: 40px;
          color: #666;
        }

        .results-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .result-item {
          padding: 20px 0;
          border-bottom: 1px solid #f0f0f0;
        }

        .result-item:last-child {
          border-bottom: none;
        }
      `}</style>
    </div>
  );
}

function renderItem(item: SearchItem, searchType: SearchType) {
  switch (searchType) {
    case 'blog':
      return <BlogResult item={item as BlogItem} />;
    case 'news':
      return <NewsResult item={item as NewsItem} />;
    case 'book':
      return <BookResult item={item as BookItem} />;
    case 'shop':
      return <ShopResult item={item as ShopItem} />;
    case 'local':
      return <LocalResult item={item as LocalItem} />;
    case 'image':
      return <ImageResult item={item as ImageItem} />;
    default:
      return <DefaultResult item={item} />;
  }
}

function BlogResult({ item }: { item: BlogItem }) {
  return (
    <div className="blog-item">
      <a href={item.link} target="_blank" rel="noopener noreferrer" className="title">
        {stripHtml(item.title)}
      </a>
      <p className="description">{stripHtml(item.description)}</p>
      <div className="meta">
        <span className="blogger">✍️ {item.bloggername}</span>
        <span className="date">📅 {formatDate(item.postdate)}</span>
      </div>
      <style jsx>{`
        .blog-item .title {
          display: block;
          font-size: 17px;
          font-weight: 600;
          color: #03C75A;
          text-decoration: none;
          margin-bottom: 8px;
        }
        .blog-item .title:hover {
          text-decoration: underline;
        }
        .blog-item .description {
          font-size: 14px;
          color: #555;
          line-height: 1.6;
          margin: 0 0 10px;
        }
        .blog-item .meta {
          display: flex;
          gap: 16px;
          font-size: 13px;
          color: #888;
        }
      `}</style>
    </div>
  );
}

function NewsResult({ item }: { item: NewsItem }) {
  return (
    <div className="news-item">
      <a href={item.link} target="_blank" rel="noopener noreferrer" className="title">
        {stripHtml(item.title)}
      </a>
      <p className="description">{stripHtml(item.description)}</p>
      <div className="meta">
        <span className="date">📅 {item.pubDate}</span>
      </div>
      <style jsx>{`
        .news-item .title {
          display: block;
          font-size: 17px;
          font-weight: 600;
          color: #03C75A;
          text-decoration: none;
          margin-bottom: 8px;
        }
        .news-item .title:hover {
          text-decoration: underline;
        }
        .news-item .description {
          font-size: 14px;
          color: #555;
          line-height: 1.6;
          margin: 0 0 10px;
        }
        .news-item .meta {
          font-size: 13px;
          color: #888;
        }
      `}</style>
    </div>
  );
}

function BookResult({ item }: { item: BookItem }) {
  return (
    <div className="book-item">
      <div className="book-content">
        {item.image && (
          <img src={item.image} alt={stripHtml(item.title)} className="book-image" />
        )}
        <div className="book-info">
          <a href={item.link} target="_blank" rel="noopener noreferrer" className="title">
            {stripHtml(item.title)}
          </a>
          <p className="author">✍️ {item.author}</p>
          <p className="publisher">🏢 {item.publisher} | 📅 {item.pubdate}</p>
          {item.discount && <p className="price">💰 {parseInt(item.discount).toLocaleString()}원</p>}
          <p className="description">{stripHtml(item.description)}</p>
        </div>
      </div>
      <style jsx>{`
        .book-item .book-content {
          display: flex;
          gap: 16px;
        }
        .book-item .book-image {
          width: 80px;
          height: auto;
          border-radius: 4px;
          flex-shrink: 0;
        }
        .book-item .book-info {
          flex: 1;
        }
        .book-item .title {
          display: block;
          font-size: 17px;
          font-weight: 600;
          color: #03C75A;
          text-decoration: none;
          margin-bottom: 8px;
        }
        .book-item .title:hover {
          text-decoration: underline;
        }
        .book-item .author,
        .book-item .publisher {
          font-size: 14px;
          color: #666;
          margin: 4px 0;
        }
        .book-item .price {
          font-size: 16px;
          font-weight: 600;
          color: #e53e3e;
          margin: 8px 0;
        }
        .book-item .description {
          font-size: 14px;
          color: #555;
          line-height: 1.6;
          margin: 8px 0 0;
        }
      `}</style>
    </div>
  );
}

function ShopResult({ item }: { item: ShopItem }) {
  return (
    <div className="shop-item">
      <div className="shop-content">
        {item.image && (
          <img src={item.image} alt={stripHtml(item.title)} className="shop-image" />
        )}
        <div className="shop-info">
          <a href={item.link} target="_blank" rel="noopener noreferrer" className="title">
            {stripHtml(item.title)}
          </a>
          <p className="price">💰 {parseInt(item.lprice).toLocaleString()}원</p>
          <p className="mall">🏪 {item.mallName}</p>
          <p className="category">
            📂 {[item.category1, item.category2, item.category3].filter(Boolean).join(' > ')}
          </p>
        </div>
      </div>
      <style jsx>{`
        .shop-item .shop-content {
          display: flex;
          gap: 16px;
        }
        .shop-item .shop-image {
          width: 100px;
          height: 100px;
          object-fit: cover;
          border-radius: 8px;
          flex-shrink: 0;
        }
        .shop-item .shop-info {
          flex: 1;
        }
        .shop-item .title {
          display: block;
          font-size: 17px;
          font-weight: 600;
          color: #03C75A;
          text-decoration: none;
          margin-bottom: 8px;
        }
        .shop-item .title:hover {
          text-decoration: underline;
        }
        .shop-item .price {
          font-size: 18px;
          font-weight: 700;
          color: #e53e3e;
          margin: 4px 0;
        }
        .shop-item .mall,
        .shop-item .category {
          font-size: 13px;
          color: #666;
          margin: 4px 0;
        }
      `}</style>
    </div>
  );
}

function LocalResult({ item }: { item: LocalItem }) {
  return (
    <div className="local-item">
      <a href={item.link} target="_blank" rel="noopener noreferrer" className="title">
        {stripHtml(item.title)}
      </a>
      <p className="category">📂 {item.category}</p>
      <p className="address">📍 {item.roadAddress || item.address}</p>
      {item.telephone && <p className="tel">📞 {item.telephone}</p>}
      <style jsx>{`
        .local-item .title {
          display: block;
          font-size: 17px;
          font-weight: 600;
          color: #03C75A;
          text-decoration: none;
          margin-bottom: 8px;
        }
        .local-item .title:hover {
          text-decoration: underline;
        }
        .local-item .category,
        .local-item .address,
        .local-item .tel {
          font-size: 14px;
          color: #666;
          margin: 4px 0;
        }
      `}</style>
    </div>
  );
}

function ImageResult({ item }: { item: ImageItem }) {
  return (
    <div className="image-item">
      <a href={item.link} target="_blank" rel="noopener noreferrer">
        <img src={item.thumbnail} alt={stripHtml(item.title)} className="thumbnail" />
      </a>
      <p className="title">{stripHtml(item.title)}</p>
      <p className="size">📐 {item.sizewidth} x {item.sizeheight}</p>
      <style jsx>{`
        .image-item {
          display: inline-block;
        }
        .image-item .thumbnail {
          max-width: 200px;
          max-height: 150px;
          border-radius: 8px;
          cursor: pointer;
        }
        .image-item .title {
          font-size: 14px;
          color: #333;
          margin: 8px 0 4px;
          max-width: 200px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .image-item .size {
          font-size: 12px;
          color: #888;
          margin: 0;
        }
      `}</style>
    </div>
  );
}

function DefaultResult({ item }: { item: SearchItem }) {
  const title = 'title' in item ? item.title : '';
  const link = 'link' in item ? item.link : '';
  const description = 'description' in item ? item.description : '';

  return (
    <div className="default-item">
      <a href={link} target="_blank" rel="noopener noreferrer" className="title">
        {stripHtml(title)}
      </a>
      {description && <p className="description">{stripHtml(description)}</p>}
      <style jsx>{`
        .default-item .title {
          display: block;
          font-size: 17px;
          font-weight: 600;
          color: #03C75A;
          text-decoration: none;
          margin-bottom: 8px;
        }
        .default-item .title:hover {
          text-decoration: underline;
        }
        .default-item .description {
          font-size: 14px;
          color: #555;
          line-height: 1.6;
          margin: 0;
        }
      `}</style>
    </div>
  );
}
