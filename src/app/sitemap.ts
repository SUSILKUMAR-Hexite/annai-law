import { MetadataRoute } from "next";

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
    "/blog",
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

  // Dynamically append blog post IDs if available
  try {
    const res = await fetch(`${baseUrl}/api/cms?section=blogs`, { next: { revalidate: 3600 } });
    if (res.ok) {
      const result = await res.json();
      if (result.success && Array.isArray(result.data)) {
        const blogRoutes = result.data.map((blog: any) => ({
          url: `${baseUrl}/blog/${blog.slug || blog.id}`,
          lastModified: blog.lastUpdated ? new Date(blog.lastUpdated) : new Date(),
          changeFrequency: "monthly" as const,
          priority: 0.7,
        }));
        allRoutes = [...allRoutes, ...blogRoutes];
      }
    }
  } catch (err) {
    // Fallback if fetch fails during static export/build
  }

  return allRoutes;
}
