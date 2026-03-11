import React, { useState } from 'react';
import Navbar from '../components/navbar';
import Footer from '../components/Footer';

function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setSubmitMessage('Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi trong vòng 24 giờ.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      setSubmitMessage('Có lỗi xảy ra. Vui lòng thử lại sau.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="app">
      <Navbar />
      
      {/* Hero Section */}
      <section className="page-hero" style={{
        backgroundImage: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=1920&q=80)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        padding: '6rem 0',
        textAlign: 'center',
        color: 'white'
      }}>
        <div className="container">
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem', fontWeight: 'bold' }}>
            Liên hệ với chúng tôi
          </h1>
          <p style={{ fontSize: '1.2rem', marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
            Chúng tôi luôn sẵn sàng lắng nghe và hỗ trợ bạn. Hãy liên hệ với FurnitureShop 
            qua bất kỳ kênh nào bạn tiện lợi nhất.
          </p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="section">
        <div className="container">
          <div className="grid grid-3" style={{ gap: '2rem', marginBottom: '3rem' }}>
            <div style={{
              backgroundColor: '#f8f9fa',
              padding: '2.5rem',
              borderRadius: '12px',
              textAlign: 'center',
              boxShadow: '0 5px 20px rgba(0,0,0,0.08)'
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
                📞
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#333' }}>
                Hotline
              </h3>
              <p style={{ color: '#666', marginBottom: '0.5rem', fontSize: '1.1rem' }}>
                1900 1900
              </p>
              <p style={{ color: '#666', marginBottom: '0.5rem' }}>
                (Miễn phí 24/7)
              </p>
              <p style={{ color: '#666', fontSize: '0.9rem' }}>
                Hỗ trợ đặt hàng và tư vấn sản phẩm
              </p>
            </div>
            <div style={{
              backgroundColor: '#f8f9fa',
              padding: '2.5rem',
              borderRadius: '12px',
              textAlign: 'center',
              boxShadow: '0 5px 20px rgba(0,0,0,0.08)'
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
                📧
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#333' }}>
                Email
              </h3>
              <p style={{ color: '#666', marginBottom: '0.5rem', fontSize: '1.1rem' }}>
                support@furnitureshop.vn
              </p>
              <p style={{ color: '#666', marginBottom: '0.5rem' }}>
                info@furnitureshop.vn
              </p>
              <p style={{ color: '#666', fontSize: '0.9rem' }}>
                Phản hồi trong vòng 24 giờ
              </p>
            </div>
            <div style={{
              backgroundColor: '#f8f9fa',
              padding: '2.5rem',
              borderRadius: '12px',
              textAlign: 'center',
              boxShadow: '0 5px 20px rgba(0,0,0,0.08)'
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
                📍
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#333' }}>
                Địa chỉ
              </h3>
              <p style={{ color: '#666', marginBottom: '0.5rem', fontSize: '1.1rem' }}>
                123 Nguyễn Trãi, Thanh Xuân
              </p>
              <p style={{ color: '#666', marginBottom: '0.5rem' }}>
                Hà Nội
              </p>
              <p style={{ color: '#666', fontSize: '0.9rem' }}>
                15 showroom trên toàn quốc
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="section" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
            
            {/* Contact Form */}
            <div>
              <h2 style={{ fontSize: '2rem', marginBottom: '2rem', color: '#333' }}>
                Gửi tin nhắn cho chúng tôi
              </h2>
              
              {submitMessage && (
                <div style={{
                  backgroundColor: submitMessage.includes('Cảm ơn') ? '#d4edda' : '#f8d7da',
                  color: submitMessage.includes('Cảm ơn') ? '#155724' : '#721c24',
                  padding: '1rem',
                  borderRadius: '8px',
                  marginBottom: '1.5rem',
                  border: `1px solid ${submitMessage.includes('Cảm ơn') ? '#c3e6cb' : '#f5c6cb'}`
                }}>
                  {submitMessage}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#333' }}>
                    Họ và tên *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    style={{
                      width: '100%',
                      padding: '1rem',
                      border: '1px solid #ddd',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      outline: 'none',
                      transition: 'border-color 0.3s ease'
                    }}
                    onFocus={(e) => e.currentTarget.style.borderColor = '#c8102e'}
                    onBlur={(e) => e.currentTarget.style.borderColor = '#ddd'}
                  />
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#333' }}>
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    style={{
                      width: '100%',
                      padding: '1rem',
                      border: '1px solid #ddd',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      outline: 'none',
                      transition: 'border-color 0.3s ease'
                    }}
                    onFocus={(e) => e.currentTarget.style.borderColor = '#c8102e'}
                    onBlur={(e) => e.currentTarget.style.borderColor = '#ddd'}
                  />
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#333' }}>
                    Số điện thoại
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    style={{
                      width: '100%',
                      padding: '1rem',
                      border: '1px solid #ddd',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      outline: 'none',
                      transition: 'border-color 0.3s ease'
                    }}
                    onFocus={(e) => e.currentTarget.style.borderColor = '#c8102e'}
                    onBlur={(e) => e.currentTarget.style.borderColor = '#ddd'}
                  />
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#333' }}>
                    Chủ đề *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    style={{
                      width: '100%',
                      padding: '1rem',
                      border: '1px solid #ddd',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      outline: 'none',
                      transition: 'border-color 0.3s ease'
                    }}
                    onFocus={(e) => e.currentTarget.style.borderColor = '#c8102e'}
                    onBlur={(e) => e.currentTarget.style.borderColor = '#ddd'}
                  />
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#333' }}>
                    Nội dung tin nhắn *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    style={{
                      width: '100%',
                      padding: '1rem',
                      border: '1px solid #ddd',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      outline: 'none',
                      transition: 'border-color 0.3s ease',
                      resize: 'vertical'
                    }}
                    onFocus={(e) => e.currentTarget.style.borderColor = '#c8102e'}
                    onBlur={(e) => e.currentTarget.style.borderColor = '#ddd'}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  style={{
                    backgroundColor: isSubmitting ? '#999' : '#c8102e',
                    color: 'white',
                    border: 'none',
                    padding: '1rem 2rem',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    fontWeight: 'bold',
                    cursor: isSubmitting ? 'not-allowed' : 'pointer',
                    transition: 'background 0.3s ease',
                    width: '100%'
                  }}
                  onMouseOver={(e) => !isSubmitting && (e.currentTarget.style.backgroundColor = '#a00d24')}
                  onMouseOut={(e) => !isSubmitting && (e.currentTarget.style.backgroundColor = '#c8102e')}
                >
                  {isSubmitting ? 'Đang gửi...' : 'Gửi tin nhắn'}
                </button>
              </form>
            </div>

            {/* Map */}
            <div>
              <h2 style={{ fontSize: '2rem', marginBottom: '2rem', color: '#333' }}>
                Tìm chúng tôi trên bản đồ
              </h2>
              <div style={{
                backgroundColor: '#e9ecef',
                borderRadius: '12px',
                height: '400px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <img 
                  src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=800&q=80"
                  alt="Map Placeholder"
                  style={{ 
                    width: '100%', 
                    height: '100%', 
                    objectFit: 'cover',
                    position: 'absolute',
                    top: 0,
                    left: 0
                  }}
                />
                <div style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  backgroundColor: 'white',
                  padding: '1rem 2rem',
                  borderRadius: '8px',
                  boxShadow: '0 5px 20px rgba(0,0,0,0.2)',
                  textAlign: 'center',
                  zIndex: 1
                }}>
                  <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📍</div>
                  <div style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>
                    FurnitureShop Hà Nội
                  </div>
                  <div style={{ color: '#666', fontSize: '0.9rem' }}>
                    123 Nguyễn Trãi, Thanh Xuân
                  </div>
                </div>
              </div>
              
              <div style={{ marginTop: '2rem' }}>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem', color: '#333' }}>
                  Giờ làm việc
                </h3>
                <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '8px', border: '1px solid #e9ecef' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <span style={{ color: '#666' }}>Thứ 2 - Thứ 6:</span>
                    <span style={{ fontWeight: '500' }}>8:00 - 21:00</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <span style={{ color: '#666' }}>Thứ 7:</span>
                    <span style={{ fontWeight: '500' }}>8:00 - 21:30</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <span style={{ color: '#666' }}>Chủ nhật:</span>
                    <span style={{ fontWeight: '500' }}>8:00 - 20:00</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#666' }}>Lễ Tết:</span>
                    <span style={{ fontWeight: '500', color: '#c8102e' }}>Nghỉ</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Media */}
      <section className="section">
        <div className="container">
          <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '3rem', color: '#333' }}>
            Kết nối với chúng tôi
          </h2>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '2rem' }}>
            <a 
              href="#"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '60px',
                height: '60px',
                backgroundColor: '#1877f2',
                color: 'white',
                borderRadius: '50%',
                textDecoration: 'none',
                fontSize: '1.5rem',
                transition: 'transform 0.3s ease'
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              f
            </a>
            <a 
              href="#"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '60px',
                height: '60px',
                backgroundColor: '#e4405f',
                color: 'white',
                borderRadius: '50%',
                textDecoration: 'none',
                fontSize: '1.5rem',
                transition: 'transform 0.3s ease'
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              📷
            </a>
            <a 
              href="#"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '60px',
                height: '60px',
                backgroundColor: '#1da1f2',
                color: 'white',
                borderRadius: '50%',
                textDecoration: 'none',
                fontSize: '1.5rem',
                transition: 'transform 0.3s ease'
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              🐦
            </a>
            <a 
              href="#"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '60px',
                height: '60px',
                backgroundColor: '#ff0000',
                color: 'white',
                borderRadius: '50%',
                textDecoration: 'none',
                fontSize: '1.5rem',
                transition: 'transform 0.3s ease'
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              ▶️
            </a>
            <a 
              href="#"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '60px',
                height: '60px',
                backgroundColor: '#25d366',
                color: 'white',
                borderRadius: '50%',
                textDecoration: 'none',
                fontSize: '1.5rem',
                transition: 'transform 0.3s ease'
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              💬
            </a>
          </div>
          <p style={{ textAlign: 'center', color: '#666', fontSize: '1.1rem' }}>
            Theo dõi chúng tôi để cập nhật những sản phẩm mới nhất và các chương trình khuyến mãi hấp dẫn!
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default ContactPage;
