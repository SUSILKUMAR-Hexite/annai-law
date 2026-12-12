-- Blog CMS tables. Idempotent: safe to run more than once.
-- Preferred: `npx prisma db push` (creates the same tables from schema.prisma).
-- Use this file only if you apply SQL by hand.

CREATE TABLE IF NOT EXISTS "BlogPost" (
  "id"               TEXT PRIMARY KEY,
  "title"            TEXT NOT NULL,
  "slug"             TEXT NOT NULL,
  "metaTitle"        TEXT,
  "metaDescription"  TEXT,
  "canonicalUrl"     TEXT,
  "ogImage"          TEXT,
  "category"         TEXT NOT NULL DEFAULT 'General',
  "tags"             TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "authorName"       TEXT NOT NULL DEFAULT 'Annai College of Law',
  "authorTitle"      TEXT,
  "authorAvatar"     TEXT,
  "authorUrl"        TEXT,
  "coverImage"       TEXT,
  "coverImageAlt"    TEXT,
  "publishedAt"      TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt"        TIMESTAMP(3) NOT NULL,
  "createdAt"        TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "readTime"         TEXT NOT NULL DEFAULT '~5 min read',
  "wordCount"        INTEGER NOT NULL DEFAULT 0,
  "isPublished"      BOOLEAN NOT NULL DEFAULT false,
  "isFeatured"       BOOLEAN NOT NULL DEFAULT false,
  "excerpt"          TEXT,
  "content"          TEXT NOT NULL,
  "faqs"             JSONB,
  "comparisonTables" JSONB,
  "ctaTitle"         TEXT,
  "ctaDescription"   TEXT,
  "ctaButtonText"    TEXT,
  "ctaButtonUrl"     TEXT,
  "showSidebarForm"  BOOLEAN NOT NULL DEFAULT true,
  "location"         TEXT DEFAULT 'Kumbakonam, Tamil Nadu',
  "publisherName"    TEXT DEFAULT 'Annai College of Law',
  "schemaType"       TEXT NOT NULL DEFAULT 'Article',
  "views"            INTEGER NOT NULL DEFAULT 0
);
CREATE UNIQUE INDEX IF NOT EXISTS "BlogPost_slug_key" ON "BlogPost"("slug");
CREATE INDEX IF NOT EXISTS "BlogPost_category_idx" ON "BlogPost"("category");
CREATE INDEX IF NOT EXISTS "BlogPost_isPublished_publishedAt_idx" ON "BlogPost"("isPublished", "publishedAt");

CREATE TABLE IF NOT EXISTS "SiteConfig" (
  "id"        TEXT PRIMARY KEY,
  "key"       TEXT NOT NULL,
  "value"     JSONB NOT NULL,
  "updatedAt" TIMESTAMP(3) NOT NULL
);
CREATE UNIQUE INDEX IF NOT EXISTS "SiteConfig_key_key" ON "SiteConfig"("key");

CREATE TABLE IF NOT EXISTS "Lead" (
  "id"        TEXT PRIMARY KEY,
  "name"      TEXT NOT NULL,
  "email"     TEXT NOT NULL,
  "phone"     TEXT NOT NULL,
  "interest"  TEXT,
  "source"    TEXT NOT NULL DEFAULT 'BLOG_SIDEBAR_FORM',
  "blogSlug"  TEXT,
  "note"      TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS "Lead_createdAt_idx" ON "Lead"("createdAt");

CREATE TABLE IF NOT EXISTS "Media" (
  "id"        TEXT PRIMARY KEY,
  "fileName"  TEXT NOT NULL,
  "mimeType"  TEXT NOT NULL,
  "size"      INTEGER NOT NULL,
  "data"      BYTEA NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
