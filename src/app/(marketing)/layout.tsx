import BottomNav from '@/components/layout/BottomNav'

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      {children}
      <BottomNav />  {/* 👈 أضف هذا السطر */}
    </>
  )
}