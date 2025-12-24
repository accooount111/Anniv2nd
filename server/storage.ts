import { pages, type Page, type InsertPage, type UpdatePage, type GalleryItem, type InsertGalleryItem } from "@shared/schema";
import fs from "fs/promises";
import path from "path";

export interface IStorage {
  getPages(): Promise<Page[]>;
  getPage(id: number): Promise<Page | undefined>;
  createPage(page: InsertPage): Promise<Page>;
  updatePage(id: number, page: UpdatePage): Promise<Page>;
  deletePage(id: number): Promise<void>;
  getGallery(): Promise<GalleryItem[]>;
  createGalleryItem(item: InsertGalleryItem): Promise<GalleryItem>;
  deleteGalleryItem(id: number): Promise<void>;
}

export class JsonStorage implements IStorage {
  private pagesPath = path.join(process.cwd(), "data", "pages.json");
  private galleryPath = path.join(process.cwd(), "data", "gallery.json");

  private async ensureFile(filePath: string) {
    try {
      await fs.mkdir(path.dirname(filePath), { recursive: true });
      await fs.access(filePath);
    } catch {
      await fs.writeFile(filePath, "[]");
    }
  }

  private async readPages(): Promise<Page[]> {
    await this.ensureFile(this.pagesPath);
    const data = await fs.readFile(this.pagesPath, "utf-8");
    return JSON.parse(data);
  }

  private async writePages(data: Page[]) {
    await this.ensureFile(this.pagesPath);
    await fs.writeFile(this.pagesPath, JSON.stringify(data, null, 2));
  }

  private async readGallery(): Promise<GalleryItem[]> {
    await this.ensureFile(this.galleryPath);
    const data = await fs.readFile(this.galleryPath, "utf-8");
    return JSON.parse(data);
  }

  private async writeGallery(data: GalleryItem[]) {
    await this.ensureFile(this.galleryPath);
    await fs.writeFile(this.galleryPath, JSON.stringify(data, null, 2));
  }

  async getPages(): Promise<Page[]> {
    return this.readPages();
  }

  async getPage(id: number): Promise<Page | undefined> {
    const pages = await this.readPages();
    return pages.find((p) => p.id === id);
  }

  async createPage(insertPage: InsertPage): Promise<Page> {
    const pages = await this.readPages();
    const id = pages.length > 0 ? Math.max(...pages.map((p) => p.id)) + 1 : 1;
    const newPage: Page = { ...insertPage, id };
    pages.push(newPage);
    await this.writePages(pages);
    return newPage;
  }

  async updatePage(id: number, updatePage: UpdatePage): Promise<Page> {
    const pages = await this.readPages();
    const index = pages.findIndex((p) => p.id === id);
    if (index === -1) throw new Error("Page not found");
    
    // Merge the update
    const updatedPage = { ...pages[index], ...updatePage };
    pages[index] = updatedPage;
    await this.writePages(pages);
    return updatedPage;
  }

  async deletePage(id: number): Promise<void> {
    const pages = await this.readPages();
    const filtered = pages.filter((p) => p.id !== id);
    await this.writePages(filtered);
  }

  async getGallery(): Promise<GalleryItem[]> {
    return this.readGallery();
  }

  async createGalleryItem(item: InsertGalleryItem): Promise<GalleryItem> {
    const gallery = await this.readGallery();
    const id = gallery.length > 0 ? Math.max(...gallery.map((g) => g.id)) + 1 : 1;
    const newItem: GalleryItem = { ...item, id, uploadedAt: new Date() };
    gallery.push(newItem);
    await this.writeGallery(gallery);
    return newItem;
  }

  async deleteGalleryItem(id: number): Promise<void> {
    const gallery = await this.readGallery();
    const filtered = gallery.filter((g) => g.id !== id);
    await this.writeGallery(filtered);
  }
}

export const storage = new JsonStorage();
