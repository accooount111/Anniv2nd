import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  
  app.get(api.pages.list.path, async (req, res) => {
    const pages = await storage.getPages();
    // Sort by pageOrder
    pages.sort((a, b) => a.pageOrder - b.pageOrder);
    res.json(pages);
  });

  app.get(api.pages.get.path, async (req, res) => {
    const page = await storage.getPage(Number(req.params.id));
    if (!page) return res.status(404).json({ message: "Page not found" });
    res.json(page);
  });

  app.post(api.pages.create.path, async (req, res) => {
    try {
      const input = api.pages.create.input.parse(req.body);
      const page = await storage.createPage(input);
      res.status(201).json(page);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ 
          message: err.errors[0].message,
          field: err.errors[0].path.join('.')
        });
      }
      throw err;
    }
  });

  app.put(api.pages.update.path, async (req, res) => {
    try {
      const input = api.pages.update.input.parse(req.body);
      const page = await storage.updatePage(Number(req.params.id), input);
      res.json(page);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ 
          message: err.errors[0].message,
          field: err.errors[0].path.join('.')
        });
      }
      // If page not found
      res.status(404).json({ message: "Page not found" });
    }
  });

  app.delete(api.pages.delete.path, async (req, res) => {
    await storage.deletePage(Number(req.params.id));
    res.status(204).send();
  });

  // Gallery endpoints
  app.get(api.gallery.list.path, async (req, res) => {
    const items = await storage.getGallery();
    res.json(items);
  });

  app.post(api.gallery.create.path, async (req, res) => {
    try {
      const input = api.gallery.create.input.parse(req.body);
      const item = await storage.createGalleryItem(input);
      res.status(201).json(item);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ 
          message: err.errors[0].message,
          field: err.errors[0].path.join('.')
        });
      }
      throw err;
    }
  });

  app.delete(api.gallery.delete.path, async (req, res) => {
    await storage.deleteGalleryItem(Number(req.params.id));
    res.status(204).send();
  });

  // Seed data if empty
  const pages = await storage.getPages();
  if (pages.length === 0) {
    console.log("Seeding database...");
    await storage.createPage({ content: "To my dearest love...", pageOrder: 1 });
    await storage.createPage({ content: "Every moment with you has been magical.", pageOrder: 2 });
    await storage.createPage({ content: "These 2 years have flown by like a beautiful dream.", pageOrder: 3 });
    await storage.createPage({ content: "I cherish your smile, your laugh, and everything about you.", pageOrder: 4 });
    await storage.createPage({ content: "Happy 2nd Anniversary!", pageOrder: 5 });
    await storage.createPage({ content: "Here's to many more years together.", pageOrder: 6 });
    await storage.createPage({ content: "I love you forever.", pageOrder: 7 });
  }

  return httpServer;
}
