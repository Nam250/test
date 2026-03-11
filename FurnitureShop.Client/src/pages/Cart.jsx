// src/pages/Cart.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/navbar';
import Footer from '../components/Footer';
import '../index.css';

const Cart = () => {
    const { cart, loading, updateQuantity, removeItem, clearCart } = useCart();
    const { isAuthenticated } = useAuth();
    const navigate = useNavigate();
    const [updatingItems, setUpdatingItems] = useState({});

    // Format tiền VND
    const formatPrice = (price) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND'
        }).format(price);
    };

    // Xử lý thay đổi số lượng
    const handleQuantityChange = async (cartItemId, newQuantity, maxStock) => {
        if (newQuantity < 1) return;
        if (newQuantity > maxStock) {
            alert(`Chỉ còn ${maxStock} sản phẩm trong kho`);
            return;
        }

        setUpdatingItems(prev => ({ ...prev, [cartItemId]: true }));
        await updateQuantity(cartItemId, newQuantity);
        setUpdatingItems(prev => ({ ...prev, [cartItemId]: false }));
    };

    // Xử lý xóa sản phẩm
    const handleRemoveItem = async (cartItemId, productName) => {
        if (window.confirm(`Bạn có chắc muốn xóa "${productName}" khỏi giỏ hàng?`)) {
            setUpdatingItems(prev => ({ ...prev, [cartItemId]: true }));
            await removeItem(cartItemId);
            setUpdatingItems(prev => ({ ...prev, [cartItemId]: false }));
        }
    };

    // Xử lý xóa toàn bộ
    const handleClearCart = async () => {
        if (window.confirm('Bạn có chắc muốn xóa toàn bộ giỏ hàng?')) {
            await clearCart();
        }
    };

    // Nếu chưa đăng nhập
    if (!isAuthenticated()) {
        return (
            <div className="app">
                <Navbar />
                <div style={{
                    backgroundColor: '#f8f9fa',
                    padding: '2rem 0',
                    minHeight: '60vh'
                }}>
                    <div className="container">
                        <div style={{
                            textAlign: 'center',
                            padding: '4rem 2rem',
                            backgroundColor: 'white',
                            borderRadius: '8px',
                            border: '1px solid #e9ecef'
                        }}>
                            <div style={{ fontSize: '4rem', marginBottom: '1rem', opacity: 0.5 }}>🛒</div>
                            <h2 style={{ color: '#333', marginBottom: '1rem', fontSize: '1.5rem' }}>Vui lòng đăng nhập</h2>
                            <p style={{ color: '#666', marginBottom: '2rem', fontSize: '1rem' }}>
                                Đăng nhập để xem giỏ hàng của bạn
                            </p>
                            <Link 
                                to="/login" 
                                style={{
                                    display: 'inline-block',
                                    padding: '0.75rem 2rem',
                                    backgroundColor: '#c8102e',
                                    color: 'white',
                                    textDecoration: 'none',
                                    borderRadius: '4px',
                                    fontSize: '0.9rem',
                                    fontWeight: '500',
                                    transition: 'background 0.3s ease'
                                }}
                                onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#a00d24'}
                                onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#c8102e'}
                            >
                                Đăng nhập ngay
                            </Link>
                        </div>
                    </div>
                </div>
                <Footer />
            </div>
        );
    }

    // Loading state
    if (loading) {
        return (
            <div className="app">
                <Navbar />
                <div style={{
                    backgroundColor: '#f8f9fa',
                    padding: '2rem 0',
                    minHeight: '60vh'
                }}>
                    <div className="container">
                        <div style={{
                            textAlign: 'center',
                            padding: '4rem 2rem',
                            backgroundColor: 'white',
                            borderRadius: '8px',
                            border: '1px solid #e9ecef'
                        }}>
                            <div style={{ 
                                width: '40px',
                                height: '40px',
                                border: '3px solid #f3f3f3',
                                borderTop: '3px solid #c8102e',
                                borderRadius: '50%',
                                animation: 'spin 1s linear infinite',
                                margin: '0 auto 1rem'
                            }}></div>
                            <p style={{ color: '#666', fontSize: '1rem' }}>Đang tải giỏ hàng...</p>
                        </div>
                    </div>
                </div>
                <Footer />
            </div>
        );
    }

    // Giỏ hàng trống
    if (!cart || !cart.items || cart.items.length === 0) {
        return (
            <div className="app">
                <Navbar />
                <div style={{
                    backgroundColor: '#f8f9fa',
                    padding: '2rem 0',
                    minHeight: '60vh'
                }}>
                    <div className="container">
                        <div style={{
                            textAlign: 'center',
                            padding: '4rem 2rem',
                            backgroundColor: 'white',
                            borderRadius: '8px',
                            border: '1px solid #e9ecef'
                        }}>
                            <div style={{ fontSize: '4rem', marginBottom: '1rem', opacity: 0.5 }}>🛒</div>
                            <h2 style={{ color: '#333', marginBottom: '1rem', fontSize: '1.5rem' }}>Giỏ hàng trống</h2>
                            <p style={{ color: '#666', marginBottom: '2rem', fontSize: '1rem' }}>
                                Bạn chưa có sản phẩm nào trong giỏ hàng
                            </p>
                            <Link 
                                to="/" 
                                style={{
                                    display: 'inline-block',
                                    padding: '0.75rem 2rem',
                                    backgroundColor: '#c8102e',
                                    color: 'white',
                                    textDecoration: 'none',
                                    borderRadius: '4px',
                                    fontSize: '0.9rem',
                                    fontWeight: '500',
                                    transition: 'background 0.3s ease'
                                }}
                                onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#a00d24'}
                                onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#c8102e'}
                            >
                                Tiếp tục mua sắm
                            </Link>
                        </div>
                    </div>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="app">
            <Navbar />
            
            {/* Bluewood Style Header */}
            <div style={{
                backgroundColor: '#f8f9fa',
                padding: '2rem 0',
                borderBottom: '1px solid #e9ecef'
            }}>
                <div className="container">
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '1rem'
                    }}>
                        <div>
                            <h1 style={{ 
                                fontSize: '2rem', 
                                fontWeight: '600',
                                color: '#333',
                                margin: '0',
                                textTransform: 'uppercase'
                            }}>
                                Giỏ hàng
                            </h1>
                            <p style={{ 
                                color: '#666',
                                margin: '0.5rem 0 0 0',
                                fontSize: '0.95rem'
                            }}>
                                {cart.totalItems} sản phẩm trong giỏ hàng
                            </p>
                        </div>
                    </div>

                    {/* Breadcrumb */}
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        fontSize: '0.85rem',
                        color: '#666',
                        marginBottom: '1rem'
                    }}>
                        <span>Trang chủ</span>
                        <span>/</span>
                        <span style={{ color: '#c8102e', fontWeight: '500' }}>Giỏ hàng</span>
                    </div>
                </div>
            </div>

            {/* Cart Content */}
            <div style={{ padding: '3rem 0', backgroundColor: 'white' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '2rem' }}>
                        
                        {/* Cart Items */}
                        <div>
                            {/* Cart Items Header */}
                            <div style={{
                                display: 'grid',
                                gridTemplateColumns: '3fr 1fr 1fr 1fr 60px',
                                gap: '1rem',
                                padding: '1rem',
                                backgroundColor: '#f8f9fa',
                                borderRadius: '8px 8px 0 0',
                                border: '1px solid #e9ecef',
                                borderBottom: 'none',
                                fontSize: '0.9rem',
                                fontWeight: '600',
                                color: '#333'
                            }}>
                                <span>Sản phẩm</span>
                                <span>Đơn giá</span>
                                <span>Số lượng</span>
                                <span>Thành tiền</span>
                                <span></span>
                            </div>

                            {/* Cart Items List */}
                            <div style={{
                                border: '1px solid #e9ecef',
                                borderTop: 'none',
                                borderRadius: '0 0 8px 8px',
                                backgroundColor: 'white'
                            }}>
                                {cart.items.map((item, index) => (
                                    <div 
                                        key={item.cartItemId} 
                                        style={{
                                            display: 'grid',
                                            gridTemplateColumns: '3fr 1fr 1fr 1fr 60px',
                                            gap: '1rem',
                                            padding: '1.5rem 1rem',
                                            borderBottom: index < cart.items.length - 1 ? '1px solid #e9ecef' : 'none',
                                            alignItems: 'center',
                                            opacity: updatingItems[item.cartItemId] ? 0.6 : 1,
                                            transition: 'opacity 0.3s ease'
                                        }}
                                    >
                                        {/* Product Info */}
                                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                            <img 
                                                src={item.productImage || 'https://via.placeholder.com/80'} 
                                                alt={item.productName}
                                                style={{
                                                    width: '80px',
                                                    height: '80px',
                                                    objectFit: 'cover',
                                                    borderRadius: '4px',
                                                    border: '1px solid #e9ecef'
                                                }}
                                            />
                                            <div>
                                                <h3 style={{
                                                    margin: '0 0 0.5rem 0',
                                                    fontSize: '1rem',
                                                    fontWeight: '500',
                                                    color: '#333',
                                                    lineHeight: '1.4'
                                                }}>
                                                    {item.productName}
                                                </h3>
                                                <span style={{
                                                    fontSize: '0.85rem',
                                                    color: '#666',
                                                    textTransform: 'uppercase',
                                                    letterSpacing: '0.05em'
                                                }}>
                                                    {item.categoryName}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Price */}
                                        <div>
                                            <div style={{
                                                fontSize: '1rem',
                                                fontWeight: '600',
                                                color: '#c8102e'
                                            }}>
                                                {formatPrice(item.unitPrice)}
                                            </div>
                                            {item.originalPrice > item.unitPrice && (
                                                <div style={{
                                                    fontSize: '0.85rem',
                                                    color: '#999',
                                                    textDecoration: 'line-through',
                                                    marginTop: '0.25rem'
                                                }}>
                                                    {formatPrice(item.originalPrice)}
                                                </div>
                                            )}
                                        </div>

                                        {/* Quantity */}
                                        <div>
                                            <div style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                border: '1px solid #e9ecef',
                                                borderRadius: '4px',
                                                overflow: 'hidden'
                                            }}>
                                                <button 
                                                    onClick={() => handleQuantityChange(item.cartItemId, item.quantity - 1, item.stockQuantity)}
                                                    disabled={item.quantity <= 1 || updatingItems[item.cartItemId]}
                                                    style={{
                                                        width: '32px',
                                                        height: '32px',
                                                        border: 'none',
                                                        backgroundColor: '#f8f9fa',
                                                        cursor: item.quantity <= 1 || updatingItems[item.cartItemId] ? 'not-allowed' : 'pointer',
                                                        fontSize: '1rem',
                                                        transition: 'background 0.3s ease'
                                                    }}
                                                    onMouseOver={(e) => {
                                                        if (item.quantity > 1 && !updatingItems[item.cartItemId]) {
                                                            e.currentTarget.style.backgroundColor = '#e9ecef';
                                                        }
                                                    }}
                                                    onMouseOut={(e) => {
                                                        e.currentTarget.style.backgroundColor = '#f8f9fa';
                                                    }}
                                                >
                                                    −
                                                </button>
                                                <input 
                                                    type="number" 
                                                    value={item.quantity}
                                                    onChange={(e) => {
                                                        const val = parseInt(e.target.value) || 1;
                                                        handleQuantityChange(item.cartItemId, val, item.stockQuantity);
                                                    }}
                                                    min="1"
                                                    max={item.stockQuantity}
                                                    style={{
                                                        width: '50px',
                                                        height: '32px',
                                                        border: 'none',
                                                        textAlign: 'center',
                                                        fontSize: '0.9rem',
                                                        outline: 'none'
                                                    }}
                                                />
                                                <button 
                                                    onClick={() => handleQuantityChange(item.cartItemId, item.quantity + 1, item.stockQuantity)}
                                                    disabled={item.quantity >= item.stockQuantity || updatingItems[item.cartItemId]}
                                                    style={{
                                                        width: '32px',
                                                        height: '32px',
                                                        border: 'none',
                                                        backgroundColor: '#f8f9fa',
                                                        cursor: item.quantity >= item.stockQuantity || updatingItems[item.cartItemId] ? 'not-allowed' : 'pointer',
                                                        fontSize: '1rem',
                                                        transition: 'background 0.3s ease'
                                                    }}
                                                    onMouseOver={(e) => {
                                                        if (item.quantity < item.stockQuantity && !updatingItems[item.cartItemId]) {
                                                            e.currentTarget.style.backgroundColor = '#e9ecef';
                                                        }
                                                    }}
                                                    onMouseOut={(e) => {
                                                        e.currentTarget.style.backgroundColor = '#f8f9fa';
                                                    }}
                                                >
                                                    +
                                                </button>
                                            </div>
                                            {item.stockQuantity < 10 && (
                                                <div style={{
                                                    fontSize: '0.75rem',
                                                    color: '#dc3545',
                                                    marginTop: '0.5rem'
                                                }}>
                                                    Còn {item.stockQuantity} sản phẩm
                                                </div>
                                            )}
                                        </div>

                                        {/* Subtotal */}
                                        <div style={{
                                            fontSize: '1rem',
                                            fontWeight: '600',
                                            color: '#333'
                                        }}>
                                            {formatPrice(item.subtotal)}
                                        </div>

                                        {/* Remove Button */}
                                        <div>
                                            <button 
                                                onClick={() => handleRemoveItem(item.cartItemId, item.productName)}
                                                style={{
                                                    width: '32px',
                                                    height: '32px',
                                                    border: '1px solid #dc3545',
                                                    backgroundColor: 'white',
                                                    color: '#dc3545',
                                                    borderRadius: '4px',
                                                    cursor: 'pointer',
                                                    fontSize: '0.9rem',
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
                                                title="Xóa sản phẩm"
                                                disabled={updatingItems[item.cartItemId]}
                                            >
                                                🗑️
                                            </button>
                                        </div>
                                    </div>
                                ))}

                                {/* Cart Actions */}
                                <div style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    padding: '1.5rem 1rem',
                                    gap: '1rem'
                                }}>
                                    <Link 
                                        to="/" 
                                        style={{
                                            padding: '0.75rem 1.5rem',
                                            backgroundColor: 'white',
                                            color: '#333',
                                            textDecoration: 'none',
                                            border: '1px solid #e9ecef',
                                            borderRadius: '4px',
                                            fontSize: '0.9rem',
                                            fontWeight: '500',
                                            transition: 'all 0.3s ease'
                                        }}
                                        onMouseOver={(e) => {
                                            e.currentTarget.style.backgroundColor = '#f8f9fa';
                                            e.currentTarget.style.borderColor = '#c8102e';
                                        }}
                                        onMouseOut={(e) => {
                                            e.currentTarget.style.backgroundColor = 'white';
                                            e.currentTarget.style.borderColor = '#e9ecef';
                                        }}
                                    >
                                        ← Tiếp tục mua sắm
                                    </Link>
                                    <button 
                                        onClick={handleClearCart} 
                                        style={{
                                            padding: '0.75rem 1.5rem',
                                            backgroundColor: 'white',
                                            color: '#dc3545',
                                            border: '1px solid #dc3545',
                                            borderRadius: '4px',
                                            fontSize: '0.9rem',
                                            fontWeight: '500',
                                            cursor: 'pointer',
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
                                        Xóa giỏ hàng
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Cart Summary */}
                        <div>
                            <div style={{
                                backgroundColor: '#f8f9fa',
                                borderRadius: '8px',
                                padding: '1.5rem',
                                border: '1px solid #e9ecef',
                                position: 'sticky',
                                top: '2rem'
                            }}>
                                <h3 style={{
                                    margin: '0 0 1.5rem 0',
                                    fontSize: '1.2rem',
                                    fontWeight: '600',
                                    color: '#333',
                                    textTransform: 'uppercase',
                                    borderBottom: '2px solid #c8102e',
                                    paddingBottom: '0.5rem'
                                }}>
                                    Tóm tắt đơn hàng
                                </h3>
                                
                                <div style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    marginBottom: '1rem',
                                    fontSize: '0.95rem'
                                }}>
                                    <span style={{ color: '#666' }}>Tạm tính ({cart.totalItems} sản phẩm)</span>
                                    <span style={{ fontWeight: '500', color: '#333' }}>
                                        {formatPrice(cart.totalAmount)}
                                    </span>
                                </div>
                                
                                <div style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    marginBottom: '1rem',
                                    fontSize: '0.95rem'
                                }}>
                                    <span style={{ color: '#666' }}>Phí vận chuyển</span>
                                    <span style={{ color: '#666', fontStyle: 'italic' }}>
                                        Tính khi thanh toán
                                    </span>
                                </div>

                                <div style={{
                                    height: '1px',
                                    backgroundColor: '#e9ecef',
                                    margin: '1.5rem 0'
                                }}></div>
                                
                                <div style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    marginBottom: '2rem',
                                    fontSize: '1.1rem',
                                    fontWeight: '600'
                                }}>
                                    <span>Tổng cộng</span>
                                    <span style={{ color: '#c8102e', fontSize: '1.3rem' }}>
                                        {formatPrice(cart.totalAmount)}
                                    </span>
                                </div>

                                <button 
                                    onClick={() => navigate('/checkout')}
                                    style={{
                                        width: '100%',
                                        padding: '1rem',
                                        backgroundColor: '#c8102e',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '4px',
                                        fontSize: '1rem',
                                        fontWeight: '600',
                                        cursor: 'pointer',
                                        transition: 'background 0.3s ease',
                                        textTransform: 'uppercase'
                                    }}
                                    onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#a00d24'}
                                    onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#c8102e'}
                                >
                                    Tiến hành thanh toán
                                </button>

                                <div style={{
                                    marginTop: '1rem',
                                    padding: '1rem',
                                    backgroundColor: 'white',
                                    borderRadius: '4px',
                                    border: '1px solid #e9ecef',
                                    fontSize: '0.85rem',
                                    color: '#666',
                                    textAlign: 'center'
                                }}>
                                    <div style={{ marginBottom: '0.5rem' }}>🔒 Bảo mật thanh toán</div>
                                    <div>Thông tin của bạn được mã hóa và bảo vệ</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default Cart;
