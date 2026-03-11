git remote -vimport React, { useState, useEffect, useMemo } from 'react';
import Navbar from '../components/navbar';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';
import LoadingSpinner from '../components/LoadingSpinner';
import SkeletonLoader from '../components/SkeletonLoader';
import apiService from '../services/apiService';

const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80';

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    categoryId: 'all',
    priceRange: 'all',
    material: 'all',
    sortBy: 'name',
    sortOrder: 'asc'
  });

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [filters]);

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

  const fetchProducts = async () => {
    try {
      setLoading(true);
      
      const params = {
        pageSize: 50, // Tăng số lượng sản phẩm để không cần pagination
        sortBy: filters.sortBy,
        sortOrder: filters.sortOrder
      };

      if (filters.categoryId !== 'all') {
        params.categoryId = filters.categoryId;
      }

      if (filters.priceRange !== 'all') {
        const [min, max] = filters.priceRange.split('-');
        params.minPrice = min;
        params.maxPrice = max;
      }

      if (filters.material !== 'all') {
        params.material = filters.material;
      }

      const response = await apiService.getProducts(params);
      
      const mappedProducts = (response.data || []).map(product => ({
        id: product.productId,
        name: product.name,
        price: product.discountPrice || product.basePrice,
        originalPrice: product.discountPrice ? product.basePrice : null,
        category: product.category?.name || 'Nội thất',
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
      console.error('Error fetching products:', err);
      setError('Không thể tải sản phẩm. Vui lòng thử lại sau.');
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

  const resetFilters = () => {
    setFilters({
      categoryId: 'all',
      priceRange: 'all',
      material: 'all',
      sortBy: 'name',
      sortOrder: 'asc'
    });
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
                Sản phẩm
              </h1>
              <p style={{ 
                color: '#666',
                margin: '0.5rem 0 0 0',
                fontSize: '0.95rem'
              }}>
                Khám phá bộ sưu tập nội thất đa dạng
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="section" style={{ padding: '3rem 0', backgroundColor: 'white' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '2rem' }}>
            
            {/* Bluewood Style Sidebar */}
            <div style={{
              backgroundColor: '#f8f9fa',
              borderRadius: '8px',
              padding: '1.5rem',
              height: 'fit-content',
              border: '1px solid #e9ecef'
            }}>
              <h3 style={{ 
                margin: '0 0 1.5rem 0', 
                fontSize: '1.1rem', 
                fontWeight: '600',
                color: '#333',
                textTransform: 'uppercase',
                borderBottom: '2px solid #c8102e',
                paddingBottom: '0.5rem'
              }}>
                Bộ lọc sản phẩm
              </h3>

              {/* Category Filter */}
              <div style={{ marginBottom: '2rem' }}>
                <h4 style={{ 
                  margin: '0 0 1rem 0', 
                  fontSize: '0.95rem', 
                  fontWeight: '600',
                  color: '#333'
                }}>
                  Danh mục
                </h4>
                <select 
                  value={filters.categoryId}
                  onChange={(e) => handleFilterChange('categoryId', e.target.value)}
                  style={{ 
                    width: '100%', 
                    padding: '0.5rem', 
                    borderRadius: '4px', 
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
              <div style={{ marginBottom: '2rem' }}>
                <h4 style={{ 
                  margin: '0 0 1rem 0', 
                  fontSize: '0.95rem', 
                  fontWeight: '600',
                  color: '#333'
                }}>
                  Khoảng giá
                </h4>
                <select 
                  value={filters.priceRange}
                  onChange={(e) => handleFilterChange('priceRange', e.target.value)}
                  style={{ 
                    width: '100%', 
                    padding: '0.5rem', 
                    borderRadius: '4px', 
                    border: '1px solid #ddd',
                    backgroundColor: 'white',
                    fontSize: '0.9rem'
                  }}
                >
                  <option value="all">Tất cả mức giá</option>
                  <option value="0-5000000">Dưới 5 triệu</option>
                  <option value="5000000-15000000">5 - 15 triệu</option>
                  <option value="15000000-30000000">15 - 30 triệu</option>
                  <option value="30000000-50000000">30 - 50 triệu</option>
                  <option value="50000000-999999999">Trên 50 triệu</option>
                </select>
              </div>

              {/* Material Filter */}
              <div style={{ marginBottom: '2rem' }}>
                <h4 style={{ 
                  margin: '0 0 1rem 0', 
                  fontSize: '0.95rem', 
                  fontWeight: '600',
                  color: '#333'
                }}>
                  Chất liệu
                </h4>
                <select 
                  value={filters.material}
                  onChange={(e) => handleFilterChange('material', e.target.value)}
                  style={{ 
                    width: '100%', 
                    padding: '0.5rem', 
                    borderRadius: '4px', 
                    border: '1px solid #ddd',
                    backgroundColor: 'white',
                    fontSize: '0.9rem'
                  }}
                >
                  <option value="all">Tất cả chất liệu</option>
                  <option value="gỗ_sồi">Gỗ sồi</option>
                  <option value="gỗ_mít">Gỗ mít</option>
                  <option value="gỗ_cẩm_lai">Gỗ cẩm lai</option>
                  <option value="gỗ_gụ">Gỗ gụ</option>
                  <option value="kim_loại">Kim loại</option>
                  <option value="da">Da</option>
                  <option value="vải">Vải</option>
                </select>
              </div>

              {/* Sort Options */}
              <div style={{ marginBottom: '2rem' }}>
                <h4 style={{ 
                  margin: '0 0 1rem 0', 
                  fontSize: '0.95rem', 
                  fontWeight: '600',
                  color: '#333'
                }}>
                  Sắp xếp
                </h4>
                <select 
                  value={filters.sortBy}
                  onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                  style={{ 
                    width: '100%', 
                    padding: '0.5rem', 
                    borderRadius: '4px', 
                    border: '1px solid #ddd',
                    backgroundColor: 'white',
                    fontSize: '0.9rem'
                  }}
                >
                  <option value="name-asc">Tên A-Z</option>
                  <option value="price-asc">Giá tăng dần</option>
                  <option value="price-desc">Giá giảm dần</option>
                </select>
              </div>

              {/* Reset Button */}
              <button
                onClick={resetFilters}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  backgroundColor: '#c8102e',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  fontWeight: '500',
                  transition: 'background 0.3s ease'
                }}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#a00d24'}
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#c8102e'}
              >
                Xóa bộ lọc
              </button>
            </div>

            {/* Products Content */}
            <div>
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
                  Sản phẩm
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
                    onClick={fetchProducts}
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
                    Hãy thử thay đổi bộ lọc hoặc từ khóa tìm kiếm
                  </p>
                  <button
                    onClick={resetFilters}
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
                    Xóa bộ lọc
                  </button>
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
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default ProductsPage;
