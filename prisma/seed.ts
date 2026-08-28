import { PrismaClient } from "@prisma/client";
import fs from "fs";
import path from "path";

const prisma = new PrismaClient();

const SECTIONS = [
  "site",
  "about",
  "academics",
  "admissions",
  "campus",
  "student_life",
  "programmes",
  "blogs",
  "news",
  "events",
  "gallery",
  "faqs",
  "pages",
];

async function main() {
  console.log("Seeding CMS Content into Database...");

  const dataDir = path.join(process.cwd(), "src", "data");

  for (const section of SECTIONS) {
    const filePath = path.join(dataDir, `${section}.json`);
    if (fs.existsSync(filePath)) {
      const fileContent = fs.readFileSync(filePath, "utf-8");
      const jsonData = JSON.parse(fileContent);

      await prisma.cmsContent.upsert({
        where: { section },
        update: { data: JSON.stringify(jsonData) },
        create: {
          section,
          data: JSON.stringify(jsonData),
        },
      });

      console.log(`✓ Seeded section: ${section}`);
    }
  }

  console.log("Database seeding completed successfully!");
}

main()
  .catch((e) => {
    console.error("Seeding error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
