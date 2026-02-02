using FurnitureShop.API.Models;
using FurnitureShop.API.Patterns.Builder;
using FurnitureShop.API.Patterns.Strategy;
using FurnitureShop.API.Patterns.State;
using FurnitureShop.API.Patterns.Observer;
using FurnitureShop.API.DTOs;
using FurnitureShop.API.Data;
using Microsoft.EntityFrameworkCore;

namespace FurnitureShop.API.Patterns.Facade
{
    // FACADE PATTERN: Simplified interface for complex checkout process
    public class CheckoutFacade
    {
        private readonly AppDbContext _context;
        private readonly IInventoryService _inventoryService;
        private readonly IEmailService _emailService;
        private readonly ISmsService _smsService;
        private readonly ShippingCalculator _shippingCalculator;
        private readonly OrderNotifier _orderNotifier;

        public CheckoutFacade(
            AppDbContext context,
            IInventoryService inventoryService,
            IEmailService emailService,
            ISmsService smsService)
        {
            _context = context;
            _inventoryService = inventoryService;
            _emailService = emailService;
            _smsService = smsService;

            // Setup Strategy Pattern - Shipping Calculator
            _shippingCalculator = new ShippingCalculator();

            // Setup Observer Pattern - Order Notifications
            _orderNotifier = new OrderNotifier();
            _orderNotifier.Attach(new EmailNotificationObserver(_emailService));
            _orderNotifier.Attach(new SmsNotificationObserver(_smsService));
            _orderNotifier.Attach(new InventoryObserver(_inventoryService));
            _orderNotifier.Attach(new AnalyticsObserver());
        }

        // FACADE PATTERN: Single method để xử lý toàn bộ checkout process
        public async Task<CheckoutResult> ProcessCheckoutAsync(CreateOrderRequest request)
        {
            var result = new CheckoutResult();

            try
            {
                // 1. Validate User
                var user = await _context.Users.FindAsync(request.UserId);
                if (user == null)
                {
                    result.Success = false;
                    result.ErrorMessage = "User not found";
                    return result;
                }

                // 2. Validate & Load Products
                var products = new List<(Product product, int quantity, List<ProductAttribute> attrs)>();
                foreach (var item in request.Items)
                {
                    var product = await _context.Products
                        .Include(p => p.Attributes)
                        .FirstOrDefaultAsync(p => p.ProductId == item.ProductId);

                    if (product == null)
                    {
                        result.Success = false;
                        result.ErrorMessage = $"Product {item.ProductId} not found";
                        return result;
                    }

                    // Check stock
                    if (product.StockQuantity < item.Quantity)
                    {
                        result.Success = false;
                        result.ErrorMessage = $"Insufficient stock for {product.Name}";
                        return result;
                    }

                    // Load selected attributes
                    var selectedAttrs = product.Attributes
                        .Where(a => item.SelectedAttributeIds.Contains(a.AttributeId))
                        .ToList();

                    products.Add((product, item.Quantity, selectedAttrs));
                }

                // 3. Calculate Shipping Fee using STRATEGY PATTERN
                var shippingContext = await BuildShippingContextAsync(products, request.ShippingInfo);
                await LoadShippingStrategiesAsync();
                
                var (shippingFee, selectedStrategy) = _shippingCalculator.CalculateBestShippingFee(shippingContext);
                
                if (selectedStrategy == null)
                {
                    result.Success = false;
                    result.ErrorMessage = "No shipping method available for your location";
                    return result;
                }

                // 4. Build Order using BUILDER PATTERN
                var orderBuilder = new OrderBuilder()
                    .ForUser(user.UserId, user)
                    .WithShippingInfo(
                        request.ShippingInfo.FullName,
                        request.ShippingInfo.Phone,
                        request.ShippingInfo.Address,
                        request.ShippingInfo.City,
                        request.ShippingInfo.District,
                        request.ShippingInfo.Ward)
                    .WithShippingMethod(request.ShippingMethodId ?? 1, shippingFee)
                    .WithPaymentMethod(request.PaymentMethod)
                    .WithNotes(request.Notes);

                // Add products with DECORATOR PATTERN for pricing
                foreach (var (product, quantity, attrs) in products)
                {
                    orderBuilder.AddProduct(product, quantity, attrs.Any() ? attrs : null);
                }

                var order = orderBuilder.Build();

                // 5. Save Order to Database
                _context.Orders.Add(order);
                await _context.SaveChangesAsync();

                // 6. Notify Observers (OBSERVER PATTERN)
                await _orderNotifier.NotifyAsync(order, OrderStatus.Pending, OrderStatus.Pending);

                // 7. Return Success Result
                result.Success = true;
                result.Order = order;
                result.OrderId = order.OrderId;
                result.OrderNumber = order.OrderNumber;
                result.TotalAmount = order.TotalAmount;

                Console.WriteLine($"\n✅ Checkout completed successfully!");
                Console.WriteLine($"   Order: {order.OrderNumber}");
                Console.WriteLine($"   Total: {order.TotalAmount:N0}đ");

                return result;
            }
            catch (Exception ex)
            {
                result.Success = false;
                result.ErrorMessage = $"Checkout failed: {ex.Message}";
                Console.WriteLine($"\n❌ Checkout failed: {ex.Message}");
                return result;
            }
        }

