import fs from 'fs'
import path from 'path'

export interface PortfolioItem {
  id: number
  title: string
  service: string
  image: string
  client: string
  date: string
}

export async function getPortfolioItems(): Promise<PortfolioItem[]> {
  const filePath = path.join(process.cwd(), 'src/lib/data/portfolio.json')
  
  if (!fs.existsSync(filePath)) {
    return []
  }
  
  try {
    const fileContents = fs.readFileSync(filePath, 'utf8')
    const cleanContent = fileContents.charCodeAt(0) === 0xFEFF 
      ? fileContents.slice(1) 
      : fileContents
    return JSON.parse(cleanContent) as PortfolioItem[]
  } catch (error) {
    // ✅ معالجة آمنة لـ unknown error
    const errorMessage = error instanceof Error ? error.message : 'خطأ غير معروف'
    console.error('❌ خطأ في قراءة portfolio.json:', errorMessage)
    return []
  }
}