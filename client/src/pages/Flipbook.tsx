import { useState, useRef, useEffect } from "react";
import HTMLFlipBook from "react-pageflip";
import { usePages } from "@/hooks/use-pages";
import { motion } from "framer-motion";
import { Heart, Loader2, ChevronRight, ChevronLeft, Images } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

// Page Component for the Flipbook
import React from "react";

const Page = React.forwardRef<HTMLDivElement, { content: string; number: number; children?: React.ReactNode }>(
  ({ content, number, children }, ref) => {
    return (
      <div className="page bg-[#fffbf0] h-full w-full shadow-inner border-l border-[#e8e4d9] relative overflow-hidden" ref={ref}>
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] mix-blend-multiply pointer-events-none" />
        
        <div className="h-full w-full p-8 md:p-12 flex flex-col justify-center items-center text-center relative z-10">
          {children ? (
            children
          ) : (
            <>
              <div className="font-body text-2xl md:text-3xl lg:text-4xl text-foreground leading-relaxed">
                {content}
              </div>
              <div className="absolute bottom-6 text-xs text-muted-foreground font-sans">
                {number}
              </div>
            </>
          )}
          
          {/* Decorative Corner */}
          <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-primary/5 to-transparent rounded-bl-full pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-primary/5 to-transparent rounded-tr-full pointer-events-none" />
        </div>
      </div>
    );
  }
);

Page.displayName = "Page";

export default function Flipbook() {
  const { data: pages, isLoading, error } = usePages();
  const bookRef = useRef<any>(null);
  const [currentPage, setCurrentPage] = useState(0);

  // Sort pages by order
  const sortedPages = pages?.slice().sort((a, b) => a.pageOrder - b.pageOrder);

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background gap-4">
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <Heart className="w-16 h-16 text-primary fill-primary/20" />
        </motion.div>
        <p className="font-display text-xl text-primary">Loading our story...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center text-destructive font-display text-xl">
        Oops! Couldn't load the pages.
      </div>
    );
  }

  const nextFlip = () => bookRef.current?.pageFlip()?.flipNext();
  const prevFlip = () => bookRef.current?.pageFlip()?.flipPrev();

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center py-10 px-4 relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/20 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8 relative z-10"
      >
        <h1 className="text-4xl md:text-6xl font-display text-primary mb-2 drop-shadow-sm">
          Happy Anniversary
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground font-body italic">
          2 Years of Love & Adventure
        </p>
      </motion.div>

      {/* The Book */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="relative z-20"
      >
        <div className="book-shadow rounded-r-lg overflow-hidden">
          {/* @ts-ignore - Library types mismatch slightly with React 18 but works */}
          <HTMLFlipBook
            width={400}
            height={550}
            size="stretch"
            minWidth={300}
            maxWidth={500}
            minHeight={400}
            maxHeight={700}
            maxShadowOpacity={0.5}
            showCover={true}
            mobileScrollSupport={true}
            className="bg-transparent"
            ref={bookRef}
            onFlip={(e: any) => setCurrentPage(e.data)}
          >
            {/* Front Cover */}
            <Page number={0} content="">
              <div className="border-4 border-double border-primary/20 p-8 h-full w-full flex flex-col items-center justify-center">
                <Heart className="w-24 h-24 text-primary fill-primary/10 mb-8 animate-pulse" />
                <h2 className="font-display text-4xl text-primary mb-4">Our Story</h2>
                <div className="w-16 h-1 bg-primary/30 rounded-full mb-4" />
                <p className="font-body text-lg text-foreground/80">A journey of love</p>
              </div>
            </Page>

            {/* Dynamic Pages */}
            {sortedPages?.map((page, index) => (
              <Page 
                key={page.id} 
                number={index + 1} 
                content={page.content} 
              />
            ))}

            {/* Back Cover */}
            <Page number={(sortedPages?.length || 0) + 1} content="">
              <div className="h-full flex flex-col items-center justify-center text-primary/60">
                <p className="font-hand text-2xl mb-2">To be continued...</p>
                <Heart className="w-6 h-6" />
              </div>
            </Page>
          </HTMLFlipBook>
        </div>

        {/* Navigation Controls (Mobile/Desktop friendly) */}
        <div className="flex justify-center items-center gap-8 mt-8">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={prevFlip}
            className="rounded-full hover:bg-white/50"
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>
          <span className="font-body text-sm text-muted-foreground">
             Flip to read
          </span>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={nextFlip}
            className="rounded-full hover:bg-white/50"
          >
            <ChevronRight className="w-6 h-6" />
          </Button>
        </div>
      </motion.div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-4 right-4 opacity-50 hover:opacity-100 transition-opacity flex gap-2">
        <Link href="/album" className="p-2 rounded-full hover:bg-black/5 block">
          <Images className="w-4 h-4 text-muted-foreground" />
        </Link>
      </div>
    </div>
  );
}
