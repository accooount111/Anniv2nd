import { useState } from "react";
import { useGallery, useDeleteGalleryItem } from "@/hooks/use-gallery";
import { Gallery } from "@/components/Gallery";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowLeft, Play } from "lucide-react";
import { motion } from "framer-motion";

export default function Album() {
  const { data: items, isLoading } = useGallery();
  const deleteGalleryMutation = useDeleteGalleryItem();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleDeleteGalleryItem = async (id: number) => {
    try {
      await deleteGalleryMutation.mutateAsync(id);
    } catch (error) {
      console.error(error);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background/50 p-6 md:p-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-4 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Flipbook
          </Link>
          <h1 className="text-4xl md:text-5xl font-display text-foreground mb-2">Our Album</h1>
          <p className="text-muted-foreground">Click any photo or video to view in fullscreen. Use arrows to navigate.</p>
        </div>

        {/* Gallery Grid */}
        {items?.length === 0 ? (
          <div className="text-center py-20 bg-white/50 rounded-3xl border-2 border-dashed border-primary/10">
            <p className="text-muted-foreground">No photos or videos yet. Check back soon!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {items?.map((item, index) => (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => setSelectedIndex(index)}
                className="relative group overflow-hidden rounded-lg aspect-square focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {item.type === "image" ? (
                  <img
                    src={item.dataUrl}
                    alt={item.filename}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                ) : (
                  <>
                    <video
                      src={item.dataUrl}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/20 transition-colors">
                      <Play className="w-12 h-12 text-white fill-white" />
                    </div>
                  </>
                )}
              </motion.button>
            ))}
          </div>
        )}
      </div>

      {/* Fullscreen Gallery Viewer */}
      {selectedIndex !== null && (
        <Gallery
          items={items || []}
          isOpen={true}
          onClose={() => setSelectedIndex(null)}
          initialIndex={selectedIndex}
          onDelete={handleDeleteGalleryItem}
        />
      )}
    </div>
  );
}
