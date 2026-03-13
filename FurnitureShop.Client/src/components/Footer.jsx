// src/components/Footer.jsx
import React, { useState } from 'react';

const Footer = () => {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (e) => {
        e.preventDefault();
        if (email) {
            setSubscribed(true);
            setEmail('');
            setTimeout(() => setSubscribed(false), 3000);
        }
    };

    return (
        <footer className="footer">
            <div className="container">
                {/* Newsletter Section */}
                <div className="footer-newsletter" style={{
                    backgroundColor: '#f8f9fa',
                    padding: '3rem',
                    borderRadius: '12px',
                    marginBottom: '3rem',
                    textAlign: 'center'
                }}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: '#333' }}>
                        📬 Nhận thông tin khuyến mãi
                    </h3>
                    <p style={{ color: '#666', marginBottom: '1.5rem' }}>
                        Đăng ký để nhận các ưu đãi exclusive và thông tin sản phẩm mới nhất
                    </p>
                    <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '0.5rem', maxWidth: '500px', margin: '0 auto' }}>
                        <input
                            type="email"
                            placeholder="Nhập email của bạn..."
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            style={{
                                flex: 1,
                                padding: '0.75rem 1rem',
                                border: '1px solid #ddd',
                                borderRadius: '6px',
                                fontSize: '0.95rem'
                            }}
                        />
                        <button
                            type="submit"
                            style={{
                                padding: '0.75rem 2rem',
                                backgroundColor: '#c8102e',
                                color: 'white',
                                border: 'none',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                fontWeight: '600',
                                transition: 'all 0.3s ease'
                            }}
                            onMouseOver={(e) => e.target.style.backgroundColor = '#a00824'}
                            onMouseOut={(e) => e.target.style.backgroundColor = '#c8102e'}
                        >
                            Đăng ký
                        </button>
                    </form>
                    {subscribed && <p style={{ color: '#28a745', marginTop: '1rem', fontWeight: '600' }}>✓ Cảm ơn bạn đã đăng ký!</p>}
                </div>

                <div className="footer-grid" style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '2rem',
                    marginBottom: '3rem'
                }}>
                    {/* Brand Column */}
                    <div className="footer-brand">
                        <div className="footer-logo" style={{
                            fontSize: '1.8rem',
                            fontWeight: '700',
                            marginBottom: '1rem',
                            color: '#333'
                        }}>
                            Furniture<span style={{ color: '#c8102e' }}>Shop</span>
                        </div>
                        <p className="footer-description" style={{
                            color: '#666',
                            lineHeight: '1.6',
                            marginBottom: '1.5rem',
                            fontSize: '0.95rem'
                        }}>
                            Chúng tôi mang đến những sản phẩm nội thất cao cấp,
                            được thiết kế tinh tế, phù hợp với không gian sống hiện đại của bạn.
                        </p>
                        
                        <div style={{ marginBottom: '1.5rem' }}>
                            <p style={{ fontSize: '0.9rem', color: '#333', fontWeight: '600', marginBottom: '0.5rem' }}>📞 Liên hệ</p>
                            <p style={{ color: '#666', margin: '0.25rem 0', fontSize: '0.9rem' }}>📱 0123-456-789</p>
                            <p style={{ color: '#666', margin: '0.25rem 0', fontSize: '0.9rem' }}>📧 hello@furnitureshop.vn</p>
                        </div>

                        <div className="footer-social" style={{
                            display: 'flex',
                            gap: '1rem'
                        }}>
                            <a href="#" title="Facebook" style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: '40px',
                                height: '40px',
                                backgroundColor: '#f8f9fa',
                                borderRadius: '50%',
                                textDecoration: 'none',
                                color: '#c8102e',
                                fontWeight: 'bold',
                                transition: 'all 0.3s ease'
                            }}
                            onMouseOver={(e) => {
                                e.target.style.backgroundColor = '#c8102e';
                                e.target.style.color = 'white';
                            }}
                            onMouseOut={(e) => {
                                e.target.style.backgroundColor = '#f8f9fa';
                                e.target.style.color = '#c8102e';
                            }}>f</a>
                            <a href="#" title="Instagram" style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: '40px',
                                height: '40px',
                                backgroundColor: '#f8f9fa',
                                borderRadius: '50%',
                                textDecoration: 'none',
                                color: '#c8102e',
                                fontWeight: 'bold',
                                transition: 'all 0.3s ease'
                            }}
                            onMouseOver={(e) => {
                                e.target.style.backgroundColor = '#c8102e';
                                e.target.style.color = 'white';
                            }}
                            onMouseOut={(e) => {
                                e.target.style.backgroundColor = '#f8f9fa';
                                e.target.style.color = '#c8102e';
                            }}>📷</a>
                            <a href="#" title="Youtube" style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: '40px',
                                height: '40px',
                                backgroundColor: '#f8f9fa',
                                borderRadius: '50%',
                                textDecoration: 'none',
                                color: '#c8102e',
                                fontWeight: 'bold',
                                transition: 'all 0.3s ease'
                            }}
                            onMouseOver={(e) => {
                                e.target.style.backgroundColor = '#c8102e';
                                e.target.style.color = 'white';
                            }}
                            onMouseOut={(e) => {
                                e.target.style.backgroundColor = '#f8f9fa';
                                e.target.style.color = '#c8102e';
                            }}>▶️</a>
                            <a href="#" title="Pinterest" style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: '40px',
                                height: '40px',
                                backgroundColor: '#f8f9fa',
                                borderRadius: '50%',
                                textDecoration: 'none',
                                color: '#c8102e',
                                fontWeight: 'bold',
                                transition: 'all 0.3s ease'
                            }}
                            onMouseOver={(e) => {
                                e.target.style.backgroundColor = '#c8102e';
                                e.target.style.color = 'white';
                            }}
                            onMouseOut={(e) => {
                                e.target.style.backgroundColor = '#f8f9fa';
                                e.target.style.color = '#c8102e';
                            }}>📌</a>
                        </div>
                    </div>

                    {/* Products Column */}
                    <div className="footer-column">
                        <h4 className="footer-title" style={{
                            fontSize: '1.1rem',
                            fontWeight: '700',
                            marginBottom: '1.5rem',
                            color: '#333',
                            borderBottom: '2px solid #c8102e',
                            paddingBottom: '0.75rem'
                        }}>Sản phẩm</h4>
                        <div className="footer-links" style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.75rem'
                        }}>
                            <a href="/phong-khach" style={{ color: '#666', textDecoration: 'none', transition: 'color 0.3s' }}
                               onMouseOver={(e) => e.target.style.color = '#c8102e'}
                               onMouseOut={(e) => e.target.style.color = '#666'}>→ Phòng khách</a>
                            <a href="/phong-ngu" style={{ color: '#666', textDecoration: 'none', transition: 'color 0.3s' }}
                               onMouseOver={(e) => e.target.style.color = '#c8102e'}
                               onMouseOut={(e) => e.target.style.color = '#666'}>→ Phòng ngủ</a>
                            <a href="/phong-an" style={{ color: '#666', textDecoration: 'none', transition: 'color 0.3s' }}
                               onMouseOver={(e) => e.target.style.color = '#c8102e'}
                               onMouseOut={(e) => e.target.style.color = '#666'}>→ Phòng ăn</a>
                            <a href="/phong-lam-viec" style={{ color: '#666', textDecoration: 'none', transition: 'color 0.3s' }}
                               onMouseOver={(e) => e.target.style.color = '#c8102e'}
                               onMouseOut={(e) => e.target.style.color = '#666'}>→ Phòng làm việc</a>
                            <a href="/trang-tri" style={{ color: '#666', textDecoration: 'none', transition: 'color 0.3s' }}
                               onMouseOver={(e) => e.target.style.color = '#c8102e'}
                               onMouseOut={(e) => e.target.style.color = '#666'}>→ Hàng trang trí</a>
                        </div>
                    </div>

                    {/* Support Column */}
                    <div className="footer-column">
                        <h4 className="footer-title" style={{
                            fontSize: '1.1rem',
                            fontWeight: '700',
                            marginBottom: '1.5rem',
                            color: '#333',
                            borderBottom: '2px solid #c8102e',
                            paddingBottom: '0.75rem'
                        }}>Hỗ trợ</h4>
                        <div className="footer-links" style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.75rem'
                        }}>
                            <a href="/gioi-thieu" style={{ color: '#666', textDecoration: 'none', transition: 'color 0.3s' }}
                               onMouseOver={(e) => e.target.style.color = '#c8102e'}
                               onMouseOut={(e) => e.target.style.color = '#666'}>→ Giới thiệu</a>
                            <a href="/lien-he" style={{ color: '#666', textDecoration: 'none', transition: 'color 0.3s' }}
                               onMouseOver={(e) => e.target.style.color = '#c8102e'}
                               onMouseOut={(e) => e.target.style.color = '#666'}>→ Liên hệ</a>
                            <a href="/cau-hoi-thuong-gap" style={{ color: '#666', textDecoration: 'none', transition: 'color 0.3s' }}
                               onMouseOver={(e) => e.target.style.color = '#c8102e'}
                               onMouseOut={(e) => e.target.style.color = '#666'}>→ FAQ</a>
                            <a href="/huong-dan-mua-hang" style={{ color: '#666', textDecoration: 'none', transition: 'color 0.3s' }}
                               onMouseOver={(e) => e.target.style.color = '#c8102e'}
                               onMouseOut={(e) => e.target.style.color = '#666'}>→ Hướng dẫn mua hàng</a>
                            <a href="/he-thong-cua-hang" style={{ color: '#666', textDecoration: 'none', transition: 'color 0.3s' }}
                               onMouseOver={(e) => e.target.style.color = '#c8102e'}
                               onMouseOut={(e) => e.target.style.color = '#666'}>→ Hệ thống cửa hàng</a>
                        </div>
                    </div>

                    {/* Policy Column */}
                    <div className="footer-column">
                        <h4 className="footer-title" style={{
                            fontSize: '1.1rem',
                            fontWeight: '700',
                            marginBottom: '1.5rem',
                            color: '#333',
                            borderBottom: '2px solid #c8102e',
                            paddingBottom: '0.75rem'
                        }}>Chính sách</h4>
                        <div className="footer-links" style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.75rem'
                        }}>
                            <a href="/chinh-sach-giao-hang" style={{ color: '#666', textDecoration: 'none', transition: 'color 0.3s' }}
                               onMouseOver={(e) => e.target.style.color = '#c8102e'}
                               onMouseOut={(e) => e.target.style.color = '#666'}>→ Chính sách giao hàng</a>
                            <a href="/chinh-sach-doi-tra" style={{ color: '#666', textDecoration: 'none', transition: 'color 0.3s' }}
                               onMouseOver={(e) => e.target.style.color = '#c8102e'}
                               onMouseOut={(e) => e.target.style.color = '#666'}>→ Chính sách đổi trả</a>
                            <a href="/chinh-sach-bao-hanh" style={{ color: '#666', textDecoration: 'none', transition: 'color 0.3s' }}
                               onMouseOver={(e) => e.target.style.color = '#c8102e'}
                               onMouseOut={(e) => e.target.style.color = '#666'}>→ Chính sách bảo hành</a>
                            <a href="/dieu-khoan-su-dung" style={{ color: '#666', textDecoration: 'none', transition: 'color 0.3s' }}
                               onMouseOver={(e) => e.target.style.color = '#c8102e'}
                               onMouseOut={(e) => e.target.style.color = '#666'}>→ Điều khoản sử dụng</a>
                            <a href="/bao-mat" style={{ color: '#666', textDecoration: 'none', transition: 'color 0.3s' }}
                               onMouseOver={(e) => e.target.style.color = '#c8102e'}
                               onMouseOut={(e) => e.target.style.color = '#666'}>→ Chính sách bảo mật</a>
                        </div>
                    </div>
                </div>

                {/* Footer Bottom */}
                <div style={{
                    borderTop: '1px solid #e9ecef',
                    paddingTop: '2rem'
                }}>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
