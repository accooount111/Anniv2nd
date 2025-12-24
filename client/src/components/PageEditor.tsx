import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useCreatePage, useUpdatePage } from "@/hooks/use-pages";
import { Loader2, Plus, Edit } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface PageEditorProps {
  page?: { id: number; content: string; pageOrder: number };
  trigger?: React.ReactNode;
}

export function PageEditor({ page, trigger }: PageEditorProps) {
  const [open, setOpen] = useState(false);
  const [content, setContent] = useState(page?.content || "");
  const [order, setOrder] = useState(page?.pageOrder?.toString() || "");
  
  const { toast } = useToast();
  const createMutation = useCreatePage();
  const updateMutation = useUpdatePage();

  const isEditing = !!page;
  const isPending = createMutation.isPending || updateMutation.isPending;

  useEffect(() => {
    if (open) {
      setContent(page?.content || "");
      setOrder(page?.pageOrder?.toString() || "");
    }
  }, [open, page]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (isEditing) {
        await updateMutation.mutateAsync({
          id: page.id,
          content,
          pageOrder: parseInt(order),
        });
        toast({ title: "Success", description: "Page updated beautifully!" });
      } else {
        await createMutation.mutateAsync({
          content,
          pageOrder: parseInt(order),
        });
        toast({ title: "Success", description: "New page added to your love story!" });
      }
      setOpen(false);
    } catch (error) {
      toast({ 
        title: "Error", 
        description: error instanceof Error ? error.message : "Something went wrong",
        variant: "destructive"
      });
    }
  };

  const charCount = content.length;
  const maxChars = 200; // Suggested limit for flipbook pages

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button className="gap-2">
            <Plus className="w-4 h-4" /> Add Page
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md bg-white/95 backdrop-blur-sm">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl text-primary">
            {isEditing ? "Edit Page" : "Add New Page"}
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          <div className="space-y-2">
            <Label htmlFor="order">Page Order</Label>
            <Input
              id="order"
              type="number"
              value={order}
              onChange={(e) => setOrder(e.target.value)}
              placeholder="e.g., 1"
              required
              className="rounded-lg border-primary/20 focus:border-primary"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="content">Message</Label>
            <Textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write something loving..."
              required
              rows={5}
              className="resize-none rounded-lg border-primary/20 focus:border-primary font-body text-base"
            />
            <div className="flex justify-end">
              <span className={`text-xs ${charCount > maxChars ? 'text-destructive' : 'text-muted-foreground'}`}>
                {charCount}/{maxChars} characters
              </span>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              {isEditing ? "Save Changes" : "Create Page"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
