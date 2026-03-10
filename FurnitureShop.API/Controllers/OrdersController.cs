using FurnitureShop.API.Data;
using FurnitureShop.API.DTOs;
using FurnitureShop.API.Models;
using FurnitureShop.API.Patterns.Facade;
using FurnitureShop.API.Patterns.Singleton;
using FurnitureShop.API.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace FurnitureShop.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class OrdersController : ControllerBase
    {
        private readonly OrderService _orderService;
        private readonly CheckoutFacade _checkoutFacade;
        private readonly AppDbContext _context;
        // SINGLETON PATTERN: Sử dụng Logger Service duy nhất
        private readonly ILoggerService _logger = LoggerService.Instance;

        public OrdersController(OrderService orderService, CheckoutFacade checkoutFacade, AppDbContext context)
        {
            _orderService = orderService;
            _checkoutFacade = checkoutFacade;
            _context = context;
            _logger.LogInfo($"OrdersController initialized. Logger Instance ID: {LoggerService.Instance.InstanceId}");
        }

        // GET: api/orders - Get all orders with pagination (for admin)
        [HttpGet]
        public async Task<IActionResult> GetOrders(
            [FromQuery] int page = 1,
            [FromQuery] int pageSize = 10,
            [FromQuery] int? status = null)
        {
            var query = _context.Orders
                .Include(o => o.User)
                .Include(o => o.OrderDetails)
                .AsQueryable();

            if (status.HasValue)
            {
                query = query.Where(o => (int)o.Status == status.Value);
            }

            var totalCount = await query.CountAsync();
            var totalPages = (int)Math.Ceiling(totalCount / (double)pageSize);

            var orders = await query
                .OrderByDescending(o => o.CreatedAt)
                .Skip((page - 1) * pageSize)
                .Take(pageSize)
                .Select(o => new
                {
                    o.OrderId,
                    o.OrderNumber,
                    o.UserId,
                    UserName = o.User.FullName,
                    o.Status,
                    o.ShippingFullName,
                    o.ShippingPhone,
                    o.ShippingAddress,
                    o.ShippingCity,
                    o.ShippingDistrict,
                    o.ShippingWard,
                    o.SubTotal,
                    o.ShippingFee,
                    o.TotalAmount,
                    o.PaymentMethod,
                    o.IsPaid,
                    o.PaidAt,
                    o.Notes,
                    o.CreatedAt,
                    ItemCount = o.OrderDetails.Count
                })
                .ToListAsync();

            return Ok(new
            {
                data = orders,
                page,
                pageSize,
                totalCount,
                totalPages
            });
        }

        // POST: api/orders/checkout
        // FACADE PATTERN: Complete checkout process
        [HttpPost("checkout")]
        public async Task<IActionResult> Checkout([FromBody] CreateOrderRequest request)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var result = await _checkoutFacade.ProcessCheckoutAsync(request);

            if (!result.Success)
                return BadRequest(new { error = result.ErrorMessage });

            return Ok(new
            {
                success = true,
                orderId = result.OrderId,
                orderNumber = result.OrderNumber,
                totalAmount = result.TotalAmount
            });
        }

        // GET: api/orders/5
        [HttpGet("{id}")]
        public async Task<IActionResult> GetOrder(int id)
        {
            var order = await _orderService.GetOrderByIdAsync(id);
            if (order == null)
                return NotFound();

            return Ok(order);
        }

        // GET: api/orders/user/5
        [HttpGet("user/{userId}")]
        public async Task<IActionResult> GetUserOrders(int userId)
        {
            var orders = await _orderService.GetOrdersByUserAsync(userId);
            return Ok(orders);
        }

        // POST: api/orders/5/next-state
        // STATE PATTERN: Transition order state
        [HttpPost("{id}/next-state")]
        public async Task<IActionResult> TransitionState(int id, [FromBody] TransitionRequest? request)
        {
            var success = await _orderService.TransitionOrderStateAsync(
                id,
                request?.Notes,
                request?.ChangedBy);

            if (!success)
                return BadRequest(new { error = "Cannot transition order state" });

            var order = await _orderService.GetOrderByIdAsync(id);
            return Ok(new { success = true, currentStatus = order?.Status });
        }

        // POST: api/orders/5/cancel
        // STATE PATTERN: Cancel order
        [HttpPost("{id}/cancel")]
        public async Task<IActionResult> CancelOrder(int id, [FromBody] CancelRequest? request)
        {
            var success = await _orderService.CancelOrderAsync(
                id,
                request?.Reason,
                request?.ChangedBy);

            if (!success)
                return BadRequest(new { error = "Cannot cancel order" });

            return Ok(new { success = true, message = "Order cancelled successfully" });
        }

        // POST: api/orders/shipping-options
        // STRATEGY PATTERN: Get shipping options
        [HttpPost("shipping-options")]
        public async Task<IActionResult> GetShippingOptions([FromBody] ShippingOptionsRequest request)
        {
            var options = await _checkoutFacade.GetShippingOptionsAsync(
                request.ProductIds,
                request.ShippingInfo);

            return Ok(options);
        }

        // POST: api/orders/price-breakdown
        // FACADE PATTERN: Tính chi tiết giá (thuế, giảm giá, phí ship)
        [HttpPost("price-breakdown")]
        public async Task<IActionResult> GetPriceBreakdown([FromBody] PriceCalculationRequest request)
        {
            var breakdown = await _checkoutFacade.CalculatePriceBreakdownAsync(request);
            return Ok(breakdown);
        }

        // PATCH: api/orders/5/mark-paid - Mark order as paid
        [HttpPatch("{id}/mark-paid")]
        public async Task<IActionResult> MarkAsPaid(int id)
        {
            var order = await _context.Orders.FindAsync(id);
            if (order == null)
                return NotFound(new { message = "Không tìm thấy đơn hàng" });

            order.IsPaid = true;
            order.PaidAt = DateTime.UtcNow;
            order.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();

            return Ok(new { success = true, message = "Đã cập nhật trạng thái thanh toán" });
        }
    }
}
