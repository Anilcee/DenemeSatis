from rest_framework import generics, status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.db.models import Q
from django.shortcuts import get_object_or_404
from .models import Category, Product, CartItem
from .serializers import (
    CategorySerializer, ProductSerializer, ProductCreateUpdateSerializer,
    CartItemSerializer, CartItemCreateSerializer
)


# Category Views
class CategoryListView(generics.ListCreateAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer


class CategoryDetailView(generics.RetrieveAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    lookup_field = 'slug'


# Product Views
class ProductListView(generics.ListAPIView):
    serializer_class = ProductSerializer

    def get_queryset(self):
        queryset = Product.objects.filter(is_active=True)
        
        category_id = self.request.query_params.get('categoryId')
        search = self.request.query_params.get('search')
        sort_by = self.request.query_params.get('sortBy', 'recommended')

        if category_id:
            queryset = queryset.filter(category_id=category_id)

        if search:
            queryset = queryset.filter(
                Q(title__icontains=search) | Q(description__icontains=search)
            )

        # Sorting
        if sort_by == 'price-asc':
            queryset = queryset.order_by('discounted_price', 'original_price')
        elif sort_by == 'price-desc':
            queryset = queryset.order_by('-discounted_price', '-original_price')
        elif sort_by == 'newest':
            queryset = queryset.order_by('-created_at')
        elif sort_by == 'oldest':
            queryset = queryset.order_by('created_at')
        else:  # recommended
            queryset = queryset.order_by('-is_featured', '-created_at')

        return queryset


class FeaturedProductsView(generics.ListAPIView):
    queryset = Product.objects.filter(is_active=True, is_featured=True)[:6]
    serializer_class = ProductSerializer


class ProductDetailView(generics.RetrieveAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer


class ProductCreateView(generics.CreateAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductCreateUpdateSerializer


class ProductUpdateView(generics.UpdateAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductCreateUpdateSerializer


class ProductDeleteView(generics.DestroyAPIView):
    queryset = Product.objects.all()


# Cart Views
@api_view(['GET'])
def get_cart_items(request):
    session_id = request.session.session_key
    if not session_id:
        request.session.create()
        session_id = request.session.session_key
    
    cart_items = CartItem.objects.filter(session_id=session_id)
    serializer = CartItemSerializer(cart_items, many=True)
    return Response(serializer.data)


@api_view(['POST'])
def add_to_cart(request):
    session_id = request.session.session_key
    if not session_id:
        request.session.create()
        session_id = request.session.session_key
    
    data = request.data.copy()
    data['session_id'] = session_id
    
    # Check if item already exists
    try:
        cart_item = CartItem.objects.get(
            session_id=session_id,
            product_id=data['product']
        )
        cart_item.quantity += int(data.get('quantity', 1))
        cart_item.save()
        serializer = CartItemSerializer(cart_item)
        return Response(serializer.data, status=status.HTTP_200_OK)
    except CartItem.DoesNotExist:
        serializer = CartItemCreateSerializer(data=data)
        if serializer.is_valid():
            cart_item = serializer.save()
            response_serializer = CartItemSerializer(cart_item)
            return Response(response_serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['PUT'])
def update_cart_item(request, pk):
    cart_item = get_object_or_404(CartItem, pk=pk)
    quantity = request.data.get('quantity')
    
    if not quantity or quantity < 1:
        return Response(
            {'message': 'Geçersiz miktar'}, 
            status=status.HTTP_400_BAD_REQUEST
        )
    
    cart_item.quantity = quantity
    cart_item.save()
    
    serializer = CartItemSerializer(cart_item)
    return Response(serializer.data)


@api_view(['DELETE'])
def remove_from_cart(request, pk):
    cart_item = get_object_or_404(CartItem, pk=pk)
    cart_item.delete()
    return Response(status=status.HTTP_204_NO_CONTENT)


@api_view(['DELETE'])
def clear_cart(request):
    session_id = request.session.session_key
    if session_id:
        CartItem.objects.filter(session_id=session_id).delete()
    return Response(status=status.HTTP_204_NO_CONTENT)