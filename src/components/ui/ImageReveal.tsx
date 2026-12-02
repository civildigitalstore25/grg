"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface ImageRevealProps {
  src: string;
  alt: string;
  sizes?: string;
  aspectClassName?: string;
  className?: string;
  priority?: boolean;
  caption?: string;
  overlayClassName?: string;
}

export function ImageReveal({
  src,
  alt,
  sizes = "(max-width: 768px) 100vw, 50vw",
  aspectClassName = "aspect-[4/3]",
  className,
  priority = false,
  caption,
  overlayClassName,
}: ImageRevealProps) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className={cn("group relative overflow-hidden", className)}
    >
      <div
        className={cn(
          "relative w-full overflow-hidden bg-charcoal-elevated",
          aspectClassName
        )}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        {overlayClassName && (
          <div className={cn("absolute inset-0 pointer-events-none", overlayClassName)} />
        )}
      </div>
      {caption && (
        <figcaption className="mt-3 text-xs tracking-wide text-concrete">
          {caption}
        </figcaption>
      )}
    </motion.figure>
  );
}
