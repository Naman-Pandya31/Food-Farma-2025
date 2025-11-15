import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setProducts, setLoading, setError, setFilters } from '../../redux/slices/productSlice';
import { productAPI } from '../../api/productAPI';
import { ProductCard } from '../../components/consumer/ProductCard';
import { ProductFilter} from '../../components/common/ProductFilter';
import { Pagination } from '../../components/common/Pagination';
import { Loading } from '../../components/common/Loading';

import { toast } from 'react-toastify';

export const Products = () => {
  const dispatch = useDispatch();
  const { products, loading, filters, total, pages, currentPage } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    fetchProducts();
  }, [filters]);

  const fetchProducts = async () => {
    dispatch(setLoading(true));
    try {
      const response = await productAPI.getAllProducts({
        search: filters.search,
        category: filters.category,
        page: filters.page,
        limit: filters.limit,
        approved: true,
      });

      dispatch(
        setProducts({
          products: response.data.products,
          total: response.data.total,
          pages: response.data.pages,
          currentPage: response.data.currentPage,
        })
      );
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch products';
      dispatch(setError(message));
      toast.error(message);
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleFilterChange = (newFilters) => {
    dispatch(setFilters({ ...newFilters, page: 1 }));
  };

  const handlePageChange = (newPage) => {
    dispatch(setFilters({ ...filters, page: newPage }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">🥬 Products</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Sidebar - Filters */}
        <div className="md:col-span-1">
          <ProductFilter filters={filters} onFilterChange={handleFilterChange} />
        </div>

        {/* Main Content - Products */}
        <div className="md:col-span-3">
          {loading ? (
            <Loading />
          ) : products.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xl text-gray-600">No products found</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {products.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>

              {/* Pagination */}
              {pages > 1 && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={pages}
                  onPageChange={handlePageChange}
                />
              )}

              {/* Results Info */}
              <div className="text-center text-gray-600 mt-4">
                Showing {products.length} of {total} products
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};