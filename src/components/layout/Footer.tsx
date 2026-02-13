export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4 text-center">
        <p>© {new Date().getFullYear()} سوق – جميع الحقوق محفوظة</p>
      </div>
    </footer>
  )
}