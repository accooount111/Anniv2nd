import { usePages, useDeletePage } from "@/hooks/use-pages";
import { useGallery, useDeleteGalleryItem } from "@/hooks/use-gallery";
import { PageEditor } from "@/components/PageEditor";
import { GalleryUpload } from "@/components/GalleryUpload";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Trash2, Edit2, ArrowLeft, Heart, BookOpen, Images } from "lucide-react";
import { 
  AlertDialog, 
  AlertDialogAction, 
  AlertDialogCancel, 
  AlertDialogContent, 
  AlertDialogDescription, 
  AlertDialogFooter, 
  AlertDialogHeader, 
  AlertDialogTitle, 
  AlertDialogTrigger 
} from "@/components/ui/alert-dialog";
import { motion } from "framer-motion";

export default function Admin() {
  const { data: pages, isLoading } = usePages();
  const { data: galleryItems, isLoading: galleryLoading } = useGallery();
  const deletePageMutation = useDeletePage();
  const deleteGalleryMutation = useDeleteGalleryItem();

  const sortedPages = pages?.slice().sort((a, b) => a.pageOrder - b.pageOrder);

  const handleDeletePage = async (id: number) => {
    try {
      await deletePageMutation.mutateAsync(id);
    } catch (error) {
      console.error(error);
    }
  };

  const handleDeleteGalleryItem = async (id: number) => {
    try {
      await deleteGalleryMutation.mutateAsync(id);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-background/50 p-6 md:p-12">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-4 transition-colors">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Flipbook
            </Link>
            <h1 className="text-3xl md:text-4xl font-display text-foreground">
              Story Dashboard
            </h1>
            <p className="text-muted-foreground mt-2 font-body">
              Manage the pages of your anniversary gift here.
            </p>
          </div>
          <div className="flex gap-2">
            <PageEditor />
            <GalleryUpload />
          </div>
        </div>

        {/* Content Grid */}
        {isLoading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
          </div>
        ) : sortedPages?.length === 0 ? (
          <div className="text-center py-20 bg-white/50 rounded-3xl border-2 border-dashed border-primary/10">
            <BookOpen className="w-12 h-12 mx-auto text-primary/30 mb-4" />
            <h3 className="text-xl font-display text-muted-foreground mb-2">The book is empty</h3>
            <p className="text-sm text-muted-foreground mb-6">Start writing your love story by adding a page.</p>
            <PageEditor />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sortedPages?.map((page, index) => (
              <motion.div
                key={page.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-primary/5 hover:shadow-md hover:border-primary/20 transition-all group"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-2">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-bold text-sm">
                      #{page.pageOrder}
                    </span>
                    <Heart className="w-4 h-4 text-primary/20 fill-primary/10" />
                  </div>
                  
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <PageEditor 
                      page={page} 
                      trigger={
                        <Button size="icon" variant="ghost" className="h-8 w-8 hover:bg-primary/10 hover:text-primary">
                          <Edit2 className="w-4 h-4" />
                        </Button>
                      } 
                    />
                    
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button size="icon" variant="ghost" className="h-8 w-8 hover:bg-destructive/10 hover:text-destructive">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete this page?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This will remove page #{page.pageOrder} from the story. This action cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction 
                            onClick={() => handleDeletePage(page.id)}
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                          >
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>

                <div className="bg-[#fffbf0] rounded-lg p-4 min-h-[120px] font-hand text-lg border-l-4 border-primary/20">
                  <p className="line-clamp-4 leading-relaxed">{page.content}</p>
                </div>
                
                <div className="mt-4 flex justify-end text-xs text-muted-foreground">
                  {page.content.length} characters
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Gallery Section */}
        <div className="mt-16 pt-12 border-t border-primary/10">
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-display text-foreground mb-2">
              Photo & Video Gallery
            </h2>
            <p className="text-muted-foreground font-body">
              Manage uploaded photos and videos.
            </p>
          </div>

          {galleryLoading ? (
            <div className="flex justify-center py-20">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
            </div>
          ) : galleryItems?.length === 0 ? (
            <div className="text-center py-20 bg-white/50 rounded-3xl border-2 border-dashed border-primary/10">
              <Images className="w-12 h-12 mx-auto text-primary/30 mb-4" />
              <h3 className="text-xl font-display text-muted-foreground mb-2">No photos or videos yet</h3>
              <p className="text-sm text-muted-foreground mb-6">Start uploading memories to your gallery.</p>
              <GalleryUpload />
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {galleryItems?.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="relative group overflow-hidden rounded-lg aspect-square"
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
                      <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                        <span className="text-white text-xs font-semibold">Video</span>
                      </div>
                    </>
                  )}
                  
                  {/* Delete Button */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="bg-destructive/80 text-white hover:bg-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete this item?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This will permanently remove "{item.filename}" from the gallery. This action cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => handleDeleteGalleryItem(item.id)}
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                          >
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
