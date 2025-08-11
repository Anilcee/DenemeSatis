import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertProductSchema, insertCategorySchema, insertCartItemSchema } from "@shared/schema";
import session from "express-session";
import { randomUUID } from "crypto";

export async function registerRoutes(app: Express): Promise<Server> {
  // Session middleware
  app.use(session({
    secret: process.env.SESSION_SECRET || 'deneme-kapsulu-secret',
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 24 * 60 * 60 * 1000 } // 24 hours
  }));

  // Categories API
  app.get("/api/categories", async (req, res) => {
    try {
      const categories = await storage.getCategories();
      res.json(categories);
    } catch (error) {
      res.status(500).json({ message: "Kategoriler alınamadı" });
    }
  });

  app.get("/api/categories/:slug", async (req, res) => {
    try {
      const category = await storage.getCategoryBySlug(req.params.slug);
      if (!category) {
        return res.status(404).json({ message: "Kategori bulunamadı" });
      }
      res.json(category);
    } catch (error) {
      res.status(500).json({ message: "Kategori alınamadı" });
    }
  });

  app.post("/api/categories", async (req, res) => {
    try {
      const validated = insertCategorySchema.parse(req.body);
      const category = await storage.createCategory(validated);
      res.status(201).json(category);
    } catch (error) {
      res.status(400).json({ message: "Geçersiz kategori verisi" });
    }
  });

  // Products API
  app.get("/api/products", async (req, res) => {
    try {
      const { categoryId, search, sortBy } = req.query;
      const products = await storage.getProducts(
        categoryId as string,
        search as string,
        sortBy as string
      );
      res.json(products);
    } catch (error) {
      res.status(500).json({ message: "Ürünler alınamadı" });
    }
  });

  app.get("/api/products/featured", async (req, res) => {
    try {
      const products = await storage.getFeaturedProducts();
      res.json(products);
    } catch (error) {
      res.status(500).json({ message: "Öne çıkan ürünler alınamadı" });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    try {
      const product = await storage.getProductById(req.params.id);
      if (!product) {
        return res.status(404).json({ message: "Ürün bulunamadı" });
      }
      res.json(product);
    } catch (error) {
      res.status(500).json({ message: "Ürün alınamadı" });
    }
  });

  app.post("/api/products", async (req, res) => {
    try {
      const validated = insertProductSchema.parse(req.body);
      const product = await storage.createProduct(validated);
      res.status(201).json(product);
    } catch (error) {
      res.status(400).json({ message: "Geçersiz ürün verisi" });
    }
  });

  app.put("/api/products/:id", async (req, res) => {
    try {
      const validated = insertProductSchema.partial().parse(req.body);
      const product = await storage.updateProduct(req.params.id, validated);
      res.json(product);
    } catch (error) {
      res.status(400).json({ message: "Ürün güncellenemedi" });
    }
  });

  app.delete("/api/products/:id", async (req, res) => {
    try {
      await storage.deleteProduct(req.params.id);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Ürün silinemedi" });
    }
  });

  // Cart API
  app.get("/api/cart", async (req, res) => {
    try {
      const sessionId = req.session.id || randomUUID();
      req.session.id = sessionId;
      
      const cartItems = await storage.getCartItems(sessionId);
      res.json(cartItems);
    } catch (error) {
      res.status(500).json({ message: "Sepet alınamadı" });
    }
  });

  app.post("/api/cart", async (req, res) => {
    try {
      const sessionId = req.session.id || randomUUID();
      req.session.id = sessionId;
      
      const validated = insertCartItemSchema.parse({
        ...req.body,
        sessionId
      });
      
      const cartItem = await storage.addToCart(validated);
      res.status(201).json(cartItem);
    } catch (error) {
      res.status(400).json({ message: "Ürün sepete eklenemedi" });
    }
  });

  app.put("/api/cart/:id", async (req, res) => {
    try {
      const { quantity } = req.body;
      if (!quantity || quantity < 1) {
        return res.status(400).json({ message: "Geçersiz miktar" });
      }
      
      const cartItem = await storage.updateCartItem(req.params.id, quantity);
      res.json(cartItem);
    } catch (error) {
      res.status(400).json({ message: "Sepet öğesi güncellenemedi" });
    }
  });

  app.delete("/api/cart/:id", async (req, res) => {
    try {
      await storage.removeFromCart(req.params.id);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Ürün sepetten çıkarılamadı" });
    }
  });

  app.delete("/api/cart", async (req, res) => {
    try {
      const sessionId = req.session.id;
      if (sessionId) {
        await storage.clearCart(sessionId);
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Sepet temizlenemedi" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
