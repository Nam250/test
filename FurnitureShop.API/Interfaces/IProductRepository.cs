namespace FurnitureShop.API.Interfaces
{
    // Specific repository interfaces extending generic
    public interface IProductRepository : IRepository<Models.Product>
    {
        Task<IEnumerable<Models.Product>> GetFeaturedProductsAsync();
        Task<IEnumerable<Models.Product>> GetByCategoryAsync(int categoryId);
        Task<Models.Product?> GetBySlugAsync(string slug);
    }

    public interface ICategoryRepository : IRepository<Models.Category>
    {
        Task<IEnumerable<Models.Category>> GetRootCategoriesAsync();
        Task<IEnumerable<Models.Category>> GetChildrenAsync(int parentId);
    }

    public interface IOrderRepository : IRepository<Models.Order>
    {
        Task<IEnumerable<Models.Order>> GetByUserAsync(int userId);
        Task<Models.Order?> GetByOrderNumberAsync(string orderNumber);
    }
}
