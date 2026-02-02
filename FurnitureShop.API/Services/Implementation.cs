using FurnitureShop.API.Patterns.Observer;
using FurnitureShop.API.Patterns.State;
using FurnitureShop.API.Data;
using Microsoft.EntityFrameworkCore;
using FurnitureShop.API.Models;

namespace FurnitureShop.API.Services
{
    // SINGLETON PATTERN: Email Service
    public class EmailService : IEmailService
    {
        private readonly ILogger<EmailService> _logger;

        public EmailService(ILogger<EmailService> logger)
        {
            _logger = logger;
        }

        public async Task SendEmailAsync(string to, string subject, string body)
        {
            // Simulate email sending
            await Task.Delay(100);
            
            _logger.LogInformation($"Email sent to {to}: {subject}");
            
            // TODO: Integrate with real email service (SendGrid, AWS SES, etc.)
            // await SendGridClient.SendEmailAsync(...);
        }
    }

    // SINGLETON PATTERN: SMS Service
    public class SmsService : ISmsService
    {
        private readonly ILogger<SmsService> _logger;

        public SmsService(ILogger<SmsService> logger)
        {
            _logger = logger;
        }

        public async Task SendSmsAsync(string phoneNumber, string message)
        {
            // Simulate SMS sending
            await Task.Delay(50);
            
            _logger.LogInformation($"SMS sent to {phoneNumber}: {message}");
            
            // TODO: Integrate with SMS service (Twilio, etc.)
        }
    }

    // SINGLETON PATTERN: Inventory Service
    public class InventoryService : IInventoryService
    {
        private readonly AppDbContext _context;
        private readonly ILogger<InventoryService> _logger;

        public InventoryService(AppDbContext context, ILogger<InventoryService> logger)
        {
            _context = context;
            _logger = logger;
        }

        public async Task DecreaseStockAsync(int productId, int quantity)
        {
            var product = await _context.Products.FindAsync(productId);
            if (product != null)
            {
                product.StockQuantity -= quantity;
                product.UpdatedAt = DateTime.UtcNow;
                
                if (product.StockQuantity < 0)
                {
                    _logger.LogWarning($"Product {productId} stock went negative: {product.StockQuantity}");
                }

                await _context.SaveChangesAsync();
                _logger.LogInformation($"Decreased stock for Product {productId}: -{quantity}");
            }
        }

        public async Task IncreaseStockAsync(int productId, int quantity)
        {
            var product = await _context.Products.FindAsync(productId);
            if (product != null)
            {
                product.StockQuantity += quantity;
                product.UpdatedAt = DateTime.UtcNow;
                await _context.SaveChangesAsync();
                _logger.LogInformation($"Increased stock for Product {productId}: +{quantity}");
            }
        }
    }

    // Product Service với Design Patterns
    public class ProductService
    {
        private readonly AppDbContext _context;
        private readonly ILogger<ProductService> _logger;

        public ProductService(AppDbContext context, ILogger<ProductService> logger)
        {
            _context = context;
            _logger = logger;
        }

        public async Task<List<Product>> GetFeaturedProductsAsync(int count = 8)
        {
            return await _context.Products
                .Include(p => p.Category)
                .Include(p => p.Images)
                .Where(p => p.IsFeatured && p.IsActive)
                .OrderByDescending(p => p.ViewCount)
                .Take(count)
                .ToListAsync();
        }

        public async Task<Product?> GetProductByIdAsync(int id)
        {
            return await _context.Products
                .Include(p => p.Category)
                .Include(p => p.Collection)
                .Include(p => p.Images)
                .Include(p => p.Attributes)
                .FirstOrDefaultAsync(p => p.ProductId == id);
        }

        public async Task<List<Product>> GetByCategoryAsync(int categoryId)
        {
            return await _context.Products
                .Include(p => p.Images)
                .Where(p => p.CategoryId == categoryId && p.IsActive)
                .ToListAsync();
        }

        public async Task IncrementViewCountAsync(int productId)
        {
            var product = await _context.Products.FindAsync(productId);
            if (product != null)
            {
                product.ViewCount++;
                await _context.SaveChangesAsync();
            }
        }
    }

    // Order Service with State Pattern
    public class OrderService
    {
        private readonly AppDbContext _context;
        private readonly OrderNotifier _orderNotifier;
        private readonly ILogger<OrderService> _logger;

