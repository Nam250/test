import React from 'react';
import Navbar from '../components/navbar';
import Footer from '../components/Footer';

function ErrorPage() {
  return (
    <div className="app">
      <Navbar />
      
      {/* 404 Error Section */}
      <section style={{
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem 0',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      }}>
        <div className="container">
          <div style={{ textAlign: 'center', color: 'white' }}>
            {/* 404 Number */}
            <div style={{
              fontSize: '10rem',
              fontWeight: 'bold',
              marginBottom: '1rem',
              textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
              lineHeight: '1'
            }}>
              404
            </div>
            
            {/* Error Message */}
            <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', fontWeight: 'bold' }}>
              Oops! Trang không tồn tại
            </h1>
            
            <p style={{ 
              fontSize: '1.2rem', 
              marginBottom: '3rem', 
              opacity: 0.9,
              maxWidth: '600px',
              margin: '0 auto 3rem'
            }}>
              Trang bạn đang tìm kiếm có thể đã bị xóa, đổi tên hoặc tạm thời không khả dụng.
              Hãy thử tìm kiếm hoặc quay về trang chủ.
            </p>
            
            {/* Action Buttons */}
            <div style={{ 
              display: 'flex', 
              gap: '1rem', 
              justifyContent: 'center',
              flexWrap: 'wrap'
            }}>
              <a 
                href="/"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '1rem 2rem',
                  backgroundColor: 'white',
                  color: '#667eea',
                  textDecoration: 'none',
                  borderRadius: '8px',
                  fontWeight: 'bold',
                  fontSize: '1rem',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,0,0,0.3)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
                }}
              >
                🏠 Về trang chủ
              </a>
              
              <a 
                href="/san-pham"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '1rem 2rem',
                  backgroundColor: 'transparent',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '8px',
                  fontWeight: 'bold',
                  fontSize: '1rem',
                  border: '2px solid white',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = 'white';
                  e.currentTarget.style.color = '#667eea';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = 'white';
                }}
              >
                🛍️ Xem sản phẩm
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Helpful Links */}
      <section className="section" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '3rem', color: '#333' }}>
            Bạn có thể tìm thấy những gì?
          </h2>
          
          <div className="grid grid-4" style={{ gap: '2rem' }}>
            <a 
              href="/san-pham"
              style={{
                backgroundColor: 'white',
                padding: '2rem',
                borderRadius: '12px',
                textDecoration: 'none',
                color: '#333',
                textAlign: 'center',
                boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
                transition: 'all 0.3s ease',
                display: 'block'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.15)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 5px 20px rgba(0,0,0,0.08)';
              }}
            >
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🛋️</div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: '#c8102e' }}>
                Sản phẩm
              </h3>
              <p style={{ color: '#666', fontSize: '0.9rem', margin: 0 }}>
                Khám phá bộ sưu tập nội thất đa dạng
              </p>
            </a>
            
            <a 
              href="/phong-khach"
              style={{
                backgroundColor: 'white',
                padding: '2rem',
                borderRadius: '12px',
                textDecoration: 'none',
                color: '#333',
                textAlign: 'center',
                boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
                transition: 'all 0.3s ease',
                display: 'block'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.15)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 5px 20px rgba(0,0,0,0.08)';
              }}
            >
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🏠</div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: '#c8102e' }}>
                Phòng khách
              </h3>
              <p style={{ color: '#666', fontSize: '0.9rem', margin: 0 }}>
                Sofa, bàn trà, kệ TV và nhiều hơn
              </p>
            </a>
            
            <a 
              href="/phong-ngu"
              style={{
                backgroundColor: 'white',
                padding: '2rem',
                borderRadius: '12px',
                textDecoration: 'none',
                color: '#333',
                textAlign: 'center',
                boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
                transition: 'all 0.3s ease',
                display: 'block'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.15)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 5px 20px rgba(0,0,0,0.08)';
              }}
            >
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🛏️</div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: '#c8102e' }}>
                Phòng ngủ
              </h3>
              <p style={{ color: '#666', fontSize: '0.9rem', margin: 0 }}>
                Giường, tủ, bàn trang trí
              </p>
            </a>
            
            <a 
              href="/search"
              style={{
                backgroundColor: 'white',
                padding: '2rem',
                borderRadius: '12px',
                textDecoration: 'none',
                color: '#333',
                textAlign: 'center',
                boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
                transition: 'all 0.3s ease',
                display: 'block'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.15)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 5px 20px rgba(0,0,0,0.08)';
              }}
            >
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: '#c8102e' }}>
                Tìm kiếm
              </h3>
              <p style={{ color: '#666', fontSize: '0.9rem', margin: 0 }}>
                Tìm sản phẩm bạn cần
              </p>
            </a>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="section">
        <div className="container">
          <div style={{
            backgroundColor: '#f8f9fa',
            padding: '3rem',
            borderRadius: '12px',
            textAlign: 'center',
            border: '1px solid #e9ecef'
          }}>
            <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem', color: '#333' }}>
              Không tìm thấy gì? Hãy thử tìm kiếm!
            </h2>
            <p style={{ color: '#666', marginBottom: '2rem', fontSize: '1.1rem' }}>
              Sử dụng thanh tìm kiếm để tìm sản phẩm bạn quan tâm
            </p>
            
            <div style={{ maxWidth: '500px', margin: '0 auto', position: 'relative' }}>
              <input
                type="text"
                placeholder="Tìm kiếm sản phẩm..."
                style={{
                  width: '100%',
                  padding: '1rem 3rem 1rem 1.5rem',
                  border: '2px solid #c8102e',
                  borderRadius: '50px',
                  fontSize: '1rem',
                  outline: 'none',
                  backgroundColor: 'white'
                }}
                onFocus={(e) => e.currentTarget.style.borderColor = '#667eea'}
                onBlur={(e) => e.currentTarget.style.borderColor = '#c8102e'}
              />
              <button
                onClick={() => window.location.href = '/search'}
                style={{
                  position: 'absolute',
                  right: '5px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  backgroundColor: '#c8102e',
                  color: 'white',
                  border: 'none',
                  borderRadius: '50%',
                  width: '40px',
                  height: '40px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'background 0.3s ease'
                }}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#a00d24'}
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#c8102e'}
              >
                🔍
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Support */}
      <section className="section" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem', color: '#333' }}>
              Cần sự giúp đỡ?
            </h2>
            <p style={{ color: '#666', marginBottom: '2rem', fontSize: '1.1rem' }}>
              Đội ngũ hỗ trợ của chúng tôi luôn sẵn sàng giúp bạn
            </p>
            
            <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a 
                href="/lien-he"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '1rem 2rem',
                  backgroundColor: '#c8102e',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '8px',
                  fontWeight: 'bold',
                  fontSize: '1rem',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = '#a00d24';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = '#c8102e';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                📧 Liên hệ hỗ trợ
              </a>
              
              <a 
                href="tel:19001900"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '1rem 2rem',
                  backgroundColor: 'white',
                  color: '#c8102e',
                  textDecoration: 'none',
                  borderRadius: '8px',
                  fontWeight: 'bold',
                  fontSize: '1rem',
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
                📞 1900 1900
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default ErrorPage;
