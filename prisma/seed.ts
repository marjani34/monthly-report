import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Create developers
  const developer1 = await prisma.developer.upsert({
    where: { email: 'ali.ahmadi@company.com' },
    update: {},
    create: {
      name: 'علی احمدی',
      email: 'ali.ahmadi@company.com',
      position: 'توسعه‌دهنده فرانت‌اند',
      department: 'فناوری',
      joinDate: '۱۴۰۲/۰۱/۱۵'
    },
  })

  const developer2 = await prisma.developer.upsert({
    where: { email: 'maryam.rezaei@company.com' },
    update: {},
    create: {
      name: 'مریم رضایی',
      email: 'maryam.rezaei@company.com',
      position: 'توسعه‌دهنده بک‌اند',
      department: 'فناوری',
      joinDate: '۱۴۰۲/۰۳/۲۰'
    },
  })

  const developer3 = await prisma.developer.upsert({
    where: { email: 'mohammad.hosseini@company.com' },
    update: {},
    create: {
      name: 'محمد حسینی',
      email: 'mohammad.hosseini@company.com',
      position: 'مدیر پروژه',
      department: 'مدیریت',
      joinDate: '۱۴۰۲/۰۵/۰۱'
    },
  })

  const developer4 = await prisma.developer.upsert({
    where: { email: 'fateme.karimi@company.com' },
    update: {},
    create: {
      name: 'فاطمه کریمی',
      email: 'fateme.karimi@company.com',
      position: 'طراح UI/UX',
      department: 'طراحی',
      joinDate: '۱۴۰۲/۰۷/۱۰'
    },
  })

  // Create projects
  await prisma.project.upsert({
    where: { id: 'project-1' },
    update: {},
    create: {
      id: 'project-1',
      name: 'سیستم مدیریت فروش',
      description: 'توسعه سیستم جامع مدیریت فروش و انبار',
      status: 'IN_PROGRESS',
      priority: 'HIGH',
      startDate: '۱۴۰۳/۰۱/۱۵',
      endDate: '۱۴۰۳/۰۶/۱۵',
      budget: '۱۵,۰۰۰,۰۰۰ تومان',
      teamLead: 'علی احمدی'
    },
  })

  await prisma.project.upsert({
    where: { id: 'project-2' },
    update: {},
    create: {
      id: 'project-2',
      name: 'اپلیکیشن موبایل',
      description: 'توسعه اپلیکیشن موبایل برای iOS و Android',
      status: 'PLANNED',
      priority: 'MEDIUM',
      startDate: '۱۴۰۳/۰۴/۰۱',
      endDate: '۱۴۰۳/۰۸/۰۱',
      budget: '۲۵,۰۰۰,۰۰۰ تومان',
      teamLead: 'مریم رضایی'
    },
  })

  await prisma.project.upsert({
    where: { id: 'project-3' },
    update: {},
    create: {
      id: 'project-3',
      name: 'وب‌سایت شرکتی',
      description: 'طراحی و توسعه وب‌سایت رسمی شرکت',
      status: 'COMPLETED',
      priority: 'LOW',
      startDate: '۱۴۰۳/۰۲/۰۱',
      endDate: '۱۴۰۳/۰۳/۱۵',
      budget: '۸,۰۰۰,۰۰۰ تومان',
      teamLead: 'فاطمه کریمی'
    },
  })

  await prisma.project.upsert({
    where: { id: 'project-4' },
    update: {},
    create: {
      id: 'project-4',
      name: 'سامانه پشتیبانی مشتریان',
      description: 'سیستم جامع پشتیبانی و تیکتینگ مشتریان',
      status: 'IN_PROGRESS',
      priority: 'URGENT',
      startDate: '۱۴۰۳/۰۳/۱۰',
      endDate: '۱۴۰۳/۰۹/۱۰',
      budget: '۱۲,۰۰۰,۰۰۰ تومان',
      teamLead: 'محمد حسینی'
    },
  })

  await prisma.project.upsert({
    where: { id: 'project-5' },
    update: {},
    create: {
      id: 'project-5',
      name: 'پروژه جدید',
      description: 'پروژه جدید در مرحله برنامه‌ریزی',
      status: 'PLANNED',
      priority: 'MEDIUM',
      startDate: '۱۴۰۳/۰۴/۰۵',
      endDate: '۱۴۰۳/۱۰/۰۵',
      budget: '۵,۰۰۰,۰۰۰ تومان',
      teamLead: 'علی احمدی'
    },
  })

  console.log('Database seeded successfully!')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
