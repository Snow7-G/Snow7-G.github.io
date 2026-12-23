/* eslint-disable @next/next/no-img-element */
import { Icons } from "@/components/icons";
import { Badge } from "@/components/ui/badge";
import { DATA } from "@/data/resume";
import { ArrowUpRight, GitMerge, GitPullRequest, Star } from "lucide-react";
import Link from "next/link";
import Markdown from "react-markdown";

export default function ContributionsSection() {
  return (
    <div className="flex min-h-0 flex-col gap-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-lg border bg-primary px-3 py-0.5 mb-1.5">
            <GitPullRequest className="size-3 text-background" />
            <span className="text-background text-xs font-medium">
              开源贡献
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            上游开源社区核心贡献
          </h2>
        </div>
        <p className="text-sm text-muted-foreground max-w-md sm:text-right">
          参与主流开源框架核心模块演进与缺陷修复，贡献已合入上游主干分支。
        </p>
      </div>

      {DATA.contributions.map((item) => (
        <div
          key={item.repo}
          className="rounded-2xl border border-border bg-card/60 overflow-hidden transition-all duration-200 ease-out hover:border-foreground/25 hover:shadow-md"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left 5 cols: Compact identity, banner, stars & links */}
            <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-border p-5 flex flex-col gap-3 justify-between bg-muted/20">
              <div className="flex flex-col gap-3">
                <Link
                  href={item.prsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/banner block rounded-xl border border-border/80 bg-background/80 p-1.5 overflow-hidden transition-colors duration-200 hover:border-foreground/30"
                >
                  <img
                    src={item.image}
                    alt={`${item.projectName} ${item.role}`}
                    className="w-full h-28 object-contain rounded-lg transition-transform duration-300 ease-out group-hover/banner:scale-[1.02]"
                  />
                </Link>

                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-lg font-bold tracking-tight">
                        {item.projectName}
                      </h3>
                      <span className="inline-flex items-center gap-1 rounded-md border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[11px] font-mono font-semibold text-amber-700 dark:text-amber-400">
                        <Star className="size-3 fill-current" />
                        {item.stars}
                      </span>
                      <Badge
                        variant="secondary"
                        className="text-[11px] font-medium"
                      >
                        {item.role}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-2 text-xs font-mono text-muted-foreground">
                    <span>{item.repo}</span>
                    <span>{item.period}</span>
                  </div>
                </div>

                <div className="prose prose-xs max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert [&_p]:my-0 [&_code]:text-[11px]! [&_code]:py-0! [&_code]:px-1!">
                  <Markdown>{item.summary}</Markdown>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-border/60">
                <div className="flex flex-wrap gap-1">
                  {item.technologies.map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="text-[10px] px-2 py-0 h-5 bg-background/80"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center gap-1.5">
                  <Link
                    href={item.prsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg bg-primary text-primary-foreground px-3 py-1 text-xs font-medium hover:opacity-90 transition-opacity"
                  >
                    <Icons.github className="size-3" />
                    查看 PR
                  </Link>
                  <Link
                    href={item.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-border bg-background px-2.5 py-1 text-xs font-medium hover:bg-muted transition-colors"
                  >
                    仓库
                    <ArrowUpRight className="size-3" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Right 7 cols: Compact 2x2 grid of merged PRs without excess whitespace */}
            <div className="lg:col-span-7 p-5 flex flex-col gap-3 justify-center">
              <div className="flex items-center justify-between gap-2">
                <div className="text-sm font-semibold">
                  代表性合入 PR（Merged）
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-mono text-emerald-600 dark:text-emerald-400">
                  <GitMerge className="size-3.5" />
                  {item.prs.length} PRs Merged
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {item.prs.map((pr) => (
                  <Link
                    key={pr.number}
                    href={pr.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-xl border border-border bg-background/80 p-3.5 flex flex-col gap-1.5 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-foreground/30 hover:bg-background hover:shadow-sm"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/12 text-emerald-700 dark:text-emerald-400 px-1.5 py-0.5 text-[11px] font-mono font-semibold">
                          <GitMerge className="size-3" />
                          {pr.number}
                        </span>
                        <Badge
                          variant="outline"
                          className="text-[10px] font-mono px-1.5 py-0 h-5"
                        >
                          {pr.module}
                        </Badge>
                      </div>
                      <ArrowUpRight className="size-3.5 text-muted-foreground opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                    </div>
                    <div className="text-xs font-mono font-medium text-foreground leading-snug line-clamp-2">
                      {pr.title}
                    </div>
                    <p className="text-xs text-muted-foreground leading-snug">
                      {pr.summary}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
