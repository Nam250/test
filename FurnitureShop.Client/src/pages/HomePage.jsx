import React, { useState, useEffect } from 'react';
import Navbar from '../components/navbar';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';
import apiService from '../services/apiService';
import './HomePage.css';

const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80';

function HomePage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [productsResponse, categoriesData] = await Promise.all([
          apiService.getProducts({ pageSize: 8 }),
          apiService.getCategories()
        ]);

        const mappedProducts = (productsResponse.data || []).map(product => ({
          id: product.productId,
          name: product.name,
          price: product.discountPrice || product.basePrice,
          originalPrice: product.discountPrice ? product.basePrice : null,
          category: product.category?.name || 'Chưa phân loại',
          image: product.images?.[0]?.imageUrl || DEFAULT_IMAGE,
          discount: product.discountPrice
            ? Math.round((1 - product.discountPrice / product.basePrice) * 100)
            : null,
          isNew: product.isFeatured || false
        }));

        const mappedCategories = (categoriesData || []).map(category => ({
          id: category.categoryId,
          name: category.name,
          image: category.imageUrl || DEFAULT_IMAGE,
          link: `/category/${category.categoryId}`,
          parentId: category.parentId
        }));

        const subCats = mappedCategories.filter(cat => cat.parentId !== null);
        const rootCats = mappedCategories.filter(cat => cat.parentId === null);

        setProducts(mappedProducts);
        setCategories(rootCats);
        setSubCategories(subCats);
        setError(null);
      } catch (err) {
        console.error('Error fetching data:', err);
        setError('Không thể tải dữ liệu. Vui lòng thử lại sau.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="app">
      <Navbar />

      <Hero
        title="Không gian sống đẳng cấp"
        subtitle="Bộ sưu tập 2026"
        description="Khám phá những thiết kế nội thất tinh tế, mang đến sự sang trọng và tiện nghi cho ngôi nhà của bạn."
        buttonText="Khám phá ngay"
        buttonLink="/san-pham"
        imageUrl="http://localhost:5028/images/hero.png"
      />

      {/* Featured Promotions Banner */}
      <section style={{
        background: 'linear-gradient(135deg, #c8102e 0%, #a00824 100%)',
        padding: '2rem',
        color: 'white',
        textAlign: 'center',
        borderBottom: '4px solid #e9ecef'
      }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
            <div>
              <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.3rem', fontWeight: 'bold' }}>🚚 Miễn phí vận chuyển</h3>
              <p style={{ margin: 0, fontSize: '0.9rem', opacity: 0.9 }}>Cho đơn hàng trên 2 triệu</p>
            </div>
            <div>
              <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.3rem', fontWeight: 'bold' }}>✨ Bảo hành 2 năm</h3>
              <p style={{ margin: 0, fontSize: '0.9rem', opacity: 0.9 }}>Toàn bộ các sản phẩm</p>
            </div>
            <div>
              <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.3rem', fontWeight: 'bold' }}>💳 Thanh toán linh hoạt</h3>
              <p style={{ margin: 0, fontSize: '0.9rem', opacity: 0.9 }}>Trả góp 0% lên đến 12 tháng</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ backgroundColor: '#ffffff', paddingTop: '3rem' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: '2.5rem' }}>
            <div>
              <h2 className="section-title" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Danh mục nội thất</h2>
              <p style={{ color: '#666', margin: 0 }}>Tìm kiếm theo không gian sống của bạn</p>
            </div>
            <a href="/danh-muc" className="section-link" style={{ fontSize: '1rem', fontWeight: 500 }}>Xem tất cả →</a>
          </div>

          {loading ? (
            <div className="loading-state" style={{ textAlign: 'center', padding: '3rem' }}>
              <p>Đang tải danh mục...</p>
            </div>
          ) : categories.length === 0 ? (
            <div className="empty-state" style={{ textAlign: 'center', padding: '3rem' }}>
              <p>Chưa có danh mục nào.</p>
            </div>
          ) : (
            <div className="category-grid" style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1.5rem'
            }}>
              {categories.map(category => (
                <a key={category.id} href={category.link} className="category-card" style={{
                  position: 'relative',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  height: '250px',
                  textDecoration: 'none',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                }}>
                  <img src={category.image} alt={category.name} style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.3s ease'
                  }} />
                  <div className="category-overlay" style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundColor: 'rgba(0,0,0,0.4)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'background-color 0.3s ease'
                  }}>
                    <span className="category-name" style={{
                      color: 'white',
                      fontSize: '1.3rem',
                      fontWeight: '600',
                      textAlign: 'center'
                    }}>{category.name}</span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: '2.5rem' }}>
            <div>
              <h2 className="section-title" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>✨ Sản phẩm nổi bật</h2>
              <p style={{ color: '#666', margin: 0 }}>Những lựa chọn hàng đầu từ bộ sưu tập của chúng tôi</p>
            </div>
            <a href="/san-pham" className="section-link" style={{ fontSize: '1rem', fontWeight: 500 }}>Xem tất cả →</a>
          </div>

          {loading ? (
            <div className="loading-state" style={{ textAlign: 'center', padding: '3rem' }}>
              <p>Đang tải sản phẩm...</p>
            </div>
          ) : error ? (
            <div className="error-state" style={{ textAlign: 'center', padding: '3rem', color: '#dc3545' }}>
              <p>{error}</p>
            </div>
          ) : products.length === 0 ? (
            <div className="empty-state" style={{ textAlign: 'center', padding: '3rem' }}>
              <p>Chưa có sản phẩm nào.</p>
            </div>
          ) : (
            <div className="grid grid-4" style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
              gap: '2rem'
            }}>
              {products.map(product => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="about-section" style={{
        backgroundColor: '#f8f9fa',
        padding: '4rem 0',
        borderTop: '1px solid #e9ecef'
      }}>
        <div className="container">
          <div className="about-grid" style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '3rem',
            alignItems: 'center'
          }}>
            <div className="about-content" style={{ order: 2 }}>
              <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem', color: '#333' }}>Về FurnitureShop</h2>
              <p style={{ lineHeight: 1.8, color: '#555', marginBottom: '1rem' }}>
                FurnitureShop, thành lập năm 2026, là thương hiệu nội thất cao cấp
                với nguồn cảm hứng từ văn hóa Việt và gu thẩm mỹ tinh tế.
                Chúng tôi luôn chú trọng đổi mới để mang đến những sản phẩm
                chất lượng tốt nhất cho khách hàng.
              </p>
              <p style={{ lineHeight: 1.8, color: '#555', marginBottom: '2rem' }}>
                Mỗi sản phẩm của chúng tôi là sự kết hợp hoàn hảo giữa
                công năng sử dụng và vẻ đẹp thẩm mỹ, phù hợp với không gian
                sống hiện đại của gia đình Việt.
              </p>
              <a href="/gioi-thieu" className="btn btn-outline" style={{
                display: 'inline-block',
                padding: '0.75rem 2rem',
                border: '2px solid #c8102e',
                color: '#c8102e',
                textDecoration: 'none',
                borderRadius: '6px',
                fontWeight: '600',
                transition: 'all 0.3s ease'
              }}>Tìm hiểu thêm</a>
            </div>
            <div className="about-image" style={{ order: 1 }}>
              <img src="/images/hero.png" alt="Về chúng tôi" style={{ borderRadius: '12px', width: '100%' }} />
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ backgroundColor: '#ffffff', paddingTop: '3rem' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: '2.5rem' }}>
            <div>
              <h2 className="section-title" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🏠 Khám phá theo không gian</h2>
              <p style={{ color: '#666', margin: 0 }}>Tìm giải pháp nội thất cho từng phòng của nhà bạn</p>
            </div>
            <a href="/khong-gian" className="section-link" style={{ fontSize: '1rem', fontWeight: 500 }}>Xem tất cả →</a>
          </div>

          <div className="grid grid-2" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
            marginBottom: '3rem'
          }}>
            <a href="/phong-khach" className="subcategory-card" style={{
              textDecoration: 'none',
              borderRadius: '12px',
              overflow: 'hidden',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease'
            }}>
              <div className="subcategory-image" style={{
                height: '200px',
                overflow: 'hidden',
                borderRadius: '12px',
                backgroundColor: '#f0f0f0'
              }}>
                <img 
                  src="https://images.unsplash.com/photo-1549497538-592b2c7c5e5b?auto=format&fit=crop&w=800&q=80" 
                  alt="Phòng khách" 
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.3s ease'
                  }}
                />
              </div>
              <div className="subcategory-info" style={{ padding: '1.5rem', textAlign: 'center' }}>
                <span className="subcategory-name" style={{
                  fontSize: '1.2rem',
                  fontWeight: '600',
                  color: '#333',
                  display: 'block',
                  marginBottom: '0.5rem'
                }}>Phòng khách</span>
                <p style={{ color: '#666', margin: 0, fontSize: '0.9rem' }}>Sofa, bàn kệ, kệ tivi</p>
              </div>
            </a>
            
            <a href="/phong-ngu" className="subcategory-card" style={{
              textDecoration: 'none',
              borderRadius: '12px',
              overflow: 'hidden',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease'
            }}>
              <div className="subcategory-image" style={{
                height: '200px',
                overflow: 'hidden',
                borderRadius: '12px',
                backgroundColor: '#f0f0f0'
              }}>
                <img 
                  src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80" 
                  alt="Phòng ngủ" 
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.3s ease'
                  }}
                />
              </div>
              <div className="subcategory-info" style={{ padding: '1.5rem', textAlign: 'center' }}>
                <span className="subcategory-name" style={{
                  fontSize: '1.2rem',
                  fontWeight: '600',
                  color: '#333',
                  display: 'block',
                  marginBottom: '0.5rem'
                }}>Phòng ngủ</span>
                <p style={{ color: '#666', margin: 0, fontSize: '0.9rem' }}>Giường, tủ, bàn trang điểm</p>
              </div>
            </a>
          </div>

          {loading ? (
            <div className="loading-state" style={{ textAlign: 'center', padding: '3rem' }}>
              <p>Đang tải danh mục...</p>
            </div>
          ) : subCategories.length === 0 ? (
            <div className="empty-state" style={{ textAlign: 'center', padding: '3rem' }}>
              <p>Chưa có danh mục nào.</p>
            </div>
          ) : (
            <div className="subcategory-grid" style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
              gap: '1.5rem'
            }}>
              {subCategories.map(category => (
                <a key={category.id} href={category.link} className="subcategory-card" style={{
                  textDecoration: 'none',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                }}>
                  <div className="subcategory-image" style={{
                    height: '180px',
                    overflow: 'hidden',
                    backgroundColor: '#f0f0f0'
                  }}>
                    <img src={category.image} alt={category.name} style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.3s ease'
                    }} />
                  </div>
                  <div className="subcategory-info" style={{ padding: '1rem', textAlign: 'center' }}>
                    <span className="subcategory-name" style={{
                      fontSize: '1rem',
                      fontWeight: '600',
                      color: '#333'
                    }}>{category.name}</span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section" style={{
        backgroundColor: '#f8f9fa',
        padding: '4rem 0',
        borderTop: '1px solid #e9ecef',
        borderBottom: '1px solid #e9ecef'
      }}>
        <div className="container">
          <div className="about-grid" style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '3rem',
            alignItems: 'center'
          }}>
            <div className="about-image">
              <img
                src="https://images.pexels.com/photos/2251247/pexels-photo-2251247.jpeg?cs=srgb&dl=pexels-dropshado-2251247.jpg&fm=jpg"
                alt="Cảm hứng thiết kế"
                style={{ borderRadius: '12px', width: '100%' }}
              />
            </div>
            <div className="about-content">
              <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem', color: '#333' }}>💡 Góc cảm hứng</h2>
              <p style={{ lineHeight: 1.8, color: '#555', marginBottom: '1rem' }}>
                Chúng tôi không chỉ bán nội thất, chúng tôi cung cấp giải pháp
                cho không gian sống của bạn. Mỗi sản phẩm là một câu chuyện
                về sự tiện nghi và thẩm mỹ.
              </p>
              <p style={{ lineHeight: 1.8, color: '#555', marginBottom: '2rem' }}>
                Hãy để FurnitureShop đồng hành cùng bạn trong hành trình
                kiến tạo tổ ấm hoàn hảo. Khám phá những ý tưởng thiết kế
                độc đáo từ các designer hàng đầu.
              </p>
              <a href="/cam-hung" className="btn btn-outline" style={{
                display: 'inline-block',
                padding: '0.75rem 2rem',
                border: '2px solid #c8102e',
                color: '#c8102e',
                textDecoration: 'none',
                borderRadius: '6px',
                fontWeight: '600',
                transition: 'all 0.3s ease'
              }}>Xem Lookbook</a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default HomePage;
