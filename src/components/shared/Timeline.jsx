import Badge from '../ui/Badge'
import Card from '../ui/Card'
import { Briefcase, FolderGit2 } from 'lucide-react'

export default function Timeline({ items = [], className = '' }) {
  if (!items.length) return null

  return (
    <div className={`relative pl-6 sm:pl-8 border-l-2 border-[#111111] space-y-8 ${className}`}>
      {items.map((item, index) => {
        const isMagang = item.kind === 'magang'

        return (
          <div key={index} className="relative group">
            {/* Timeline bullet marker */}
            <div className="absolute -left-[33px] sm:-left-[41px] top-1.5 w-6 h-6 rounded-full bg-[#C8F135] border-2 border-[#111111] flex items-center justify-center shadow-[1px_1px_0_#111111]">
              {isMagang ? (
                <Briefcase className="w-3 h-3 text-[#111111]" />
              ) : (
                <FolderGit2 className="w-3 h-3 text-[#111111]" />
              )}
            </div>

            <Card hoverEffect className="p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <Badge variant={isMagang ? 'lime' : 'white'} size="xs">
                  {isMagang ? 'Magang' : 'Pengalaman Proyek'}
                </Badge>
                <span className="text-xs font-semibold text-[#5B6155]">
                  {item.period}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-[#111111]">
                {item.title}
              </h3>

              <div className="text-xs sm:text-sm font-semibold text-[#5B6155] mb-3">
                {item.place}
              </div>

              {item.points && item.points.length > 0 && (
                <ul className="space-y-1.5 mt-2">
                  {item.points.map((point, pIndex) => (
                    <li
                      key={pIndex}
                      className="text-xs sm:text-sm text-[#111111] flex items-start gap-2"
                    >
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#111111] mt-2 shrink-0"></span>
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              )}
            </Card>
          </div>
        )
      })}
    </div>
  )
}
