/* eslint-disable @next/next/no-img-element */
"use client";

import { Badge } from "@/components/ui/badge";
import { DATA } from "@/data/resume";
import { ArrowUpRight, MapPin } from "lucide-react";
import Link from "next/link";

export default function WorkSection() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {DATA.work.map((work) => {
        const href: string = work.href;
        const hasLink = Boolean(href && href !== "#");
        return (
          <div
            key={work.company}
            className="group rounded-2xl border border-border bg-card/60 p-6 flex flex-col gap-4 transition-all duration-200 ease-out hover:-translate-y-1 hover:border-foreground/25 hover:bg-card hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="size-11 rounded-xl border border-border bg-muted/80 flex items-center justify-center font-mono text-sm font-bold text-foreground shrink-0 transition-colors duration-200 group-hover:border-foreground/30 group-hover:bg-background">
                  {work.initials}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    {hasLink ? (
                      <Link
                        href={work.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-base leading-none hover:underline underline-offset-4 inline-flex items-center gap-1"
                      >
                        {work.company}
                        <ArrowUpRight className="size-3.5 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
                      </Link>
                    ) : (
                      <h3 className="font-semibold text-base leading-none">
                        {work.company}
                      </h3>
                    )}
                    <span className="text-xs text-muted-foreground font-mono">
                      {work.englishName}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1.5">
                    {work.title}
                  </p>
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-xs font-mono tabular-nums text-muted-foreground">
                  {work.start} - {work.end}
                </div>
                <div className="text-[11px] text-muted-foreground inline-flex items-center gap-1 mt-1">
                  <MapPin className="size-3" />
                  {work.location}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {work.badges.map((badge) => (
                <Badge
                  key={badge}
                  variant="secondary"
                  className="text-[11px] font-normal px-2.5 py-0.5"
                >
                  {badge}
                </Badge>
              ))}
            </div>

            <p className="text-xs text-muted-foreground leading-relaxed">
              {work.description}
            </p>

            <ul className="space-y-2 border-t border-border/70 pt-3 mt-auto">
              {work.highlights.map((item) => {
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
        );
      })}
    </div>
  );
}
