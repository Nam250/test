import React from 'react';
import Navbar from '../components/navbar';
import Footer from '../components/Footer';

function AboutPage() {
  return (
    <div className="app">
      <Navbar />
      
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
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem', fontWeight: 'bold' }}>
            Về FurnitureShop
          </h1>
          <p style={{ fontSize: '1.2rem', marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
            Hơn 15 năm kinh nghiệm mang đến không gian sống đẳng cấp cho hàng ngàn gia đình Việt
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'center' }}>
            <div>
              <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem', color: '#333' }}>
                Câu chuyện của chúng tôi
              </h2>
              <p style={{ lineHeight: '1.8', color: '#666', marginBottom: '1.5rem' }}>
                Được thành lập vào năm 2008, FurnitureShop bắt đầu từ một xưởng sản xuất nhỏ với tâm huyết 
                mang đến những sản phẩm nội thất chất lượng cao cho người Việt. Sau hơn một thập kỷ phát triển, 
                chúng tôi đã trở thành thương hiệu nội thất uy tín hàng đầu.
              </p>
              <p style={{ lineHeight: '1.8', color: '#666', marginBottom: '1.5rem' }}>
                Với đội ngũ hơn 200 nhân viên chuyên nghiệp, nhà xưởng sản xuất 10,000m² và mạng lưới 
                15 showroom trên toàn quốc, FurnitureShop tự hào phục vụ hơn 50,000 khách hàng mỗi năm.
              </p>
              <div style={{ display: 'flex', gap: '2rem', marginTop: '2rem' }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#c8102e' }}>15+</div>
                  <div style={{ color: '#666' }}>Năm kinh nghiệm</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#c8102e' }}>50K+</div>
                  <div style={{ color: '#666' }}>Khách hàng</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#c8102e' }}>15</div>
                  <div style={{ color: '#666' }}>Showroom</div>
                </div>
              </div>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80"
                alt="Our Story"
                style={{ 
                  width: '100%', 
                  borderRadius: '12px',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '3rem', color: '#333' }}>
            Sứ mệnh & Tầm nhìn
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
            <div style={{
              backgroundColor: 'white',
              padding: '2.5rem',
              borderRadius: '12px',
              boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
              textAlign: 'center'
            }}>
              <div style={{ 
                width: '80px', 
                height: '80px', 
                backgroundColor: '#c8102e', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                margin: '0 auto 1.5rem',
                fontSize: '2rem',
                color: 'white'
              }}>
                🎯
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#333' }}>Sứ mệnh</h3>
              <p style={{ lineHeight: '1.8', color: '#666' }}>
                Mang đến những sản phẩm nội thất chất lượng cao, thiết kế tinh tế và giá cả hợp lý, 
                giúp mọi gia đình Việt xây dựng không gian sống mơ ước.
              </p>
            </div>
            <div style={{
              backgroundColor: 'white',
              padding: '2.5rem',
              borderRadius: '12px',
              boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
              textAlign: 'center'
            }}>
              <div style={{ 
                width: '80px', 
                height: '80px', 
                backgroundColor: '#c8102e', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                margin: '0 auto 1.5rem',
                fontSize: '2rem',
                color: 'white'
              }}>
                👁️
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#333' }}>Tầm nhìn</h3>
              <p style={{ lineHeight: '1.8', color: '#666' }}>
                Trở thành thương hiệu nội thất số 1 Việt Nam, vươn tầm quốc tế với những 
                thiết kế đột phá và chất lượng vượt trội.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section">
        <div className="container">
          <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '3rem', color: '#333' }}>
            Giá trị cốt lõi
          </h2>
          <div className="grid grid-4" style={{ gap: '2rem' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                width: '70px', 
                height: '70px', 
                backgroundColor: '#f8f9fa', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                margin: '0 auto 1rem',
                fontSize: '1.5rem'
              }}>
                🏆
              </div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: '#333' }}>Chất lượng</h3>
              <p style={{ color: '#666', lineHeight: '1.6' }}>
                Cam kết sản phẩm đạt tiêu chuẩn quốc tế, bảo hành dài hạn
              </p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                width: '70px', 
                height: '70px', 
                backgroundColor: '#f8f9fa', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                margin: '0 auto 1rem',
                fontSize: '1.5rem'
              }}>
                💡
              </div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: '#333' }}>Sáng tạo</h3>
              <p style={{ color: '#666', lineHeight: '1.6' }}>
                Luôn đổi mới thiết kế, bắt kịp xu hướng thế giới
              </p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                width: '70px', 
                height: '70px', 
                backgroundColor: '#f8f9fa', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                margin: '0 auto 1rem',
                fontSize: '1.5rem'
              }}>
                🤝
              </div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: '#333' }}>Tận tâm</h3>
              <p style={{ color: '#666', lineHeight: '1.6' }}>
                Phục vụ khách hàng bằng cả trái tim và trách nhiệm
              </p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                width: '70px', 
                height: '70px', 
                backgroundColor: '#f8f9fa', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                margin: '0 auto 1rem',
                fontSize: '1.5rem'
              }}>
                🌱
              </div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: '#333' }}>Bền vững</h3>
              <p style={{ color: '#666', lineHeight: '1.6' }}>
                Sử dụng vật liệu thân thiện, bảo vệ môi trường
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '3rem', color: '#333' }}>
            Đội ngũ lãnh đạo
          </h2>
          <div className="grid grid-3" style={{ gap: '2rem' }}>
            <div style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
              textAlign: 'center'
            }}>
              <div style={{ height: '250px', overflow: 'hidden' }}>
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80"
                  alt="CEO"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div style={{ padding: '2rem' }}>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem', color: '#333' }}>
                  Nguyễn Văn An
                </h3>
                <p style={{ color: '#c8102e', fontWeight: '500', marginBottom: '1rem' }}>
                  Founder & CEO
                </p>
                <p style={{ color: '#666', lineHeight: '1.6', fontSize: '0.9rem' }}>
                  Với hơn 15 năm kinh nghiệm trong ngành nội thất, ông An là người dẫn dắt 
                  FurnitureShop trở thành thương hiệu uy tín hàng đầu.
                </p>
              </div>
            </div>
            <div style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
              textAlign: 'center'
            }}>
              <div style={{ height: '250px', overflow: 'hidden' }}>
                <img 
                  src="https://images.unsplash.com/photo-1494790108755-2616b332c1ca?auto=format&fit=crop&w=400&q=80"
                  alt="CFO"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div style={{ padding: '2rem' }}>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem', color: '#333' }}>
                  Trần Thị Mai
                </h3>
                <p style={{ color: '#c8102e', fontWeight: '500', marginBottom: '1rem' }}>
                  CFO & Co-founder
                </p>
                <p style={{ color: '#666', lineHeight: '1.6', fontSize: '0.9rem' }}>
                  Chuyên gia về tài chính và chiến lược kinh doanh, bà Mai là người xây dựng 
                  nền tảng tài chính vững chắc cho công ty.
                </p>
              </div>
            </div>
            <div style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
              textAlign: 'center'
            }}>
              <div style={{ height: '250px', overflow: 'hidden' }}>
                <img 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80"
                  alt="CTO"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div style={{ padding: '2rem' }}>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem', color: '#333' }}>
                  Lê Minh Hoàng
                </h3>
                <p style={{ color: '#c8102e', fontWeight: '500', marginBottom: '1rem' }}>
                  CTO & Head of Design
                </p>
                <p style={{ color: '#666', lineHeight: '1.6', fontSize: '0.9rem' }}>
                  Tận tâm với thiết kế và công nghệ, ông Hoàng luôn tạo ra những 
                  sản phẩm đột phá và tiện nghi.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section">
        <div className="container">
          <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '3rem', color: '#333' }}>
            Chứng nhận & Giải thưởng
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'center' }}>
            <div>
              <div className="grid grid-2" style={{ gap: '1.5rem' }}>
                <div style={{
                  backgroundColor: '#f8f9fa',
                  padding: '1.5rem',
                  borderRadius: '8px',
                  border: '1px solid #e9ecef'
                }}>
                  <h4 style={{ color: '#333', marginBottom: '0.5rem' }}>🏆 ISO 9001:2015</h4>
                  <p style={{ color: '#666', fontSize: '0.9rem', margin: 0 }}>
                    Hệ thống quản lý chất lượng quốc tế
                  </p>
                </div>
                <div style={{
                  backgroundColor: '#f8f9fa',
                  padding: '1.5rem',
                  borderRadius: '8px',
                  border: '1px solid #e9ecef'
                }}>
                  <h4 style={{ color: '#333', marginBottom: '0.5rem' }}>🏆 Top 10 Interior Brand</h4>
                  <p style={{ color: '#666', fontSize: '0.9rem', margin: 0 }}>
                    Giải thưởng thương hiệu nội thất uy tín 2023
                  </p>
                </div>
                <div style={{
                  backgroundColor: '#f8f9fa',
                  padding: '1.5rem',
                  borderRadius: '8px',
                  border: '1px solid #e9ecef'
                }}>
                  <h4 style={{ color: '#333', marginBottom: '0.5rem' }}>🏆 Green Vietnam</h4>
                  <p style={{ color: '#666', fontSize: '0.9rem', margin: 0 }}>
                    Doanh nghiệp xanh bền vững
                  </p>
                </div>
                <div style={{
                  backgroundColor: '#f8f9fa',
                  padding: '1.5rem',
                  borderRadius: '8px',
                  border: '1px solid #e9ecef'
                }}>
                  <h4 style={{ color: '#333', marginBottom: '0.5rem' }}>🏆 Customer Choice</h4>
                  <p style={{ color: '#666', fontSize: '0.9rem', margin: 0 }}>
                    Thương hiệu được khách hàng yêu thích nhất
                  </p>
                </div>
              </div>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=800&q=80"
                alt="Certifications"
                style={{ 
                  width: '100%', 
                  borderRadius: '12px',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Showroom */}
      <section className="section" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '3rem', color: '#333' }}>
            Hệ thống Showroom
          </h2>
          <div className="grid grid-3" style={{ gap: '2rem' }}>
            <div style={{
              backgroundColor: 'white',
              padding: '2rem',
              borderRadius: '12px',
              boxShadow: '0 5px 20px rgba(0,0,0,0.08)'
            }}>
              <h3 style={{ color: '#c8102e', marginBottom: '1rem' }}>🏢 Showroom Hà Nội</h3>
              <p style={{ color: '#666', marginBottom: '0.5rem' }}>
                <strong>Địa chỉ:</strong> 123 Nguyễn Trãi, Thanh Xuân, Hà Nội
              </p>
              <p style={{ color: '#666', marginBottom: '0.5rem' }}>
                <strong>Điện thoại:</strong> (024) 1234 5678
              </p>
              <p style={{ color: '#666', marginBottom: '0.5rem' }}>
                <strong>Email:</strong> hanoi@furnitureshop.vn
              </p>
              <p style={{ color: '#666', marginBottom: '1rem' }}>
                <strong>Giờ mở cửa:</strong> 8:00 - 21:00 (T2 - CN)
              </p>
              <button style={{
                backgroundColor: '#c8102e',
                color: 'white',
                border: 'none',
                padding: '0.75rem 1.5rem',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: '500',
                transition: 'background 0.3s ease'
              }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#a00d24'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#c8102e'}
              >
                Xem bản đồ
              </button>
            </div>
            <div style={{
              backgroundColor: 'white',
              padding: '2rem',
              borderRadius: '12px',
              boxShadow: '0 5px 20px rgba(0,0,0,0.08)'
            }}>
              <h3 style={{ color: '#c8102e', marginBottom: '1rem' }}>🏢 Showroom TP.HCM</h3>
              <p style={{ color: '#666', marginBottom: '0.5rem' }}>
                <strong>Địa chỉ:</strong> 456 Lê Văn Sỹ, Phú Nhuận, TP.HCM
              </p>
              <p style={{ color: '#666', marginBottom: '0.5rem' }}>
                <strong>Điện thoại:</strong> (028) 9876 5432
              </p>
              <p style={{ color: '#666', marginBottom: '0.5rem' }}>
                <strong>Email:</strong> hcmc@furnitureshop.vn
              </p>
              <p style={{ color: '#666', marginBottom: '1rem' }}>
                <strong>Giờ mở cửa:</strong> 8:00 - 21:30 (T2 - CN)
              </p>
              <button style={{
                backgroundColor: '#c8102e',
                color: 'white',
                border: 'none',
                padding: '0.75rem 1.5rem',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: '500',
                transition: 'background 0.3s ease'
              }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#a00d24'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#c8102e'}
              >
                Xem bản đồ
              </button>
            </div>
            <div style={{
              backgroundColor: 'white',
              padding: '2rem',
              borderRadius: '12px',
              boxShadow: '0 5px 20px rgba(0,0,0,0.08)'
            }}>
              <h3 style={{ color: '#c8102e', marginBottom: '1rem' }}>🏢 Showroom Đà Nẵng</h3>
              <p style={{ color: '#666', marginBottom: '0.5rem' }}>
                <strong>Địa chỉ:</strong> 789 Hải Phòng, Thanh Khê, Đà Nẵng
              </p>
              <p style={{ color: '#666', marginBottom: '0.5rem' }}>
                <strong>Điện thoại:</strong> (0236) 4567 8901
              </p>
              <p style={{ color: '#666', marginBottom: '0.5rem' }}>
                <strong>Email:</strong> danang@furnitureshop.vn
              </p>
              <p style={{ color: '#666', marginBottom: '1rem' }}>
                <strong>Giờ mở cửa:</strong> 8:30 - 20:30 (T2 - CN)
              </p>
              <button style={{
                backgroundColor: '#c8102e',
                color: 'white',
                border: 'none',
                padding: '0.75rem 1.5rem',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: '500',
                transition: 'background 0.3s ease'
              }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#a00d24'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#c8102e'}
              >
                Xem bản đồ
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default AboutPage;
