import { config } from "dotenv"
config({ path: ".env.local" })

import { PrismaClient } from "@prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"

const adapter = new PrismaPg({ connectionString: process.env.DIRECT_URL ?? process.env.DATABASE_URL! })
const prisma = new PrismaClient({ adapter })

async function main() {
  const now = new Date()
  const minAge = new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000)
  const maxAge = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)

  // 1. PENDING employers eligible for nudge
  const rawEligible = await prisma.employerProfile.findMany({
    where: {
      status: "PENDING",
      createdAt: { lte: minAge, gte: maxAge },
    },
    include: { user: { select: { email: true, phone: true } } },
    orderBy: { createdAt: "asc" },
  })
  const pending = rawEligible.filter(emp => emp.docUrls.length === 0)

  console.log(`\n=== PENDING employers eligible for nudge (2–30 days old, no docs) ===`)
  if (pending.length === 0) {
    console.log("  None found.")
  } else {
    for (const emp of pending) {
      const days = Math.floor((now.getTime() - emp.createdAt.getTime()) / 86400000)
      console.log(`  • ${emp.companyName} | ${days}d old | email: ${emp.user.email ?? "none"} | phone: ${emp.contactPhone ?? emp.user.phone ?? "none"}`)
    }
  }

  // 2. ALL PENDING employers (including very new or very old)
  const allPending = await prisma.employerProfile.findMany({
    where: { status: "PENDING" },
    include: { user: { select: { email: true, phone: true } } },
    orderBy: { createdAt: "asc" },
  })
  console.log(`\n=== ALL PENDING employers (${allPending.length} total) ===`)
  for (const emp of allPending) {
    const days = Math.floor((now.getTime() - emp.createdAt.getTime()) / 86400000)
    const hasDocs = emp.docUrls.length > 0
    console.log(`  • ${emp.companyName} | ${days}d old | docs: ${hasDocs ? emp.docUrls.length : "none"} | email: ${emp.user.email ?? "none"} | phone: ${emp.contactPhone ?? emp.user.phone ?? "none"}`)
  }

  // 3. Recent nudge emails sent (message_logs)
  const logs = await (prisma as any).messageLog.findMany({
    where: {
      template: { in: ["sendEmployerVerificationNudgeEmail", "employer_verify_nudge_v1"] },
    },
    orderBy: { createdAt: "desc" },
    take: 20,
  }).catch(() => null)

  console.log(`\n=== Recent nudge message logs ===`)
  if (!logs) {
    console.log("  messageLog table not found or no records.")
  } else if (logs.length === 0) {
    console.log("  No nudge messages sent yet.")
  } else {
    for (const log of logs) {
      console.log(`  • [${log.channel}] ${log.template} → ${log.recipient} | ok: ${log.ok} | ${log.createdAt?.toISOString?.() ?? ""}`)
    }
  }

  // 4. All recent employer emails (last 7 days)
  const recentEmails = await (prisma as any).messageLog.findMany({
    where: {
      channel: "EMAIL",
      createdAt: { gte: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000) },
    },
    orderBy: { createdAt: "desc" },
    take: 30,
  }).catch(() => null)

  console.log(`\n=== All emails sent in last 7 days ===`)
  if (!recentEmails) {
    console.log("  messageLog table not accessible.")
  } else if (recentEmails.length === 0) {
    console.log("  None.")
  } else {
    for (const log of recentEmails) {
      const status = log.ok ? "✅" : "❌"
      console.log(`  ${status} [${log.template}] → ${log.recipient} | ${log.createdAt?.toISOString?.()?.slice(0,16) ?? ""}`)
    }
  }
}

main().catch(console.error).finally(() => prisma.$disconnect())