        // FACADE PATTERN: Calculate shipping fee preview
        public async Task<List<ShippingOptionDto>> GetShippingOptionsAsync(
            List<int> productIds,
            ShippingInfoDto shippingInfo)
        {
            // Load products
            var products = await _context.Products
                .Where(p => productIds.Contains(p.ProductId))
                .ToListAsync();

            var productsWithQty = products.Select(p => (p, 1, new List<ProductAttribute>())).ToList();

            // Build context
            var context = await BuildShippingContextAsync(productsWithQty, shippingInfo);

            // Load strategies
            await LoadShippingStrategiesAsync();

            // Get all options
            var options = _shippingCalculator.GetAllAvailableOptions(context);

            return options.Select(opt => new ShippingOptionDto
            {
                Name = opt.strategy.GetStrategyName(),
                Fee = opt.fee,
                EstimatedDays = opt.strategy.GetEstimatedDeliveryDays()
            }).ToList();
        }

        private async Task<ShippingContext> BuildShippingContextAsync(
            List<(Product product, int qty, List<ProductAttribute> attrs)> products,
            ShippingInfoDto shippingInfo)
        {
            var context = new ShippingContext
            {
                DestinationCity = shippingInfo.City ?? "",
                DestinationDistrict = shippingInfo.District ?? "",
                ItemCount = products.Count
            };

            foreach (var (product, qty, _) in products)
            {
                context.TotalWeight += (product.Weight ?? 0) * qty;
                context.TotalVolume += product.CalculateVolume() * qty;
            }

            // Giả định khoảng cách dựa trên thành phố
            context.Distance = EstimateDistance(shippingInfo.City ?? "");

            return context;
        }

        private async Task LoadShippingStrategiesAsync()
        {
            var methods = await _context.ShippingMethods
                .Where(sm => sm.IsActive)
                .ToListAsync();

            _shippingCalculator.AddStrategy(new LocalShippingStrategy(
                methods.First(m => m.Code == "LOCAL")));
            
            _shippingCalculator.AddStrategy(new RegionalShippingStrategy(
                methods.First(m => m.Code == "REGIONAL")));
            
            _shippingCalculator.AddStrategy(new NationalShippingStrategy(
                methods.First(m => m.Code == "NATIONAL")));
        }

        private decimal EstimateDistance(string city)
        {
            // Simplified distance estimation
            return city.ToLower() switch
            {
                var c when c.Contains("hcm") || c.Contains("ho chi minh") => 10,
                var c when c.Contains("binh duong") || c.Contains("dong nai") => 50,
                var c when c.Contains("can tho") || c.Contains("vung tau") => 150,
                _ => 500
            };
        }
    }

    // Result DTOs
    public class CheckoutResult
    {
        public bool Success { get; set; }
        public string? ErrorMessage { get; set; }
        public Order? Order { get; set; }
        public int OrderId { get; set; }
        public string OrderNumber { get; set; } = string.Empty;
        public decimal TotalAmount { get; set; }
    }

    public class ShippingOptionDto
    {
        public string Name { get; set; } = string.Empty;
        public decimal Fee { get; set; }
        public int EstimatedDays { get; set; }
    }
}