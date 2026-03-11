import React, { useState, useEffect } from 'react';
import Navbar from '../components/navbar';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';
import apiService from '../services/apiService';
import { useAuth } from '../context/AuthContext';

const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80';

function WishlistPage() {
  const { isAuthenticated } = useAuth();
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedItems, setSelectedItems] = useState([]);

  useEffect(() => {
    if (isAuthenticated()) {
      fetchWishlist();
    } else {
      // Load from localStorage for non-authenticated users
      const savedWishlist = localStorage.getItem('wishlist');
      if (savedWishlist) {
        try {
          const parsed = JSON.parse(savedWishlist);
          setWishlist(parsed);
        } catch (err) {
          console.error('Error parsing wishlist from localStorage:', err);
        }
      }
      setLoading(false);
    }
  }, [isAuthenticated]);

  const fetchWishlist = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Mock API call - replace with actual API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock wishlist data
      const mockWishlist = [
        {
          id: 1,
          name: 'Sofa Góc Hiện Đại',
          price: 15000000,
          originalPrice: 18000000,
          category: 'Phòng khách',
          image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
          discount: 17,
          isNew: false,
          description: 'Sofa góc hiện đại với thiết kế tinh tế',
          material: 'Vải nỉ cao cấp',
          dimensions: '280 x 160 x 75 cm',
          addedDate: '2024-01-15'
        },
        {
          id: 2,
          name: 'Giường Ngủ King Size',
          price: 25000000,
          originalPrice: null,
          category: 'Phòng ngủ',
          image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80',
          discount: null,
          isNew: true,
          description: 'Giường ngủ king size với đầu giếm bọc da',
          material: 'Gỗ sồi tự nhiên',
          dimensions: '200 x 200 x 120 cm',
          addedDate: '2024-01-10'
        },
        {
          id: 3,
          name: 'Bàn Ăn 6 Ghế',
          price: 12000000,
          originalPrice: 15000000,
          category: 'Phòng ăn',
          image: 'https://images.unsplash.com/photo-1584982789273-2c7799a5d4d8?auto=format&fit=crop&w=800&q=80',
          discount: 20,
          isNew: false,
          description: 'Bàn ăn gỗ sồi 6 ghế tiện nghi',
          material: 'Gỗ sồi tự nhiên',
          dimensions: '160 x 90 x 75 cm',
          addedDate: '2024-01-08'
        }
      ];
      
      setWishlist(mockWishlist);
    } catch (err) {
      console.error('Error fetching wishlist:', err);
      setError('Không thể tải danh sách yêu thích. Vui lòng thử lại sau.');
    } finally {
      setLoading(false);
    }
  };

  const removeFromWishlist = (productId) => {
    const updatedWishlist = wishlist.filter(item => item.id !== productId);
    setWishlist(updatedWishlist);
    
    // Save to localStorage
    if (!isAuthenticated()) {
      localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
    }
    
    // Remove from selected items if present
    setSelectedItems(prev => prev.filter(id => id !== productId));
  };

  const toggleSelectItem = (productId) => {
    setSelectedItems(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const selectAllItems = () => {
    if (selectedItems.length === wishlist.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(wishlist.map(item => item.id));
    }
  };

  const addSelectedToCart = () => {
    // Mock add to cart functionality
    alert(`Đã thêm ${selectedItems.length} sản phẩm vào giỏ hàng!`);
    // In real app, this would call the cart API
  };

  const shareWishlist = () => {
    const wishlistUrl = `${window.location.origin}/wishlist`;
    navigator.clipboard.writeText(wishlistUrl);
    alert('Đã sao chép link danh sách yêu thích!');
  };

  const clearWishlist = () => {
    if (window.confirm('Bạn có chắc muốn xóa tất cả sản phẩm yêu thích?')) {
      setWishlist([]);
      setSelectedItems([]);
      if (!isAuthenticated()) {
        localStorage.removeItem('wishlist');
      }
    }
  };

  if (!isAuthenticated()) {
    return (
      <div className="app">
        <Navbar />
        
        <section className="section" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center' }}>
          <div className="container">
            <div style={{ textAlign: 'center', maxWidth: '500px', margin: '0 auto' }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem', opacity: 0.5 }}>♡</div>
              <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#333' }}>
                Đăng nhập để sử dụng Danh sách yêu thích
              </h2>
              <p style={{ color: '#666', marginBottom: '2rem', fontSize: '1.1rem' }}>
                Lưu lại những sản phẩm bạn yêu thích và truy cập từ bất kỳ thiết bị nào
              </p>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <a 
                  href="/login"
                  style={{
                    display: 'inline-block',
                    padding: '1rem 2rem',
                    backgroundColor: '#c8102e',
                    color: 'white',
                    textDecoration: 'none',
                    borderRadius: '8px',
                    fontWeight: 'bold',
                    transition: 'background 0.3s ease'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#a00d24'}
                  onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#c8102e'}
                >
                  Đăng nhập
                </a>
                <a 
                  href="/register"
                  style={{
                    display: 'inline-block',
                    padding: '1rem 2rem',
                    backgroundColor: 'white',
                    color: '#c8102e',
                    textDecoration: 'none',
                    borderRadius: '8px',
                    fontWeight: 'bold',
                    border: '2px solid #c8102e',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor = '#c8102e';
                    e.currentTarget.style.color = 'white';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.backgroundColor = 'white';
                    e.currentTarget.style.color = '#c8102e';
                  }}
                >
                  Đăng ký
                </a>
              </div>
            </div>
          </div>
        </section>
        
        <Footer />
      </div>
    );
  }

  return (
    <div className="app">
      <Navbar />
      
      {/* Hero Section */}
      <section className="page-hero" style={{
        backgroundImage: 'linear-gradient(rgba(200, 16, 46, 0.8), rgba(200, 16, 46, 0.8)), url(https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1920&q=80)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        padding: '4rem 0',
        textAlign: 'center',
        color: 'white'
      }}>
        <div className="container">
          <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', fontWeight: 'bold' }}>
            Danh sách yêu thích
          </h1>
          <p style={{ fontSize: '1.1rem', marginBottom: '2rem', opacity: 0.9 }}>
            {wishlist.length} sản phẩm bạn đã lưu
          </p>
        </div>
      </section>

      {/* Wishlist Actions */}
      {wishlist.length > 0 && (
        <section className="section">
          <div className="container">
            <div style={{
              backgroundColor: '#f8f9fa',
              padding: '1.5rem',
              borderRadius: '12px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <input
                  type="checkbox"
                  checked={selectedItems.length === wishlist.length && wishlist.length > 0}
                  onChange={selectAllItems}
                  style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                />
                <span style={{ fontWeight: '500' }}>
                  Chọn tất cả ({selectedItems.length} đã chọn)
                </span>
              </div>
              
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <button
                  onClick={addSelectedToCart}
                  disabled={selectedItems.length === 0}
                  style={{
                    backgroundColor: selectedItems.length > 0 ? '#c8102e' : '#ccc',
                    color: 'white',
                    border: 'none',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '8px',
                    cursor: selectedItems.length > 0 ? 'pointer' : 'not-allowed',
                    fontWeight: '500',
                    transition: 'background 0.3s ease'
                  }}
                >
                  🛒 Thêm vào giỏ hàng ({selectedItems.length})
                </button>
                
                <button
                  onClick={shareWishlist}
                  style={{
                    backgroundColor: 'white',
                    color: '#333',
                    border: '1px solid #ddd',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: '500',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor = '#f8f9fa';
                    e.currentTarget.style.borderColor = '#c8102e';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.backgroundColor = 'white';
                    e.currentTarget.style.borderColor = '#ddd';
                  }}
                >
                  📤 Chia sẻ
                </button>
                
                <button
                  onClick={clearWishlist}
                  style={{
                    backgroundColor: 'white',
                    color: '#dc3545',
                    border: '1px solid #dc3545',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: '500',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor = '#dc3545';
                    e.currentTarget.style.color = 'white';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.backgroundColor = 'white';
                    e.currentTarget.style.color = '#dc3545';
                  }}
                >
                  🗑️ Xóa tất cả
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Wishlist Items */}
      <section className="section">
        <div className="container">
          {loading ? (
            <div className="loading-state" style={{ textAlign: 'center', padding: '3rem' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>♡</div>
              <p>Đang tải danh sách yêu thích...</p>
            </div>
          ) : error ? (
            <div className="error-state" style={{ textAlign: 'center', padding: '3rem', color: 'red' }}>
              <p>{error}</p>
            </div>
          ) : wishlist.length === 0 ? (
            <div className="empty-state" style={{ textAlign: 'center', padding: '4rem' }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem', opacity: 0.5 }}>♡</div>
              <h3 style={{ marginBottom: '1rem', color: '#666' }}>
                Bạn chưa có sản phẩm yêu thích nào
              </h3>
              <p style={{ color: '#999', marginBottom: '2rem', fontSize: '1.1rem' }}>
                Hãy khám phá và thêm những sản phẩm bạn thích vào danh sách
              </p>
              <a 
                href="/san-pham"
                style={{
                  display: 'inline-block',
                  padding: '1rem 2rem',
                  backgroundColor: '#c8102e',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '8px',
                  fontWeight: 'bold',
                  transition: 'background 0.3s ease'
                }}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#a00d24'}
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#c8102e'}
              >
                🛍️ Khám phá sản phẩm
              </a>
            </div>
          ) : (
            <div className="grid grid-3" style={{ gap: '1.5rem' }}>
              {wishlist.map((product) => (
                <div key={product.id} style={{
                  backgroundColor: 'white',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
                  position: 'relative',
                  transition: 'transform 0.3s ease'
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  {/* Checkbox */}
                  <div style={{
                    position: 'absolute',
                    top: '1rem',
                    left: '1rem',
                    zIndex: 1
                  }}>
                    <input
                      type="checkbox"
                      checked={selectedItems.includes(product.id)}
                      onChange={() => toggleSelectItem(product.id)}
                      style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                    />
                  </div>
                  
                  {/* Remove Button */}
                  <button
                    onClick={() => removeFromWishlist(product.id)}
                    style={{
                      position: 'absolute',
                      top: '1rem',
                      right: '1rem',
                      backgroundColor: 'rgba(220, 53, 69, 0.9)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '50%',
                      width: '32px',
                      height: '32px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      zIndex: 1,
                      transition: 'all 0.3s ease'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.backgroundColor = '#dc3545';
                      e.currentTarget.style.transform = 'scale(1.1)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(220, 53, 69, 0.9)';
                      e.currentTarget.style.transform = 'scale(1)';
                    }}
                  >
                    ×
                  </button>
                  
                  {/* Product Image */}
                  <div style={{ height: '200px', overflow: 'hidden' }}>
                    <img 
                      src={product.image} 
                      alt={product.name}
                      style={{ 
                        width: '100%', 
                        height: '100%', 
                        objectFit: 'cover'
                      }}
                    />
                  </div>
                  
                  {/* Product Info */}
                  <div style={{ padding: '1.5rem' }}>
                    <div style={{ marginBottom: '0.5rem' }}>
                      <span style={{ 
                        fontSize: '0.8rem', 
                        color: '#666', 
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em'
                      }}>
                        {product.category}
                      </span>
                    </div>
                    
                    <h3 style={{ 
                      fontSize: '1.1rem', 
                      marginBottom: '0.5rem', 
                      color: '#333',
                      fontWeight: '500',
                      lineHeight: '1.4'
                    }}>
                      {product.name}
                    </h3>
                    
                    <div style={{ marginBottom: '1rem' }}>
                      <span style={{ 
                        fontSize: '1.2rem', 
                        fontWeight: 'bold', 
                        color: '#c8102e' 
                      }}>
                        {new Intl.NumberFormat('vi-VN', {
                          style: 'currency',
                          currency: 'VND'
                        }).format(product.price)}
                      </span>
                      {product.originalPrice && (
                        <span style={{ 
                          fontSize: '0.9rem', 
                          color: '#999', 
                          textDecoration: 'line-through',
                          marginLeft: '0.5rem'
                        }}>
                          {new Intl.NumberFormat('vi-VN', {
                            style: 'currency',
                            currency: 'VND'
                          }).format(product.originalPrice)}
                        </span>
                      )}
                    </div>
                    
                    <div style={{ display: 'flex', gap: '0.5rem', fontSize: '0.8rem', color: '#666' }}>
                      <span>📏 {product.dimensions}</span>
                      <span>🪵 {product.material}</span>
                    </div>
                    
                    <div style={{ 
                      fontSize: '0.8rem', 
                      color: '#999', 
                      marginTop: '1rem',
                      fontStyle: 'italic'
                    }}>
                      Thêm vào: {new Date(product.addedDate).toLocaleDateString('vi-VN')}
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

export default WishlistPage;
