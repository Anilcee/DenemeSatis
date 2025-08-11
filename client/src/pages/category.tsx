import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import Header from "@/components/header";
import Sidebar from "@/components/sidebar";
import ProductCard from "@/components/product-card";
import Footer from "@/components/footer";
import { Product, Category } from "@shared/schema";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export default function CategoryPage() {
  const { slug } = useParams();
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("recommended");

  const { data: category, isLoading: categoryLoading } = useQuery<Category>({
    queryKey: ['/api/categories', slug],
  });

  const { data: products, isLoading: productsLoading } = useQuery<Product[]>({
    queryKey: ['/api/products', category?.id, search, sortBy],
    enabled: !!category?.id,
  });

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header />
      
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          <Sidebar />
          
          <main className="flex-1">
            {/* Breadcrumb */}
            <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-4" data-testid="breadcrumb">
              <a href="/" className="hover:text-primary-blue">Ana Sayfa</a>
              <i className="fas fa-chevron-right text-xs"></i>
              <span className="text-gray-800">
                {categoryLoading ? "Yükleniyor..." : category?.name || "Kategori"}
              </span>
            </nav>

            {/* Page Header */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-gray-800 mb-2" data-testid="category-title">
                    {categoryLoading ? "Yükleniyor..." : category?.name || "Kategori"}
                  </h1>
                  <p className="text-gray-600" data-testid="product-count">
                    {productsLoading ? "Yükleniyor..." : `${products?.length || 0} sonuç listeleniyor`}
                  </p>
                </div>
                
                {/* Search and Sort Controls */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 mt-4 md:mt-0">
                  <div className="flex space-x-2">
                    <Input
                      type="text"
                      placeholder="Ürün ara..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="w-48"
                      data-testid="search-input"
                    />
                  </div>
                  
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-48" data-testid="sort-select">
                      <SelectValue placeholder="Sırala" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="recommended">Önerilen Sıralama</SelectItem>
                      <SelectItem value="newest">Yeniden {'>'} Eskiye</SelectItem>
                      <SelectItem value="oldest">Eskiden {'>'} Yeniye</SelectItem>
                      <SelectItem value="price-asc">Ucuzdan {'>'} Pahalıya</SelectItem>
                      <SelectItem value="price-desc">Pahalıdan {'>'} Ucuza</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            {productsLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div key={index} className="bg-white rounded-lg shadow-sm">
                    <Skeleton className="w-full h-48 rounded-t-lg" />
                    <div className="p-4 space-y-3">
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-6 w-1/2" />
                      <Skeleton className="h-10 w-full" />
                    </div>
                  </div>
                ))}
              </div>
            ) : products && products.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="products-grid">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-sm p-12 text-center" data-testid="no-products">
                <i className="fas fa-search text-4xl text-gray-400 mb-4"></i>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  Ürün bulunamadı
                </h3>
                <p className="text-gray-600">
                  Arama kriterlerinizi değiştirerek tekrar deneyin.
                </p>
              </div>
            )}
          </main>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
