import { useQuery } from "@tanstack/react-query";
import { Link, useLocation } from "wouter";
import { Category } from "@shared/schema";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";

export default function Sidebar() {
  const [location] = useLocation();
  const { data: categories, isLoading } = useQuery<Category[]>({
    queryKey: ['/api/categories'],
  });

  const mainCategories = [
    { name: "Tüm Ürünler", slug: "tum-urunler", icon: "fas fa-box" },
    { name: "İlkokul", slug: "ilkokul", icon: "fas fa-graduation-cap" },
    { name: "Ortaokul", slug: "ortaokul", icon: "fas fa-school" },
    { name: "Lise 9-10-11-12", slug: "lise", icon: "fas fa-university" },
    { name: "YKS", slug: "yks", icon: "fas fa-award" },
    { name: "DGS", slug: "dgs", icon: "fas fa-certificate" },
    { name: "KPSS", slug: "kpss", icon: "fas fa-briefcase" },
    { name: "Online Eğitimler", slug: "online-egitimler", icon: "fas fa-laptop" },
  ];

  const subCategories = {
    "ortaokul": [
      { name: "5. Sınıf", slug: "5-sinif" },
      { name: "6. Sınıf", slug: "6-sinif" },
      { name: "7. Sınıf", slug: "7-sinif" },
      { name: "LGS", slug: "lgs" },
    ]
  };

  return (
    <aside className="lg:w-64 flex-shrink-0" data-testid="sidebar">
      {/* Categories */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        <h3 className="font-semibold text-gray-800 mb-4">Kategoriler</h3>
        
        {isLoading ? (
          <div className="space-y-2">
            {Array.from({ length: 8 }).map((_, index) => (
              <Skeleton key={index} className="h-10 w-full rounded" />
            ))}
          </div>
        ) : (
          <nav className="space-y-2" data-testid="category-nav">
            {mainCategories.map((category) => {
              const isActive = location === `/kategori/${category.slug}`;
              const hasSubCategories = category.slug in subCategories;
              
              return (
                <div key={category.slug}>
                  <Link href={`/kategori/${category.slug}`}>
                    <div className={cn(
                      "flex items-center px-3 py-2 rounded transition-colors cursor-pointer",
                      isActive 
                        ? "bg-blue-50 text-primary-blue font-medium" 
                        : "text-gray-600 hover:bg-gray-50 hover:text-primary-blue"
                    )} data-testid={`category-link-${category.slug}`}>
                      <i className={`${category.icon} mr-3 text-sm`}></i>
                      <span>{category.name}</span>
                    </div>
                  </Link>
                  
                  {/* Sub-categories */}
                  {hasSubCategories && isActive && (
                    <div className="ml-6 mt-2 space-y-1" data-testid={`subcategories-${category.slug}`}>
                      {subCategories[category.slug as keyof typeof subCategories].map((subCat) => (
                        <Link key={subCat.slug} href={`/kategori/${subCat.slug}`}>
                          <div className="block text-sm text-gray-600 hover:text-primary-blue py-1 cursor-pointer" data-testid={`subcategory-link-${subCat.slug}`}>
                            {subCat.name}
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        )}
      </div>

      {/* Filters - Desktop only */}
      <div className="bg-white rounded-lg shadow-sm p-4 hidden lg:block">
        <h3 className="font-semibold text-gray-800 mb-4">Filtreler</h3>
        
        {/* Price Range */}
        <div className="mb-4">
          <h4 className="font-medium text-gray-700 mb-2">Fiyat Aralığı</h4>
          <div className="flex space-x-2">
            <input 
              type="number" 
              placeholder="Min" 
              className="flex-1 px-2 py-1 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-primary-blue focus:border-transparent"
              data-testid="filter-price-min"
            />
            <input 
              type="number" 
              placeholder="Max" 
              className="flex-1 px-2 py-1 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-primary-blue focus:border-transparent"
              data-testid="filter-price-max"
            />
          </div>
        </div>

        {/* Grade Level */}
        <div className="mb-4">
          <h4 className="font-medium text-gray-700 mb-2">Sınıf Seviyesi</h4>
          <div className="space-y-2">
            {["5. Sınıf", "6. Sınıf", "7. Sınıf", "8. Sınıf"].map((grade) => (
              <label key={grade} className="flex items-center">
                <input 
                  type="checkbox" 
                  className="text-primary-blue rounded focus:ring-primary-blue"
                  data-testid={`filter-grade-${grade.toLowerCase().replace(/\s+/g, '-')}`}
                />
                <span className="ml-2 text-sm text-gray-600">{grade}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
