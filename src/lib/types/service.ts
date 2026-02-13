export interface Service {
  id: string
  slug: string
  title: string
  shortDescription: string
  fullDescription?: string
  category: string
  subcategory?: string
  price?: {              // 👈 اجعلها اختيارية
    starting: number
    currency?: string
    packages?: {
      name: string
      price: number
      features: string[]
    }[]
  }
  images?: {
    main: string
    gallery?: string[]
  }
  featured?: boolean
  orderCount?: number
  // ... باقي الحقول
}