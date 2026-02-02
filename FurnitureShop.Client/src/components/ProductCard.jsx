// src/components/ProductCard.jsx
import React from 'react';

const ProductCard = ({
    id,
    name,
    price,
    originalPrice,
    category,
    image,
    discount,
    isNew
}) => {
    // Format price to VND
    const formatPrice = (value) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND'
        }).format(value);
    };

    return (
        <div className="product-card">
            <div className="product-image-wrapper">
                <img
                    src={image}
                    alt={name}
                    className="product-image"
                />

                {/* Wishlist Button */}
                <button className="product-wishlist" title="Thêm vào yêu thích">
                    ♡
                </button>

                {/* Badge */}
                {discount && (
                    <span className="product-badge">-{discount}%</span>
                )}
                {isNew && !discount && (
                    <span className="product-badge" style={{ backgroundColor: '#2ecc71' }}>Mới</span>
                )}
            </div>

            <div className="product-info">
                {category && (
                    <span className="product-category">{category}</span>
                )}
                <h3 className="product-name">{name}</h3>
                <div className="product-price">
                    {formatPrice(price)}
                    {originalPrice && (
                        <span className="product-price-original">
                            {formatPrice(originalPrice)}
                        </span>
                    )}
                </div>

                <div className="product-actions">
                    <button className="product-action-btn">Thêm vào giỏ</button>
                    <button className="product-action-btn">Xem thêm</button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;