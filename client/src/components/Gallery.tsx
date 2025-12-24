import { useState } from "react";
import { ChevronLeft, ChevronRight, X, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import type { GalleryItem } from "@shared/schema";

interface GalleryProps {
  items: GalleryItem[];
  isOpen: boolean;
  onClose: () => void;
  initialIndex?: number;
  onDelete?: (id: number) => void;
}

export function Gallery({ items, isOpen, onClose, initialIndex = 0, onDelete }: GalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  if (!isOpen || items.length === 0) return null;

  const currentItem = items[currentIndex];

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  const handleDelete = () => {
    if (onDelete) {
      onDelete(currentItem.id);
      onClose();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") goToPrevious();
    if (e.key === "ArrowRight") goToNext();
    if (e.key === "Escape") onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
      onClick={onClose}
      onKeyDown={handleKeyDown}
      role="dialog"
      tabIndex={0}
    >
      <div className="relative w-full h-full flex flex-col items-center justify-center" onClick={(e) => e.stopPropagation()}>
        {/* Top Controls */}
        <div className="absolute top-4 right-4 flex gap-2">
          {onDelete && (
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  size="icon"
                  variant="ghost"
                  className="text-white hover:bg-destructive/20"
                >
                  <Trash2 className="w-6 h-6" />
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete this photo/video?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will permanently remove "{currentItem.filename}" from the gallery. This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={handleDelete}
                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  >
                    Delete
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          )}
          <Button
            size="icon"
            variant="ghost"
            className="text-white hover:bg-white/20"
            onClick={onClose}
          >
            <X className="w-6 h-6" />
          </Button>
        </div>

        {/* Media Display */}
        <div className="flex-1 flex items-center justify-center max-w-6xl w-full">
          {currentItem.type === "image" ? (
            <img
              src={currentItem.dataUrl}
              alt={currentItem.filename}
              className="max-w-full max-h-full object-contain"
            />
          ) : (
            <video
              src={currentItem.dataUrl}
              controls
              className="max-w-full max-h-full object-contain"
            />
          )}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between w-full px-4 py-4 gap-4">
          <Button
            size="icon"
            variant="ghost"
            className="text-white hover:bg-white/20"
            onClick={goToPrevious}
          >
            <ChevronLeft className="w-8 h-8" />
          </Button>

          <span className="text-white text-sm font-medium">
            {currentIndex + 1} / {items.length}
          </span>

          <Button
            size="icon"
            variant="ghost"
            className="text-white hover:bg-white/20"
            onClick={goToNext}
          >
            <ChevronRight className="w-8 h-8" />
          </Button>
        </div>

        {/* Thumbnail Strip */}
        <div className="w-full overflow-x-auto px-4 pb-4">
          <div className="flex gap-2 justify-center min-w-max">
            {items.map((item, index) => (
              <button
                key={item.id}
                onClick={() => setCurrentIndex(index)}
                className={`relative w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                  index === currentIndex ? "border-white" : "border-white/30 opacity-60 hover:opacity-100"
                }`}
              >
                {item.type === "image" ? (
                  <img
                    src={item.dataUrl}
                    alt={item.filename}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gray-700 flex items-center justify-center">
                    <span className="text-white text-xs">Video</span>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
