using FurnitureShop.API.Models;

namespace FurnitureShop.API.Patterns.Decorator
{
    // DECORATOR PATTERN: Component interface
    public interface IProductComponent
    {
        string GetName();
        decimal GetPrice();
        string GetDescription();
    }

    // DECORATOR PATTERN: Concrete Component (Sản phẩm cơ bản)
    public class BaseProduct : IProductComponent
    {
        protected readonly Product _product;

        public BaseProduct(Product product)
        {
            _product = product;
        }

        public virtual string GetName() => _product.Name;

        public virtual decimal GetPrice()
        {
            return _product.DiscountPrice ?? _product.BasePrice;
        }

        public virtual string GetDescription() => _product.Description ?? string.Empty;
    }

    // DECORATOR PATTERN: Base Decorator
    public abstract class ProductAttributeDecorator : IProductComponent
    {
        protected readonly IProductComponent _product;
        protected readonly ProductAttribute _attribute;

        protected ProductAttributeDecorator(IProductComponent product, ProductAttribute attribute)
        {
            _product = product;
            _attribute = attribute;
        }

        public virtual string GetName()
        {
            return $"{_product.GetName()} - {_attribute.AttributeValue}";
        }

        public virtual decimal GetPrice()
        {
            return _product.GetPrice() + _attribute.PriceAdjustment;
        }

        public virtual string GetDescription()
        {
            return $"{_product.GetDescription()}\n+ {_attribute.AttributeName}: {_attribute.AttributeValue}";
        }
    }

    // DECORATOR PATTERN: Concrete Decorators
    public class ColorDecorator : ProductAttributeDecorator
    {
        public ColorDecorator(IProductComponent product, ProductAttribute colorAttribute)
            : base(product, colorAttribute)
        {
        }

        public override string GetDescription()
        {
            return $"{_product.GetDescription()}\n✓ Màu sắc: {_attribute.AttributeValue} (+{_attribute.PriceAdjustment:N0}đ)";
        }
    }

    public class MaterialDecorator : ProductAttributeDecorator
    {
        public MaterialDecorator(IProductComponent product, ProductAttribute materialAttribute)
            : base(product, materialAttribute)
        {
        }

        public override string GetDescription()
        {
            return $"{_product.GetDescription()}\n✓ Chất liệu: {_attribute.AttributeValue} (+{_attribute.PriceAdjustment:N0}đ)";
        }
    }

    public class CustomizationDecorator : ProductAttributeDecorator
    {
        public CustomizationDecorator(IProductComponent product, ProductAttribute customAttribute)
            : base(product, customAttribute)
        {
        }

        public override string GetDescription()
        {
            return $"{_product.GetDescription()}\n✓ Tùy chỉnh: {_attribute.AttributeValue} (+{_attribute.PriceAdjustment:N0}đ)";
        }
    }

    // DECORATOR PATTERN: Builder để tạo decorated product
    public class DecoratedProductBuilder
    {
        private IProductComponent _product;
        private readonly List<ProductAttribute> _selectedAttributes = new();

        public DecoratedProductBuilder(Product baseProduct)
        {
            _product = new BaseProduct(baseProduct);
        }

        public DecoratedProductBuilder WithAttribute(ProductAttribute attribute)
        {
            _selectedAttributes.Add(attribute);

            // Apply decorator dựa vào loại attribute
            _product = attribute.AttributeName.ToLower() switch
            {
                "color" or "màu sắc" => new ColorDecorator(_product, attribute),
                "material" or "chất liệu" or "vật liệu" => new MaterialDecorator(_product, attribute),
                _ => new CustomizationDecorator(_product, attribute)
            };

            return this;
        }

        public DecoratedProductBuilder WithAttributes(IEnumerable<ProductAttribute> attributes)
        {
            foreach (var attr in attributes)
            {
                WithAttribute(attr);
            }
            return this;
        }

        public IProductComponent Build() => _product;

        public decimal GetFinalPrice() => _product.GetPrice();

        public string GetFullDescription() => _product.GetDescription();

        public List<ProductAttribute> GetSelectedAttributes() => _selectedAttributes;
    }
}

// DTOs for Decorator Pattern
namespace FurnitureShop.API.DTOs
{
    public class ProductConfigurationRequest
    {
        public int ProductId { get; set; }
        public List<int> SelectedAttributeIds { get; set; } = new();
    }

    public class ProductConfigurationResponse
    {
        public int ProductId { get; set; }
        public string ProductName { get; set; } = string.Empty;
        public decimal BasePrice { get; set; }
        public List<AttributeDto> SelectedAttributes { get; set; } = new();
        public decimal TotalAdjustment { get; set; }
        public decimal FinalPrice { get; set; }
        public string FullDescription { get; set; } = string.Empty;
    }

    public class AttributeDto
    {
        public int AttributeId { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Value { get; set; } = string.Empty;
        public decimal PriceAdjustment { get; set; }
    }
}