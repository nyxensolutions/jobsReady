import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { sendEmployerVerificationNudgeEmail } from "@/lib/email"
import { sendEmployerVerifyNudgeWhatsApp } from "@/lib/whatsapp"

/**
 * Weekly nudge for employers who registered but never uploaded verification
 * documents. Called by .github/workflows/cron.yml on "30 4 * * 3" — Wednesday
 * 10:00 IST.
 *
 * Targets PENDING employers whose accounts are 2–30 days old with no docUrls.
 * Older than 30 days likely abandoned; newer than 2 days should be given time.
 * No per-employer send log — the schedule is the deduplication, so triggering
 * this route twice in one week sends two nudges.
 */
export const maxDuration = 60

export async function GET(req: NextRequest) {
  const secret = req.headers.get("x-cron-secret") ?? req.nextUrl.searchParams.get("secret")
  if (!process.env.CRON_SECRET || secret !== process.env.CRON_SECRET) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const now = new Date()
  const minAge = new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000)   // 2 days ago
  const maxAge = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)  // 30 days ago

  const rawPending = await prisma.employerProfile.findMany({
    where: {
      status: "PENDING",
      createdAt: { lte: minAge, gte: maxAge },
    },
    include: { user: { select: { email: true, phone: true } } },
  })
  // docUrls: { equals: [] } doesn't reliably match empty Postgres arrays in Prisma
  const pending = rawPending.filter(emp => emp.docUrls.length === 0)

  let nudged = 0

  await Promise.allSettled(
    pending.map(async emp => {
      const phone = emp.contactPhone ?? emp.user.phone
      const email = emp.user.email
      if (!email && !phone) return

      const days = Math.floor((now.getTime() - emp.createdAt.getTime()) / 86400000)
      const name = emp.contactPerson ?? emp.companyName

      await Promise.allSettled([
        email
          ? sendEmployerVerificationNudgeEmail({
              email,
              companyName: emp.companyName,
              contactPerson: emp.contactPerson,
              daysSinceRegistration: days,
            })
          : Promise.resolve(),
        phone
          ? sendEmployerVerifyNudgeWhatsApp(phone, name, emp.companyName)
          : Promise.resolve(),
      ])

      nudged++
    })
  )

  console.log(`[cron/employer-verify-nudge] Nudged ${nudged} unverified employer(s)`)
  return NextResponse.json({ nudged })
}
