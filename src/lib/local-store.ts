import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import {
  DEFAULT_ACCOUNTS,
  DEFAULT_PROFILES,
  DEFAULT_PROJECTS,
} from "@/lib/seed-data";
import type {
  AuthUserSession,
  LocalAccountRecord,
  PortfolioProfile,
  PortfolioProject,
  ProfileUpdateInput,
  ProjectUpsertInput,
} from "@/types/portfolio";

interface LocalDatabase {
  accounts: LocalAccountRecord[];
  profiles: PortfolioProfile[];
  projects: PortfolioProject[];
}

const DATA_DIR = process.env.VERCEL
  ? path.join(os.tmpdir(), "courtfolio-data")
  : path.join(process.cwd(), ".data");
const DB_FILE = path.join(DATA_DIR, "portfolio-db.json");
export const LOCAL_SESSION_COOKIE = "courtfolio_local_uid";
const ADMIN_EMAILS = new Set(
  [
    "nikkiindrasyaputra@gmail.com",
    "nkgit1616@gmail.com",
    process.env.ADMIN_NOTIFY_EMAIL || "",
  ]
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean)
);
const PRIMARY_ADMIN_EMAIL =
  process.env.ADMIN_NOTIFY_EMAIL || "nikkiindrasyaputra@gmail.com";

function isAdminEmail(email: string): boolean {
  return ADMIN_EMAILS.has(email.trim().toLowerCase());
}

function cloneSeed(): LocalDatabase {
  return {
    accounts: structuredClone(DEFAULT_ACCOUNTS),
    profiles: structuredClone(DEFAULT_PROFILES),
    projects: structuredClone(DEFAULT_PROJECTS),
  };
}

async function readDb(): Promise<LocalDatabase> {
  try {
    const raw = await fs.readFile(DB_FILE, "utf8");
    const parsed = JSON.parse(raw) as LocalDatabase;
    if (!parsed.profiles?.length) {
      const seed = cloneSeed();
      await writeDb(seed);
      return seed;
    }
    return parsed;
  } catch {
    const seed = cloneSeed();
    await writeDb(seed);
    return seed;
  }
}

async function writeDb(db: LocalDatabase): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DB_FILE, JSON.stringify(db, null, 2), "utf8");
}

export function slugifyName(input: string): string {
  return (
    input
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .slice(0, 40) || "creator"
  );
}

export async function listLocalCreators() {
  const db = await readDb();
  return db.profiles.map((p) => ({
    slug: p.slug,
    fullName: p.fullName,
    headline: p.headline,
    brandMark: p.brandMark,
    email: p.email,
    userId: p.userId,
  }));
}

export async function getLocalPortfolioBySlug(slug?: string) {
  const db = await readDb();
  const profile =
    (slug ? db.profiles.find((p) => p.slug === slug) : undefined) ??
    db.profiles.find((p) => p.isFeatured) ??
    db.profiles[0];

  const projects = db.projects
    .filter((proj) => proj.userId === profile.userId && proj.isPublished)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  return {
    profile,
    projects,
  };
}

export async function getLocalSessionUser(
  userId?: string
): Promise<AuthUserSession | null> {
  if (!userId) return null;
  const db = await readDb();
  const profile = db.profiles.find((p) => p.userId === userId);
  if (!profile) return null;
  const approvalStatus = profile.approvalStatus ?? "approved";
  const isAdmin = Boolean(profile.isAdmin) || isAdminEmail(profile.email);
  if (approvalStatus !== "approved" && !isAdmin) return null;
  return {
    userId: profile.userId,
    email: profile.email,
    slug: profile.slug,
    fullName: profile.fullName,
    isAdmin,
    approvalStatus,
    mode: "local",
  };
}

