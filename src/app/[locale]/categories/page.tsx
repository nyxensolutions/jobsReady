import type { Metadata } from "next"
import { Link } from "@/i18n/navigation"
import * as LucideIcons from "lucide-react"
import type { LucideProps } from "lucide-react"
import { ChevronRight, Briefcase } from "lucide-react"
import { prisma } from "@/lib/db"
import { alternatesFor } from "@/lib/seo"

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return {
    title: "Browse Job Categories — Jobs24India",
    description: "Find jobs by category in India. Browse delivery, driver, sales, security, cook, construction, factory, retail, IT, restaurant, F&B and more.",
    alternates: alternatesFor(locale, "/categories"),
  }
}

// Extra display metadata not stored in DB
const CATEGORY_META: Record<string, { vacancies: string; color: string; desc: string }> = {
  delivery:           { vacancies: "23,00,000+", color: "bg-amber-50 text-amber-600 border-amber-100",     desc: "Delivery boys, courier executives, last-mile delivery" },
  driver:             { vacancies: "3,30,000+",  color: "bg-sky-50 text-sky-600 border-sky-100",           desc: "Cab drivers, truck drivers, company drivers, auto drivers" },
  sales:              { vacancies: "5,00,000+",  color: "bg-green-50 text-green-600 border-green-100",     desc: "Sales executives, field sales, telecallers, promoters" },
  security:           { vacancies: "70,000+",    color: "bg-red-50 text-red-600 border-red-100",           desc: "Security guards, bouncers, watchmen, CCTV operators" },
  housekeeping:       { vacancies: "1,50,000+",  color: "bg-purple-50 text-purple-600 border-purple-100", desc: "Housekeeping staff, cleaners, sweepers, facility workers" },
  cook:               { vacancies: "80,000+",    color: "bg-yellow-50 text-yellow-600 border-yellow-100", desc: "Cooks, chefs, kitchen helpers, food production workers" },
  construction:       { vacancies: "1,00,000+",  color: "bg-orange-50 text-orange-600 border-orange-100", desc: "Construction workers, masons, painters, plumbers, electricians" },
  factory:            { vacancies: "70,000+",    color: "bg-slate-50 text-slate-600 border-slate-100",    desc: "Factory workers, machine operators, assembly line workers" },
  retail:             { vacancies: "2,00,000+",  color: "bg-pink-50 text-pink-600 border-pink-100",       desc: "Cashiers, store helpers, retail sales associates" },
  fieldWork:          { vacancies: "1,20,000+",  color: "bg-teal-50 text-teal-600 border-teal-100",       desc: "Field executives, survey workers, data collection agents" },
  it:                 { vacancies: "10,000+",    color: "bg-indigo-50 text-indigo-600 border-indigo-100", desc: "Computer operators, data entry, BPO, tech support" },
  healthcare:         { vacancies: "20,000+",    color: "bg-rose-50 text-rose-600 border-rose-100",       desc: "Nurses, ward boys, medical helpers, pharmacy assistants" },
  warehouse:          { vacancies: "45,000+",    color: "bg-cyan-50 text-cyan-600 border-cyan-100",       desc: "Warehouse workers, pickers, packers, inventory staff" },
  beautician:         { vacancies: "15,000+",    color: "bg-fuchsia-50 text-fuchsia-600 border-fuchsia-100", desc: "Hair stylists, beauticians, spa attendants, makeup artists" },
  mechanic:           { vacancies: "30,000+",    color: "bg-lime-50 text-lime-700 border-lime-100",       desc: "AC technicians, mobile repair, appliance repair, plumbers" },
  painter:            { vacancies: "25,000+",    color: "bg-violet-50 text-violet-600 border-violet-100", desc: "House painters, industrial painters, waterproofing workers" },
  "media-creative":   { vacancies: "8,000+",     color: "bg-red-50 text-red-600 border-red-100",          desc: "Video editors, anchors, social media managers, content creators" },
  electrician:        { vacancies: "40,000+",    color: "bg-yellow-50 text-yellow-700 border-yellow-100", desc: "Electricians, wiremen, electrical maintenance staff" },
  plumber:            { vacancies: "18,000+",    color: "bg-blue-50 text-blue-600 border-blue-100",       desc: "Plumbers, pipe fitters, sanitation workers" },
  carpenter:          { vacancies: "15,000+",    color: "bg-amber-50 text-amber-700 border-amber-100",    desc: "Carpenters, furniture makers, woodworking experts" },
  tailor:             { vacancies: "12,000+",    color: "bg-pink-50 text-pink-700 border-pink-100",       desc: "Tailors, embroidery workers, garment industry staff" },
  telecaller:         { vacancies: "90,000+",    color: "bg-sky-50 text-sky-700 border-sky-100",          desc: "Telecallers, BPO agents, customer support executives" },
  "data-entry":       { vacancies: "35,000+",    color: "bg-green-50 text-green-700 border-green-100",    desc: "Data entry operators, back-office, form filling" },
  teaching:           { vacancies: "50,000+",    color: "bg-purple-50 text-purple-700 border-purple-100", desc: "School teachers, tutors, coaching staff, trainers" },
  accounting:         { vacancies: "28,000+",    color: "bg-emerald-50 text-emerald-600 border-emerald-100", desc: "Accountants, tally operators, finance executives" },
  hospitality:        { vacancies: "55,000+",    color: "bg-orange-50 text-orange-700 border-orange-100", desc: "Hotel staff, front desk, concierge, hospitality executives" },
  waiter:             { vacancies: "60,000+",    color: "bg-brown-50 text-amber-800 border-amber-200",    desc: "Waiters, stewards, food service staff" },
  cashier:            { vacancies: "22,000+",    color: "bg-lime-50 text-lime-700 border-lime-100",       desc: "Cashiers, billing staff, POS operators" },
  "shop-assistant":   { vacancies: "45,000+",    color: "bg-rose-50 text-rose-600 border-rose-100",       desc: "Shop assistants, store helpers, sales associates" },
  "office-admin":     { vacancies: "32,000+",    color: "bg-slate-50 text-slate-700 border-slate-100",    desc: "Office assistants, admin executives, back-office staff" },
  "social-media":     { vacancies: "9,000+",     color: "bg-sky-50 text-sky-600 border-sky-100",          desc: "Social media managers, content creators, influencer managers" },
  "graphic-design":   { vacancies: "7,000+",     color: "bg-fuchsia-50 text-fuchsia-700 border-fuchsia-100", desc: "Graphic designers, video editors, motion graphics" },
  "restaurant-captain":{ vacancies: "18,000+",   color: "bg-amber-50 text-amber-700 border-amber-100",   desc: "Restaurant captains, senior servers, dining supervisors" },
  "fb-executive":     { vacancies: "12,000+",    color: "bg-orange-50 text-orange-600 border-orange-100", desc: "F&B executives, food service managers, banquet coordinators" },
  bartender:          { vacancies: "8,000+",     color: "bg-purple-50 text-purple-600 border-purple-100", desc: "Bartenders, mixologists, bar executives" },
  "kitchen-helper":   { vacancies: "40,000+",    color: "bg-green-50 text-green-600 border-green-100",    desc: "Kitchen helpers, dish washers, utility staff, kitchen boys" },
  barista:            { vacancies: "11,000+",    color: "bg-brown-50 text-amber-700 border-amber-100",    desc: "Baristas, café staff, coffee bar executives" },
  baker:              { vacancies: "6,000+",     color: "bg-yellow-50 text-yellow-700 border-yellow-100", desc: "Bakers, pastry chefs, cake decorators, confectioners" },
  receptionist:       { vacancies: "25,000+",    color: "bg-teal-50 text-teal-600 border-teal-100",       desc: "Receptionists, front desk executives, guest relations staff" },
  "domestic-help":    { vacancies: "80,000+",    color: "bg-indigo-50 text-indigo-600 border-indigo-100", desc: "Domestic helpers, maids, house helpers, cook-cum-maid" },
  welder:             { vacancies: "20,000+",    color: "bg-red-50 text-red-700 border-red-100",          desc: "Welders, fabricators, gas cutters, sheet metal workers" },
  "gym-trainer":      { vacancies: "10,000+",    color: "bg-lime-50 text-lime-700 border-lime-100",       desc: "Gym trainers, fitness instructors, yoga teachers, personal trainers" },
  "event-staff":      { vacancies: "15,000+",    color: "bg-pink-50 text-pink-600 border-pink-100",       desc: "Event staff, promoters, brand ambassadors, activation staff" },
  nanny:              { vacancies: "14,000+",    color: "bg-rose-50 text-rose-500 border-rose-100",       desc: "Nannies, babysitters, crèche workers, childcare helpers" },
  "ac-technician":    { vacancies: "16,000+",    color: "bg-cyan-50 text-cyan-700 border-cyan-100",       desc: "AC technicians, HVAC engineers, refrigeration mechanics" },
}

