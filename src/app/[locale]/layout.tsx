import { NextIntlClientProvider } from "next-intl"
import { getMessages } from "next-intl/server"
import { notFound } from "next/navigation"
import { routing } from "@/i18n/routing"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import SeekerBottomNav from "@/components/layout/SeekerBottomNav"
import AndroidInstallBanner from "@/components/layout/AndroidInstallBanner"
import { getServerSession } from "@/lib/firebase/session"
import { prisma } from "@/lib/db"

type Props = {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

type InitialAuth = { name: string; role: "SEEKER" | "EMPLOYER" | "ADMIN"; isAdmin: boolean; initial: string; photoUrl?: string | null }

async function getInitialAuth(uid: string): Promise<InitialAuth | null> {
  const dbUser = await prisma.user.findUnique({ where: { id: uid }, select: { role: true, isAdmin: true } })
  if (!dbUser) return null

  if (dbUser.role === "SEEKER") {
    const profile = await prisma.seekerProfile.findUnique({ where: { userId: uid }, select: { name: true, photoUrl: true } })
    const raw = profile?.name
    const name = (!raw || /^\+?\d+$/.test(raw)) ? "Member" : raw
    return { name, role: "SEEKER", isAdmin: dbUser.isAdmin, initial: name[0].toUpperCase(), photoUrl: profile?.photoUrl }
  }
  if (dbUser.role === "EMPLOYER") {
    const profile = await prisma.employerProfile.findUnique({ where: { userId: uid }, select: { companyName: true, contactPerson: true, logoUrl: true } })
    const name = profile?.contactPerson ?? profile?.companyName ?? "Employer"
    return { name, role: "EMPLOYER", isAdmin: dbUser.isAdmin, initial: name[0].toUpperCase(), photoUrl: profile?.logoUrl }
  }
  return { name: "Admin", role: "ADMIN", isAdmin: true, initial: "A", photoUrl: null }
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params

  if (!routing.locales.includes(locale as any)) {
    notFound()
  }

  const [messages, session] = await Promise.all([getMessages(), getServerSession()])
  const initialAuth = session ? await getInitialAuth(session.uid) : null

  const showAppBanner = !initialAuth || initialAuth.role === "SEEKER"

  return (
    <NextIntlClientProvider messages={messages}>
      <Header initialAuth={initialAuth} />
      <main className="flex-1">{children}</main>
      <Footer userRole={initialAuth?.role ?? null} />
      <SeekerBottomNav />
      {showAppBanner && <AndroidInstallBanner />}
    </NextIntlClientProvider>
  )
}
