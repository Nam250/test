using FurnitureShop.API.DTOs;
using FurnitureShop.API.Patterns.Facade;
using FurnitureShop.API.Services;
using Microsoft.AspNetCore.Mvc;

namespace FurnitureShop.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class OrdersController : ControllerBase
    {
        private readonly OrderService _orderService;
        private readonly CheckoutFacade _checkoutFacade;

        public OrdersController(OrderService orderService, CheckoutFacade checkoutFacade)
        {
            _orderService = orderService;
            _checkoutFacade = checkoutFacade;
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
    }
}
