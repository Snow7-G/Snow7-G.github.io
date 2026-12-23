/* eslint-disable @next/next/no-img-element */
"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Markdown from "react-markdown";

function ProjectImage({
  src,
  alt,
  featured,
  mediaFit = "contain",
}: {
  src: string;
  alt: string;
  featured?: boolean;
  mediaFit?: "cover" | "contain";
}) {
  const [imageError, setImageError] = useState(false);
  const heightClass = featured ? "h-52 sm:h-56" : "h-36 sm:h-40";

  if (!src || imageError) {
    return <div className={cn("w-full bg-muted", heightClass)} />;
  }

  if (mediaFit === "cover") {
    return (
      <div
        className={cn(
          "w-full bg-muted/40 border-b border-border/60 overflow-hidden",
          heightClass
        )}
      >
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          onError={() => setImageError(true)}
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "w-full bg-muted/35 border-b border-border/60 flex items-center justify-center p-3 overflow-hidden",
        heightClass
      )}
    >
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-contain rounded-md transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        onError={() => setImageError(true)}
      />
    </div>
  );
}

interface Props {
  title: string;
  href?: string;
  description: string;
  dates: string;
  tags: readonly string[];
  link?: string;
  image?: string;
  video?: string;
  featured?: boolean;
  mediaFit?: "cover" | "contain";
  links?: readonly {
    icon: React.ReactNode;
    type: string;
    href: string;
  }[];
  className?: string;
}

export function ProjectCard({
  title,
  href,
  description,
  dates,
  tags,
  image,
  video,
  featured,
  mediaFit = "contain",
  links,
  className,
}: Props) {
  return (
    <div
      className={cn(
        "group flex flex-col h-full border border-border bg-card/60 rounded-2xl overflow-hidden cursor-pointer transition-all duration-200 ease-out hover:-translate-y-1 hover:border-foreground/25 hover:bg-card hover:shadow-md",
        className
      )}
    >
      <div className="relative shrink-0">
        <Link
          href={href || "#"}
          target="_blank"
          rel="noopener noreferrer"
          className="block"
        >
          {video ? (
            <video
              src={video}
              autoPlay
              loop
              muted
              playsInline
              className={cn(
                "w-full object-cover",
                featured ? "h-52 sm:h-56" : "h-36 sm:h-40"
              )}
            />
          ) : image ? (
            <ProjectImage
              src={image}
              alt={title}
              featured={featured}
              mediaFit={mediaFit}
            />
          ) : (
            <div
              className={cn(
                "w-full bg-muted",
                featured ? "h-52 sm:h-56" : "h-36 sm:h-40"
              )}
            />
          )}
        </Link>
        {links && links.length > 0 && (
          <div className="absolute bottom-2.5 right-2.5 flex flex-wrap gap-1.5">
            {links.map((link, idx) => (
              <Link
                href={link.href}
                key={idx}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
              >
                <Badge
                  className="flex items-center gap-1.5 text-[11px] bg-black/80 backdrop-blur-sm text-white hover:bg-black border border-white/10"
                  variant="default"
                >
                  {link.icon}
                  {link.type}
                </Badge>
              </Link>
            ))}
          </div>
        )}
      </div>
      <div className="p-5 flex flex-col gap-3 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-0.5">
            <h3 className="font-semibold text-base">{title}</h3>
            <time className="text-xs text-muted-foreground font-mono">
              {dates}
            </time>
          </div>
          <Link
            href={href || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
            aria-label={`Open ${title}`}
          >
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" aria-hidden />
          </Link>
        </div>
        <div className="text-xs flex-1 prose prose-xs max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert [&_code]:text-[11px]! [&_code]:py-0! [&_code]:px-1!">
          <Markdown>{description}</Markdown>
        </div>
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-auto pt-1">
            {tags.map((tag) => (
              <Badge
                key={tag}
                className="text-[11px] font-medium border border-border h-6 w-fit px-2"
                variant="outline"
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