export async function authenticateLocalUser(
  email: string,
  password: string
): Promise<AuthUserSession> {
  const db = await readDb();
  const normalized = email.trim().toLowerCase();
  const account = db.accounts.find(
    (a) => a.email.toLowerCase() === normalized && a.password === password
  );
  if (!account) {
    throw new Error("Email atau password salah.");
  }
  const profile = db.profiles.find((p) => p.userId === account.userId);
  if (!profile) {
    throw new Error("Data profil akun tidak ditemukan.");
  }
  const approvalStatus = profile.approvalStatus ?? "approved";
  const isAdmin = Boolean(profile.isAdmin) || isAdminEmail(profile.email);

  if (!isAdmin && approvalStatus === "pending") {
    throw new Error(
      `Akun Anda sedang menunggu persetujuan admin (${PRIMARY_ADMIN_EMAIL}).`
    );
  }
  if (!isAdmin && approvalStatus === "rejected") {
    throw new Error("Pendaftaran akun Anda tidak disetujui oleh admin.");
  }

  return {
    userId: profile.userId,
    email: profile.email,
    slug: profile.slug,
    fullName: profile.fullName,
    isAdmin,
    approvalStatus,
    mode: "local",
  };
}

export async function registerLocalUser(input: {
  email: string;
  password: string;
  fullName: string;
  headline?: string;
}): Promise<AuthUserSession> {
  const db = await readDb();
  const normalized = input.email.trim().toLowerCase();
  if (!normalized || !input.password || input.password.length < 6) {
    throw new Error("Email and password (min 6 characters) are required.");
  }
  if (db.accounts.some((a) => a.email.toLowerCase() === normalized)) {
    throw new Error("An account with this email already exists.");
  }

  const baseSlug = slugifyName(input.fullName || normalized.split("@")[0]);
  let slug = baseSlug;
  let counter = 2;
  while (db.profiles.some((p) => p.slug === slug)) {
    slug = `${baseSlug}-${counter++}`;
  }

  const userId = `user-${crypto.randomUUID().slice(0, 8)}`;
  const initials = (input.fullName || "NC")
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("") || "CF";

  const now = new Date().toISOString();
  db.accounts.push({
    userId,
    email: normalized,
    password: input.password,
    slug,
  });

  db.profiles.push({
    id: `prof-${crypto.randomUUID().slice(0, 8)}`,
    userId,
    slug,
    email: normalized,
    fullName: input.fullName.trim() || "New Creator",
    brandMark: initials,
    headline: input.headline?.trim() || "Digital Product Designer & Developer",
    heroKicker: "COURT EDITION 2026 // PERSONAL SHOWCASE",
    heroTitle: `${(input.fullName || "CREATOR").toUpperCase()} — DIGITAL COURT.`,
    heroSubtitle:
      "Designing crisp interactive products, bold typography, and smooth scroll-driven experiences.",
    bio: "Independent builder crafting fast, expressive digital products with clean architecture and measurable impact.",
    location: "Indonesia / Remote",
    availabilityLabel: "AVAILABLE FOR COLLABORATION",
    ctaPrimaryText: "Explore Selected Work",
    ctaSecondaryText: "Get in Touch",
    heroVideoUrl: "/media/court-loop.webm",
    heroPosterUrl: "/media/court-poster.svg",
    avatarUrl: "",
    themeMode: "light",
    accentColor: "#FAEE78",
    courtBlueColor: "#0F172A",
    textColor: "#1A1A1A",
    socialGithub: "",
    socialLinkedin: "",
    socialInstagram: "",
    socialWebsite: "",
    statYears: "03+",
    statProjects: "12",
    statFocus: "98",
    approvalStatus: isAdminEmail(normalized) ? "approved" : "pending",
    isAdmin: isAdminEmail(normalized),
    isFeatured: false,
    updatedAt: now,
  });

  db.projects.push({
    id: `proj-${crypto.randomUUID().slice(0, 8)}`,
    userId,
    title: "Starter Flagship Showcase",
    summary:
      "Edit or replace this starter project from your Admin Dashboard. Supports custom links, tags, metrics, and display order.",
    category: "Web Experience",
    year: "2026",
    client: "Personal Studio",
    tags: ["Next.js", "GSAP", "Tailwind"],
    imageUrl: "/media/project-court-1.svg",
    liveUrl: "",
    repoUrl: "",
    metricsHighlight: "Starter Template",
    displayOrder: 1,
    isPublished: true,
    updatedAt: now,
  });

  await writeDb(db);

  return {
    userId,
    email: normalized,
    slug,
    fullName: input.fullName.trim() || "New Creator",
    isAdmin: isAdminEmail(normalized),
    approvalStatus: isAdminEmail(normalized) ? "approved" : "pending",
    mode: "local",
  };
}

