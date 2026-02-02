using FurnitureShop.API.Data;
using FurnitureShop.API.DTOs;
using FurnitureShop.API.Patterns.Decorator;
using FurnitureShop.API.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace FurnitureShop.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProductsController : ControllerBase
    {
        private readonly ProductService _productService;
        private readonly AppDbContext _context;

        public ProductsController(ProductService productService, AppDbContext context)
        {
            _productService = productService;
            _context = context;
        }

        // GET: api/products
        [HttpGet]
        public async Task<IActionResult> GetProducts([FromQuery] int? categoryId, [FromQuery] int page = 1, [FromQuery] int pageSize = 12)
        {
            var query = _context.Products
                .Include(p => p.Category)
                .Include(p => p.Images)
                .Where(p => p.IsActive);

            if (categoryId.HasValue)
            {
                query = query.Where(p => p.CategoryId == categoryId.Value);
            }

            var total = await query.CountAsync();
            var products = await query
                .Skip((page - 1) * pageSize)
                .Take(pageSize)
                .ToListAsync();

            return Ok(new
            {
                data = products,
                total,
                page,
                pageSize,
                totalPages = (int)Math.Ceiling(total / (double)pageSize)
            });
        }

        // GET: api/products/5
        [HttpGet("{id}")]
        public async Task<IActionResult> GetProduct(int id)
        {
            var product = await _productService.GetProductByIdAsync(id);
            if (product == null)
                return NotFound();

            await _productService.IncrementViewCountAsync(id);
            return Ok(product);
        }

        // GET: api/products/featured
        [HttpGet("featured")]
        public async Task<IActionResult> GetFeaturedProducts()
        {
            var products = await _productService.GetFeaturedProductsAsync();
            return Ok(products);
        }

        // POST: api/products/configure
        // DECORATOR PATTERN: Calculate price with attributes
        [HttpPost("configure")]
        public async Task<IActionResult> ConfigureProduct([FromBody] ProductConfigurationRequest request)
        {
            var product = await _productService.GetProductByIdAsync(request.ProductId);
            if (product == null)
                return NotFound();

            var selectedAttributes = product.Attributes
                .Where(a => request.SelectedAttributeIds.Contains(a.AttributeId))
                .ToList();

            // DECORATOR PATTERN: Build decorated product
            var builder = new DecoratedProductBuilder(product);
            builder.WithAttributes(selectedAttributes);

            var decoratedProduct = builder.Build();

            var response = new ProductConfigurationResponse
            {
                ProductId = product.ProductId,
                ProductName = decoratedProduct.GetName(),
                BasePrice = product.DiscountPrice ?? product.BasePrice,
                SelectedAttributes = selectedAttributes.Select(a => new AttributeDto
                {
                    AttributeId = a.AttributeId,
                    Name = a.AttributeName,
                    Value = a.AttributeValue,
                    PriceAdjustment = a.PriceAdjustment
                }).ToList(),
                TotalAdjustment = selectedAttributes.Sum(a => a.PriceAdjustment),
                FinalPrice = decoratedProduct.GetPrice(),
                FullDescription = decoratedProduct.GetDescription()
            };

            return Ok(response);
        }

        // GET: api/products/category/5
        [HttpGet("category/{categoryId}")]
        public async Task<IActionResult> GetByCategory(int categoryId)
        {
            var products = await _productService.GetByCategoryAsync(categoryId);
            return Ok(products);
        }
    }
}
