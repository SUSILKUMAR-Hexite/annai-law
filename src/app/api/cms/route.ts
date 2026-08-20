import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

// Static imports so Next.js bundles JSON content into Vercel serverless functions
import siteData from "@/data/site.json";
import aboutData from "@/data/about.json";
import academicsData from "@/data/academics.json";
import admissionsData from "@/data/admissions.json";
import campusData from "@/data/campus.json";
import studentLifeData from "@/data/student_life.json";
import programmesData from "@/data/programmes.json";
import blogsData from "@/data/blogs.json";
import newsData from "@/data/news.json";
import eventsData from "@/data/events.json";
import galleryData from "@/data/gallery.json";
import faqsData from "@/data/faqs.json";

export const dynamic = "force-dynamic";

const SECRET_KEY = "ANNAI_ADMIN_2026";
const SECRET_PIN = "9000";

const DEFAULT_DATA: Record<string, any> = {
  site: siteData,
  about: aboutData,
  academics: academicsData,
  admissions: admissionsData,
  campus: campusData,
  student_life: studentLifeData,
  programmes: programmesData,
  blogs: blogsData,
  news: newsData,
  events: eventsData,
  gallery: galleryData,
  faqs: faqsData,
};

const ALLOWED_SECTIONS = Object.keys(DEFAULT_DATA);
const TMP_DIR = path.join("/tmp", "annai_data");

async function readSectionFile(section: string): Promise<any> {
  // 1. Try reading from /tmp if updated in runtime instance
  try {
    const tmpPath = path.join(TMP_DIR, `${section}.json`);
    const tmpContent = await fs.readFile(tmpPath, "utf-8");
    return JSON.parse(tmpContent);
  } catch {
    // 2. Fall back to bundled static JSON data
    return DEFAULT_DATA[section] || null;
  }
}

async function writeToGitHub(section: string, data: any) {
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  if (!token) return null;

  const owner = process.env.GITHUB_OWNER || "logeshhexitetechnologies";
  const repo = process.env.GITHUB_REPO || "annailaw";
  const branch = process.env.GITHUB_BRANCH || "main";
  const filePath = `src/data/${section}.json`;

  const url = `https://api.github.com/repos/${owner}/${repo}/contents/${filePath}`;

  let sha: string | undefined = undefined;
  try {
    const getRes = await fetch(`${url}?ref=${branch}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github.v3+json",
        "User-Agent": "Annai-CMS",
      },
    });
    if (getRes.ok) {
      const getJson = await getRes.json();
      sha = getJson.sha;
    }
  } catch {}

  const contentBase64 = Buffer.from(JSON.stringify(data, null, 2)).toString("base64");

  const putRes = await fetch(url, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github.v3+json",
      "Content-Type": "application/json",
      "User-Agent": "Annai-CMS",
    },
    body: JSON.stringify({
      message: `cms: update ${section}.json via Secret CMS`,
      content: contentBase64,
      sha: sha,
      branch: branch,
    }),
  });

  if (!putRes.ok) {
    const errText = await putRes.text();
    throw new Error(`GitHub API commit failed (${putRes.status}): ${errText}`);
  }

  return true;
}

const NO_CACHE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
  Pragma: "no-cache",
  Expires: "0",
};

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const section = searchParams.get("section");

    if (section === "all") {
      const allData: Record<string, any> = {};
      for (const sec of ALLOWED_SECTIONS) {
        try {
          allData[sec] = await readSectionFile(sec);
        } catch {
          allData[sec] = null;
        }
      }
      return NextResponse.json({ success: true, data: allData }, { headers: NO_CACHE_HEADERS });
    }

    if (!section || !ALLOWED_SECTIONS.includes(section)) {
      return NextResponse.json(
        { success: false, message: "Invalid section specified" },
        { status: 400, headers: NO_CACHE_HEADERS }
      );
    }

    const data = await readSectionFile(section);
    return NextResponse.json({ success: true, section, data }, { headers: NO_CACHE_HEADERS });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error?.message || "Failed to read content" },
      { status: 500, headers: NO_CACHE_HEADERS }
    );
  }
}

export async function POST(request: Request) {
  try {
    let body: any;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { success: false, message: "Invalid JSON body provided" },
        { status: 400 }
      );
    }

    const { key, pin, section, data } = body || {};

    if (key !== SECRET_KEY || pin !== SECRET_PIN) {
      return NextResponse.json(
        { success: false, message: "Unauthorized: Invalid Secret Key or PIN" },
        { status: 401 }
      );
    }

    if (!section || !ALLOWED_SECTIONS.includes(section)) {
      return NextResponse.json(
        { success: false, message: "Invalid section specified" },
        { status: 400 }
      );
    }

    if (!data) {
      return NextResponse.json(
        { success: false, message: "No content data provided" },
        { status: 400 }
      );
    }

    let savedLocally = false;
    let githubCommitted = false;

    // 1. Attempt writing to local disk (works in local dev)
    try {
      const dataDir = path.join(process.cwd(), "src", "data");
      const filePath = path.join(dataDir, `${section}.json`);
      await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf-8");
      savedLocally = true;
    } catch (fsErr) {
      // Ignore local write failure on Vercel read-only filesystem
    }

    // 2. Write to /tmp for runtime memory persistence on Vercel
    try {
      await fs.mkdir(TMP_DIR, { recursive: true });
      const tmpPath = path.join(TMP_DIR, `${section}.json`);
      await fs.writeFile(tmpPath, JSON.stringify(data, null, 2), "utf-8");
    } catch (tmpErr) {
      console.error("Failed writing to /tmp:", tmpErr);
    }

    // 3. Attempt commit to GitHub repo if GITHUB_TOKEN environment variable is set
    try {
      const ghRes = await writeToGitHub(section, data);
      if (ghRes) githubCommitted = true;
    } catch (ghErr: any) {
      console.error("GitHub API commit warning:", ghErr?.message);
    }

    let messageStr = `Section '${section}' updated successfully!`;
    if (githubCommitted) {
      messageStr = `Section '${section}' saved & committed to GitHub repo! Vercel will rebuild automatically.`;
    } else if (!savedLocally) {
      messageStr = `Section '${section}' updated live in server memory! (Add GITHUB_TOKEN in Vercel settings to auto-commit to GitHub).`;
    }

    return NextResponse.json(
      {
        success: true,
        message: messageStr,
        section,
        data,
      },
      { headers: NO_CACHE_HEADERS }
    );
  } catch (error: any) {
    console.error("Save section error:", error);
    return NextResponse.json(
      { success: false, message: error?.message || "Failed to save section content" },
      { status: 500, headers: NO_CACHE_HEADERS }
    );
  }
}



