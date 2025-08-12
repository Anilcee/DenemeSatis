# Django Backend Kurulumu

Bu proje Node.js/Express backend'ini Django'ya çevrilmiş halidir.

## Kurulum Adımları

### 1. Python Sanal Ortamı Oluşturun
```bash
python -m venv venv
source venv/bin/activate  # Linux/Mac
# veya
venv\Scripts\activate  # Windows
```

### 2. Gerekli Paketleri Yükleyin
```bash
pip install -r requirements.txt
```

### 3. Çevre Değişkenlerini Ayarlayın
```bash
cp .env.example .env
# .env dosyasını düzenleyin
```

### 4. Veritabanı Migrasyonları
```bash
python manage.py makemigrations
python manage.py migrate
```

### 5. Süper Kullanıcı Oluşturun
```bash
python manage.py createsuperuser
```

### 6. Frontend'i Build Edin
```bash
npm install
npm run build
```

### 7. Django Sunucusunu Başlatın
```bash
python manage.py runserver
```

## API Endpoints

### Kategoriler
- `GET /api/categories/` - Tüm kategoriler
- `GET /api/categories/{slug}/` - Kategori detayı
- `POST /api/categories/` - Yeni kategori

### Ürünler
- `GET /api/products/` - Ürün listesi (filtreleme ve sıralama destekli)
- `GET /api/products/featured/` - Öne çıkan ürünler
- `GET /api/products/{id}/` - Ürün detayı
- `POST /api/products/create/` - Yeni ürün
- `PUT /api/products/{id}/update/` - Ürün güncelleme
- `DELETE /api/products/{id}/delete/` - Ürün silme

### Sepet
- `GET /api/cart/` - Sepet öğeleri
- `POST /api/cart/add/` - Sepete ekleme
- `PUT /api/cart/{id}/update/` - Sepet öğesi güncelleme
- `DELETE /api/cart/{id}/delete/` - Sepetten çıkarma
- `DELETE /api/cart/clear/` - Sepeti temizleme

## Özellikler

- ✅ PostgreSQL veritabanı desteği
- ✅ Django REST Framework API
- ✅ Session tabanlı sepet yönetimi
- ✅ CORS desteği
- ✅ Admin paneli
- ✅ UUID primary key'ler
- ✅ Türkçe yerelleştirme
- ✅ React frontend entegrasyonu

## Değişiklikler

1. **Backend**: Node.js/Express → Django/DRF
2. **ORM**: Drizzle → Django ORM
3. **Session**: Express-session → Django sessions
4. **API**: Express routes → Django REST Framework
5. **Admin**: Custom admin → Django admin panel

Frontend kodu aynı kalıyor, sadece API endpoint'leri Django formatına uyarlandı.