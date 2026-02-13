'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { HiHome, HiCube, HiPhotograph, HiUser } from 'react-icons/hi' // 👈 تغيير HiPhoto إلى HiPhotograph

export default function BottomNav() {
  const pathname = usePathname()
  
  const items = [
    { href: '/', icon: HiHome, label: 'الرئيسية' },
    { href: '/services', icon: HiCube, label: 'الخدمات' },
    { href: '/portfolio', icon: HiPhotograph, label: 'الأعمال' }, // 👈 هنا
    { href: '/about', icon: HiUser, label: 'عن سوق' },
  ]
  
  if (pathname === '/contact') return null
  
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-gray-200 md:hidden z-50 shadow-lg">
      <div className="flex justify-around items-center h-16">
        {items.map(item => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center w-full h-full transition-colors ${
                isActive 
                  ? 'text-primary-600' 
                  : 'text-gray-600 hover:text-primary-500'
              }`}
            >
              <item.icon className={`text-xl ${isActive ? 'scale-110' : ''}`} />
              <span className={`text-xs mt-1 ${isActive ? 'font-bold' : ''}`}>
                {item.label}
              </span>
              {isActive && (
                <span className="absolute bottom-1 w-1 h-1 bg-primary-600 rounded-full" />
              )}
            </Link>
          )
        })}
      </div>
    </div>
  )
}