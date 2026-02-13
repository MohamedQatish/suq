import { Service } from '../types/service'
import fs from 'fs'
import path from 'path'
import 'server-only'

export async function getAllServices(): Promise<Service[]> {
  const servicesDirectory = path.join(process.cwd(), 'src/lib/data/services')
  
  if (!fs.existsSync(servicesDirectory)) {
    return []
  }
  
  const filenames = fs.readdirSync(servicesDirectory)
  
  const services = filenames
    .filter(file => file.endsWith('.json'))
    .map(file => {
      try {
        const filePath = path.join(servicesDirectory, file)
        let fileContents = fs.readFileSync(filePath, 'utf8')
        
        if (fileContents.charCodeAt(0) === 0xFEFF) {
          fileContents = fileContents.slice(1)
        }
        
        return JSON.parse(fileContents) as Service
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'خطأ غير معروف'
        console.error(`❌ ملف غير صالح: ${file}`, errorMessage)
        return null
      }
    })
    .filter((service): service is Service => service !== null)
  
  return services.sort((a, b) => (b.orderCount || 0) - (a.orderCount || 0))
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  const services = await getAllServices()
  return services.find(service => service.slug === slug) || null
}