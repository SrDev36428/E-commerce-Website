import React from 'react';
import { FilterState } from '../types';
import { categories, brands } from '../data/products';

interface ProductFiltersProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
}

const ProductFilters: React.FC<ProductFiltersProps> = ({ filters, onFiltersChange }) => {
  const handleCategoryChange = (category: string) => {
    onFiltersChange({
      ...filters,
      category: category === 'All Categories' ? '' : category
    });
  };

  const handleBrandChange = (brand: string) => {
    onFiltersChange({
      ...filters,
      brand: brand === 'All Brands' ? '' : brand
    });
  };

  const handlePriceRangeChange = (min: number, max: number) => {
    onFiltersChange({
      ...filters,
      priceRange: [min, max]
    });
  };

  const handleInStockToggle = () => {
    onFiltersChange({
      ...filters,
      inStock: !filters.inStock
    });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Filters</h3>
      
      {/* Category Filter */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-gray-700 mb-3">Category</h4>
        <div className="space-y-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryChange(category)}
              className={`block w-full text-left px-3 py-2 rounded transition-colors ${
                (category === 'All Categories' && !filters.category) || 
                category === filters.category
                  ? 'bg-blue-50 text-blue-700 border border-blue-200'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Brand Filter */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-gray-700 mb-3">Brand</h4>
        <div className="space-y-2">
          {brands.map((brand) => (
            <button
              key={brand}
              onClick={() => handleBrandChange(brand)}
              className={`block w-full text-left px-3 py-2 rounded transition-colors ${
                (brand === 'All Brands' && !filters.brand) || 
                brand === filters.brand
                  ? 'bg-blue-50 text-blue-700 border border-blue-200'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {brand}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-gray-700 mb-3">Price Range</h4>
        <div className="space-y-2">
          <button
            onClick={() => handlePriceRangeChange(0, 50)}
            className={`block w-full text-left px-3 py-2 rounded transition-colors ${
              filters.priceRange[0] === 0 && filters.priceRange[1] === 50
                ? 'bg-blue-50 text-blue-700 border border-blue-200'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            Under £50
          </button>
          <button
            onClick={() => handlePriceRangeChange(50, 100)}
            className={`block w-full text-left px-3 py-2 rounded transition-colors ${
              filters.priceRange[0] === 50 && filters.priceRange[1] === 100
                ? 'bg-blue-50 text-blue-700 border border-blue-200'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            £50 - £100
          </button>
          <button
            onClick={() => handlePriceRangeChange(100, 300)}
            className={`block w-full text-left px-3 py-2 rounded transition-colors ${
              filters.priceRange[0] === 100 && filters.priceRange[1] === 300
                ? 'bg-blue-50 text-blue-700 border border-blue-200'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            £100 - £300
          </button>
          <button
            onClick={() => handlePriceRangeChange(300, 1000)}
            className={`block w-full text-left px-3 py-2 rounded transition-colors ${
              filters.priceRange[0] === 300 && filters.priceRange[1] === 1000
                ? 'bg-blue-50 text-blue-700 border border-blue-200'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            Over £300
          </button>
        </div>
      </div>

      {/* In Stock Filter */}
      <div className="mb-6">
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={filters.inStock}
            onChange={handleInStockToggle}
            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          <span className="text-sm text-gray-700">In Stock Only</span>
        </label>
      </div>
    </div>
  );
};

export default ProductFilters;