import { PrismaClient } from "@prisma/client";
import { DEFAULT_CMS_DATA } from "../src/data/defaultCmsData";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding CMS content into database...");
  const sections = Object.keys(DEFAULT_CMS_DATA);

  for (const section of sections) {
    const data = JSON.stringify(DEFAULT_CMS_DATA[section]);
    await prisma.cmsContent.upsert({
      where: { section },
      update: { data },
      create: { section, data },
    });
    console.log(`✓ Seeded section: ${section}`);
  }

  console.log(`Successfully populated ${sections.length} CMS sections into database!`);
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