        public OrderService(
            AppDbContext context,
            IEmailService emailService,
            ISmsService smsService,
            IInventoryService inventoryService,
            ILogger<OrderService> logger)
        {
            _context = context;
            _logger = logger;

            // Setup Observer Pattern
            _orderNotifier = new OrderNotifier();
            _orderNotifier.Attach(new EmailNotificationObserver(emailService));
            _orderNotifier.Attach(new SmsNotificationObserver(smsService));
            _orderNotifier.Attach(new InventoryObserver(inventoryService));
            _orderNotifier.Attach(new AnalyticsObserver());
        }

        public async Task<Order?> GetOrderByIdAsync(int orderId)
        {
            return await _context.Orders
                .Include(o => o.User)
                .Include(o => o.OrderDetails)
                    .ThenInclude(od => od.Product)
                .Include(o => o.ShippingMethod)
                .Include(o => o.StatusHistories)
                .FirstOrDefaultAsync(o => o.OrderId == orderId);
        }

        public async Task<List<Order>> GetOrdersByUserAsync(int userId)
        {
            return await _context.Orders
                .Include(o => o.OrderDetails)
                .Where(o => o.UserId == userId)
                .OrderByDescending(o => o.CreatedAt)
                .ToListAsync();
        }

        // STATE PATTERN: Chuyển trạng thái đơn hàng
        public async Task<bool> TransitionOrderStateAsync(
            int orderId,
            string? notes = null,
            string? changedBy = null)
        {
            var order = await GetOrderByIdAsync(orderId);
            if (order == null) return false;

            var oldStatus = order.Status;
            
            // Sử dụng State Pattern
            var stateContext = new OrderStateContext(order);
            var success = await stateContext.TransitionToNextStateAsync(notes, changedBy);

            if (success)
            {
                await _context.SaveChangesAsync();
                
                // Notify observers
                await _orderNotifier.NotifyAsync(order, oldStatus, order.Status);
                
                _logger.LogInformation($"Order {order.OrderNumber} transitioned: {oldStatus} → {order.Status}");
            }

            return success;
        }

        public async Task<bool> CancelOrderAsync(int orderId, string? reason = null, string? changedBy = null)
        {
            var order = await GetOrderByIdAsync(orderId);
            if (order == null) return false;

            var oldStatus = order.Status;
            
            var stateContext = new OrderStateContext(order);
            var success = await stateContext.CancelOrderAsync(reason, changedBy);

            if (success)
            {
                await _context.SaveChangesAsync();
                await _orderNotifier.NotifyAsync(order, oldStatus, order.Status);
                _logger.LogInformation($"Order {order.OrderNumber} cancelled");
            }

            return success;
        }
    }

    // Category Service with Composite Pattern
    public class CategoryService
    {
        private readonly AppDbContext _context;

        public CategoryService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<Category>> GetAllCategoriesAsync()
        {
            return await _context.Categories
                .Include(c => c.Children)
                .Include(c => c.Products)
                .Where(c => c.IsActive)
                .OrderBy(c => c.DisplayOrder)
                .ToListAsync();
        }

        public async Task<List<Category>> GetRootCategoriesAsync()
        {
            return await _context.Categories
                .Include(c => c.Children)
                .Where(c => c.IsActive && c.ParentId == null)
                .OrderBy(c => c.DisplayOrder)
                .ToListAsync();
        }

        // COMPOSITE PATTERN: Build category tree
        public async Task<DTOs.CategoryTreeDto> GetCategoryTreeAsync()
        {
            var allCategories = await GetAllCategoriesAsync();
            
            var rootDto = new DTOs.CategoryTreeDto
            {
                CategoryId = 0,
                Name = "All Categories",
                Children = new List<DTOs.CategoryTreeDto>()
            };

            var rootCategories = allCategories.Where(c => c.ParentId == null);
            foreach (var category in rootCategories)
            {
                rootDto.Children.Add(BuildCategoryTreeDto(category, allCategories));
            }

            return rootDto;
        }

        private DTOs.CategoryTreeDto BuildCategoryTreeDto(Category category, List<Category> allCategories)
        {
            var dto = new DTOs.CategoryTreeDto
            {
                CategoryId = category.CategoryId,
                Name = category.Name,
                Slug = category.Slug,
                ProductCount = category.Products?.Count ?? 0
            };

            var children = allCategories.Where(c => c.ParentId == category.CategoryId);
            foreach (var child in children)
            {
                var childDto = BuildCategoryTreeDto(child, allCategories);
                dto.ProductCount += childDto.ProductCount;
                dto.Children.Add(childDto);
            }

            return dto;
        }
    }
}