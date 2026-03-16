import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const leads = [
  {
    name: 'Arjun Sharma',
    email: 'arjun.sharma@techcorp.in',
    phone: '+91 98765 43210',
    company: 'TechCorp India',
    leadSource: 'WEBSITE',
    leadStatus: 'INTERESTED',
    leadOwner: 'Priya Mehta',
    notes: 'Interested in enterprise plan',
  },
  {
    name: 'Sarah Johnson',
    email: 'sarah.j@globalventures.com',
    phone: '+1 555 234 5678',
    company: 'Global Ventures',
    leadSource: 'REFERRAL',
    leadStatus: 'QUALIFIED',
    leadOwner: 'Rahul Verma',
    notes: 'Referred by existing client',
  },
  {
    name: 'Mohammed Al-Hassan',
    email: 'm.hassan@dubaibiz.ae',
    phone: '+971 50 123 4567',
    company: 'Dubai Business Solutions',
    leadSource: 'TRADE_SHOW',
    leadStatus: 'PROPOSAL',
    leadOwner: 'Priya Mehta',
    notes: 'Met at GITEX 2024',
  },
  {
    name: 'Ananya Krishnan',
    email: 'ananya@startupzen.io',
    phone: '+91 87654 32109',
    company: 'StartupZen',
    leadSource: 'SOCIAL_MEDIA',
    leadStatus: 'NEW',
    leadOwner: 'Kiran Patel',
    notes: 'Found us via LinkedIn ad',
  },
  {
    name: 'Carlos Rivera',
    email: 'c.rivera@latam-solutions.mx',
    phone: '+52 55 1234 5678',
    company: 'LatAm Solutions',
    leadSource: 'EMAIL_CAMPAIGN',
    leadStatus: 'CONTACTED',
    leadOwner: 'Rahul Verma',
    notes: 'Responded to Q4 campaign',
  },
  {
    name: 'Neha Gupta',
    email: 'neha.g@financeplus.in',
    phone: '+91 76543 21098',
    company: 'FinancePlus',
    leadSource: 'COLD_CALL',
    leadStatus: 'NOT_INTERESTED',
    leadOwner: 'Kiran Patel',
    notes: 'Budget constraints this quarter',
  },
  {
    name: 'James Wilson',
    email: 'j.wilson@techwave.uk',
    phone: '+44 20 7946 0958',
    company: 'TechWave UK',
    leadSource: 'REFERRAL',
    leadStatus: 'NEGOTIATION',
    leadOwner: 'Priya Mehta',
    notes: 'Negotiating contract terms',
  },
  {
    name: 'Divya Nair',
    email: 'divya.n@healthtech.in',
    phone: '+91 65432 10987',
    company: 'HealthTech Solutions',
    leadSource: 'WEBSITE',
    leadStatus: 'CLOSED_WON',
    leadOwner: 'Rahul Verma',
    notes: 'Signed annual contract',
  },
  {
    name: 'Hiroshi Tanaka',
    email: 'h.tanaka@jptech.co.jp',
    phone: '+81 3 1234 5678',
    company: 'JP Tech Corp',
    leadSource: 'TRADE_SHOW',
    leadStatus: 'QUALIFIED',
    leadOwner: 'Kiran Patel',
    notes: 'Met at Tokyo Tech Summit',
  },
  {
    name: 'Meera Pillai',
    email: 'meera.p@edulearn.in',
    phone: '+91 54321 09876',
    company: 'EduLearn Technologies',
    leadSource: 'SOCIAL_MEDIA',
    leadStatus: 'INTERESTED',
    leadOwner: 'Priya Mehta',
    notes: 'Following our content for months',
  },
  {
    name: 'Robert Chen',
    email: 'r.chen@sgfintech.sg',
    phone: '+65 9123 4567',
    company: 'SG FinTech',
    leadSource: 'EMAIL_CAMPAIGN',
    leadStatus: 'CLOSED_LOST',
    leadOwner: 'Rahul Verma',
    notes: 'Went with competitor',
  },
  {
    name: 'Sunita Rao',
    email: 'sunita.r@retailmax.in',
    phone: '+91 43210 98765',
    company: 'RetailMax',
    leadSource: 'COLD_CALL',
    leadStatus: 'NEW',
    leadOwner: 'Kiran Patel',
    notes: 'Initial outreach done',
  },
]

async function main() {
  console.log('Seeding database...')
  
  for (const lead of leads) {
    await prisma.lead.create({ data: lead })
  }
  
  console.log(`Created ${leads.length} leads`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