export async function listLocalAccountsForAdmin() {
  const db = await readDb();
  return db.profiles.map((p) => ({
    userId: p.userId,
    email: p.email,
    fullName: p.fullName,
    headline: p.headline,
    slug: p.slug,
    approvalStatus: p.approvalStatus ?? "approved",
    isAdmin: Boolean(p.isAdmin) || isAdminEmail(p.email),
    updatedAt: p.updatedAt,
  }));
}

export async function setLocalAccountApproval(
  targetUserId: string,
  status: "approved" | "rejected" | "pending"
) {
  const db = await readDb();
  const idx = db.profiles.findIndex((p) => p.userId === targetUserId);
  if (idx === -1) throw new Error("Akun tidak ditemukan.");
  db.profiles[idx].approvalStatus = status;
  db.profiles[idx].updatedAt = new Date().toISOString();
  await writeDb(db);
  return db.profiles[idx];
}

export async function getAdminWorkspaceForLocalUser(userId: string) {
  const db = await readDb();
  const profile = db.profiles.find((p) => p.userId === userId);
  if (!profile) {
    throw new Error("Profile not found for current user.");
  }
  const projects = db.projects
    .filter((p) => p.userId === userId)
    .sort((a, b) => a.displayOrder - b.displayOrder);
  return { profile, projects };
}

export async function updateLocalProfile(
  userId: string,
  patch: ProfileUpdateInput
): Promise<PortfolioProfile> {
  const db = await readDb();
  const index = db.profiles.findIndex((p) => p.userId === userId);
  if (index === -1) {
    throw new Error("Unauthorized: profile does not belong to user.");
  }

  let nextSlug = db.profiles[index].slug;
  if (patch.slug && patch.slug !== nextSlug) {
    const candidate = slugifyName(patch.slug);
    const conflict = db.profiles.some(
      (p) => p.slug === candidate && p.userId !== userId
    );
    if (conflict) {
      throw new Error(`Slug "${candidate}" is already taken by another user.`);
    }
    nextSlug = candidate;
  }

  const updated: PortfolioProfile = {
    ...db.profiles[index],
    ...patch,
    slug: nextSlug,
    updatedAt: new Date().toISOString(),
  };

  db.profiles[index] = updated;
  const acctIdx = db.accounts.findIndex((a) => a.userId === userId);
  if (acctIdx !== -1) {
    db.accounts[acctIdx].slug = nextSlug;
  }

  await writeDb(db);
  return updated;
}

export async function createLocalProject(
  userId: string,
  input: ProjectUpsertInput
): Promise<PortfolioProject> {
  const db = await readDb();
  const project: PortfolioProject = {
    id: `proj-${crypto.randomUUID().slice(0, 8)}`,
    userId,
    title: input.title.trim(),
    summary: input.summary.trim(),
    category: input.category.trim() || "Web Experience",
    year: input.year.trim() || "2026",
    client: input.client.trim() || "Independent",
    tags: input.tags,
    imageUrl: input.imageUrl.trim() || "/media/project-court-1.svg",
    liveUrl: input.liveUrl.trim(),
    repoUrl: input.repoUrl.trim(),
    metricsHighlight: input.metricsHighlight.trim() || "Featured Build",
    displayOrder: Number.isFinite(input.displayOrder) ? input.displayOrder : 1,
    isPublished: input.isPublished,
    updatedAt: new Date().toISOString(),
  };
  db.projects.push(project);
  await writeDb(db);
  return project;
}

export async function updateLocalProject(
  userId: string,
  projectId: string,
  input: Partial<ProjectUpsertInput>
): Promise<PortfolioProject> {
  const db = await readDb();
  const idx = db.projects.findIndex(
    (p) => p.id === projectId && p.userId === userId
  );
  if (idx === -1) {
    throw new Error("Project not found or owned by another user.");
  }
  const updated: PortfolioProject = {
    ...db.projects[idx],
    ...input,
    updatedAt: new Date().toISOString(),
  };
  db.projects[idx] = updated;
  await writeDb(db);
  return updated;
}

export async function deleteLocalProject(userId: string, projectId: string) {
  const db = await readDb();
  const before = db.projects.length;
  db.projects = db.projects.filter(
    (p) => !(p.id === projectId && p.userId === userId)
  );
  if (db.projects.length === before) {
    throw new Error("Project not found or owned by another user.");
  }
  await writeDb(db);
}
