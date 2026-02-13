'use client'

import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'

interface CategoryFilterProps {
  categories: { id: string; name: string }[]
  selected: string
}

export default function CategoryFilter({ categories, selected }: CategoryFilterProps) {
  const router = useRouter()

  const handleSelect = (categoryId: string) => {
    if (categoryId === 'all') {
      router.push('/services')
    } else {
      router.push(`/services?category=${categoryId}`)
    }
  }

  return (
    <div className="flex flex-wrap justify-center gap-3 mt-8">
      {categories.map(cat => (
        <motion.button
          key={cat.id}
          onClick={() => handleSelect(cat.id)}
          className={`px-6 py-3 rounded-full text-sm font-medium transition-all ${
            selected === cat.id
              ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-lg scale-105'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {cat.name}
        </motion.button>
      ))}
    </div>
  )
}