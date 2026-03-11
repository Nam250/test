import React from 'react';

const SkeletonLoader = ({ type = 'card', count = 1 }) => {
  const renderSkeleton = () => {
    switch (type) {
      case 'card':
        return <SkeletonCard />;
      case 'product':
        return <ProductSkeleton />;
      case 'category':
        return <CategorySkeleton />;
      case 'review':
        return <ReviewSkeleton />;
      default:
        return <SkeletonCard />;
    }
  };

  const ProductSkeleton = () => (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '12px',
      overflow: 'hidden',
      boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
      animation: 'pulse 1.5s ease-in-out infinite'
    }}>
      {/* Image */}
      <div style={{
        height: '250px',
        background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)',
        backgroundSize: '200% 100%',
        animation: 'shimmer 1.5s infinite'
      }} />
      
      {/* Content */}
      <div style={{ padding: '1.5rem' }}>
        <div style={{
          height: '16px',
          width: '80px',
          backgroundColor: '#f0f0f0',
          borderRadius: '4px',
          marginBottom: '0.5rem'
        }} />
        <div style={{
          height: '20px',
          backgroundColor: '#f0f0f0',
          borderRadius: '4px',
          marginBottom: '0.5rem'
        }} />
        <div style={{
          height: '20px',
          width: '70%',
          backgroundColor: '#f0f0f0',
          borderRadius: '4px',
          marginBottom: '1rem'
        }} />
        <div style={{
          height: '24px',
          width: '120px',
          backgroundColor: '#f0f0f0',
          borderRadius: '4px',
          marginBottom: '1rem'
        }} />
        <div style={{
          height: '40px',
          backgroundColor: '#f0f0f0',
          borderRadius: '8px'
        }} />
      </div>
    </div>
  );

  const CategorySkeleton = () => (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '2rem',
      textAlign: 'center',
      boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
      animation: 'pulse 1.5s ease-in-out infinite'
    }}>
      <div style={{
        width: '80px',
        height: '80px',
        backgroundColor: '#f0f0f0',
        borderRadius: '50%',
        margin: '0 auto 1rem',
        animation: 'shimmer 1.5s infinite'
      }} />
      <div style={{
        height: '20px',
        width: '120px',
        backgroundColor: '#f0f0f0',
        borderRadius: '4px',
        margin: '0 auto 0.5rem'
      }} />
      <div style={{
        height: '16px',
        width: '80px',
        backgroundColor: '#f0f0f0',
        borderRadius: '4px',
        margin: '0 auto'
      }} />
    </div>
  );

  const ReviewSkeleton = () => (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '1.5rem',
      boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
      animation: 'pulse 1.5s ease-in-out infinite'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
        <div style={{
          width: '40px',
          height: '40px',
          backgroundColor: '#f0f0f0',
          borderRadius: '50%',
          marginRight: '1rem',
          animation: 'shimmer 1.5s infinite'
        }} />
        <div style={{ flex: 1 }}>
          <div style={{
            height: '16px',
            width: '100px',
            backgroundColor: '#f0f0f0',
            borderRadius: '4px',
            marginBottom: '0.5rem'
          }} />
          <div style={{
            height: '14px',
            width: '60px',
            backgroundColor: '#f0f0f0',
            borderRadius: '4px'
          }} />
        </div>
      </div>
      <div style={{
        height: '16px',
        backgroundColor: '#f0f0f0',
        borderRadius: '4px',
        marginBottom: '0.5rem'
      }} />
      <div style={{
        height: '16px',
        width: '80%',
        backgroundColor: '#f0f0f0',
        borderRadius: '4px'
      }} />
    </div>
  );

  return (
    <div className="skeleton-container">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} style={{ marginBottom: '1rem' }}>
          {renderSkeleton()}
        </div>
      ))}
    </div>
  );
};

export default SkeletonLoader;