// Rotate through these for any category not in CATEGORY_META
const COLOR_CYCLE = [
  "bg-amber-50 text-amber-600 border-amber-100",
  "bg-sky-50 text-sky-600 border-sky-100",
  "bg-green-50 text-green-600 border-green-100",
  "bg-purple-50 text-purple-600 border-purple-100",
  "bg-rose-50 text-rose-600 border-rose-100",
  "bg-teal-50 text-teal-600 border-teal-100",
  "bg-indigo-50 text-indigo-600 border-indigo-100",
  "bg-orange-50 text-orange-600 border-orange-100",
]

function getCategoryIcon(name: string): React.ComponentType<LucideProps> {
  const icon = (LucideIcons as Record<string, unknown>)[name]
  if (typeof icon === "function") return icon as React.ComponentType<LucideProps>
  return Briefcase
}

export default async function CategoriesPage() {
  const categories = await prisma.category.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
    select: { slug: true, nameEn: true, icon: true, sortOrder: true },
  })

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-10">
          <h1 className="text-2xl sm:text-3xl font-black text-[#1a3461] mb-3">Browse Jobs by Category</h1>
          <p className="text-gray-500 max-w-xl mx-auto">
            Explore thousands of frontline job opportunities across India, organised by role type.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {categories.map((cat, idx) => {
            const meta = CATEGORY_META[cat.slug]
            const color = meta?.color ?? COLOR_CYCLE[idx % COLOR_CYCLE.length]
            const Icon = getCategoryIcon(cat.icon ?? "Briefcase")
            return (
              <Link
                key={cat.slug}
                href={`/jobs?category=${cat.slug}`}
                className="group bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-md hover:border-[#1a3461]/20 transition-all flex flex-col gap-3"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${color} shrink-0`}>
                  <Icon size={22} />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="font-bold text-[#1a3461] text-sm leading-snug">{cat.nameEn}</h2>
                    <ChevronRight size={15} className="text-gray-300 group-hover:text-[#1a3461] shrink-0 transition-colors mt-0.5" />
                  </div>
                  {meta?.vacancies && (
                    <p className="text-xs text-green-600 font-semibold mt-0.5">{meta.vacancies} vacancies</p>
                  )}
                  {meta?.desc && (
                    <p className="text-xs text-gray-400 mt-1.5 leading-relaxed">{meta.desc}</p>
                  )}
                </div>
              </Link>
            )
          })}
        </div>

        <div className="mt-12 bg-white rounded-2xl border border-gray-100 p-6 sm:p-8">
          <h2 className="text-lg font-bold text-[#1a3461] mb-4">Find Jobs Across India</h2>
          <div className="text-sm text-gray-500 leading-relaxed space-y-3">
            <p>
              Jobs24India is India's leading platform for frontline employment. Whether you're
              looking for a <Link href="/jobs?category=delivery" className="text-blue-700 hover:underline">delivery job</Link>,{" "}
              <Link href="/jobs?category=driver" className="text-blue-700 hover:underline">driving job</Link>,{" "}
              <Link href="/jobs?category=security" className="text-blue-700 hover:underline">security guard job</Link>,{" "}
              <Link href="/jobs?category=cook" className="text-blue-700 hover:underline">cook job</Link>, or{" "}
              <Link href="/jobs?category=restaurant-captain" className="text-blue-700 hover:underline">restaurant captain</Link>,{" "}
              we have thousands of verified listings across 200+ cities.
            </p>
            <p>
              All jobs are posted directly by employers — no middlemen, no placement fees. Apply with just your
              mobile number and get a call from HR directly.
            </p>
            <p>
              Popular cities: Delhi NCR · Mumbai · Bangalore · Hyderabad · Chennai · Pune · Kolkata · Ahmedabad · Surat · Jaipur
            </p>
          </div>
        </div>

      </div>
    </div>
  )
}
