from rest_framework import serializers
from .models import Category, Product, CartItem


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name', 'slug', 'parent', 'created_at']


class ProductSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)
    final_price = serializers.ReadOnlyField()

    class Meta:
        model = Product
        fields = [
            'id', 'title', 'slug', 'description', 'original_price', 
            'discounted_price', 'discount_percentage', 'image_url', 
            'category', 'category_name', 'stock', 'is_active', 
            'is_featured', 'created_at', 'final_price'
        ]


class ProductCreateUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = [
            'title', 'slug', 'description', 'original_price', 
            'discounted_price', 'discount_percentage', 'image_url', 
            'category', 'stock', 'is_active', 'is_featured'
        ]


class CartItemSerializer(serializers.ModelSerializer):
    product_title = serializers.CharField(source='product.title', read_only=True)
    product_price = serializers.DecimalField(source='product.final_price', max_digits=10, decimal_places=2, read_only=True)
    product_image = serializers.URLField(source='product.image_url', read_only=True)

    class Meta:
        model = CartItem
        fields = [
            'id', 'session_id', 'product', 'product_title', 
            'product_price', 'product_image', 'quantity', 'created_at'
        ]


class CartItemCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = CartItem
        fields = ['session_id', 'product', 'quantity']