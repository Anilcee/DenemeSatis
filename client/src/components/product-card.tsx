import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Product } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const addToCartMutation = useMutation({
    mutationFn: () => apiRequest('POST', '/api/cart', {
      productId: product.id,
      quantity: 1,
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
      toast({
        title: "Sepete eklendi",
        description: `${product.title} sepetinize eklendi.`,
      });
    },
    onError: () => {
      toast({
        title: "Hata",
        description: "Ürün sepete eklenirken bir hata oluştu.",
        variant: "destructive",
      });
    },
  });

  const discountPercentage = product.discountPercentage || 
    (product.discountedPrice && product.originalPrice 
      ? Math.round((1 - parseFloat(product.discountedPrice) / parseFloat(product.originalPrice)) * 100)
      : 0);

  const finalPrice = product.discountedPrice || product.originalPrice;

  return (
    <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200" data-testid={`product-card-${product.id}`}>
      <div className="relative">
        {product.imageUrl ? (
          <img 
            src={product.imageUrl} 
            alt={product.title}
            className="w-full h-48 object-cover rounded-t-lg"
            data-testid={`product-image-${product.id}`}
          />
        ) : (
          <div className="w-full h-48 bg-gray-200 rounded-t-lg flex items-center justify-center">
            <i className="fas fa-book text-4xl text-gray-400"></i>
          </div>
        )}
        
        {/* Discount Badge */}
        {discountPercentage > 0 && (
          <Badge className="absolute top-2 left-2 bg-success-green text-white" data-testid={`discount-badge-${product.id}`}>
            %{discountPercentage} İndirim
          </Badge>
        )}
        
        {/* Featured Badge */}
        {product.isFeatured && (
          <Badge className="absolute top-2 right-8 bg-warning-orange text-black" data-testid={`featured-badge-${product.id}`}>
            YENİ
          </Badge>
        )}
        
        {/* Wishlist Button */}
        <Button 
          variant="ghost" 
          size="sm" 
          className="absolute top-2 right-2 text-gray-400 hover:text-red-500"
          data-testid={`wishlist-button-${product.id}`}
        >
          <i className="far fa-heart"></i>
        </Button>
      </div>
      
      <div className="p-4">
        <h3 
          className="font-medium text-gray-800 mb-2 line-clamp-2" 
          title={product.title}
          data-testid={`product-title-${product.id}`}
        >
          {product.title}
        </h3>
        
        {product.description && (
          <p className="text-sm text-gray-600 mb-3 line-clamp-2" data-testid={`product-description-${product.id}`}>
            {product.description}
          </p>
        )}
        
        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-lg font-bold text-gray-800" data-testid={`product-price-${product.id}`}>
              {finalPrice} TL
            </span>
            {product.discountedPrice && (
              <span className="text-sm text-gray-500 line-through ml-2" data-testid={`product-original-price-${product.id}`}>
                {product.originalPrice} TL
              </span>
            )}
          </div>
        </div>
        
        <Button 
          className={cn(
            "w-full py-2 rounded-lg transition-colors duration-200",
            addToCartMutation.isPending 
              ? "bg-gray-400 cursor-not-allowed" 
              : "bg-primary-blue hover:bg-blue-700 text-white"
          )}
          onClick={() => addToCartMutation.mutate()}
          disabled={addToCartMutation.isPending || !product.isActive}
          data-testid={`add-to-cart-${product.id}`}
        >
          {addToCartMutation.isPending ? (
            <>
              <i className="fas fa-spinner fa-spin mr-2"></i>
              Ekleniyor...
            </>
          ) : (
            <>
              <i className="fas fa-shopping-cart mr-2"></i>
              Sepete Ekle
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
