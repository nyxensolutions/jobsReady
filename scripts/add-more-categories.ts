import { config } from "dotenv"
config({ path: ".env.local" })

import { PrismaClient } from "@prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"

const adapter = new PrismaPg({ connectionString: process.env.DIRECT_URL ?? process.env.DATABASE_URL! })
const prisma = new PrismaClient({ adapter })

const NEW_CATEGORIES = [
  {
    slug: "painter",
    nameEn: "Painter",
    nameHi: "पेंटर",
    nameTe: "పెయింటర్",
    nameTa: "சித்திரக்காரர்",
    nameKn: "ಚಿತ್ರಕಾರ",
    nameBn: "পেইন্টার",
    namePa: "ਪੇਂਟਰ",
    icon: "Paintbrush",
    sortOrder: 48,
  },
  {
    slug: "receptionist",
    nameEn: "Receptionist / Front Desk",
    nameHi: "रिसेप्शनिस्ट / फ्रंट डेस्क",
    nameTe: "రిసెప్షనిస్ట్ / ఫ్రంట్ డెస్క్",
    nameTa: "வரவேற்பாளர் / முன்னணி மேசை",
    nameKn: "ರಿಸೆಪ್ಷನಿಸ್ಟ್ / ಫ್ರಂಟ್ ಡೆಸ್ಕ್",
    nameBn: "রিসেপশনিস্ট / ফ্রন্ট ডেস্ক",
    namePa: "ਰਿਸੈਪਸ਼ਨਿਸਟ / ਫਰੰਟ ਡੈਸਕ",
    icon: "ConciergeBell",
    sortOrder: 49,
  },
  {
    slug: "domestic-help",
    nameEn: "Domestic Help / Maid",
    nameHi: "घरेलू सहायक / मेड",
    nameTe: "గృహ సహాయకుడు / మెయిడ్",
    nameTa: "வீட்டு உதவியாளர் / வேலைக்காரர்",
    nameKn: "ಗೃಹ ಸಹಾಯಕ / ಮೇಡ್",
    nameBn: "গৃহকর্মী / মেইড",
    namePa: "ਘਰੇਲੂ ਸਹਾਇਕ / ਮੇਡ",
    icon: "Home",
    sortOrder: 50,
  },
  {
    slug: "welder",
    nameEn: "Welder / Fabricator",
    nameHi: "वेल्डर / फैब्रिकेटर",
    nameTe: "వెల్డర్ / ఫ్యాబ్రికేటర్",
    nameTa: "வெல்டர் / தயாரிப்பாளர்",
    nameKn: "ವೆಲ್ಡರ್ / ಫ್ಯಾಬ್ರಿಕೇಟರ್",
    nameBn: "ওয়েল্ডার / ফ্যাব্রিকেটর",
    namePa: "ਵੈਲਡਰ / ਫੈਬਰੀਕੇਟਰ",
    icon: "Flame",
    sortOrder: 51,
  },
  {
    slug: "gym-trainer",
    nameEn: "Gym Trainer / Fitness",
    nameHi: "जिम ट्रेनर / फिटनेस",
    nameTe: "జిమ్ ట్రైనర్ / ఫిట్‌నెస్",
    nameTa: "உடற்பயிற்சி பயிற்றுனர்",
    nameKn: "ಜಿಮ್ ಟ್ರೇನರ್ / ಫಿಟ್ನೆಸ್",
    nameBn: "জিম ট্রেইনার / ফিটনেস",
    namePa: "ਜਿਮ ਟ੍ਰੇਨਰ / ਫਿਟਨੈੱਸ",
    icon: "Dumbbell",
    sortOrder: 52,
  },
  {
    slug: "event-staff",
    nameEn: "Event Staff / Promoter",
    nameHi: "इवेंट स्टाफ / प्रमोटर",
    nameTe: "ఈవెంట్ స్టాఫ్ / ప్రమోటర్",
    nameTa: "நிகழ்வு ஊழியர் / விளம்பரவாளர்",
    nameKn: "ಈವೆಂಟ್ ಸ್ಟಾಫ್ / ಪ್ರಮೋಟರ್",
    nameBn: "ইভেন্ট স্টাফ / প্রমোটার",
    namePa: "ਇਵੈਂਟ ਸਟਾਫ / ਪ੍ਰਮੋਟਰ",
    icon: "PartyPopper",
    sortOrder: 53,
  },
  {
    slug: "nanny",
    nameEn: "Nanny / Childcare",
    nameHi: "नैनी / बच्चों की देखभाल",
    nameTe: "నాన్నీ / శిశు సంరక్షణ",
    nameTa: "செவிலியர் / குழந்தை பராமரிப்பு",
    nameKn: "ನ್ಯಾನಿ / ಮಕ್ಕಳ ಆರೈಕೆ",
    nameBn: "ন্যানি / শিশু পরিচর্যা",
    namePa: "ਨੈਨੀ / ਬੱਚਿਆਂ ਦੀ ਦੇਖਭਾਲ",
    icon: "Baby",
    sortOrder: 54,
  },
  {
    slug: "ac-technician",
    nameEn: "AC Technician / HVAC",
    nameHi: "AC टेक्नीशियन / HVAC",
    nameTe: "AC టెక్నీషియన్ / HVAC",
    nameTa: "AC தொழில்நுட்பவியலாளர்",
    nameKn: "AC ತಂತ್ರಜ್ಞ / HVAC",
    nameBn: "AC টেকনিশিয়ান / HVAC",
    namePa: "AC ਟੈਕਨੀਸ਼ੀਅਨ / HVAC",
    icon: "AirVent",
    sortOrder: 55,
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
