import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create admin user
  const adminExists = await prisma.user.findUnique({ where: { email: 'admin@platform.com' } })
  if (!adminExists) {
    const hashedPassword = await bcrypt.hash('admin123', 10)
    await prisma.user.create({
      data: {
        id: 'admin-001',
        email: 'admin@platform.com',
        password: hashedPassword,
        firstName: 'Platform',
        lastName: 'Admin',
        role: 'ADMIN',
        isEmailVerified: true,
      },
    })
    console.log('✅ Admin user created')
  }

  // Create finance manager user
  const financeExists = await prisma.user.findUnique({ where: { email: 'finance@platform.com' } })
  if (!financeExists) {
    const hashedPassword = await bcrypt.hash('finance123', 10)
    await prisma.user.create({
      data: {
        id: 'finance-001',
        email: 'finance@platform.com',
        password: hashedPassword,
        firstName: 'Finance',
        lastName: 'Manager',
        role: 'FINANCE_MANAGER',
        isEmailVerified: true,
      },
    })
    console.log('✅ Finance Manager user created')
  }

  // Create demo categories
  const category = await prisma.category.upsert({
    where: { slug: 'electronics' },
    update: {},
    create: {
      name: 'Electronics',
      slug: 'electronics',
      description: 'Electronic products and gadgets',
    },
  })
  console.log('✅ Category created:', category.name)

  // Create approved ad plan
  const adPlan = await prisma.adPlan.create({
    data: {
      id: 'plan-basic',
      name: 'Basic',
      monthlyPrice: 9900, // $99.00 in cents
      maxProducts: 10,
      placementTypes: ['homepage_carousel'],
      features: JSON.stringify({ priority: 1 }),
      isActive: true,
    },
  })
  console.log('✅ Ad plan created:', adPlan.name)

  const adPlanPro = await prisma.adPlan.create({
    data: {
      id: 'plan-pro',
      name: 'Pro',
      monthlyPrice: 49900, // $499.00 in cents
      maxProducts: 100,
      placementTypes: ['homepage_carousel', 'category_sponsored', 'search_sponsored'],
      features: JSON.stringify({ priority: 10 }),
      isActive: true,
    },
  })
  console.log('✅ Ad plan created:', adPlanPro.name)

  // Create approved user wallet address for admin
  await prisma.userWalletAddress.upsert({
    where: { userId: 'admin-001' },
    update: { approvalStatus: 'APPROVED', approvedBy: 'SYSTEM', isPrimary: true, network: 'Mainnet' },
    create: {
      userId: 'admin-001',
      blockchain: 'ETH',
      address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
      approvalStatus: 'APPROVED',
      approvedBy: 'SYSTEM',
      isPrimary: true,
      network: 'ERC20',
    },
  })
  console.log('✅ Admin wallet address approved')

  // Create ledger accounts for platform
  const customerDepositAccount = await prisma.ledgerAccount.upsert({
    where: { name: 'Customer Deposits', storeId: null },
    update: {},
    create: {
      id: 'account-customer-deposits',
      name: 'Customer Deposits',
      accountType: 'ASSET',
    },
  })
  console.log('✅ Ledger account created:', customerDepositAccount.name)

  const platformRevenueAccount = await prisma.ledgerAccount.upsert({
    where: { name: 'Platform Revenue', storeId: null },
    update: {},
    create: {
      id: 'account-platform-revenue',
      name: 'Platform Revenue',
      accountType: 'REVENUE',
    },
  })
  console.log('✅ Ledger account created:', platformRevenueAccount.name)

  await prisma.$disconnect()
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
