import React, { useState, useEffect } from 'react';
import Navbar from '../components/navbar';
import Footer from '../components/Footer';
import apiService from '../services/apiService';

const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80';

function CollectionPage() {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCollection, setSelectedCollection] = useState(null);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchCollections();
  }, []);

  useEffect(() => {
    if (selectedCollection) {
      fetchCollectionProducts(selectedCollection.id);
    }
  }, [selectedCollection]);

  const fetchCollections = async () => {
    try {
      setLoading(true);
      
      // Mock data cho collections
      const mockCollections = [
        {
          id: 1,
          name: 'Bộ sưu tập 2026',
          description: 'Những thiết kế đột phá và xu hướng nội thất mới nhất',
          image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80',
          productCount: 24,
          featured: true
        },
        {
          id: 2,
          name: 'Scandinavian Minimal',
          description: 'Phong cách Bắc Âu tối giản, tinh tế và ấm cúng',
          image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80',
          productCount: 18,
          featured: true
        },
        {
          id: 3,
          name: 'Modern Luxury',
          description: 'Sự kết hợp hoàn hảo giữa hiện đại và sang trọng',
          image: 'https://images.unsplash.com/photo-1549497538-592b2c7c5e5b?auto=format&fit=crop&w=800&q=80',
          productCount: 15,
          featured: false
        },
        {
          id: 4,
          name: 'Vintage Classic',
          description: 'Vẻ đẹp vượt thời gian với phong cách cổ điển',
          image: 'https://images.unsplash.com/photo-1584982789273-2c7799a5d4d8?auto=format&fit=crop&w=800&q=80',
          productCount: 12,
          featured: false
        },
        {
          id: 5,
          name: 'Eco-Friendly',
          description: 'Nội thất thân thiện với môi trường từ vật liệu tái chế',
          image: 'https://images.unsplash.com/photo-1586023492125-27b2c7c5e5b7?auto=format&fit=crop&w=800&q=80',
          productCount: 20,
          featured: false
        },
        {
          id: 6,
          name: 'Smart Home',
          description: 'Nội thất thông minh tích hợp công nghệ hiện đại',
          image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
          productCount: 8,
          featured: false
        }
      ];

      setCollections(mockCollections);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching collections:', err);
      setLoading(false);
    }
  };

  const fetchCollectionProducts = async (collectionId) => {
    try {
      // Mock products cho collection
      const mockProducts = Array.from({ length: 8 }, (_, i) => ({
        id: `collection-${collectionId}-${i + 1}`,
        name: `Sản phẩm ${i + 1} - Collection ${collectionId}`,
        price: Math.floor(Math.random() * 20000000) + 5000000,
        originalPrice: Math.random() > 0.5 ? Math.floor(Math.random() * 25000000) + 5000000 : null,
        category: 'Bộ sưu tập',
        image: `https://images.unsplash.com/photo-${1555041469 + Math.floor(Math.random() * 1000)}?auto=format&fit=crop&w=800&q=80`,
        discount: Math.random() > 0.5 ? Math.floor(Math.random() * 30) + 10 : null,
        isNew: Math.random() > 0.7,
        description: 'Sản phẩm thiết kế độc đáo trong bộ sưu tập cao cấp'
      }));

      setProducts(mockProducts);
    } catch (err) {
      console.error('Error fetching collection products:', err);
    }
  };

  const handleCollectionClick = (collection) => {
    setSelectedCollection(collection);
  };

  const handleBackToCollections = () => {
    setSelectedCollection(null);
    setProducts([]);
  };

  return (
    <div className="app">
      <Navbar />
      
      {!selectedCollection ? (
        <>
          {/* Hero Section */}
          <section className="page-hero" style={{
            backgroundImage: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1920&q=80)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            padding: '6rem 0',
            textAlign: 'center',
            color: 'white'
          }}>
            <div className="container">
              <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', fontWeight: 'bold' }}>
                Bộ sưu tập
              </h1>
              <p style={{ fontSize: '1.3rem', marginBottom: '2rem', maxWidth: '700px', margin: '0 auto 2rem' }}>
                Khám phá những bộ sưu tập nội thất được thiết kế bởi các kiến trúc sư 
                và nhà thiết kế hàng đầu, mang đến nguồn cảm hứng bất tận cho không gian sống của bạn.
              </p>
            </div>
          </section>

          {/* Collections Grid */}
          <section className="section">
            <div className="container">
              {loading ? (
                <div className="loading-state" style={{ textAlign: 'center', padding: '3rem' }}>
                  <p>Đang tải bộ sưu tập...</p>
                </div>
              ) : (
                <div className="grid grid-2" style={{ gap: '2.5rem' }}>
                  {collections.map((collection) => (
                    <div
                      key={collection.id}
                      onClick={() => handleCollectionClick(collection)}
                      className="collection-card"
                      style={{
                        cursor: 'pointer',
                        borderRadius: '12px',
                        overflow: 'hidden',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                        backgroundColor: 'white'
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.transform = 'translateY(-5px)';
                        e.currentTarget.style.boxShadow = '0 15px 40px rgba(0,0,0,0.15)';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
                      }}
                    >
                      <div style={{ height: '300px', overflow: 'hidden', position: 'relative' }}>
                        <img 
                          src={collection.image} 
                          alt={collection.name}
                          style={{ 
                            width: '100%', 
                            height: '100%', 
                            objectFit: 'cover',
                            transition: 'transform 0.3s ease'
                          }}
                          onMouseOver={(e) => {
                            e.currentTarget.style.transform = 'scale(1.05)';
                          }}
                          onMouseOut={(e) => {
                            e.currentTarget.style.transform = 'scale(1)';
                          }}
                        />
                        {collection.featured && (
                          <div style={{
                            position: 'absolute',
                            top: '1rem',
                            left: '1rem',
                            backgroundColor: 'var(--color-primary)',
                            color: 'white',
                            padding: '0.5rem 1rem',
                            borderRadius: '20px',
                            fontSize: '0.8rem',
                            fontWeight: 'bold'
                          }}>
                            Nổi bật
                          </div>
                        )}
                        <div style={{
                          position: 'absolute',
                          bottom: '1rem',
                          right: '1rem',
                          backgroundColor: 'rgba(0,0,0,0.7)',
                          color: 'white',
                          padding: '0.5rem 1rem',
                          borderRadius: '20px',
                          fontSize: '0.9rem'
                        }}>
                          {collection.productCount} sản phẩm
                        </div>
                      </div>
                      <div style={{ padding: '2rem' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>
                          {collection.name}
                        </h3>
                        <p style={{ color: '#666', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                          {collection.description}
                        </p>
                        <div style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          color: 'var(--color-primary)',
                          fontWeight: '500',
                          textDecoration: 'none'
                        }}>
                          Khám phá ngay →
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Section Inspiration */}
          <section className="section" style={{ backgroundColor: 'var(--color-background-alt)' }}>
            <div className="container">
              <h2 style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '2rem' }}>
                Nguồn cảm hứng thiết kế
              </h2>
              <div className="grid grid-3" style={{ gap: '2rem' }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ 
                    width: '80px', 
                    height: '80px', 
                    backgroundColor: 'var(--color-primary)', 
                    borderRadius: '50%', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    margin: '0 auto 1rem',
                    fontSize: '2rem',
                    color: 'white'
                  }}>
                    🎨
                  </div>
                  <h3>Thiết kế độc quyền</h3>
                  <p style={{ color: '#666', lineHeight: '1.6' }}>
                    Mỗi bộ sưu tập là tác phẩm nghệ thuật độc quyền, 
                    không thể tìm thấy ở nơi khác.
                  </p>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ 
                    width: '80px', 
                    height: '80px', 
                    backgroundColor: 'var(--color-primary)', 
                    borderRadius: '50%', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    margin: '0 auto 1rem',
                    fontSize: '2rem',
                    color: 'white'
                  }}>
                    ✨
                  </div>
                  <h3>Chất liệu cao cấp</h3>
                  <p style={{ color: '#666', lineHeight: '1.6' }}>
                    Sử dụng những vật liệu quý hiếm và cao cấp nhất, 
                    đảm bảo độ bền và thẩm mỹ vượt trội.
                  </p>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ 
                    width: '80px', 
                    height: '80px', 
                    backgroundColor: 'var(--color-primary)', 
                    borderRadius: '50%', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    margin: '0 auto 1rem',
                    fontSize: '2rem',
                    color: 'white'
                  }}>
                    🏆
                  </div>
                  <h3>Giải thưởng quốc tế</h3>
                  <p style={{ color: '#666', lineHeight: '1.6' }}>
                    Nhiều bộ sưu tập đã nhận được các giải thưởng 
                    thiết kế quốc tế uy tín.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </>
      ) : (
        <>
          {/* Collection Detail */}
          <section className="page-hero" style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${selectedCollection.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            padding: '4rem 0',
            textAlign: 'center',
            color: 'white'
          }}>
            <div className="container">
              <button
                onClick={handleBackToCollections}
                style={{
                  backgroundColor: 'transparent',
                  color: 'white',
                  border: '1px solid white',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '25px',
                  cursor: 'pointer',
                  marginBottom: '2rem',
                  fontSize: '1rem'
                }}
              >
                ← Quay lại bộ sưu tập
              </button>
              <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', fontWeight: 'bold' }}>
                {selectedCollection.name}
              </h1>
              <p style={{ fontSize: '1.1rem', marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
                {selectedCollection.description}
              </p>
              <div style={{ fontSize: '1rem', opacity: 0.9 }}>
                {selectedCollection.productCount} sản phẩm trong bộ sưu tập
              </div>
            </div>
          </section>

          {/* Products in Collection */}
          <section className="section">
            <div className="container">
              <div className="grid grid-4" style={{ gap: '1.5rem' }}>
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="product-card"
                    style={{
                      backgroundColor: 'white',
                      borderRadius: '8px',
                      overflow: 'hidden',
                      boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
                      transition: 'transform 0.3s ease'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.transform = 'translateY(-5px)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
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
                    <div style={{ padding: '1.5rem' }}>
                      <h4 style={{ marginBottom: '0.5rem', fontSize: '1rem' }}>
                        {product.name}
                      </h4>
                      <div style={{ 
                        fontSize: '1.1rem', 
                        fontWeight: 'bold', 
                        color: 'var(--color-primary)',
                        marginBottom: '0.5rem'
                      }}>
                        {new Intl.NumberFormat('vi-VN', {
                          style: 'currency',
                          currency: 'VND'
                        }).format(product.price)}
                      </div>
                      {product.originalPrice && (
                        <div style={{ 
                          fontSize: '0.9rem', 
                          color: '#999', 
                          textDecoration: 'line-through',
                          marginBottom: '1rem'
                        }}>
                          {new Intl.NumberFormat('vi-VN', {
                            style: 'currency',
                            currency: 'VND'
                          }).format(product.originalPrice)}
                        </div>
                      )}
                      <button style={{
                        width: '100%',
                        padding: '0.75rem',
                        backgroundColor: 'var(--color-primary)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '0.9rem',
                        fontWeight: '500'
                      }}>
                        Thêm vào giỏ
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      <Footer />
    </div>
  );
}

export default CollectionPage;
