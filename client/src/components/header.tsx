import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "wouter";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CartItem } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function Header() {
  const [searchQuery, setSearchQuery] = useState("");
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: cartItems } = useQuery<CartItem[]>({
    queryKey: ['/api/cart'],
  });

  const clearCartMutation = useMutation({
    mutationFn: () => apiRequest('DELETE', '/api/cart'),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
      toast({
        title: "Sepet temizlendi",
        description: "Sepetinizdeki tüm ürünler kaldırıldı.",
      });
    },
    onError: () => {
      toast({
        title: "Hata",
        description: "Sepet temizlenirken bir hata oluştu.",
        variant: "destructive",
      });
    },
  });

  const cartItemCount = cartItems?.reduce((total, item) => total + item.quantity, 0) || 0;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Navigate to search results
      window.location.href = `/kategori/tum-urunler?search=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <>
      {/* Top Banner */}
      <div className="bg-warning-orange text-black text-center py-2 text-sm font-medium">
        <span>9.000 TL Üstüne Peşin Fiyatına 6 Taksit Avantajını Kaçırmayın!</span>
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-4">
          {/* Top Header */}
          <div className="flex justify-between items-center py-2 text-sm border-b border-gray-100">
            <div className="flex space-x-4">
              <a href="#" className="text-primary-blue hover:text-light-blue" data-testid="link-student-login">
                Öğrenci Girişi
              </a>
              <a href="#" className="text-primary-blue hover:text-light-blue" data-testid="link-exam-system">
                Sınav Sistemi Giriş
              </a>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <div className="w-4 h-3 bg-red-500 rounded-sm"></div>
                <span>TR</span>
              </div>
              <span className="text-gray-500">TL</span>
            </div>
          </div>

          {/* Main Navigation */}
          <div className="flex items-center justify-between py-4">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Link href="/">
                <div className="w-48 h-12 bg-primary-blue rounded flex items-center justify-center text-white font-bold text-xl cursor-pointer" data-testid="logo">
                  DENEME KAPSÜLÜ
                </div>
              </Link>
            </div>

            {/* Search Bar (Desktop) */}
            <div className="hidden md:flex flex-1 max-w-xl mx-8">
              <form onSubmit={handleSearch} className="relative w-full">
                <Input
                  type="text"
                  placeholder="Ürün ara..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pr-10"
                  data-testid="search-input"
                />
                <Button 
                  type="submit" 
                  size="sm" 
                  className="absolute right-1 top-1 h-8 w-8 p-0"
                  data-testid="search-button"
                >
                  <i className="fas fa-search text-xs"></i>
                </Button>
              </form>
            </div>

            {/* User Actions */}
            <div className="flex items-center space-x-4">
              <Button variant="ghost" className="hidden md:inline-flex items-center space-x-1 text-primary-blue hover:text-light-blue" data-testid="button-login">
                <i className="far fa-user"></i>
                <span>Giriş Yap</span>
              </Button>
              
              <Button variant="ghost" className="flex items-center space-x-1 text-primary-blue hover:text-light-blue" data-testid="button-favorites">
                <i className="far fa-heart"></i>
                <span className="hidden md:inline">Favorilerim</span>
              </Button>
              
              <Button variant="ghost" className="flex items-center space-x-1 text-primary-blue hover:text-light-blue relative" data-testid="button-cart">
                <i className="fas fa-shopping-cart"></i>
                <span className="hidden md:inline">Sepetim</span>
                {cartItemCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 bg-warning-orange text-black text-xs min-w-5 h-5 flex items-center justify-center" data-testid="cart-count">
                    {cartItemCount}
                  </Badge>
                )}
              </Button>

              {cartItemCount > 0 && (
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => clearCartMutation.mutate()}
                  className="text-red-600 hover:text-red-700"
                  data-testid="button-clear-cart"
                >
                  <i className="fas fa-trash text-sm"></i>
                </Button>
              )}

              <Link href="/admin">
                <Button variant="ghost" className="text-primary-blue hover:text-light-blue" data-testid="button-admin">
                  <i className="fas fa-cog mr-2"></i>
                  <span className="hidden md:inline">Yönetim</span>
                </Button>
              </Link>
              
              {/* Mobile Menu Button */}
              <Button variant="ghost" className="md:hidden text-primary-blue">
                <i className="fas fa-bars"></i>
              </Button>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
