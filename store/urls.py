from django.urls import path
from . import views

urlpatterns = [
    # Categories
    path('categories/', views.CategoryListView.as_view(), name='category-list'),
    path('categories/<slug:slug>/', views.CategoryDetailView.as_view(), name='category-detail'),
    
    # Products
    path('products/', views.ProductListView.as_view(), name='product-list'),
    path('products/featured/', views.FeaturedProductsView.as_view(), name='featured-products'),
    path('products/<uuid:pk>/', views.ProductDetailView.as_view(), name='product-detail'),
    path('products/create/', views.ProductCreateView.as_view(), name='product-create'),
    path('products/<uuid:pk>/update/', views.ProductUpdateView.as_view(), name='product-update'),
    path('products/<uuid:pk>/delete/', views.ProductDeleteView.as_view(), name='product-delete'),
    
    # Cart
    path('cart/', views.get_cart_items, name='cart-list'),
    path('cart/add/', views.add_to_cart, name='cart-add'),
    path('cart/<uuid:pk>/update/', views.update_cart_item, name='cart-update'),
    path('cart/<uuid:pk>/delete/', views.remove_from_cart, name='cart-delete'),
    path('cart/clear/', views.clear_cart, name='cart-clear'),
]