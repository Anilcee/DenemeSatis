import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/header";
import AdminProductForm from "@/components/admin-product-form";
import { Product, Category } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

export default function AdminPage() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showForm, setShowForm] = useState(false);

  const { data: products, isLoading: productsLoading } = useQuery<Product[]>({
    queryKey: ['/api/products'],
  });

  const { data: categories, isLoading: categoriesLoading } = useQuery<Category[]>({
    queryKey: ['/api/categories'],
  });

  const handleEdit = (product: Product) => {
    setSelectedProduct(product);
    setShowForm(true);
  };

  const handleCreate = () => {
    setSelectedProduct(null);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setSelectedProduct(null);
    setShowForm(false);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header />
      
      <div className="container mx-auto px-4 py-6">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-800 mb-2" data-testid="admin-title">
                Yönetim Paneli
              </h1>
              <p className="text-gray-600">
                Ürünleri yönetin ve yeni ürünler ekleyin
              </p>
            </div>
            
            <Button 
              onClick={handleCreate} 
              className="bg-primary-blue hover:bg-blue-700 text-white mt-4 sm:mt-0"
              data-testid="button-add-product"
            >
              <i className="fas fa-plus mr-2"></i>
              Yeni Ürün Ekle
            </Button>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Toplam Ürün</CardTitle>
              <i className="fas fa-box text-primary-blue"></i>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="stats-total-products">
                {productsLoading ? "..." : products?.length || 0}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Aktif Ürün</CardTitle>
              <i className="fas fa-check-circle text-success"></i>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="stats-active-products">
                {productsLoading ? "..." : products?.filter(p => p.isActive).length || 0}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Kategori</CardTitle>
              <i className="fas fa-tags text-warning"></i>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="stats-categories">
                {categoriesLoading ? "..." : categories?.length || 0}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Products Table */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-800">Ürünler</h2>
          </div>
          
          {productsLoading ? (
            <div className="p-6 space-y-4">
              {Array.from({ length: 5 }).map((_, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <Skeleton className="w-16 h-16 rounded" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                  <Skeleton className="h-6 w-16" />
                  <Skeleton className="h-8 w-20" />
                </div>
              ))}
            </div>
          ) : products && products.length > 0 ? (
            <div className="overflow-x-auto" data-testid="products-table">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Ürün
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Fiyat
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Durum
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      İşlemler
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {products.map((product) => (
                    <tr key={product.id} data-testid={`product-row-${product.id}`}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-12 w-12">
                            {product.imageUrl ? (
                              <img 
                                className="h-12 w-12 object-cover rounded" 
                                src={product.imageUrl} 
                                alt={product.title}
                              />
                            ) : (
                              <div className="h-12 w-12 bg-gray-200 rounded flex items-center justify-center">
                                <i className="fas fa-image text-gray-400"></i>
                              </div>
                            )}
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900 line-clamp-2">
                              {product.title}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {product.discountedPrice ? (
                            <div>
                              <span className="font-semibold">{product.discountedPrice} TL</span>
                              <div className="text-xs text-gray-500 line-through">
                                {product.originalPrice} TL
                              </div>
                            </div>
                          ) : (
                            <span className="font-semibold">{product.originalPrice} TL</span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Badge variant={product.isActive ? "default" : "secondary"}>
                          {product.isActive ? "Aktif" : "Pasif"}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => handleEdit(product)}
                          data-testid={`button-edit-${product.id}`}
                        >
                          Düzenle
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-12 text-center" data-testid="no-products-admin">
              <i className="fas fa-box text-4xl text-gray-400 mb-4"></i>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Henüz ürün yok
              </h3>
              <p className="text-gray-600 mb-4">
                İlk ürününüzü eklemek için yukarıdaki butonu kullanın.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Product Form Modal */}
      {showForm && (
        <AdminProductForm 
          product={selectedProduct} 
          onClose={handleCloseForm}
          categories={categories || []}
        />
      )}
    </div>
  );
}
