// src/pages/admin/AdminOrders.jsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import AdminSidebar from '../../components/admin/AdminSidebar';
import '../../index.css';

const AdminOrders = () => {
    const { user } = useAuth();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [processingOrder, setProcessingOrder] = useState(null);
    const pageSize = 10;

    const orderStatuses = {
        1: { label: 'Chờ xác nhận', class: 'pending', icon: '⏳' },
        2: { label: 'Đang xử lý', class: 'processing', icon: '🔄' },
        3: { label: 'Đang giao hàng', class: 'shipped', icon: '🚚' },
        4: { label: 'Hoàn thành', class: 'completed', icon: '✅' },
        5: { label: 'Đã hủy', class: 'cancelled', icon: '❌' }
    };

    // Fetch orders
    const fetchOrders = async () => {
        try {
            setLoading(true);
            const params = new URLSearchParams({
                page: currentPage,
                pageSize: pageSize
            });

            if (statusFilter) {
                params.append('status', statusFilter);
            }

            const response = await fetch(`/api/orders?${params}`, {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('authToken')}`
                }
            });
            const data = await response.json();

            let filteredOrders = data.data || data || [];

            // Client-side search filter
            if (searchTerm) {
                filteredOrders = filteredOrders.filter(o =>
                    o.orderNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    o.shippingFullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    o.shippingPhone?.includes(searchTerm)
                );
            }

            setOrders(filteredOrders);
            setTotalPages(data.totalPages || 1);
            setError(null);
        } catch (err) {
            console.error('Error fetching orders:', err);
            setError('Không thể tải danh sách đơn hàng');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, [currentPage, statusFilter]);

    useEffect(() => {
        const timer = setTimeout(() => {
            if (currentPage === 1) {
                fetchOrders();
            } else {
                setCurrentPage(1);
            }
        }, 500);

        return () => clearTimeout(timer);
    }, [searchTerm]);

    const handleLogout = () => {
        logout();
        navigate('/admin/login');
    };

    const formatPrice = (price) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND'
        }).format(price);
    };

    const formatDate = (dateString) => {
        if (!dateString) return '-';
        return new Date(dateString).toLocaleDateString('vi-VN', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const viewOrderDetail = async (orderId) => {
        try {
            const response = await fetch(`/api/orders/${orderId}`, {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('authToken')}`
                }
            });
            const data = await response.json();
            setSelectedOrder(data);
            setShowDetailModal(true);
        } catch (err) {
            alert('Không thể tải chi tiết đơn hàng');
        }
    };

    const closeDetailModal = () => {
        setShowDetailModal(false);
        setSelectedOrder(null);
    };

    const handleTransitionState = async (orderId) => {
        if (!window.confirm('Bạn có chắc chắn muốn chuyển trạng thái đơn hàng này?')) {
            return;
        }

        setProcessingOrder(orderId);
        try {
            const response = await fetch(`/api/orders/${orderId}/next-state`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('authToken')}`
                },
                body: JSON.stringify({
                    notes: 'Cập nhật bởi Admin',
                    changedBy: user?.fullName || 'Admin'
                })
            });

            if (!response.ok) {
                throw new Error('Không thể chuyển trạng thái');
            }

            await fetchOrders();
            if (selectedOrder && selectedOrder.orderId === orderId) {
                viewOrderDetail(orderId);
            }
        } catch (err) {
            alert(err.message);
        } finally {
            setProcessingOrder(null);
        }
    };

    const handleCancelOrder = async (orderId) => {
        const reason = window.prompt('Nhập lý do hủy đơn hàng:');
        if (reason === null) return;

        setProcessingOrder(orderId);
        try {
            const response = await fetch(`/api/orders/${orderId}/cancel`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('authToken')}`
                },
                body: JSON.stringify({
                    reason: reason || 'Hủy bởi Admin',
                    changedBy: user?.fullName || 'Admin'
                })
            });

            if (!response.ok) {
                throw new Error('Không thể hủy đơn hàng');
            }

            await fetchOrders();
            if (selectedOrder && selectedOrder.orderId === orderId) {
                viewOrderDetail(orderId);
            }
        } catch (err) {
            alert(err.message);
        } finally {
            setProcessingOrder(null);
        }
    };

    const getNextStatusLabel = (currentStatus) => {
        const nextStatusMap = {
            1: 'Xác nhận đơn',
            2: 'Giao hàng',
            3: 'Hoàn thành'
        };
        return nextStatusMap[currentStatus] || null;
    };

    return (
        <div className="admin-layout">
            <AdminSidebar />

            {/* Main Content */}
            <main className="admin-main">
                <div className="admin-header">
                    <h1>Quản lý đơn hàng</h1>
                </div>

                {/* Filters */}
                <div className="admin-filters">
                    <div className="admin-search">
                        <input
                            type="text"
                            placeholder="Tìm kiếm theo mã đơn, tên, SĐT..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="admin-filter-group">
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option value="">Tất cả trạng thái</option>
                            {Object.entries(orderStatuses).map(([key, value]) => (
                                <option key={key} value={key}>
                                    {value.icon} {value.label}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Orders Table */}
                <div className="admin-table-container">
                    {loading ? (
                        <div className="admin-loading">
                            <p>Đang tải dữ liệu...</p>
                        </div>
                    ) : error ? (
                        <div className="admin-error">
                            <p>{error}</p>
                        </div>
                    ) : (
                        <>
                            <table className="admin-table">
                                <thead>
                                    <tr>
                                        <th>Mã đơn</th>
                                        <th>Khách hàng</th>
                                        <th>SĐT</th>
                                        <th>Tổng tiền</th>
                                        <th>Thanh toán</th>
                                        <th>Trạng thái</th>
                                        <th>Ngày đặt</th>
                                        <th>Hành động</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {orders.length === 0 ? (
                                        <tr>
                                            <td colSpan="8" className="text-center">
                                                Không có đơn hàng nào
                                            </td>
                                        </tr>
                                    ) : (
                                        orders.map(order => (
                                            <tr key={order.orderId}>
                                                <td>
                                                    <span className="order-number">{order.orderNumber}</span>
                                                </td>
                                                <td>{order.shippingFullName}</td>
                                                <td>{order.shippingPhone}</td>
                                                <td className="price-cell">{formatPrice(order.totalAmount)}</td>
                                                <td>
                                                    <span className={`payment-badge ${order.isPaid ? 'paid' : 'unpaid'}`}>
                                                        {order.isPaid ? '✓ Đã TT' : '○ Chưa TT'}
                                                    </span>
                                                </td>
                                                <td>
                                                    <span className={`order-status-badge ${orderStatuses[order.status]?.class || ''}`}>
                                                        {orderStatuses[order.status]?.icon} {orderStatuses[order.status]?.label || 'N/A'}
                                                    </span>
                                                </td>
                                                <td>{formatDate(order.createdAt)}</td>
                                                <td>
                                                    <div className="action-buttons">
                                                        <button
                                                            onClick={() => viewOrderDetail(order.orderId)}
                                                            className="btn-action btn-view"
                                                            title="Xem chi tiết"
                                                        >
                                                            👁️
                                                        </button>
                                                        {order.status < 4 && (
                                                            <button
                                                                onClick={() => handleTransitionState(order.orderId)}
                                                                className="btn-action btn-next"
                                                                title={getNextStatusLabel(order.status)}
                                                                disabled={processingOrder === order.orderId}
                                                            >
                                                                ➡️
                                                            </button>
                                                        )}
                                                        {order.status < 3 && (
                                                            <button
                                                                onClick={() => handleCancelOrder(order.orderId)}
                                                                className="btn-action btn-delete"
                                                                title="Hủy đơn"
                                                                disabled={processingOrder === order.orderId}
                                                            >
                                                                ❌
                                                            </button>
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>

                            {/* Pagination */}
                            {totalPages > 1 && (
                                <div className="admin-pagination">
                                    <button
                                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                        disabled={currentPage === 1}
                                        className="pagination-btn"
                                    >
                                        ← Trước
                                    </button>
                                    <span className="pagination-info">
                                        Trang {currentPage} / {totalPages}
                                    </span>
                                    <button
                                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                        disabled={currentPage === totalPages}
                                        className="pagination-btn"
                                    >
                                        Sau →
                                    </button>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </main>

            {/* Order Detail Modal */}
            {showDetailModal && selectedOrder && (
                <div className="modal-overlay" onClick={closeDetailModal}>
                    <div className="modal-content modal-large" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>Chi tiết đơn hàng #{selectedOrder.orderNumber}</h2>
                            <button onClick={closeDetailModal} className="modal-close">&times;</button>
                        </div>

                        <div className="order-detail-content">
                            {/* Order Status */}
                            <div className="order-status-section">
                                <span className={`order-status-badge large ${orderStatuses[selectedOrder.status]?.class || ''}`}>
                                    {orderStatuses[selectedOrder.status]?.icon} {orderStatuses[selectedOrder.status]?.label}
                                </span>
                                {selectedOrder.status < 4 && (
                                    <div className="order-actions">
                                        <button
                                            onClick={() => handleTransitionState(selectedOrder.orderId)}
                                            className="btn btn-primary btn-sm"
                                            disabled={processingOrder === selectedOrder.orderId}
                                        >
                                            {getNextStatusLabel(selectedOrder.status)}
                                        </button>
                                        {selectedOrder.status < 3 && (
                                            <button
                                                onClick={() => handleCancelOrder(selectedOrder.orderId)}
                                                className="btn btn-outline btn-sm btn-danger"
                                                disabled={processingOrder === selectedOrder.orderId}
                                            >
                                                Hủy đơn
                                            </button>
                                        )}
                                    </div>
                                )}
                            </div>

                            {/* Customer Info */}
                            <div className="order-section">
                                <h3>Thông tin giao hàng</h3>
                                <div className="info-grid">
                                    <div className="info-item">
                                        <span className="info-label">Người nhận:</span>
                                        <span className="info-value">{selectedOrder.shippingFullName}</span>
                                    </div>
                                    <div className="info-item">
                                        <span className="info-label">Số điện thoại:</span>
                                        <span className="info-value">{selectedOrder.shippingPhone}</span>
                                    </div>
                                    <div className="info-item full-width">
                                        <span className="info-label">Địa chỉ:</span>
                                        <span className="info-value">
                                            {selectedOrder.shippingAddress}
                                            {selectedOrder.shippingWard && `, ${selectedOrder.shippingWard}`}
                                            {selectedOrder.shippingDistrict && `, ${selectedOrder.shippingDistrict}`}
                                            {selectedOrder.shippingCity && `, ${selectedOrder.shippingCity}`}
                                        </span>
                                    </div>
                                    {selectedOrder.notes && (
                                        <div className="info-item full-width">
                                            <span className="info-label">Ghi chú:</span>
                                            <span className="info-value">{selectedOrder.notes}</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Order Items */}
                            <div className="order-section">
                                <h3>Sản phẩm đặt mua</h3>
                                <table className="order-items-table">
                                    <thead>
                                        <tr>
                                            <th>Sản phẩm</th>
                                            <th>Đơn giá</th>
                                            <th>SL</th>
                                            <th>Thành tiền</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {selectedOrder.orderDetails?.map((item, index) => (
                                            <tr key={index}>
                                                <td>
                                                    <div className="order-item-name">
                                                        {item.productName}
                                                        {item.productSku && <span className="sku">SKU: {item.productSku}</span>}
                                                    </div>
                                                </td>
                                                <td>{formatPrice(item.unitPrice)}</td>
                                                <td>{item.quantity}</td>
                                                <td>{formatPrice(item.totalPrice)}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                    <tfoot>
                                        <tr>
                                            <td colSpan="3" className="text-right">Tạm tính:</td>
                                            <td>{formatPrice(selectedOrder.subTotal)}</td>
                                        </tr>
                                        <tr>
                                            <td colSpan="3" className="text-right">Phí vận chuyển:</td>
                                            <td>{formatPrice(selectedOrder.shippingFee)}</td>
                                        </tr>
                                        <tr className="total-row">
                                            <td colSpan="3" className="text-right"><strong>Tổng cộng:</strong></td>
                                            <td><strong>{formatPrice(selectedOrder.totalAmount)}</strong></td>
                                        </tr>
                                    </tfoot>
                                </table>
                            </div>

                            {/* Payment Info */}
                            <div className="order-section">
                                <h3>Thông tin thanh toán</h3>
                                <div className="info-grid">
                                    <div className="info-item">
                                        <span className="info-label">Phương thức:</span>
                                        <span className="info-value">{selectedOrder.paymentMethod || 'COD'}</span>
                                    </div>
                                    <div className="info-item">
                                        <span className="info-label">Trạng thái:</span>
                                        <span className={`payment-badge ${selectedOrder.isPaid ? 'paid' : 'unpaid'}`}>
                                            {selectedOrder.isPaid ? 'Đã thanh toán' : 'Chưa thanh toán'}
                                        </span>
                                    </div>
                                    {selectedOrder.paidAt && (
                                        <div className="info-item">
                                            <span className="info-label">Ngày TT:</span>
                                            <span className="info-value">{formatDate(selectedOrder.paidAt)}</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Timeline */}
                            {selectedOrder.statusHistories && selectedOrder.statusHistories.length > 0 && (
                                <div className="order-section">
                                    <h3>Lịch sử đơn hàng</h3>
                                    <div className="order-timeline">
                                        {selectedOrder.statusHistories.map((history, index) => (
                                            <div key={index} className="timeline-item">
                                                <div className="timeline-dot"></div>
                                                <div className="timeline-content">
                                                    <span className="timeline-status">
                                                        {orderStatuses[history.toStatus]?.label || `Trạng thái ${history.toStatus}`}
                                                    </span>
                                                    <span className="timeline-date">{formatDate(history.changedAt)}</span>
                                                    {history.notes && <span className="timeline-notes">{history.notes}</span>}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminOrders;
