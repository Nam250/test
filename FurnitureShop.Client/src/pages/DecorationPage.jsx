import React, { useState, useEffect } from 'react';
import Navbar from '../components/navbar';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';
import apiService from '../services/apiService';

const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1586023492125-27b2c7c5e5b7?auto=format&fit=crop&w=800&q=80';

function DecorationPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    priceRange: 'all',
    sortBy: 'name',
    decorationType: 'all'
  });

  useEffect(() => {
    fetchDecorationProducts();
  }, [filters]);

  const fetchDecorationProducts = async () => {
    try {
      setLoading(true);
      
      const params = {
        categoryId: 4, // Giả sử trang trí có categoryId = 4
        pageSize: 20,
        sortBy: filters.sortBy === 'price' ? 'basePrice' : filters.sortBy,
        sortOrder: filters.sortBy === 'price' ? 'asc' : 'asc'
      };

      if (filters.priceRange !== 'all') {
        const [min, max] = filters.priceRange.split('-');
        params.minPrice = min;
        params.maxPrice = max;
      }

      if (filters.decorationType !== 'all') {
        params.decorationType = filters.decorationType;
      }

      const response = await apiService.getProducts(params);
      
      const mappedProducts = (response.data || []).map(product => ({
        id: product.productId,
        name: product.name,
        price: product.discountPrice || product.basePrice,
        originalPrice: product.discountPrice ? product.basePrice : null,
        category: product.category?.name || 'Trang trí',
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
    } catch (err) {
      console.error('Error fetching decoration products:', err);
      setError('Không thể tải sản phẩm trang trí. Vui lòng thử lại sau.');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  return (
    <div className="app">
      <Navbar />
      
      {/* Bluewood Style Hero Section */}
      <section style={{
        backgroundColor: '#f8f9fa',
        padding: '2rem 0',
        borderBottom: '1px solid #e9ecef'
      }}>
        <div className="container">
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '2rem'
          }}>
            <div>
              <h1 style={{ 
                fontSize: '2rem', 
                fontWeight: '600',
                color: '#333',
                margin: '0',
                textTransform: 'uppercase'
              }}>
                Trang trí
              </h1>
              <p style={{ 
                color: '#666',
                margin: '0.5rem 0 0 0',
                fontSize: '0.95rem'
              }}>
                Điểm nhấn thẩm mỹ cho không gian sống
              </p>
            </div>
          </div>

          {/* Breadcrumb */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '0.85rem',
            color: '#666',
            marginBottom: '1rem'
          }}>
            <span>Trang chủ</span>
            <span>/</span>
            <span style={{ color: '#c8102e', fontWeight: '500' }}>Trang trí</span>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="section" style={{ padding: '3rem 0', backgroundColor: 'white' }}>
        <div className="container">
          
          {/* Results Header */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '2rem',
            paddingBottom: '1rem',
            borderBottom: '1px solid #e9ecef'
          }}>
            <div>
              <span style={{ 
                fontWeight: '500', 
                color: '#333',
                fontSize: '0.95rem'
              }}>
                Hiển thị {products.length} sản phẩm
              </span>
            </div>
            <div style={{ 
              color: '#666',
              fontSize: '0.9rem'
            }}>
              Trang trí
            </div>
          </div>

          {/* Products Grid */}
          {loading ? (
            <div style={{ padding: '3rem 0', textAlign: 'center' }}>
              <div style={{ 
                width: '40px',
                height: '40px',
                border: '3px solid #f3f3f3',
                borderTop: '3px solid #c8102e',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite',
                margin: '0 auto 1rem'
              }}></div>
              <p style={{ color: '#666', fontSize: '1rem' }}>Đang tải sản phẩm...</p>
            </div>
          ) : error ? (
            <div style={{
              textAlign: 'center',
              padding: '3rem',
              backgroundColor: '#f8f9fa',
              borderRadius: '8px',
              border: '1px solid #e9ecef'
            }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem', opacity: 0.5 }}>⚠️</div>
              <h3 style={{ color: '#dc3545', marginBottom: '1rem', fontSize: '1.1rem' }}>
                {error}
              </h3>
              <button
                onClick={fetchDecorationProducts}
                style={{
                  backgroundColor: '#c8102e',
                  color: 'white',
                  border: 'none',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '0.9rem',
                  fontWeight: '500'
                }}
              >
                Thử lại
              </button>
            </div>
          ) : products.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '3rem',
              backgroundColor: '#f8f9fa',
              borderRadius: '8px',
              border: '1px solid #e9ecef'
            }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem', opacity: 0.5 }}>🔍</div>
              <h3 style={{ color: '#666', marginBottom: '1rem', fontSize: '1.1rem' }}>
                Không tìm thấy sản phẩm nào
              </h3>
              <p style={{ color: '#999', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                Hiện tại chưa có sản phẩm nào cho trang trí
              </p>
            </div>
          ) : (
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: '1.5rem', 
              marginBottom: '3rem'
            }}>
              {products.map(product => (
                <div key={product.id} style={{
                  backgroundColor: 'white',
                  border: '1px solid #e9ecef',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  transition: 'all 0.3s ease',
                  position: 'relative'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
                >
                  {/* Product Image */}
                  <div style={{ position: 'relative', height: '200px', overflow: 'hidden' }}>
                    <img 
                      src={product.image} 
                      alt={product.name}
                      style={{ 
                        width: '100%', 
                        height: '100%', 
                        objectFit: 'cover',
                        transition: 'transform 0.3s ease'
                      }}
                    />
                    {product.discount && (
                      <span style={{
                        position: 'absolute',
                        top: '10px',
                        right: '10px',
                        backgroundColor: '#c8102e',
                        color: 'white',
                        padding: '0.25rem 0.5rem',
                        borderRadius: '4px',
                        fontSize: '0.75rem',
                        fontWeight: '600'
                      }}>
                        -{product.discount}%
                      </span>
                    )}
                    {product.isNew && (
                      <span style={{
                        position: 'absolute',
                        top: '10px',
                        left: '10px',
                        backgroundColor: '#28a745',
                        color: 'white',
                        padding: '0.25rem 0.5rem',
                        borderRadius: '4px',
                        fontSize: '0.75rem',
                        fontWeight: '600'
                      }}>
                        Mới
                      </span>
                    )}
                  </div>
                  
                  {/* Product Info */}
                  <div style={{ padding: '1rem' }}>
                    <div style={{ 
                      fontSize: '0.8rem', 
                      color: '#666', 
                      textTransform: 'uppercase',
                      marginBottom: '0.5rem',
                      letterSpacing: '0.05em'
                    }}>
                      {product.category}
                    </div>
                    
                    <h3 style={{ 
                      fontSize: '1rem', 
                      marginBottom: '0.5rem', 
                      color: '#333',
                      fontWeight: '500',
                      lineHeight: '1.4',
                      height: '2.8rem',
                      overflow: 'hidden',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical'
                    }}>
                      {product.name}
                    </h3>
                    
                    <div style={{ marginBottom: '1rem' }}>
                      <span style={{ 
                        fontSize: '1.1rem', 
                        fontWeight: '600', 
                        color: '#c8102e' 
                      }}>
                        {formatPrice(product.price)}
                      </span>
                      {product.originalPrice && (
                        <span style={{ 
                          fontSize: '0.9rem', 
                          color: '#999', 
                          textDecoration: 'line-through',
                          marginLeft: '0.5rem'
                        }}>
                          {formatPrice(product.originalPrice)}
                        </span>
                      )}
                    </div>
                    
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button style={{
                        flex: 1,
                        padding: '0.5rem',
                        backgroundColor: '#c8102e',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        fontSize: '0.85rem',
                        cursor: 'pointer',
                        fontWeight: '500',
                        transition: 'background 0.3s ease'
                      }}
                      onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#a00d24'}
                      onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#c8102e'}
                      >
                        Chọn
                      </button>
                      <button style={{
                        width: '32px',
                        height: '32px',
                        backgroundColor: '#f8f9fa',
                        border: '1px solid #e9ecef',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.9rem',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.backgroundColor = '#e9ecef';
                        e.currentTarget.style.borderColor = '#c8102e';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.backgroundColor = '#f8f9fa';
                        e.currentTarget.style.borderColor = '#e9ecef';
                      }}
                      >
                        ♡
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default DecorationPage;
