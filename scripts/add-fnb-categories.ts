import { config } from "dotenv"
config({ path: ".env.local" })

import { PrismaClient } from "@prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"

const adapter = new PrismaPg({ connectionString: process.env.DIRECT_URL ?? process.env.DATABASE_URL! })
const prisma = new PrismaClient({ adapter })

const NEW_CATEGORIES = [
  {
    slug: "restaurant-captain",
    nameEn: "Restaurant Captain",
    nameHi: "रेस्टोरेंट कैप्टन",
    nameTe: "రెస్టారెంట్ కెప్టెన్",
    nameTa: "உணவக கேப்டன்",
    nameKn: "ರೆಸ್ಟೋರೆಂಟ್ ಕ್ಯಾಪ್ಟನ್",
    nameBn: "রেস্তোরাঁ ক্যাপ্টেন",
    namePa: "ਰੈਸਟੋਰੈਂਟ ਕੈਪਟਨ",
    icon: "ChefHat",
    sortOrder: 42,
  },
  {
    slug: "fb-executive",
    nameEn: "F&B Executive / Manager",
    nameHi: "F&B एग्जीक्यूटिव / मैनेजर",
    nameTe: "F&B ఎగ్జిక్యూటివ్ / మేనేజర్",
    nameTa: "F&B நிர்வாகி / மேலாளர்",
    nameKn: "F&B ಕಾರ್ಯನಿರ್ವಾಹಕ / ಮ್ಯಾನೇಜರ್",
    nameBn: "F&B এক্সিকিউটিভ / ম্যানেজার",
    namePa: "F&B ਐਗਜ਼ੀਕਿਊਟਿਵ / ਮੈਨੇਜਰ",
    icon: "ClipboardCheck",
    sortOrder: 43,
  },
  {
    slug: "bartender",
    nameEn: "Bartender / Bar Staff",
    nameHi: "बारटेंडर / बार स्टाफ",
    nameTe: "బార్టెండర్ / బార్ స్టాఫ్",
    nameTa: "பார்டென்டர் / பார் ஊழியர்",
    nameKn: "ಬಾರ್ಟೆಂಡರ್ / ಬಾರ್ ಸಿಬ್ಬಂದಿ",
    nameBn: "বারটেন্ডার / বার স্টাফ",
    namePa: "ਬਾਰਟੈਂਡਰ / ਬਾਰ ਸਟਾਫ",
    icon: "Wine",
    sortOrder: 44,
  },
  {
    slug: "kitchen-helper",
    nameEn: "Kitchen Helper / Utility",
    nameHi: "किचन हेल्पर / यूटिलिटी",
    nameTe: "కిచెన్ హెల్పర్ / యుటిలిటీ",
    nameTa: "சமையலறை உதவியாளர்",
    nameKn: "ಅಡುಗೆಮನೆ ಸಹಾಯಕ",
    nameBn: "কিচেন হেল্পার / ইউটিলিটি",
    namePa: "ਰਸੋਈ ਸਹਾਇਕ",
    icon: "Soup",
    sortOrder: 45,
  },
  {
    slug: "barista",
    nameEn: "Barista / Café Staff",
    nameHi: "बरिस्ता / कैफे स्टाफ",
    nameTe: "బరిస్టా / కేఫే స్టాఫ్",
    nameTa: "பரிஸ்டா / கஃபே ஊழியர்",
    nameKn: "ಬರಿಸ್ಟಾ / ಕೆಫೆ ಸಿಬ್ಬಂದಿ",
    nameBn: "বারিস্তা / ক্যাফে স্টাফ",
    namePa: "ਬੈਰਿਸਟਾ / ਕੈਫੇ ਸਟਾਫ",
    icon: "Coffee",
    sortOrder: 46,
  },
  {
    slug: "baker",
    nameEn: "Baker / Pastry Chef",
    nameHi: "बेकर / पेस्ट्री शेफ",
    nameTe: "బేకర్ / పేస్ట్రీ చెఫ్",
    nameTa: "பேக்கர் / பேஸ்ட்ரி செஃப்",
    nameKn: "ಬೇಕರ್ / ಪೇಸ್ಟ್ರಿ ಚೆಫ್",
    nameBn: "বেকার / পেস্ট্রি শেফ",
    namePa: "ਬੇਕਰ / ਪੇਸਟਰੀ ਸ਼ੈੱਫ",
    icon: "CakeSlice",
    sortOrder: 47,
  },
]

async function main() {
  for (const cat of NEW_CATEGORIES) {
    const existing = await prisma.category.findUnique({ where: { slug: cat.slug } })
    if (existing) {
      console.log(`⏭  Skipping "${cat.nameEn}" — already exists`)
      continue
    }
    await prisma.category.create({ data: { ...cat, isActive: true } })
    console.log(`✅ Added: ${cat.nameEn}`)
  }
  console.log("Done.")
}

main().catch(console.error).finally(() => prisma.$disconnect())
