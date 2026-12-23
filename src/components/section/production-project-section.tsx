/* eslint-disable @next/next/no-img-element */
"use client";

import { Icons } from "@/components/icons";
import { Badge } from "@/components/ui/badge";
import { DATA } from "@/data/resume";
import { ArrowUpRight, Rocket, X, ZoomIn } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function ProductionProjectSection() {
  const project = DATA.productionProject;
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen]);

  return (
    <div className="flex min-h-0 flex-col gap-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-lg border bg-primary px-3 py-0.5 mb-2">
            <Rocket className="size-3 text-background" />
            <span className="text-background text-xs font-medium">
              落地项目
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            生产级实践与业务落地
          </h2>
        </div>
        <p className="text-sm text-muted-foreground">
          真实线下场景交付：多模态导诊智能体与实体机器人连续衔接。
        </p>
      </div>

      <div className="rounded-2xl border border-border bg-card/60 overflow-hidden transition-all duration-200 ease-out hover:border-foreground/25 hover:shadow-md">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left 5 cols: 16:10 visual box with click-to-zoom lightbox */}
          <div className="lg:col-span-5 bg-muted/40 border-b lg:border-b-0 lg:border-r border-border p-5 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-2">
              <Badge variant="secondary" className="text-[11px] font-mono">
                {project.status}
              </Badge>
              <span className="text-[11px] font-mono text-muted-foreground">
                点击放大原图
              </span>
            </div>

            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="group relative w-full aspect-[16/10] rounded-xl border border-border bg-[#031614] overflow-hidden cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label={`放大查看 ${project.title} 展示图`}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-end justify-end p-2.5">
                <span className="inline-flex items-center gap-1 rounded-lg bg-black/75 backdrop-blur-sm text-white text-[11px] px-2.5 py-1 opacity-85 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="size-3.5" />
                  查看大图
                </span>
              </div>
            </button>

            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <Badge
                  key={tech}
                  variant="outline"
                  className="text-[11px] bg-background/80"
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          {/* Right 7 cols: project details & KPI slots */}
          <div className="lg:col-span-7 p-6 sm:p-7 flex flex-col gap-5 justify-between">
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h3 className="text-xl font-bold tracking-tight">
                    {project.title}
                  </h3>
                  {project.repoUrl && (
                    <Link
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-border bg-background px-2.5 py-0.5 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                    >
                      <Icons.github className="size-3" />
                      GitHub
                      <ArrowUpRight className="size-3" />
                    </Link>
                  )}
                </div>
                <span className="text-xs font-mono text-muted-foreground">
                  {project.period}
                </span>
              </div>
              <div className="text-sm font-medium text-foreground/80">
                {project.role}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed pt-1">
                {project.summary}
              </p>
            </div>

            {/* 3 KPI metric slots */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-border bg-background/80 p-3.5 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-foreground/25 hover:bg-background hover:shadow-xs"
                >
                  <div className="text-[11px] text-muted-foreground">
                    {metric.label}
                  </div>
                  <div className="text-sm font-semibold mt-1 text-foreground">
                    {metric.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Structured bullet points */}
            <ul className="space-y-2 border-t border-border/70 pt-4">
              {project.highlights.map((item) => {
                const match = item.match(/^(【[^】]+】)(.*)$/);
                return (
                  <li
                    key={item}
                    className="text-xs text-muted-foreground leading-relaxed flex items-start gap-2"
                  >
                    <span className="mt-1.5 size-1.5 rounded-full bg-primary/60 shrink-0" />
                    <span>
                      {match ? (
                        <>
                          <strong className="font-semibold text-foreground">
                            {match[1]}
                          </strong>
                          {match[2]}
                        </>
                      ) : (
                        item
                      )}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      {/* Lightbox Modal for full-resolution image inspection */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="absolute top-4 right-4 rounded-full bg-white/15 hover:bg-white/25 text-white p-2 transition-colors cursor-pointer"
            aria-label="关闭大图预览"
          >
            <X className="size-5" />
          </button>
          <img
            src={project.image}
            alt={project.title}
            className="max-w-full max-h-[88vh] rounded-xl shadow-2xl border border-white/15 object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
