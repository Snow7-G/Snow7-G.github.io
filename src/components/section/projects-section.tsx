import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";
import { DATA } from "@/data/resume";

const BLUR_FADE_DELAY = 0.04;

export default function ProjectsSection() {
  const featuredProjects = DATA.projects.filter((p) => p.featured);
  const secondaryProjects = DATA.projects.filter((p) => !p.featured);

  return (
    <div className="flex min-h-0 flex-col gap-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <div className="inline-flex items-center rounded-lg border bg-primary px-3 py-0.5 mb-2">
            <span className="text-background text-xs font-medium">
              开源项目
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            精选 GitHub 作品
          </h2>
        </div>
        <p className="text-sm text-muted-foreground max-w-md sm:text-right">
          围绕本地 Agent 记忆与知识图谱、Skill 仿真生态、开发者插件与论文评测复现构建。
        </p>
      </div>

      {/* Featured Row: 2 wide flagship cards (Qi + wb-credits) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 auto-rows-fr">
        {featuredProjects.map((project, id) => (
          <BlurFade
            key={project.title}
            delay={BLUR_FADE_DELAY * 8 + id * 0.05}
            className="h-full"
          >
            <ProjectCard
              href={project.href}
              title={project.title}
              description={project.description}
              dates={project.dates}
              tags={project.technologies}
              image={project.image}
              video={project.video}
              links={project.links}
              featured
              mediaFit={project.mediaFit}
            />
          </BlurFade>
        ))}
      </div>

      {/* Secondary Row: 3 balanced cards (SkillSeam + 4Qi-skill + pressure-paper-outcomes) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-fr">
        {secondaryProjects.map((project, id) => (
          <BlurFade
            key={project.title}
            delay={BLUR_FADE_DELAY * 9 + id * 0.05}
            className="h-full"
          >
            <ProjectCard
              href={project.href}
              title={project.title}
              description={project.description}
              dates={project.dates}
              tags={project.technologies}
              image={project.image}
              video={project.video}
              links={project.links}
              mediaFit={project.mediaFit}
            />
          </BlurFade>
        ))}
      </div>
    </div>
  );
}
