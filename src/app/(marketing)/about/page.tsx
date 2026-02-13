import { Metadata } from 'next'
import Image from 'next/image'
import { HiSparkles, HiUsers, HiHeart, HiCog } from 'react-icons/hi'

export const metadata: Metadata = {
  title: 'عن سوق - المنصة السورية للخدمات الرقمية',
  description: 'قصة سوق رؤيتنا ورسالتنا في تمكين المواهب السورية وتقديم خدمات رقمية عالمية المستوى',
}

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary-50 via-white to-secondary-50">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              عن سوق
            </span>
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            منصة سورية تجمع المبدعين والمطورين والمصممين لتقديم خدمات رقمية استثنائية 
            <br />بأسلوب عصري وسلس.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">قصتنا</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              انطلقت <span className="font-bold text-primary-600">سوق</span> من فكرة بسيطة: 
              لماذا لا يجد السوريون منصة واحدة تجمع كل الخدمات الرقمية بجودة عالمية وتجربة مستخدم مبهرة
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              كنا نرى أصحاب المشاريع الصغيرة يتنقلون بين عشرات الصفحات للبحث عن مصمم أو مبرمج 
              والمبدعين السوريين يعملون بمعزل عن بعضهم. فقررنا بناء جسر رقمي يجمع الطلب والعرض 
              في مكان واحد بتصميم يعكس احترافية الخدمات نفسها.
            </p>
            <p className="text-gray-700 leading-relaxed">
              اليوم سوق ليست مجرد دليل خدمات بل فضاء إبداعي متكامل. كل تفصيلة في منصتنا – 
              من البطاقات الزجاجية إلى الحركات السينمائية – صممت لتترك انطباعا بأن ما تطلبه 
              سينفذ بأعلى معايير الجودة.
            </p>
          </div>
          <div className="bg-gradient-to-br from-primary-100 to-secondary-100 p-8 rounded-3xl">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/80 backdrop-blur p-6 rounded-2xl text-center">
                <span className="text-4xl font-bold text-primary-600">٤٥+</span>
                <p className="text-gray-600 mt-2">خدمة احترافية</p>
              </div>
              <div className="bg-white/80 backdrop-blur p-6 rounded-2xl text-center">
                <span className="text-4xl font-bold text-primary-600">٢٠٠+</span>
                <p className="text-gray-600 mt-2">مشروع منجز</p>
              </div>
              <div className="bg-white/80 backdrop-blur p-6 rounded-2xl text-center">
                <span className="text-4xl font-bold text-primary-600">١٠٠٪</span>
                <p className="text-gray-600 mt-2">عملاء سعداء</p>
              </div>
              <div className="bg-white/80 backdrop-blur p-6 rounded-2xl text-center">
                <span className="text-4xl font-bold text-primary-600">٢٤/٧</span>
                <p className="text-gray-600 mt-2">دعم فوري</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">قيمنا التي نؤمن بها</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-4">
                <HiSparkles className="text-2xl text-primary-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">الجودة أولا</h3>
              <p className="text-gray-600">لا نقدم خدمة إلا بعد أن نتأكد أنها تليق بك وتفوق توقعاتك.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition">
              <div className="w-12 h-12 bg-secondary-100 rounded-xl flex items-center justify-center mb-4">
                <HiUsers className="text-2xl text-secondary-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">بساطة وسرعة</h3>
              <p className="text-gray-600">نختصر المسافات لا حسابات معقدة لا انتظار. واتساب واحد يفصل بينك وبين خدمتك.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-4">
                <HiHeart className="text-2xl text-primary-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">دعم المواهب السورية</h3>
              <p className="text-gray-600">نؤمن بأن المبدع السوري قادر على منافسة العالم ونسعى لتوفير منصة تبرز إبداعه.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition">
              <div className="w-12 h-12 bg-secondary-100 rounded-xl flex items-center justify-center mb-4">
                <HiCog className="text-2xl text-secondary-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">تطوير مستمر</h3>
              <p className="text-gray-600">نستمع لملاحظاتك ونطور منصتنا يوميا لنقدم لك الأفضل دائما.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-primary-50 to-primary-100 p-8 rounded-3xl">
            <h3 className="text-2xl font-bold mb-4 text-primary-800">رؤيتنا</h3>
            <p className="text-gray-800 text-lg leading-relaxed">
              أن نكون المنصة الرقمية الأولى في سورية والوطن العربي 
              حيث كل فرد أو شركة يمكنه بناء هويته الرقمية بسهولة وإبهار.
            </p>
          </div>
          <div className="bg-gradient-to-br from-secondary-50 to-secondary-100 p-8 rounded-3xl">
            <h3 className="text-2xl font-bold mb-4 text-secondary-800">رسالتنا</h3>
            <p className="text-gray-800 text-lg leading-relaxed">
              تمكين المواهب السورية من الوصول إلى عملاء جدد 
              وتقديم خدمات رقمية احترافية بأسعار عادلة وتجربة مستخدم استثنائية.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
