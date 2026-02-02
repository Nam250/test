// src/components/Navbar.jsx
import React, { useState } from 'react';

const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <nav className="navbar">
            {/* Top Bar */}
            <div className="navbar-top">
                <div className="container navbar-top-content">
                    <div className="navbar-top-left">
                        <a href="tel:1900xxxx">📞 1900 1900</a>
                        <a href="/gioi-thieu">Giới thiệu</a>
                        <a href="/khuyen-mai">Khuyến mãi</a>
                    </div>
                    <div className="navbar-top-right">
                        <a href="/he-thong-cua-hang">🏪 Hệ thống cửa hàng</a>
                        <a href="/login">👤 Đăng nhập</a>
                    </div>
                </div>
            </div>

            {/* Main Navigation */}
            <div className="navbar-main">
                <div className="container navbar-main-content">
                    {/* Mobile Toggle */}
                    <button
                        className="navbar-mobile-toggle"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        ☰
                    </button>

                    {/* Menu Left */}
                    <div className="navbar-menu">
                        <a href="/san-pham-moi">Sản phẩm mới</a>
                        <a href="/phong-khach">Phòng khách</a>
                        <a href="/phong-ngu">Phòng ngủ</a>
                    </div>

                    {/* Logo */}
                    <a href="/" className="navbar-logo">
                        Furniture<span>Shop</span>
                    </a>

                    {/* Menu Right */}
                    <div className="navbar-menu">
                        <a href="/phong-an">Phòng ăn</a>
                        <a href="/trang-tri">Trang trí</a>
                        <a href="/bo-suu-tap">Bộ sưu tập</a>
                    </div>

                    {/* Icons */}
                    <div className="navbar-icons">
                        <span className="navbar-icon" title="Tìm kiếm">🔍</span>
                        <span className="navbar-icon" title="Yêu thích">♡</span>
                        <span className="navbar-icon" title="Giỏ hàng">🛒</span>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="navbar-mobile-menu">
                    <a href="/san-pham-moi">Sản phẩm mới</a>
                    <a href="/phong-khach">Phòng khách</a>
                    <a href="/phong-ngu">Phòng ngủ</a>
                    <a href="/phong-an">Phòng ăn</a>
                    <a href="/trang-tri">Trang trí</a>
                    <a href="/bo-suu-tap">Bộ sưu tập</a>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
