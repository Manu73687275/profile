import { Globe, Github } from "lucide-react"

export function ProjectCard({ project }) {
  return (
    <div className="border border-border rounded-lg p-6 bg-card hover:shadow-md transition-shadow">
      {/* Title and Year */}
      <div className="mb-4">
        <h3 className="text-xl font-bold text-foreground mb-1">{project.title}</h3>
        <p className="text-sm text-muted-foreground">{project.year}</p>
      </div>

      {/* Description */}
      <p className="text-sm text-muted-foreground mb-6 leading-relaxed">{project.description}</p>

      {/* Technologies */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="inline-block bg-gray-200 text-secondary-foreground px-3 py-1 rounded-full text-xs font-medium"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        {/* <a
          href={project.links.website}
          className="inline-flex items-center gap-2 bg-foreground text-background px-4 py-2 rounded-md text-sm font-medium hover:opacity-90 transition-opacity"
        >
          <Globe size={16} />
          Website
        </a> */}
        {/* <a
          href={project.links.source}
          className="inline-flex items-center gap-2 bg-black text-white px-4 py-2 rounded-md text-sm font-medium hover:opacity-90 transition-opacity"
        >
          <Github size={16} />
          Source
        </a> */}
      </div>
    </div>
  )
}
