import React from 'react';

const SkeletonCard = () => {
  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '12px',
      overflow: 'hidden',
      boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
      animation: 'pulse 1.5s ease-in-out infinite'
    }}>
      {/* Image Skeleton */}
      <div style={{
        height: '200px',
        background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)',
        backgroundSize: '200% 100%',
        animation: 'shimmer 1.5s infinite'
      }} />
      
      {/* Content Skeleton */}
      <div style={{ padding: '1.5rem' }}>
        {/* Category Skeleton */}
        <div style={{
          height: '12px',
          width: '60px',
          backgroundColor: '#f0f0f0',
          borderRadius: '4px',
          marginBottom: '0.5rem',
          animation: 'pulse 1.5s ease-in-out infinite'
        }} />
        
        {/* Title Skeleton */}
        <div style={{
          height: '20px',
          backgroundColor: '#f0f0f0',
          borderRadius: '4px',
          marginBottom: '0.5rem',
          animation: 'pulse 1.5s ease-in-out infinite'
        }} />
        
        {/* Price Skeleton */}
        <div style={{
          height: '24px',
          width: '100px',
          backgroundColor: '#f0f0f0',
          borderRadius: '4px',
          marginBottom: '1rem',
          animation: 'pulse 1.5s ease-in-out infinite'
        }} />
        
        {/* Actions Skeleton */}
        <div style={{
          display: 'flex',
          gap: '0.5rem',
          opacity: 0
        }}>
          <div style={{
            height: '32px',
            flex: 1,
            backgroundColor: '#f0f0f0',
            borderRadius: '4px',
            animation: 'pulse 1.5s ease-in-out infinite'
          }} />
          <div style={{
            height: '32px',
            width: '32px',
            backgroundColor: '#f0f0f0',
            borderRadius: '50%',
            animation: 'pulse 1.5s ease-in-out infinite'
          }} />
        </div>
      </div>
    </div>
  );
};

export default SkeletonCard;
