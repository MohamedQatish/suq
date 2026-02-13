import { Metadata } from 'next'
import { getPortfolioItems } from '@/lib/utils/portfolio'
import PortfolioGrid from '@/components/sections/PortfolioGrid'

export const metadata: Metadata = {
  title: 'معرض الأعمال - سوق',
  description: 'نماذج من مشاريعنا السابقة في التصميم، الفيديو، البرمجة، والمحتوى',
}

export default async function PortfolioPage() {
  const items = await getPortfolioItems()

  return (
    <div className="bg-white">
      {/* الهيدر الخاص بالصفحة */}
      <section className="py-20 bg-gradient-to-br from-primary-50 via-white to-secondary-50">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              معرض أعمالنا
            </span>
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            نماذج من مشاريع سابقة نفذناها بكل حب وإتقان. 
            <br />كل عمل هنا يعكس شغفنا بالجودة والإبداع.
          </p>
        </div>
      </section>

      {/* شبكة المعرض */}
      <section className="py-16 container mx-auto px-4">
        {items.length > 0 ? (
          <PortfolioGrid items={items} />
        ) : (
          <p className="text-center text-gray-500 py-20">
            لا توجد أعمال في المعرض حالياً.
          </p>
        )}
      </section>
    </div>
  )
}