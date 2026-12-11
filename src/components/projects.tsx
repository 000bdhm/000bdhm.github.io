import { ArrowUpRight } from "lucide-react";
import { Halftone } from "@/components/halftone";
import { Badge } from "@/components/ui/badge";
import { projects } from "@/lib/site";

// Where each tile's dot mass sits — kept in the upper part so titles stay legible.
const art: { focus: [number, number]; radius: number }[] = [
  { focus: [0.5, 0.35], radius: 0.7 },
  { focus: [0.75, 0.25], radius: 0.55 },
  { focus: [0.25, 0.3], radius: 0.55 },
  { focus: [0.7, 0.4], radius: 0.55 },
];

export function Projects() {
  return (
    <ul className="no-scrollbar -mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4">
      {projects.map((project, i) => {
        const big = i === 0;
        return (
          <li
            key={project.title}
            className={`flex w-[min(80vw,340px)] shrink-0 snap-start md:w-auto ${
              big ? "md:col-span-2 lg:row-span-2" : ""
            }`}
          >
            <a
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className="group flex w-full flex-col rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
            >
              <div
                className={`relative isolate overflow-hidden rounded-3xl bg-card ring-1 ring-white/10 ${
                  big ? "aspect-square md:aspect-[16/10] lg:aspect-auto lg:flex-1" : "aspect-square md:aspect-[4/3]"
                }`}
              >
                {project.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    className="absolute inset-0 size-full object-cover"
                  />
                ) : (
                <Halftone
                  mode="hover"
                  seed={i + 1}
                  cell={big ? 13 : 10}
                  focus={art[i].focus}
                  radius={art[i].radius}
                />
                )}
                <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-card via-card/70 to-transparent" />
                <span className="absolute left-5 top-5 rounded-full bg-black/50 px-3 py-1 text-xs backdrop-blur">
                  {project.language}
                </span>
                <ArrowUpRight className="absolute right-5 top-5 size-5 text-foreground/60 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                <h3
                  className={`absolute inset-x-5 bottom-4 font-display font-extrabold leading-none tracking-[-0.035em] ${
                    big ? "text-5xl md:text-6xl xl:text-7xl" : "text-[2rem] xl:text-4xl"
                  }`}
                >
                  {project.title}
                </h3>
              </div>

              <p className="mt-4 text-sm font-medium">{project.role}</p>
              <p className="mt-1 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                {project.summary}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.stack.map((tool) => (
                  <Badge
                    key={tool}
                    variant="outline"
                    className="rounded-full border-border px-2.5 text-[11px] font-normal text-muted-foreground"
                  >
                    {tool}
                  </Badge>
                ))}
              </div>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
