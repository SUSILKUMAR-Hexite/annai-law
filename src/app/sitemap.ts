import { MetadataRoute } from "next";

// Rebuilt on each request so newly published articles appear without a redeploy.
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://annaicollegeoflaw.com";

  // Priority 1.0: Core Landing Pages
  const coreRoutes = [
    "",
    "/about",
    "/courses",
    "/admissions",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 1.0,
  }));

  // Priority 0.9: Sub-pages for About, Academics, Admissions, Campus, Student Life
  const mainSubRoutes = [
    "/about/college-profile",
    "/about/vision-mission",
    "/about/management",
    "/about/chairman-message",
    "/about/principal-message",
    "/about/faculty",
    "/academics/examinations",
    "/governance/committees",
    "/governance/student-grievance",
    "/public-information/rti",
    "/about/recognition-affiliation",
    "/academics/research",
    "/academics/academic-calendar",
    "/admissions/eligibility",
    "/admissions/process",
    "/admissions/fees",
    "/admissions/documents",
    "/admissions/scholarships",
    "/campus/library",
    "/campus/moot-court",
    "/campus/classrooms",
    "/campus/hostel",
    "/campus/sports",
    "/student-life/clubs",
    "/student-life/seminars",
    "/legal-aid",
    "/news",
    "/events",
    "/placements",
    "/faq",
    "/apply",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  // Priority 0.8: Dedicated Course Details Pages
  const courseDetailRoutes = [
    "/courses/ba-llb-honours",
    "/courses/llb-three-year",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // Priority 0.7: Knowledge Center / Blogs Root & Static Legal Pages
  const staticLegalRoutes = [
    "/blogs",
    "/terms",
    "/privacy-policy",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Combine static routes
  let allRoutes = [
    ...coreRoutes,
    ...mainSubRoutes,
    ...courseDetailRoutes,
    ...staticLegalRoutes,
  ];

  // Blog categories and published articles, read straight from the blog store.
  try {
    const { sitemapEntries } = await import("@/lib/blog/service");
    const { categories, posts } = await sitemapEntries();
    allRoutes = [
      ...allRoutes,
      ...categories.map((slug) => ({
        url: `${baseUrl}/blogs/${slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.6,
      })),
      ...posts.map((p) => ({
        url: `${baseUrl}${p.path}`,
        lastModified: new Date(p.lastModified),
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
    ];
  } catch (err) {
    console.error("Sitemap: could not read blog entries", err);
  }

  return allRoutes;
}
