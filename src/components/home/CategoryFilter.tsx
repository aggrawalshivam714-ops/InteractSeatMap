import React from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Theater, Music, Laugh, Mic2, Heart } from 'lucide-react'
import { EventCategory } from '@/types/show'

interface CategoryFilterProps {
  selectedCategory: EventCategory | 'All'
  onSelectCategory: (category: EventCategory | 'All') => void
  categoryCounts: Record<string, number>
}

interface CategoryOption {
  id: EventCategory | 'All'
  label: string
  icon: React.ComponentType<{ className?: string }>
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  selectedCategory,
  onSelectCategory,
  categoryCounts,
}) => {
  const categories: CategoryOption[] = [
    { id: 'All', label: 'All Productions', icon: Sparkles },
    { id: 'Drama', label: 'Drama', icon: Theater },
    { id: 'Musical', label: 'Musical', icon: Music },
    { id: 'Comedy', label: 'Comedy', icon: Laugh },
    { id: 'Concert', label: 'Concert', icon: Mic2 },
    { id: 'Ballet', label: 'Ballet & Opera', icon: Heart },
  ]

  return (
    <div className="w-full overflow-x-auto scrollbar-none py-1">
      <div className="flex items-center gap-2 min-w-max">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat.id
          const count = categoryCounts[cat.id] ?? 0
          const Icon = cat.icon

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className={`relative flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold tracking-wide transition-all duration-200 select-none cursor-pointer ${
                isSelected
                  ? 'text-neutral-950 font-bold'
                  : 'text-neutral-300 hover:text-white hover:bg-neutral-850/80 bg-neutral-900/50 border border-neutral-800/80'
              }`}
            >
              {isSelected && (
                <motion.div
                  layoutId="activeCategoryPill"
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 shadow-md shadow-amber-500/20"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}

              <span className="relative z-10 flex items-center gap-2">
                <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-neutral-950' : 'text-amber-400'}`} />
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono ${
                    isSelected
                      ? 'bg-neutral-950/20 text-neutral-950 font-bold'
                      : 'bg-neutral-800 text-neutral-400'
                  }`}
                >
                  {count}
                </span>
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
