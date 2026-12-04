import { useState } from 'react'
import { Link } from 'react-router-dom'
import Card from '../ui/Card'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import { ArrowRight, Sparkles } from 'lucide-react'

export default function ProjectCard({ project }) {
  const [imageLoaded, setImageLoaded] = useState(false)

  if (!project) return null

  const { slug, name, type, summary, cover, stack, featured } = project

  const typeLabels = {
    fullstack: 'Fullstack',
    frontend: 'Frontend',
    backend: 'Backend',
  }

  // Combine stack items to display up to 3 badges
  const stackList = [
    ...(stack?.frontend || []),
    ...(stack?.backend || []),
    ...(stack?.database || []),
  ].slice(0, 3)

  return (
    <Card hoverEffect className="p-5 flex flex-col justify-between h-full group">
      <div>
        {/* Project Thumbnail Image with fixed aspect ratio */}
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden border-2 border-[#111111] mb-4 bg-[#E5E9D8]">
          {!imageLoaded && (
            <div className="absolute inset-0 bg-[#E5E9D8] animate-pulse"></div>
          )}
          <img
            src={cover}
            alt={`Tangkapan layar ${name}`}
            loading="lazy"
            onLoad={() => setImageLoaded(true)}
            className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Featured Tag */}
          {featured && (
            <div className="absolute top-3 right-3 bg-[#C8F135] text-[#111111] border-2 border-[#111111] px-2.5 py-0.5 rounded-full text-xs font-bold flex items-center gap-1 shadow-[2px_2px_0_#111111]">
              <Sparkles className="w-3 h-3" />
              <span>Unggulan</span>
            </div>
          )}
        </div>

        {/* Category & Tags */}
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <Badge variant="lime" size="xs">
            {typeLabels[type] || type}
          </Badge>
          {stackList.map((tech, idx) => (
            <Badge key={idx} variant="muted" size="xs">
              {tech}
            </Badge>
          ))}
        </div>

        {/* Project Title */}
        <h3 className="font-extrabold text-xl text-[#111111] tracking-tight mb-2 group-hover:text-[#111111]">
          <Link to={`/projects/${slug}`} className="hover:underline">
            {name}
          </Link>
        </h3>

        {/* Summary (1 sentence) */}
        <p className="text-xs sm:text-sm text-[#5B6155] leading-relaxed mb-4 line-clamp-2">
          {summary}
        </p>
      </div>

      {/* Action Button */}
      <div className="pt-2">
        <Button
          to={`/projects/${slug}`}
          variant="secondary"
          size="sm"
          className="w-full justify-between group/btn"
        >
          <span>Lihat Detail</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
        </Button>
      </div>
    </Card>
  )
}
