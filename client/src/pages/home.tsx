import { useQuery } from "@tanstack/react-query";
import Header from "@/components/header";
import Sidebar from "@/components/sidebar";
import ProductCard from "@/components/product-card";
import Footer from "@/components/footer";
import { Product } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { data: featuredProducts, isLoading } = useQuery<Product[]>({
    queryKey: ['/api/products/featured'],
  });

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header />
      
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          <Sidebar />
          
          <main className="flex-1">
            {/* Hero Banner */}
            <div className="bg-gradient-to-r from-primary-blue to-light-blue text-white rounded-lg p-8 mb-8">
              <h1 className="text-3xl font-bold mb-4" data-testid="hero-title">
                Eğitim Deneme Kitapları
              </h1>
              <p className="text-lg opacity-90 mb-6" data-testid="hero-description">
                İlkokul, ortaokul, lise ve üniversite sınavlarına hazırlık için en kaliteli deneme kitapları
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="bg-white/20 backdrop-blur px-4 py-2 rounded-lg">
                  <span className="text-sm">✓ Türkiye Geneli Denemeler</span>
                </div>
                <div className="bg-white/20 backdrop-blur px-4 py-2 rounded-lg">
                  <span className="text-sm">✓ Kişiye Özel Soru Bankaları</span>
                </div>
                <div className="bg-white/20 backdrop-blur px-4 py-2 rounded-lg">
                  <span className="text-sm">✓ Online Eğitim Desteği</span>
                </div>
              </div>
            </div>

            {/* Featured Products */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6" data-testid="featured-title">
                Öne Çıkan Ürünler
              </h2>
              
              {isLoading ? (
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
              ) : featuredProducts && featuredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="products-grid">
                  {featuredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12" data-testid="no-products">
                  <i className="fas fa-book text-4xl text-gray-400 mb-4"></i>
                  <p className="text-gray-600">Henüz ürün bulunmamaktadır.</p>
                </div>
              )}
            </div>

            {/* Categories Preview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="fas fa-graduation-cap text-primary-blue text-2xl"></i>
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-2">İlkokul</h3>
                  <p className="text-sm text-gray-600">1-4. sınıf deneme kitapları</p>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
                <div className="text-center">
                  <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="fas fa-school text-secondary text-2xl"></i>
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-2">Ortaokul</h3>
                  <p className="text-sm text-gray-600">5-8. sınıf ve LGS hazırlık</p>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
                <div className="text-center">
                  <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="fas fa-university text-success text-2xl"></i>
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-2">Lise</h3>
                  <p className="text-sm text-gray-600">9-12. sınıf ve YKS hazırlık</p>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
                <div className="text-center">
                  <div className="w-16 h-16 bg-warning/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="fas fa-certificate text-warning text-2xl"></i>
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-2">KPSS</h3>
                  <p className="text-sm text-gray-600">Kamu personeli seçme sınavı</p>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
