import { PrismaClient } from '@prisma/client'
import * as XLSX from 'xlsx'
import path from 'path'

const prisma = new PrismaClient()

interface ProjectData {
  name: string
  developers: string[]
}

async function main() {
  try {
    console.log('🗑️  Clearing existing database...')
    
    // Clear existing data
    await prisma.project.deleteMany({})
    await prisma.developer.deleteMany({})
    
    console.log('✅ Database cleared successfully!')

    // Read Excel file
    console.log('📖 Reading Excel file...')
    const excelPath = path.join(process.cwd(), 'public', 'دولوپر و پروژه.xlsx')
    
    const workbook = XLSX.readFile(excelPath)
    const sheetName = workbook.SheetNames[0] // Get first sheet
    const worksheet = workbook.Sheets[sheetName]
    
    // Convert to JSON
    const data = XLSX.utils.sheet_to_json(worksheet, { header: 1 }) as any[][]
    
    console.log('📊 Processing Excel data...')
    
    const projects: ProjectData[] = []
    const allDevelopers = new Set<string>()
    
    // Process each row (skip header row)
    for (let i = 1; i < data.length; i++) {
      const row = data[i]
      
      // Column A: Project name
      const projectName = row[0]?.toString().trim()
      
      if (!projectName || projectName === '') continue
      
      // Columns E, F, G, H, I: Developer names
      const developers: string[] = []
      for (let col = 4; col <= 8; col++) { // E=4, F=5, G=6, H=7, I=8
        const devName = row[col]?.toString().trim()
        if (devName && devName !== '') {
          developers.push(devName)
          allDevelopers.add(devName)
        }
      }
      
      if (developers.length > 0) {
        projects.push({
          name: projectName,
          developers
        })
      }
    }
    
    console.log(`📋 Found ${projects.length} projects`)
    console.log(`👥 Found ${allDevelopers.size} unique developers`)
    
    // Create developers first
    console.log('👥 Creating developers...')
    const developerMap = new Map<string, any>()
    
    for (const devName of allDevelopers) {
      const developer = await prisma.developer.create({
        data: {
          name: devName,
          email: `${devName.toLowerCase().replace(/\s+/g, '.')}@company.com`,
          position: 'توسعه‌دهنده',
          department: 'فناوری',
          joinDate: '۱۴۰۳/۰۱/۱۵'
        }
      })
      developerMap.set(devName, developer)
      console.log(`  ✅ Created developer: ${devName}`)
    }
    
    // Create projects
    console.log('📋 Creating projects...')
    
    for (const projectData of projects) {
      const randomStatus = ['PLANNED', 'IN_PROGRESS', 'COMPLETED'][Math.floor(Math.random() * 3)]
      const randomPriority = ['LOW', 'MEDIUM', 'HIGH'][Math.floor(Math.random() * 3)]
      
      const project = await prisma.project.create({
        data: {
          name: projectData.name,
          description: `پروژه ${projectData.name}`,
          status: randomStatus as any,
          priority: randomPriority as any,
          startDate: '۱۴۰۳/۰۱/۱۵',
          endDate: '۱۴۰۳/۰۶/۱۵',
          budget: `${Math.floor(Math.random() * 20000000) + 5000000} تومان`,
          teamLead: projectData.developers[0] || 'نامشخص'
        }
      })
      
      console.log(`  ✅ Created project: ${projectData.name} with ${projectData.developers.length} developers`)
    }
    
    console.log('🎉 Database import completed successfully!')
    console.log(`📊 Summary:`)
    console.log(`  - ${allDevelopers.size} developers created`)
    console.log(`  - ${projects.length} projects created`)
    
  } catch (error) {
    console.error('❌ Error importing data:', error)
    throw error
  } finally {
    await prisma.$disconnect()
  }
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
