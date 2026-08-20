import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const SECRET_KEY = "ANNAI_ADMIN_2026";
const SECRET_PIN = "9000";

const ALLOWED_SECTIONS = [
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
];

const DATA_DIR = path.join(process.cwd(), "src", "data");
const TMP_DIR = path.join("/tmp", "annai_data");

async function readSectionFile(section: string): Promise<any> {
  // 1. Try reading from /tmp if updated in runtime instance
  const tmpPath = path.join(TMP_DIR, `${section}.json`);
  try {
    const tmpContent = await fs.readFile(tmpPath, "utf-8");
    return JSON.parse(tmpContent);
  } catch {
    // 2. Fall back to reading from src/data
    const filePath = path.join(DATA_DIR, `${section}.json`);
    const content = await fs.readFile(filePath, "utf-8");
    return JSON.parse(content);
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
      return NextResponse.json({ success: true, data: allData });
    }

    if (!section || !ALLOWED_SECTIONS.includes(section)) {
      return NextResponse.json(
        { success: false, message: "Invalid section specified" },
        { status: 400 }
      );
    }

    const data = await readSectionFile(section);
    return NextResponse.json({ success: true, section, data });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error?.message || "Failed to read content" },
      { status: 500 }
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

    // 1. Attempt local file system write (works in local dev)
    try {
      const filePath = path.join(DATA_DIR, `${section}.json`);
      await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf-8");
      savedLocally = true;
    } catch (fsErr) {
      // 2. Fallback to /tmp on Vercel read-only filesystem
      try {
        await fs.mkdir(TMP_DIR, { recursive: true });
        const tmpPath = path.join(TMP_DIR, `${section}.json`);
        await fs.writeFile(tmpPath, JSON.stringify(data, null, 2), "utf-8");
      } catch (tmpErr) {
        console.error("Failed writing to /tmp:", tmpErr);
      }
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
      messageStr = `Section '${section}' updated in server memory! (Add GITHUB_TOKEN in Vercel settings to auto-commit to GitHub).`;
    }

    return NextResponse.json({
      success: true,
      message: messageStr,
      section,
      data,
    });
  } catch (error: any) {
    console.error("Save section error:", error);
    return NextResponse.json(
      { success: false, message: error?.message || "Failed to save section content" },
      { status: 500 }
    );
  }
}


