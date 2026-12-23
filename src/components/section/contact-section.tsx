import Link from "next/link";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { DATA } from "@/data/resume";
import { Icons } from "@/components/icons";
import { Mail } from "lucide-react";

export default function ContactSection() {
  return (
    <div className="h-full border border-border rounded-2xl p-6 sm:p-8 relative overflow-hidden bg-card/50 flex flex-col justify-between gap-6 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-foreground/25 hover:bg-card/80 hover:shadow-md">
      <div className="absolute inset-0 top-0 left-0 right-0 h-2/3 rounded-2xl overflow-hidden pointer-events-none">
        <FlickeringGrid
          className="h-full w-full"
          squareSize={2}
          gridGap={2}
          style={{
            maskImage: "linear-gradient(to bottom, black, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
          }}
        />
      </div>
      <div className="relative flex flex-col gap-3">
        <div className="inline-flex items-center rounded-lg border bg-primary px-3 py-0.5 w-fit">
          <span className="text-background text-xs font-medium">联系我</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
          保持联系
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-xl">
          欢迎交流 AI Agent 系统设计、实习/全职机会或开源合作：直接发邮件至{" "}
          <Link
            href={`mailto:${DATA.contact.email}`}
            className="text-foreground font-medium underline underline-offset-4"
          >
            {DATA.contact.email}
          </Link>
          ，或在 GitHub 主页随时联系。
        </p>
      </div>
      <div className="relative flex flex-wrap gap-3">
        <Link
          href={`mailto:${DATA.contact.email}`}
          className="inline-flex items-center gap-2 rounded-xl bg-primary text-primary-foreground px-4 py-2 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90 hover:shadow-sm"
        >
          <Mail className="size-4" />
          发送邮件
        </Link>
        <Link
          href={DATA.contact.social.GitHub.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-2 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground/30 hover:bg-muted hover:shadow-xs"
        >
          <Icons.github className="size-4" />
          访问 GitHub
        </Link>
      </div>
    </div>
  );
}
