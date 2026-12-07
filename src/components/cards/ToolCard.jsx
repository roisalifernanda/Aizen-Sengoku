import Card from '../ui/Card'
import Badge from '../ui/Badge'
import {
  SiReact,
  SiJavascript,
  SiTypescript,
  SiTailwindcss,
  SiHtml5,
  SiNextdotjs,
  SiVuedotjs,
  SiPython,
  SiFlask,
  SiPostman,
  SiMongodb,
  SiMysql,
  SiGithub,
  SiVite,
} from 'react-icons/si'
import { Code2 } from 'lucide-react'

const iconMap = {
  SiReact,
  SiJavascript,
  SiTypescript,
  SiTailwindcss,
  SiHtml5,
  SiNextdotjs,
  SiVuedotjs,
  SiPython,
  SiFlask,
  SiPostman,
  SiMongodb,
  SiMysql,
  SiGithub,
  SiVite,
}

export default function ToolCard({ name, group, desc, icon }) {
  const IconComponent = iconMap[icon] || Code2

  const groupLabels = {
    frontend: 'Frontend',
    backend: 'Backend',
    database: 'Database',
    tools: 'Tools',
  }

  return (
    <Card hoverEffect className="p-5 flex flex-col justify-between h-full group">
      <div>
        <div className="flex items-center justify-between gap-3 mb-3">
          <div className="w-12 h-12 rounded-2xl bg-[#F5F7EE] border-2 border-[#111111] flex items-center justify-center text-[#111111] shadow-[2px_2px_0_#111111] group-hover:bg-[#C8F135] transition-colors">
            <IconComponent className="w-6 h-6" />
          </div>
          <Badge variant="muted" size="xs">
            {groupLabels[group] || group}
          </Badge>
        </div>

        <h3 className="font-bold text-lg text-[#111111] mb-1">
          {name}
        </h3>
        <p className="text-xs sm:text-sm text-[#5B6155] leading-relaxed">
          {desc}
        </p>
      </div>
    </Card>
  )
}
