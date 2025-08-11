export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <h3 className="font-semibold mb-4">Kurumsal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors" data-testid="footer-about">
                  Hakkımızda
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors" data-testid="footer-contact">
                  İletişim
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors" data-testid="footer-career">
                  Kariyer
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors" data-testid="footer-privacy">
                  Gizlilik Politikası
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Müşteri Hizmetleri</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors" data-testid="footer-help">
                  Yardım
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors" data-testid="footer-return">
                  İade & Değişim
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors" data-testid="footer-delivery">
                  Teslimat
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors" data-testid="footer-payment">
                  Ödeme
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Kategoriler</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/kategori/ilkokul" className="hover:text-blue-400 transition-colors" data-testid="footer-ilkokul">
                  İlkokul
                </a>
              </li>
              <li>
                <a href="/kategori/ortaokul" className="hover:text-blue-400 transition-colors" data-testid="footer-ortaokul">
                  Ortaokul
                </a>
              </li>
              <li>
                <a href="/kategori/lise" className="hover:text-blue-400 transition-colors" data-testid="footer-lise">
                  Lise
                </a>
              </li>
              <li>
                <a href="/kategori/yks" className="hover:text-blue-400 transition-colors" data-testid="footer-yks">
                  YKS
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Bizi Takip Edin</h3>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="text-blue-400 hover:text-blue-300 transition-colors text-xl"
                data-testid="social-facebook"
              >
                <i className="fab fa-facebook-f"></i>
              </a>
              <a 
                href="#" 
                className="text-blue-400 hover:text-blue-300 transition-colors text-xl"
                data-testid="social-twitter"
              >
                <i className="fab fa-twitter"></i>
              </a>
              <a 
                href="#" 
                className="text-blue-400 hover:text-blue-300 transition-colors text-xl"
                data-testid="social-instagram"
              >
                <i className="fab fa-instagram"></i>
              </a>
              <a 
                href="#" 
                className="text-blue-400 hover:text-blue-300 transition-colors text-xl"
                data-testid="social-youtube"
              >
                <i className="fab fa-youtube"></i>
              </a>
            </div>
            
            <div className="mt-6">
              <h4 className="font-medium mb-2">İletişim</h4>
              <p className="text-sm text-gray-300">
                <i className="fas fa-phone mr-2"></i>
                0850 123 45 67
              </p>
              <p className="text-sm text-gray-300 mt-1">
                <i className="fas fa-envelope mr-2"></i>
                info@denemekapsulu.com
              </p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2024 Deneme Kapsülü. Tüm hakları saklıdır.</p>
        </div>
      </div>
    </footer>
  );
}
