import React, { useState, useEffect } from 'react';
import Navbar from '../components/navbar';
import Footer from '../components/Footer';
import apiService from '../services/apiService';

function SpacesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const categoriesData = await apiService.getCategories();
      
      const mappedCategories = (categoriesData || []).map(category => ({
        id: category.categoryId,
        name: category.name,
        image: category.imageUrl || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
        link: category.parentId === null ? 
          (category.name.toLowerCase().includes('khách') ? '/phong-khach' :
           category.name.toLowerCase().includes('ngủ') ? '/phong-ngu' :
           category.name.toLowerCase().includes('ăn') ? '/phong-an' :
           category.name.toLowerCase().includes('trang trí') ? '/trang-tri' :
           `/category/${category.categoryId}`) :
          `/category/${category.categoryId}`,
        description: getCategoryDescription(category.name),
        productCount: Math.floor(Math.random() * 50) + 10 // Mock data
      }));

      setCategories(mappedCategories);
    } catch (err) {
      console.error('Error fetching categories:', err);
    } finally {
      setLoading(false);
    }
  };

  const getCategoryDescription = (categoryName) => {
    const descriptions = {
      'Phòng khách': 'Sofa, bàn kệ, kệ tivi và nội thất phòng khách cao cấp',
      'Phòng ngủ': 'Giường, tủ quần áo, bàn trang điểm và nội thất phòng ngủ tiện nghi',
      'Phòng ăn': 'Bàn ăn, ghế ăn, tủ bếp và nội thất phòng ăn ấm cúng',
      'Trang trí': 'Đèn, tranh, gương và đồ trang trí tinh tế',
      'Văn phòng': 'Bàn làm việc, ghế văn phòng, kệ sách và nội thất văn phòng hiện đại'
    };
    
    return descriptions[categoryName] || 'Nội thất cao cấp cho không gian sống của bạn';
  };

  const mainSpaces = [
    {
      name: 'Phòng khách',
      image: 'https://images.unsplash.com/photo-1549497538-592b2c7c5e5b?auto=format&fit=crop&w=800&q=80',
      link: '/phong-khach',
      description: 'Sofa, bàn kệ, kệ tivi và nội thất phòng khách cao cấp',
      icon: '🛋️'
    },
    {
      name: 'Phòng ngủ', 
      image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80',
      link: '/phong-ngu',
      description: 'Giường, tủ quần áo, bàn trang điểm và nội thất phòng ngủ tiện nghi',
      icon: '🛏️'
    },
    {
      name: 'Phòng ăn',
      image: 'https://images.unsplash.com/photo-1584982789273-2c7799a5d4d8?auto=format&fit=crop&w=800&q=80',
      link: '/phong-an',
      description: 'Bàn ăn, ghế ăn, tủ bếp và nội thất phòng ăn ấm cúng',
      icon: '🍽️'
    },
    {
      name: 'Trang trí',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80',
      link: '/trang-tri',
      description: 'Đèn, tranh, gương và đồ trang trí tinh tế',
      icon: '🎨'
    }
  ];

  return (
    <div className="app">
      <Navbar />
      
      {/* Hero Section */}
      <section className="page-hero" style={{
        backgroundImage: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1920&q=80)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        padding: '6rem 0',
        textAlign: 'center',
        color: 'white'
      }}>
        <div className="container">
          <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', fontWeight: 'bold' }}>
            Khám phá không gian
          </h1>
          <p style={{ fontSize: '1.3rem', marginBottom: '2rem', maxWidth: '700px', margin: '0 auto 2rem' }}>
            Tìm kiếm nội thất hoàn hảo cho từng không gian trong ngôi nhà của bạn. 
            Từ phòng khách sang trọng đến phòng ngủ thư giãn.
          </p>
        </div>
      </section>

      {/* Main Spaces Grid */}
      <section className="section">
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '2.5rem' }}>
            Không gian sống của bạn
          </h2>
          
          <div className="grid grid-2" style={{ gap: '2.5rem', marginBottom: '4rem' }}>
            {mainSpaces.map((space, index) => (
              <a 
                key={index} 
                href={space.link} 
                className="space-card"
                style={{
                  textDecoration: 'none',
                  display: 'block',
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
                <div style={{ height: '250px', overflow: 'hidden', position: 'relative' }}>
                  <img 
                    src={space.image} 
                    alt={space.name}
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
                  <div style={{
                    position: 'absolute',
                    top: '1rem',
                    left: '1rem',
                    backgroundColor: 'white',
                    borderRadius: '50%',
                    width: '50px',
                    height: '50px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.5rem',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                  }}>
                    {space.icon}
                  </div>
                </div>
                <div style={{ padding: '2rem' }}>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>
                    {space.name}
                  </h3>
                  <p style={{ color: '#666', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                    {space.description}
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
              </a>
            ))}
          </div>

          {/* Additional Categories */}
          {loading ? (
            <div className="loading-state" style={{ textAlign: 'center', padding: '3rem' }}>
              <p>Đang tải danh mục...</p>
            </div>
          ) : categories.length > 0 && (
            <>
              <h2 style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '2rem' }}>
                Danh mục nội thất
              </h2>
              <div className="grid grid-3" style={{ gap: '2rem' }}>
                {categories.map((category) => (
                  <a 
                    key={category.id}
                    href={category.link}
                    className="category-card"
                    style={{
                      textDecoration: 'none',
                      borderRadius: '8px',
                      overflow: 'hidden',
                      boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
                      transition: 'transform 0.3s ease',
                      backgroundColor: 'white'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.transform = 'translateY(-3px)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    <div style={{ height: '150px', overflow: 'hidden' }}>
                      <img 
                        src={category.image} 
                        alt={category.name}
                        style={{ 
                          width: '100%', 
                          height: '100%', 
                          objectFit: 'cover'
                        }}
                      />
                    </div>
                    <div style={{ padding: '1.5rem' }}>
                      <h4 style={{ marginBottom: '0.5rem', color: '#333' }}>
                        {category.name}
                      </h4>
                      <p style={{ color: '#666', fontSize: '0.9rem', margin: '0' }}>
                        {category.description}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Section tư vấn */}
      <section className="section" style={{ backgroundColor: 'var(--color-background-alt)' }}>
        <div className="container">
          <div style={{
            backgroundColor: 'var(--color-primary)',
            color: 'white',
            padding: '3rem',
            borderRadius: '12px',
            textAlign: 'center'
          }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>
              Cần tư vấn thiết kế?
            </h2>
            <p style={{ fontSize: '1.1rem', marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
              Đội ngũ chuyên gia của chúng tôi sẵn sàng tư vấn miễn phí 
              để giúp bạn chọn được nội thất phù hợp nhất với không gian.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a 
                href="tel:19001900" 
                style={{
                  backgroundColor: 'white',
                  color: 'var(--color-primary)',
                  padding: '1rem 2rem',
                  borderRadius: '25px',
                  textDecoration: 'none',
                  fontWeight: 'bold',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                📞 1900 1900
              </a>
              <a 
                href="#"
                style={{
                  backgroundColor: 'transparent',
                  color: 'white',
                  border: '2px solid white',
                  padding: '1rem 2rem',
                  borderRadius: '25px',
                  textDecoration: 'none',
                  fontWeight: 'bold'
                }}
              >
                📧 Email tư vấn
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default SpacesPage;
