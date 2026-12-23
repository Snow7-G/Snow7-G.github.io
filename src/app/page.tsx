/* eslint-disable @next/next/no-img-element */
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import Link from "next/link";
import Markdown from "react-markdown";
import ContactSection from "@/components/section/contact-section";
import ContributionsSection from "@/components/section/contributions-section";
import ProductionProjectSection from "@/components/section/production-project-section";
import ProjectsSection from "@/components/section/projects-section";
import WorkSection from "@/components/section/work-section";
import { Icons } from "@/components/icons";
import { ArrowUpRight, Bot, Mail, MapPin } from "lucide-react";

const BLUR_FADE_DELAY = 0.04;

export default function Page() {
  return (
    <main className="min-h-dvh flex flex-col gap-12 relative">
      {/* Desktop Widescreen Hero */}
      <section id="hero">
        <div className="rounded-2xl border border-border bg-card/60 backdrop-blur-sm p-6 sm:p-8 lg:p-10 transition-all duration-200 ease-out hover:border-foreground/20 hover:shadow-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 flex flex-col gap-4 order-2 lg:order-1">
              <BlurFade delay={BLUR_FADE_DELAY}>
                <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-3 py-1 text-xs text-muted-foreground w-fit">
                  <span className="size-2 rounded-full bg-emerald-500" />
                  <span>天津工业大学 · LangChain4j agentic 核心贡献者 · AI Agent 工具链</span>
                </div>
              </BlurFade>
              <BlurFadeText
                delay={BLUR_FADE_DELAY * 1.5}
                className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
                yOffset={8}
                text={`Hi，我是 ${DATA.name}`}
              />
              <BlurFadeText
                className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-2xl whitespace-pre-line"
                delay={BLUR_FADE_DELAY * 2}
                text={DATA.description}
              />
              <BlurFade delay={BLUR_FADE_DELAY * 2.5}>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href={DATA.contact.social.GitHub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-primary text-primary-foreground px-4 py-2 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90 hover:shadow-sm"
                  >
                    <Icons.github className="size-4" />
                    GitHub (@Snow7-G)
                  </Link>
                  <Link
                    href={`mailto:${DATA.contact.email}`}
                    className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-2 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground/30 hover:bg-muted hover:shadow-xs"
                  >
                    <Mail className="size-4" />
                    {DATA.contact.email}
                  </Link>
                  <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground px-2">
                    <MapPin className="size-3.5" />
                    {DATA.location}
                  </span>
                </div>
              </BlurFade>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end order-1 lg:order-2">
              <BlurFade delay={BLUR_FADE_DELAY}>
                <div className="group/profile flex items-center gap-5 lg:flex-col lg:items-center lg:gap-4 lg:rounded-2xl lg:border lg:border-border/80 lg:bg-background/70 lg:px-8 lg:py-6 transition-all duration-200 ease-out lg:hover:-translate-y-0.5 lg:hover:border-foreground/25 lg:hover:shadow-sm">
                  <Avatar className="size-24 sm:size-28 lg:size-32 border rounded-full shadow-lg ring-4 ring-muted transition-transform duration-300 ease-out group-hover/profile:scale-[1.04]">
                    <AvatarImage alt={DATA.name} src={DATA.avatarUrl} />
                    <AvatarFallback>{DATA.initials}</AvatarFallback>
                  </Avatar>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                    <div>
                      <div className="text-lg font-bold tabular-nums">
                        {DATA.projects.length}
                      </div>
                      <div className="text-[11px] text-muted-foreground">
                        开源项目
                      </div>
                    </div>
                    <div>
                      <div className="text-lg font-bold tabular-nums">
                        {DATA.contributions[0]?.prs.length ?? 0}
                      </div>
                      <div className="text-[11px] text-muted-foreground">
                        上游 PR
                      </div>
                    </div>
                    <div>
                      <div className="text-lg font-bold tabular-nums">
                        {DATA.work.length}
                      </div>
                      <div className="text-[11px] text-muted-foreground">
                        实习经历
                      </div>
                    </div>
                    <div>
                      <div className="text-lg font-bold tabular-nums">1</div>
                      <div className="text-[11px] text-muted-foreground">
                        落地项目
                      </div>
                    </div>
                  </div>
                </div>
              </BlurFade>
            </div>
          </div>
        </div>
      </section>

      {/* About + Skills Side-by-Side (Desktop 12-col split) */}
      <section id="about">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <BlurFade delay={BLUR_FADE_DELAY * 3} className="lg:col-span-7 h-full">
            <div className="h-full rounded-2xl border border-border bg-card/50 p-6 flex flex-col gap-3 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-foreground/25 hover:bg-card/80 hover:shadow-md">
              <h2 className="text-lg font-bold tracking-tight">关于我</h2>
              <div className="prose prose-sm max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
                <Markdown>{DATA.summary}</Markdown>
              </div>
            </div>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 4} className="lg:col-span-5 h-full">
            <div
              id="skills"
              className="h-full rounded-2xl border border-border bg-card/50 p-6 flex flex-col gap-4 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-foreground/25 hover:bg-card/80 hover:shadow-md"
            >
              <h2 className="text-lg font-bold tracking-tight">技术栈</h2>
              <div className="flex flex-wrap gap-2">
                {DATA.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="border bg-background border-border ring-1 ring-border/20 rounded-xl h-9 w-fit px-3.5 flex items-center gap-2 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-foreground/30 hover:bg-muted/70 hover:shadow-xs cursor-default"
                  >
                    {skill.icon && (
                      <skill.icon className="size-4 rounded overflow-hidden object-contain" />
                    )}
                    <span className="text-foreground text-sm font-medium">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
              <div className="border-t border-border/70 pt-3.5 flex flex-col gap-3">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground tracking-wide">
                  <Bot className="size-3.5" />
                  <span>常用 Agent</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {DATA.agents.map((agent) => (
                    <Tooltip key={agent.name}>
                      <TooltipTrigger asChild>
                        <Link
                          href={agent.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group border bg-background hover:bg-muted/70 border-border hover:border-foreground/30 ring-1 ring-border/20 rounded-xl h-9 w-fit px-3 flex items-center gap-2 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xs cursor-pointer"
                        >
                          <agent.icon className="size-4 rounded overflow-hidden shrink-0" />
                          <span className="text-foreground text-xs font-mono font-medium">
                            {agent.name}
                          </span>
                          <ArrowUpRight
                            className="size-3 text-muted-foreground/60 group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                            aria-hidden
                          />
                        </Link>
                      </TooltipTrigger>
                      <TooltipContent side="top" sideOffset={6} className="text-xs">
                        {agent.tagline}
                      </TooltipContent>
                    </Tooltip>
                  ))}
                </div>
              </div>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* Internship Experience (2-column desktop grid: 第四范式 & jolaris) */}
      <section id="work">
        <div className="flex min-h-0 flex-col gap-y-5">
          <BlurFade delay={BLUR_FADE_DELAY * 5}>
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold tracking-tight">实习经历</h2>
                <p className="text-sm text-muted-foreground mt-1">
                  覆盖企业级 AI Agent 集群落地与工程实践。
                </p>
              </div>
            </div>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 6}>
            <WorkSection />
          </BlurFade>
        </div>
      </section>

      {/* Open Source Contributions (Dedicated widescreen section: LangChain4j agentic) */}
      <section id="contributions">
        <BlurFade delay={BLUR_FADE_DELAY * 6.5}>
          <ContributionsSection />
        </BlurFade>
      </section>

      {/* Open Source Projects (2 + 3 widescreen bento grid) */}
      <section id="projects">
        <BlurFade delay={BLUR_FADE_DELAY * 7}>
          <ProjectsSection />
        </BlurFade>
      </section>

      {/* Production Project Slot (Full-width horizontal 2-column showcase card) */}
      <section id="production">
        <BlurFade delay={BLUR_FADE_DELAY * 9}>
          <ProductionProjectSection />
        </BlurFade>
      </section>

      {/* Education + Contact Side-by-Side for balanced desktop footer */}
      <section id="contact">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <BlurFade
            delay={BLUR_FADE_DELAY * 10}
            className="lg:col-span-5 h-full"
          >
            <div
              id="education"
              className="h-full rounded-2xl border border-border bg-card/50 p-6 flex flex-col justify-between gap-5 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-foreground/25 hover:bg-card/80 hover:shadow-md"
            >
              <div className="flex flex-col gap-4">
                <h2 className="text-lg font-bold tracking-tight">教育背景</h2>
                {DATA.education.map((education) => (
                  <Link
                    key={education.school}
                    href={education.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-x-3.5 justify-between group"
                  >
                    <div className="flex items-start gap-x-3.5 flex-1 min-w-0">
                      <div className="size-10 border rounded-full shadow-xs ring-2 ring-border bg-muted flex items-center justify-center text-xs font-semibold text-muted-foreground flex-none mt-0.5">
                        TGU
                      </div>
                      <div className="flex-1 min-w-0 flex flex-col gap-1">
                        <div className="font-semibold leading-snug flex items-center gap-1.5">
                          <span>{education.school}</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 text-muted-foreground opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
                            aria-hidden
                          />
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {education.englishName}
                        </div>
                        <div className="font-sans text-xs text-muted-foreground leading-relaxed pt-0.5">
                          {education.degree}
                        </div>
                      </div>
                    </div>
                    <div className="text-xs tabular-nums text-muted-foreground text-right flex-none">
                      {education.start} · {education.end}
                    </div>
                  </Link>
                ))}
              </div>
              <div className="text-xs text-muted-foreground border-t border-border/70 pt-3">
                聚焦 AI Agent 记忆架构、软资产 RSI 与开源工具链实践。
              </div>
            </div>
          </BlurFade>
          <BlurFade
            delay={BLUR_FADE_DELAY * 11}
            className="lg:col-span-7 h-full"
          >
            <ContactSection />
          </BlurFade>
        </div>
      </section>
    </main>
  );
}
