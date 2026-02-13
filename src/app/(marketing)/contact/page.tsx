import { Metadata } from 'next'
import { FaWhatsapp, FaTelegram, FaInstagram, FaFacebook } from 'react-icons/fa'
import { HiMail, HiLocationMarker } from 'react-icons/hi'
import ContactForm from '@/components/sections/ContactForm'

export const metadata: Metadata = {
  title: 'اتصل بنا - سوق',
  description: 'تواصل مع فريق سوق عبر واتساب، البريد الإلكتروني، أو وسائل التواصل الاجتماعي',
}

export default function ContactPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="py-20 bg-gradient-to-br from-primary-50 via-white to-secondary-50">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              اتصل بنا
            </span>
          </h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            نحن هنا للإجابة عن أسئلتك، استفساراتك، ومشاريعك. 
            تواصل بالطريقة التي تناسبك.
          </p>
        </div>
      </section>
      
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info Cards */}
          <div>
            <h2 className="text-2xl font-bold mb-8">معلومات التواصل</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4 bg-gray-50 p-6 rounded-2xl hover:shadow-lg transition">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <FaWhatsapp className="text-2xl text-green-600" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">واتساب</h3>
                  <p className="text-gray-600">+963 999 999 999</p>
                  <p className="text-sm text-gray-500">متاح يومياً ٩ صباحاً – ١١ مساءً</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 bg-gray-50 p-6 rounded-2xl hover:shadow-lg transition">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <HiMail className="text-2xl text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">البريد الإلكتروني</h3>
                  <p className="text-gray-600">hello@suq.sy</p>
                  <p className="text-sm text-gray-500">نرد خلال ٢٤ ساعة</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 bg-gray-50 p-6 rounded-2xl hover:shadow-lg transition">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <HiLocationMarker className="text-2xl text-purple-600" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">المقر الرئيسي</h3>
                  <p className="text-gray-600">دمشق – سورية (خدمة عن بُعد لكامل المحافظات)</p>
                </div>
              </div>
            </div>
            
            {/* Social Media */}
            <div className="mt-12">
              <h3 className="text-xl font-bold mb-4">تابعنا على</h3>
              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center hover:bg-blue-100 transition">
                  <FaFacebook className="text-xl text-blue-600" />
                </a>
                <a href="#" className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center hover:bg-pink-100 transition">
                  <FaInstagram className="text-xl text-pink-600" />
                </a>
                <a href="#" className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center hover:bg-blue-200 transition">
                  <FaTelegram className="text-xl text-blue-500" />
                </a>
              </div>
            </div>
          </div>
          
          {/* Contact Form Component */}
          <ContactForm />
        </div>
      </div>
      
      {/* FAQ Mini Section */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-8">أسئلة شائعة عن التواصل</h2>
          <div className="max-w-3xl mx-auto space-y-4">
            <div className="bg-white p-5 rounded-xl">
              <h3 className="font-bold mb-2">كم تستغرق الرد على استفساري؟</h3>
              <p className="text-gray-600">نرد على جميع رسائل واتساب خلال ساعة عمل كحد أقصى، غالباً خلال دقائق.</p>
            </div>
            <div className="bg-white p-5 rounded-xl">
              <h3 className="font-bold mb-2">هل يمكن التواصل عبر البريد الإلكتروني؟</h3>
              <p className="text-gray-600">نعم، لكن واتساب أسرع. البريد الإلكتروني مناسب للمستندات والمرفقات الكبيرة.</p>
            </div>
            <div className="bg-white p-5 rounded-xl">
              <h3 className="font-bold mb-2">هل تقدمون استشارات مجانية؟</h3>
              <p className="text-gray-600">نعم، يمكنك طرح استفسارك البسيط مجاناً عبر واتساب، وفريقنا يسعد بمساعدتك.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}