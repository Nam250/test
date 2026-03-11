import React, { useState, useEffect } from 'react';
import Navbar from '../components/navbar';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';
import apiService from '../services/apiService';

const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80';

function SearchPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    categoryId: 'all',
    priceRange: 'all',
    material: 'all',
    sortBy: 'relevance'
  });
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0
  });
  const [searchHistory, setSearchHistory] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    fetchCategories();
    loadSearchHistory();
    
    // Get search term from URL params
    const urlParams = new URLSearchParams(window.location.search);
    const query = urlParams.get('q');
    if (query) {
      setSearchTerm(query);
      performSearch(query);
    }
  }, []);

  const fetchCategories = async () => {
    try {
      const categoriesData = await apiService.getCategories();
      const mappedCategories = (categoriesData || []).map(category => ({
        id: category.categoryId,
        name: category.name,
        parentId: category.parentId
      }));
      setCategories(mappedCategories);
    } catch (err) {
      console.error('Error fetching categories:', err);
    }
  };

  const loadSearchHistory = () => {
    const history = localStorage.getItem('searchHistory');
    if (history) {
      setSearchHistory(JSON.parse(history));
    }
  };

  const saveToSearchHistory = (term) => {
    if (!term.trim()) return;
    
    const history = [...searchHistory];
    const existingIndex = history.indexOf(term);
    
    if (existingIndex > -1) {
      history.splice(existingIndex, 1);
    }
    
    history.unshift(term);
    const limitedHistory = history.slice(0, 8);
    
    setSearchHistory(limitedHistory);
    localStorage.setItem('searchHistory', JSON.stringify(limitedHistory));
  };

  const performSearch = async (term = searchTerm, page = 1) => {
    if (!term.trim()) return;

    try {
      setLoading(true);
      setError(null);
      setShowSuggestions(false);

      const searchParams = {
        query: term.trim(),
        categoryId: filters.categoryId !== 'all' ? filters.categoryId : undefined,
        minPrice: filters.priceRange !== 'all' ? filters.priceRange.split('-')[0] : undefined,
        maxPrice: filters.priceRange !== 'all' ? filters.priceRange.split('-')[1] : undefined,
        material: filters.material !== 'all' ? filters.material : undefined,
        sortBy: filters.sortBy === 'relevance' ? 'relevance' : filters.sortBy,
        page: page,
        pageSize: 12
      };

      const response = await apiService.searchProducts(searchParams);
      
      const mappedProducts = (response.data || []).map(product => ({
        id: product.productId,
        name: product.name,
        price: product.discountPrice || product.basePrice,
        originalPrice: product.discountPrice ? product.basePrice : null,
        category: product.category?.name || 'Chưa phân loại',
        image: product.images?.[0]?.imageUrl || DEFAULT_IMAGE,
        discount: product.discountPrice
          ? Math.round((1 - product.discountPrice / product.basePrice) * 100)
          : null,
        isNew: product.isFeatured || false,
        description: product.description || '',
        material: product.material || '',
        dimensions: product.dimensions || ''
      }));

      setProducts(mappedProducts);
      
      setPagination({
        currentPage: response.pagination?.currentPage || 1,
        totalPages: response.pagination?.totalPages || 1,
        totalItems: response.pagination?.totalItems || 0
      });

      if (page === 1) {
        saveToSearchHistory(term);
      }

    } catch (err) {
      console.error('Error searching products:', err);
      setError('Không thể tìm kiếm sản phẩm. Vui lòng thử lại sau.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    performSearch(searchTerm, 1);
    
    // Update URL
    const url = new URL(window.location);
    url.searchParams.set('q', searchTerm);
    window.history.pushState({}, '', url);
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    
    // Show suggestions while typing
    if (value.length > 0) {
      generateSuggestions(value);
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
      setSuggestions([]);
    }
  };

  const generateSuggestions = (term) => {
    const mockSuggestions = [
      'sofa góc',
      'giường ngủ gỗ',
      'bàn ăn 6 ghế',
      'tủ quần áo 3 cánh',
      'kệ trang trí',
      'đèn chùm',
      'ghế văn phòng',
      'bàn trà'
    ];
    
    const filtered = mockSuggestions.filter(suggestion => 
      suggestion.toLowerCase().includes(term.toLowerCase())
    ).slice(0, 5);
    
    setSuggestions(filtered);
  };

  const handleSuggestionClick = (suggestion) => {
    setSearchTerm(suggestion);
    setShowSuggestions(false);
    performSearch(suggestion, 1);
    
    const url = new URL(window.location);
    url.searchParams.set('q', suggestion);
    window.history.pushState({}, '', url);
  };

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const handleHistoryClick = (term) => {
    setSearchTerm(term);
    performSearch(term, 1);
    
    const url = new URL(window.location);
    url.searchParams.set('q', term);
    window.history.pushState({}, '', url);
  };

  const clearHistory = () => {
    setSearchHistory([]);
    localStorage.removeItem('searchHistory');
  };

  const materials = ['Gỗ tự nhiên', 'Gỗ công nghiệp', 'Kim loại', 'Nhựa', 'Da thật', 'Vải nỉ', 'Kính'];

  return (
    <div className="app">
      <Navbar />
      
      {/* Search Header */}
      <section className="page-hero" style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '4rem 0',
        textAlign: 'center',
        color: 'white'
      }}>
        <div className="container">
          <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', fontWeight: 'bold' }}>
            Tìm kiếm sản phẩm
          </h1>
          <p style={{ fontSize: '1.1rem', marginBottom: '2rem', opacity: 0.9 }}>
            Khám phá hơn 1000+ sản phẩm nội thất chất lượng cao
          </p>
          
          {/* Main Search Form */}
          <div style={{ maxWidth: '700px', margin: '0 auto', position: 'relative' }}>
            <form onSubmit={handleSearch} style={{ position: 'relative' }}>
              <div style={{
                display: 'flex',
                backgroundColor: 'white',
                borderRadius: '50px',
                overflow: 'hidden',
                boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
                border: '2px solid rgba(255,255,255,0.2)'
              }}>
                <input
                  type="text"
                  placeholder="Tìm kiếm sản phẩm, danh mục, thương hiệu..."
                  value={searchTerm}
                  onChange={handleInputChange}
                  onFocus={() => searchTerm.length > 0 && setShowSuggestions(true)}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                  style={{
                    flex: 1,
                    padding: '1rem 2rem',
                    border: 'none',
                    outline: 'none',
                    fontSize: '1.1rem',
                    color: '#333',
                    backgroundColor: 'transparent'
                  }}
                />
                <button
                  type="submit"
                  style={{
                    backgroundColor: '#667eea',
                    color: 'white',
                    border: 'none',
                    padding: '1rem 2rem',
                    fontSize: '1rem',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    transition: 'background 0.3s ease',
                    borderRadius: '0 50px 50px 0'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#5a67d8'}
                  onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#667eea'}
                >
                  🔍 Tìm kiếm
                </button>
              </div>
              
              {/* Suggestions Dropdown */}
              {showSuggestions && suggestions.length > 0 && (
                <div style={{
                  position: 'absolute',
                  top: '100%',
                  left: '0',
                  right: '0',
                  backgroundColor: 'white',
                  borderRadius: '12px',
                  boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
                  marginTop: '0.5rem',
                  zIndex: 1000,
                  overflow: 'hidden'
                }}>
                  {suggestions.map((suggestion, index) => (
                    <div
                      key={index}
                      onClick={() => handleSuggestionClick(suggestion)}
                      style={{
                        padding: '1rem 2rem',
                        cursor: 'pointer',
                        borderBottom: '1px solid #f0f0f0',
                        color: '#333',
                        transition: 'background 0.2s ease'
                      }}
                      onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f8f9fa'}
                      onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'white'}
                    >
                      🔍 {suggestion}
                    </div>
                  ))}
                </div>
              )}
            </form>
          </div>

          {/* Search History */}
          {searchHistory.length > 0 && !searchTerm && (
            <div style={{ maxWidth: '700px', margin: '2rem auto 0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h4 style={{ margin: 0, fontSize: '1rem', color: 'rgba(255,255,255,0.9)' }}>
                  Lịch sử tìm kiếm
                </h4>
                <button
                  onClick={clearHistory}
                  style={{
                    background: 'rgba(255,255,255,0.2)',
                    border: '1px solid rgba(255,255,255,0.3)',
                    color: 'white',
                    padding: '0.5rem 1rem',
                    borderRadius: '20px',
                    cursor: 'pointer',
                    fontSize: '0.8rem'
                  }}
                >
                  Xóa tất cả
                </button>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                {searchHistory.map((term, index) => (
                  <button
                    key={index}
                    onClick={() => handleHistoryClick(term)}
                    style={{
                      padding: '0.5rem 1rem',
                      backgroundColor: 'rgba(255,255,255,0.2)',
                      border: '1px solid rgba(255,255,255,0.3)',
                      borderRadius: '20px',
                      cursor: 'pointer',
                      fontSize: '0.9rem',
                      color: 'white',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.3)';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quick Categories */}
          <div style={{ maxWidth: '700px', margin: '2rem auto 0' }}>
            <h4 style={{ marginBottom: '1rem', fontSize: '1rem', color: 'rgba(255,255,255,0.9)' }}>
              Danh mục phổ biến
            </h4>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              {['Sofa', 'Giường ngủ', 'Bàn ăn', 'Tủ quần áo', 'Đèn trang trí'].map((category, index) => (
                <button
                  key={index}
                  onClick={() => handleHistoryClick(category)}
                  style={{
                    padding: '0.75rem 1.5rem',
                    backgroundColor: 'rgba(255,255,255,0.15)',
                    border: '1px solid rgba(255,255,255,0.3)',
                    borderRadius: '25px',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    color: 'white',
                    fontWeight: '500',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.25)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.15)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Search Results */}
      {searchTerm && (
        <section className="section">
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '2rem' }}>
              
              {/* Filters Sidebar */}
              <div className="filters-sidebar" style={{
                backgroundColor: '#f8f9fa',
                padding: '2rem',
                borderRadius: '12px',
                height: 'fit-content',
                position: 'sticky',
                top: '2rem',
                border: '1px solid #e9ecef'
              }}>
                <h3 style={{ marginBottom: '1.5rem', fontSize: '1.2rem', color: '#333' }}>
                  Bộ lọc tìm kiếm
                </h3>

                {/* Category Filter */}
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.9rem', color: '#333' }}>
                    Danh mục
                  </label>
                  <select 
                    value={filters.categoryId}
                    onChange={(e) => handleFilterChange('categoryId', e.target.value)}
                    style={{ 
                      width: '100%', 
                      padding: '0.75rem', 
                      borderRadius: '8px', 
                      border: '1px solid #ddd',
                      backgroundColor: 'white',
                      fontSize: '0.9rem'
                    }}
                  >
                    <option value="all">Tất cả danh mục</option>
                    {categories.map(category => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Price Range Filter */}
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.9rem', color: '#333' }}>
                    Khoảng giá
                  </label>
                  <select 
                    value={filters.priceRange}
                    onChange={(e) => handleFilterChange('priceRange', e.target.value)}
                    style={{ 
                      width: '100%', 
                      padding: '0.75rem', 
                      borderRadius: '8px', 
                      border: '1px solid #ddd',
                      backgroundColor: 'white',
                      fontSize: '0.9rem'
                    }}
                  >
                    <option value="all">Tất cả mức giá</option>
                    <option value="0-5000000">Dưới 5 triệu</option>
                    <option value="5000000-15000000">5 - 15 triệu</option>
                    <option value="15000000-30000000">15 - 30 triệu</option>
                    <option value="30000000-999999999">Trên 30 triệu</option>
                  </select>
                </div>

                {/* Material Filter */}
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.9rem', color: '#333' }}>
                    Chất liệu
                  </label>
                  <select 
                    value={filters.material}
                    onChange={(e) => handleFilterChange('material', e.target.value)}
                    style={{ 
                      width: '100%', 
                      padding: '0.75rem', 
                      borderRadius: '8px', 
                      border: '1px solid #ddd',
                      backgroundColor: 'white',
                      fontSize: '0.9rem'
                    }}
                  >
                    <option value="all">Tất cả chất liệu</option>
                    {materials.map(material => (
                      <option key={material} value={material}>
                        {material}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Sort Options */}
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.9rem', color: '#333' }}>
                    Sắp xếp theo
                  </label>
                  <select 
                    value={filters.sortBy}
                    onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                    style={{ 
                      width: '100%', 
                      padding: '0.75rem', 
                      borderRadius: '8px', 
                      border: '1px solid #ddd',
                      backgroundColor: 'white',
                      fontSize: '0.9rem'
                    }}
                  >
                    <option value="relevance">Phù hợp nhất</option>
                    <option value="name">Tên sản phẩm</option>
                    <option value="price">Giá tăng dần</option>
                    <option value="price-desc">Giá giảm dần</option>
                  </select>
                </div>

                <button
                  onClick={() => performSearch(searchTerm, 1)}
                  style={{
                    width: '100%',
                    padding: '1rem',
                    backgroundColor: '#667eea',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    fontWeight: 'bold',
                    transition: 'background 0.3s ease'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#5a67d8'}
                  onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#667eea'}
                >
                  Áp dụng bộ lọc
                </button>
              </div>

              {/* Results */}
              <div>
                {/* Results Header */}
                <div style={{ 
                  marginBottom: '2rem',
                  padding: '1.5rem',
                  backgroundColor: '#f8f9fa',
                  borderRadius: '12px',
                  border: '1px solid #e9ecef'
                }}>
                  <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.3rem', color: '#333' }}>
                    Kết quả tìm kiếm cho "{searchTerm}"
                  </h3>
                  <p style={{ margin: 0, color: '#666', fontSize: '1rem' }}>
                    Tìm thấy {pagination.totalItems} sản phẩm
                  </p>
                </div>

                {/* Products */}
                {loading ? (
                  <div className="loading-state" style={{ textAlign: 'center', padding: '3rem' }}>
                    <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🔍</div>
                    <p>Đang tìm kiếm...</p>
                  </div>
                ) : error ? (
                  <div className="error-state" style={{ textAlign: 'center', padding: '3rem', color: 'red' }}>
                    <p>{error}</p>
                  </div>
                ) : products.length === 0 ? (
                  <div className="empty-state" style={{ textAlign: 'center', padding: '4rem' }}>
                    <div style={{ fontSize: '4rem', marginBottom: '1rem', opacity: 0.5 }}>🔍</div>
                    <h3 style={{ marginBottom: '1rem', color: '#666' }}>Không tìm thấy sản phẩm nào</h3>
                    <p style={{ color: '#999', marginBottom: '2rem', fontSize: '1.1rem' }}>
                      Thử tìm kiếm với từ khóa khác hoặc xem các sản phẩm gợi ý
                    </p>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                      <a 
                        href="/san-pham"
                        style={{
                          display: 'inline-block',
                          padding: '1rem 2rem',
                          backgroundColor: '#667eea',
                          color: 'white',
                          textDecoration: 'none',
                          borderRadius: '8px',
                          fontWeight: 'bold',
                          transition: 'background 0.3s ease'
                        }}
                        onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#5a67d8'}
                        onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#667eea'}
                      >
                        Xem tất cả sản phẩm
                      </a>
                      <button
                        onClick={() => setSearchTerm('')}
                        style={{
                          padding: '1rem 2rem',
                          backgroundColor: 'white',
                          color: '#667eea',
                          border: '2px solid #667eea',
                          borderRadius: '8px',
                          fontWeight: 'bold',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease'
                        }}
                        onMouseOver={(e) => {
                          e.currentTarget.style.backgroundColor = '#667eea';
                          e.currentTarget.style.color = 'white';
                        }}
                        onMouseOut={(e) => {
                          e.currentTarget.style.backgroundColor = 'white';
                          e.currentTarget.style.color = '#667eea';
                        }}
                      >
                        Tìm kiếm lại
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-3" style={{ gap: '1.5rem', marginBottom: '3rem' }}>
                      {products.map(product => (
                        <ProductCard key={product.id} {...product} />
                      ))}
                    </div>

                    {/* Pagination */}
                    {pagination.totalPages > 1 && (
                      <div style={{ 
                        display: 'flex', 
                        justifyContent: 'center', 
                        gap: '0.5rem',
                        padding: '2rem 0'
                      }}>
                        <button
                          onClick={() => performSearch(searchTerm, pagination.currentPage - 1)}
                          disabled={pagination.currentPage <= 1}
                          style={{
                            padding: '0.75rem 1rem',
                            border: '1px solid #ddd',
                            backgroundColor: pagination.currentPage > 1 ? 'white' : '#f5f5f5',
                            borderRadius: '8px',
                            cursor: pagination.currentPage > 1 ? 'pointer' : 'not-allowed'
                          }}
                        >
                          ←
                        </button>

                        {Array.from({ length: Math.min(5, pagination.totalPages) }, (_, i) => {
                          let pageNum = pagination.currentPage <= 3 ? i + 1 : 
                                       pagination.currentPage >= pagination.totalPages - 2 ? 
                                       pagination.totalPages - 4 + i : 
                                       pagination.currentPage - 2 + i;

                          return (
                            <button
                              key={pageNum}
                              onClick={() => performSearch(searchTerm, pageNum)}
                              style={{
                                padding: '0.75rem 1rem',
                                border: '1px solid #ddd',
                                backgroundColor: pageNum === pagination.currentPage ? '#667eea' : 'white',
                                color: pageNum === pagination.currentPage ? 'white' : '#333',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                fontWeight: pageNum === pagination.currentPage ? 'bold' : 'normal'
                              }}
                            >
                              {pageNum}
                            </button>
                          );
                        })}

                        <button
                          onClick={() => performSearch(searchTerm, pagination.currentPage + 1)}
                          disabled={pagination.currentPage >= pagination.totalPages}
                          style={{
                            padding: '0.75rem 1rem',
                            border: '1px solid #ddd',
                            backgroundColor: pagination.currentPage < pagination.totalPages ? 'white' : '#f5f5f5',
                            borderRadius: '8px',
                            cursor: pagination.currentPage < pagination.totalPages ? 'pointer' : 'not-allowed'
                          }}
                        >
                          →
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}

export default SearchPage;
