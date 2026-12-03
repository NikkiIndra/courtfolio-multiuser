import type {
  AuthUserSession,
  PortfolioProfile,
  PortfolioProject,
  ProfileUpdateInput,
  ProjectUpsertInput,
  PublicPortfolioBundle,
} from "@/types/portfolio";
import {
  createServerSupabaseClient,
  isSupabaseConfigured,
} from "@/lib/supabase";
import {
  authenticateLocalUser,
  createLocalProject,
  deleteLocalProject,
  getAdminWorkspaceForLocalUser,
  getLocalPortfolioBySlug,
  getLocalSessionUser,
  listLocalAccountsForAdmin,
  listLocalCreators,
  registerLocalUser,
  setLocalAccountApproval,
  slugifyName,
  updateLocalProfile,
  updateLocalProject,
} from "@/lib/local-store";
import { DEFAULT_PROFILES } from "@/lib/seed-data";

export const SUPABASE_TOKEN_COOKIE = "courtfolio_sb_token";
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

function mapDbProfile(row: Record<string, unknown>): PortfolioProfile {
  return {
    id: String(row.id),
    userId: String(row.user_id),
    slug: String(row.slug),
    email: String(row.email ?? ""),
    fullName: String(row.full_name ?? "Creator"),
    brandMark: String(row.brand_mark ?? "CF"),
    headline: String(row.headline ?? ""),
    heroKicker: String(row.hero_kicker ?? ""),
    heroTitle: String(row.hero_title ?? ""),
    heroSubtitle: String(row.hero_subtitle ?? ""),
    bio: String(row.bio ?? ""),
    location: String(row.location ?? ""),
    availabilityLabel: String(row.availability_label ?? ""),
    ctaPrimaryText: String(row.cta_primary_text ?? "Explore Work"),
    ctaSecondaryText: String(row.cta_secondary_text ?? "Contact"),
    heroVideoUrl: String(row.hero_video_url ?? "/media/court-loop.webm"),
    heroPosterUrl: String(row.hero_poster_url ?? "/media/court-poster.svg"),
    avatarUrl: String(row.avatar_url ?? ""),
    themeMode: row.theme_mode === "dark" ? "dark" : "light",
    accentColor: String(row.accent_color ?? "#FAEE78"),
    courtBlueColor: String(row.court_blue_color ?? "#0F172A"),
    textColor: String(row.text_color ?? "#1A1A1A"),
    socialGithub: String(row.social_github ?? ""),
    socialLinkedin: String(row.social_linkedin ?? ""),
    socialInstagram: String(row.social_instagram ?? ""),
    socialWebsite: String(row.social_website ?? ""),
    whatsappNumber: String(row.whatsapp_number ?? "6287744404493"),
    cvUrl: String(row.cv_url ?? "#pengalaman"),
    ...((row.custom_sections as Record<string, unknown>) ?? {}),
    statYears: String(row.stat_years ?? "04+"),
    statProjects: String(row.stat_projects ?? "12"),
    statFocus: String(row.stat_focus ?? "99"),
    approvalStatus:
      row.approval_status === "pending" || row.approval_status === "rejected"
        ? row.approval_status
        : "approved",
    isAdmin:
      Boolean(row.is_admin) || isAdminEmail(String(row.email ?? "")),
    isFeatured: Boolean(row.is_featured),
    updatedAt: String(row.updated_at ?? new Date().toISOString()),
  };
}

function mapDbProject(row: Record<string, unknown>): PortfolioProject {
  return {
    id: String(row.id),
    userId: String(row.user_id),
    title: String(row.title ?? ""),
    summary: String(row.summary ?? ""),
    category: String(row.category ?? "Web Experience"),
    year: String(row.year ?? "2026"),
    client: String(row.client ?? "Independent"),
    tags: Array.isArray(row.tags) ? row.tags.map(String) : [],
    imageUrl: String(row.image_url ?? "/media/project-court-1.svg"),
    liveUrl: String(row.live_url ?? ""),
    repoUrl: String(row.repo_url ?? ""),
    metricsHighlight: String(row.metrics_highlight ?? ""),
    displayOrder: Number(row.display_order ?? 1),
    isPublished: Boolean(row.is_published ?? true),
    updatedAt: String(row.updated_at ?? new Date().toISOString()),
  };
}

function toDbProfilePatch(patch: ProfileUpdateInput): Record<string, unknown> {
  const map: Record<string, unknown> = {};
  if (patch.slug !== undefined) map.slug = slugifyName(patch.slug);
  if (patch.fullName !== undefined) map.full_name = patch.fullName;
  if (patch.brandMark !== undefined) map.brand_mark = patch.brandMark;
  if (patch.headline !== undefined) map.headline = patch.headline;
  if (patch.heroKicker !== undefined) map.hero_kicker = patch.heroKicker;
  if (patch.heroTitle !== undefined) map.hero_title = patch.heroTitle;
  if (patch.heroSubtitle !== undefined) map.hero_subtitle = patch.heroSubtitle;
  if (patch.bio !== undefined) map.bio = patch.bio;
  if (patch.location !== undefined) map.location = patch.location;
  if (patch.availabilityLabel !== undefined)
    map.availability_label = patch.availabilityLabel;
  if (patch.ctaPrimaryText !== undefined)
    map.cta_primary_text = patch.ctaPrimaryText;
  if (patch.ctaSecondaryText !== undefined)
    map.cta_secondary_text = patch.ctaSecondaryText;
  if (patch.heroVideoUrl !== undefined) map.hero_video_url = patch.heroVideoUrl;
  if (patch.heroPosterUrl !== undefined)
    map.hero_poster_url = patch.heroPosterUrl;
  if (patch.avatarUrl !== undefined) map.avatar_url = patch.avatarUrl;
  if (patch.themeMode !== undefined) map.theme_mode = patch.themeMode;
  if (patch.accentColor !== undefined) map.accent_color = patch.accentColor;
  if (patch.courtBlueColor !== undefined)
    map.court_blue_color = patch.courtBlueColor;
  if (patch.textColor !== undefined) map.text_color = patch.textColor;
  if (patch.whatsappNumber !== undefined)
    map.whatsapp_number = patch.whatsappNumber;
  if (patch.cvUrl !== undefined) map.cv_url = patch.cvUrl;
  const custom: Record<string, unknown> = {};
  if (patch.aboutApproachTitle !== undefined)
    custom.aboutApproachTitle = patch.aboutApproachTitle;
  if (patch.aboutApproachBody !== undefined)
    custom.aboutApproachBody = patch.aboutApproachBody;
  if (patch.aboutValueTitle !== undefined)
    custom.aboutValueTitle = patch.aboutValueTitle;
  if (patch.aboutValueBody !== undefined)
    custom.aboutValueBody = patch.aboutValueBody;
  if (patch.skillsGroups !== undefined) custom.skillsGroups = patch.skillsGroups;
  if (patch.experiences !== undefined) custom.experiences = patch.experiences;
  if (patch.education !== undefined) custom.education = patch.education;
  if (patch.testimonials !== undefined) custom.testimonials = patch.testimonials;
  if (Object.keys(custom).length > 0) map.custom_sections = custom;
  if (patch.socialGithub !== undefined) map.social_github = patch.socialGithub;
  if (patch.socialLinkedin !== undefined)
    map.social_linkedin = patch.socialLinkedin;
  if (patch.socialInstagram !== undefined)
    map.social_instagram = patch.socialInstagram;
  if (patch.socialWebsite !== undefined)
    map.social_website = patch.socialWebsite;
  if (patch.statYears !== undefined) map.stat_years = patch.statYears;
  if (patch.statProjects !== undefined) map.stat_projects = patch.statProjects;
  if (patch.statFocus !== undefined) map.stat_focus = patch.statFocus;
  return map;
}

export async function getPublicPortfolio(
  slug?: string
): Promise<PublicPortfolioBundle> {
  if (!isSupabaseConfigured()) {
    return getLocalPortfolioBySlug(slug);
  }

  const supabase = createServerSupabaseClient();
  if (!supabase) return getLocalPortfolioBySlug(slug);

  const { data: profilesData, error: profilesErr } = await supabase
    .from("profiles")
    .select("*")
    .order("is_featured", { ascending: false });

  if (profilesErr || !profilesData?.length) {
    return getLocalPortfolioBySlug(slug);
  }

  const profiles = profilesData.map((r) =>
    mapDbProfile(r as Record<string, unknown>)
  );
  const selected =
    (slug ? profiles.find((p) => p.slug === slug) : undefined) ??
    profiles.find((p) => p.isFeatured) ??
    profiles[0];

  const { data: projectsData } = await supabase
    .from("projects")
    .select("*")
    .eq("user_id", selected.userId)
    .eq("is_published", true)
    .order("display_order", { ascending: true });

  return {
    profile: selected,
    projects: (projectsData ?? []).map((r) =>
      mapDbProject(r as Record<string, unknown>)
    ),
  };
}

export async function listCreatorsForSwitcher() {
  if (!isSupabaseConfigured()) {
    return listLocalCreators();
  }
  const supabase = createServerSupabaseClient();
  if (!supabase) return listLocalCreators();
  const { data } = await supabase
    .from("profiles")
    .select("slug, full_name, headline, brand_mark, email, user_id");
  return (data ?? []).map((p) => ({
    slug: String(p.slug),
    fullName: String(p.full_name),
    headline: String(p.headline),
    brandMark: String(p.brand_mark),
    email: String(p.email ?? ""),
    userId: String(p.user_id),
  }));
}

export async function getCurrentSessionUser(tokens: {
  localUserId?: string;
  supabaseAccessToken?: string;
}): Promise<AuthUserSession | null> {
  if (!isSupabaseConfigured()) {
    return getLocalSessionUser(tokens.localUserId);
  }
  if (!tokens.supabaseAccessToken) return null;
  const supabase = createServerSupabaseClient(tokens.supabaseAccessToken);
  if (!supabase) return null;

  const { data: userRes, error } = await supabase.auth.getUser();
  if (error || !userRes.user) return null;

  const { data: profileRow } = await supabase
    .from("profiles")
    .select("slug, full_name, approval_status, is_admin")
    .eq("user_id", userRes.user.id)
    .maybeSingle();

  const email = userRes.user.email ?? "";
  const isAdmin = Boolean(profileRow?.is_admin) || isAdminEmail(email);
  const approvalStatus =
    profileRow?.approval_status === "pending" ||
    profileRow?.approval_status === "rejected"
      ? profileRow.approval_status
      : "approved";

  if (!isAdmin && approvalStatus !== "approved") return null;

  return {
    userId: userRes.user.id,
    email,
    slug: String(profileRow?.slug ?? slugifyName(email || "user")),
    fullName: String(profileRow?.full_name ?? "Creator"),
    isAdmin,
    approvalStatus,
    mode: "supabase",
  };
}

export async function loginWithPassword(email: string, password: string) {
  if (!isSupabaseConfigured()) {
    const user = await authenticateLocalUser(email, password);
    return { user, accessToken: undefined };
  }

  const supabase = createServerSupabaseClient();
  if (!supabase) throw new Error("Supabase client unavailable.");
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error || !data.user || !data.session) {
    throw new Error(error?.message || "Email atau password Supabase salah.");
  }

  const authed = createServerSupabaseClient(data.session.access_token)!;
  const { data: profileRow } = await authed
    .from("profiles")
    .select("slug, full_name, approval_status, is_admin")
    .eq("user_id", data.user.id)
    .maybeSingle();

  const userEmail = data.user.email ?? email;
  const isAdmin = Boolean(profileRow?.is_admin) || isAdminEmail(userEmail);
  const approvalStatus =
    profileRow?.approval_status === "pending" ||
    profileRow?.approval_status === "rejected"
      ? profileRow.approval_status
      : "approved";

  if (!isAdmin && approvalStatus === "pending") {
    throw new Error(
      `Akun Anda sedang menunggu persetujuan admin (${PRIMARY_ADMIN_EMAIL}).`
    );
  }
  if (!isAdmin && approvalStatus === "rejected") {
    throw new Error("Pendaftaran akun Anda tidak disetujui oleh admin.");
  }

  return {
    user: {
      userId: data.user.id,
      email: userEmail,
      slug: String(profileRow?.slug ?? slugifyName(email.split("@")[0])),
      fullName: String(profileRow?.full_name ?? "Creator"),
      isAdmin,
      approvalStatus,
      mode: "supabase" as const,
    },
    accessToken: data.session.access_token,
  };
}

export async function registerUserAccount(input: {
  email: string;
  password: string;
  fullName: string;
  headline?: string;
}) {
  if (!isSupabaseConfigured()) {
    const user = await registerLocalUser(input);
    return { user, accessToken: undefined };
  }

  const supabase = createServerSupabaseClient();
  if (!supabase) throw new Error("Supabase client unavailable.");
  const { data, error } = await supabase.auth.signUp({
    email: input.email,
    password: input.password,
  });
  if (error || !data.user) {
    throw new Error(error?.message || "Gagal mendaftarkan akun di Supabase.");
  }

  const isAdmin = isAdminEmail(input.email);
  const approvalStatus = isAdmin ? "approved" : "pending";
  const slug = `${slugifyName(input.fullName)}-${data.user.id.slice(0, 4)}`;

  if (!data.session) {
    throw new Error(
      `Pendaftaran diterima. Supabase mengirim email konfirmasi ke ${input.email}. Setelah konfirmasi (atau jika Confirm Email dimatikan di Supabase Auth), akun Anda tetap menunggu persetujuan admin (${PRIMARY_ADMIN_EMAIL}).`
    );
  }

  const authed = createServerSupabaseClient(data.session.access_token)!;
  const defaults = DEFAULT_PROFILES[0];
  await authed.from("profiles").insert({
    user_id: data.user.id,
    slug,
    email: input.email,
    full_name: input.fullName,
    brand_mark: input.fullName.slice(0, 2).toUpperCase() || "CF",
    headline: input.headline || defaults.headline,
    approval_status: approvalStatus,
    is_admin: isAdmin,
  });

  return {
    user: {
      userId: data.user.id,
      email: input.email,
      slug,
      fullName: input.fullName,
      isAdmin,
      approvalStatus: approvalStatus as "pending" | "approved",
      mode: "supabase" as const,
    },
    accessToken: data.session.access_token,
  };
}

export async function listAccountsForAdmin(tokens: {
  localUserId?: string;
  supabaseAccessToken?: string;
}) {
  const sessionUser = await getCurrentSessionUser(tokens);
  if (!sessionUser || !sessionUser.isAdmin) {
    throw new Error("FORBIDDEN");
  }

  if (sessionUser.mode === "local") {
    return listLocalAccountsForAdmin();
  }

  const supabase = createServerSupabaseClient(tokens.supabaseAccessToken)!;
  const { data, error } = await supabase
    .from("profiles")
    .select("user_id, email, full_name, headline, slug, approval_status, is_admin, updated_at")
    .order("updated_at", { ascending: false });

  if (error) throw new Error(error.message);
  return (data ?? []).map((row) => ({
    userId: String(row.user_id),
    email: String(row.email ?? ""),
    fullName: String(row.full_name ?? ""),
    headline: String(row.headline ?? ""),
    slug: String(row.slug ?? ""),
    approvalStatus:
      row.approval_status === "pending" || row.approval_status === "rejected"
        ? row.approval_status
        : "approved",
    isAdmin: Boolean(row.is_admin),
    updatedAt: String(row.updated_at ?? ""),
  }));
}

export async function decideAccountApproval(
  tokens: { localUserId?: string; supabaseAccessToken?: string },
  targetUserId: string,
  status: "approved" | "rejected" | "pending"
) {
  const sessionUser = await getCurrentSessionUser(tokens);
  if (!sessionUser || !sessionUser.isAdmin) {
    throw new Error("FORBIDDEN");
  }

  if (sessionUser.mode === "local") {
    return setLocalAccountApproval(targetUserId, status);
  }

  const supabase = createServerSupabaseClient(tokens.supabaseAccessToken)!;
  const { data, error } = await supabase
    .from("profiles")
    .update({ approval_status: status })
    .eq("user_id", targetUserId)
    .select("*")
    .single();
  if (error || !data) throw new Error(error?.message || "Gagal memperbarui status.");
  return mapDbProfile(data as Record<string, unknown>);
}

export async function getAdminWorkspace(tokens: {
  localUserId?: string;
  supabaseAccessToken?: string;
}) {
  const sessionUser = await getCurrentSessionUser(tokens);
  if (!sessionUser) throw new Error("UNAUTHORIZED");

  if (sessionUser.mode === "local") {
    return getAdminWorkspaceForLocalUser(sessionUser.userId);
  }

  const supabase = createServerSupabaseClient(tokens.supabaseAccessToken)!;
  let { data: profileRow } = await supabase
    .from("profiles")
    .select("*")
    .eq("user_id", sessionUser.userId)
    .maybeSingle();

  if (!profileRow) {
    const seed = DEFAULT_PROFILES[0];
    const baseSlug = sessionUser.isAdmin
      ? seed.slug
      : `${slugifyName(sessionUser.fullName)}-${sessionUser.userId.slice(0, 4)}`;

    const insertPayload: Record<string, unknown> = sessionUser.isAdmin
      ? {
          user_id: sessionUser.userId,
          slug: baseSlug,
          email: sessionUser.email,
          full_name: seed.fullName,
          brand_mark: seed.brandMark,
          headline: seed.headline,
          hero_kicker: seed.heroKicker,
          hero_title: seed.heroTitle,
          hero_subtitle: seed.heroSubtitle,
          bio: seed.bio,
          location: seed.location,
          availability_label: seed.availabilityLabel,
          cta_primary_text: seed.ctaPrimaryText,
          cta_secondary_text: seed.ctaSecondaryText,
          hero_video_url: seed.heroVideoUrl,
          hero_poster_url: seed.heroPosterUrl,
          accent_color: seed.accentColor,
          court_blue_color: seed.courtBlueColor,
          social_github: seed.socialGithub,
          social_linkedin: seed.socialLinkedin,
          social_instagram: seed.socialInstagram,
          social_website: seed.socialWebsite,
          stat_years: seed.statYears,
          stat_projects: seed.statProjects,
          stat_focus: seed.statFocus,
          is_featured: true,
          approval_status: "approved",
          is_admin: true,
        }
      : {
          user_id: sessionUser.userId,
          slug: baseSlug,
          email: sessionUser.email,
          full_name: sessionUser.fullName,
          brand_mark: sessionUser.fullName.slice(0, 2).toUpperCase() || "CF",
          headline: "Digital Creator & Developer",
          approval_status: sessionUser.approvalStatus,
          is_admin: false,
        };

    const { data: created, error: createErr } = await supabase
      .from("profiles")
      .insert(insertPayload)
      .select("*")
      .maybeSingle();

    if (createErr || !created) {
      // Fallback for older schema without newly added columns
      const { data: minimalCreated, error: minErr } = await supabase
        .from("profiles")
        .insert({
          user_id: sessionUser.userId,
          slug: `${baseSlug}-${sessionUser.userId.slice(0, 4)}`,
          email: sessionUser.email,
          full_name: sessionUser.isAdmin ? seed.fullName : sessionUser.fullName,
          brand_mark: sessionUser.isAdmin ? seed.brandMark : "CF",
          headline: sessionUser.isAdmin ? seed.headline : "Creator",
        })
        .select("*")
        .single();
      if (minErr || !minimalCreated) {
        throw new Error(
          minErr?.message ||
            createErr?.message ||
            "Gagal membuat profil awal di Supabase."
        );
      }
      profileRow = minimalCreated;
    } else {
      profileRow = created;
    }
  }

  const { data: projectRows } = await supabase
    .from("projects")
    .select("*")
    .eq("user_id", sessionUser.userId)
    .order("display_order", { ascending: true });

  return {
    profile: mapDbProfile(profileRow as Record<string, unknown>),
    projects: (projectRows ?? []).map((r) =>
      mapDbProject(r as Record<string, unknown>)
    ),
  };
}

export async function saveUserProfile(
  tokens: { localUserId?: string; supabaseAccessToken?: string },
  patch: ProfileUpdateInput
) {
  const sessionUser = await getCurrentSessionUser(tokens);
  if (!sessionUser) throw new Error("UNAUTHORIZED");

  if (sessionUser.mode === "local") {
    return updateLocalProfile(sessionUser.userId, patch);
  }

  const supabase = createServerSupabaseClient(tokens.supabaseAccessToken)!;
  const { data, error } = await supabase
    .from("profiles")
    .update(toDbProfilePatch(patch))
    .eq("user_id", sessionUser.userId)
    .select("*")
    .single();
  if (error || !data) throw new Error(error?.message || "Failed to update profile.");
  return mapDbProfile(data as Record<string, unknown>);
}

export async function createUserProject(
  tokens: { localUserId?: string; supabaseAccessToken?: string },
  input: ProjectUpsertInput
) {
  const sessionUser = await getCurrentSessionUser(tokens);
  if (!sessionUser) throw new Error("UNAUTHORIZED");

  if (sessionUser.mode === "local") {
    return createLocalProject(sessionUser.userId, input);
  }

  const supabase = createServerSupabaseClient(tokens.supabaseAccessToken)!;
  const { data, error } = await supabase
    .from("projects")
    .insert({
      user_id: sessionUser.userId,
      title: input.title,
      summary: input.summary,
      category: input.category,
      year: input.year,
      client: input.client,
      tags: input.tags,
      image_url: input.imageUrl,
      live_url: input.liveUrl,
      repo_url: input.repoUrl,
      metrics_highlight: input.metricsHighlight,
      display_order: input.displayOrder,
      is_published: input.isPublished,
    })
    .select("*")
    .single();
  if (error || !data) throw new Error(error?.message || "Failed to create project.");
  return mapDbProject(data as Record<string, unknown>);
}

export async function updateUserProject(
  tokens: { localUserId?: string; supabaseAccessToken?: string },
  projectId: string,
  input: Partial<ProjectUpsertInput>
) {
  const sessionUser = await getCurrentSessionUser(tokens);
  if (!sessionUser) throw new Error("UNAUTHORIZED");

  if (sessionUser.mode === "local") {
    return updateLocalProject(sessionUser.userId, projectId, input);
  }

  const supabase = createServerSupabaseClient(tokens.supabaseAccessToken)!;
  const patch: Record<string, unknown> = {};
  if (input.title !== undefined) patch.title = input.title;
  if (input.summary !== undefined) patch.summary = input.summary;
  if (input.category !== undefined) patch.category = input.category;
  if (input.year !== undefined) patch.year = input.year;
  if (input.client !== undefined) patch.client = input.client;
  if (input.tags !== undefined) patch.tags = input.tags;
  if (input.imageUrl !== undefined) patch.image_url = input.imageUrl;
  if (input.liveUrl !== undefined) patch.live_url = input.liveUrl;
  if (input.repoUrl !== undefined) patch.repo_url = input.repoUrl;
  if (input.metricsHighlight !== undefined)
    patch.metrics_highlight = input.metricsHighlight;
  if (input.displayOrder !== undefined) patch.display_order = input.displayOrder;
  if (input.isPublished !== undefined) patch.is_published = input.isPublished;

  const { data, error } = await supabase
    .from("projects")
    .update(patch)
    .eq("id", projectId)
    .eq("user_id", sessionUser.userId)
    .select("*")
    .single();
  if (error || !data) throw new Error(error?.message || "Failed to update project.");
  return mapDbProject(data as Record<string, unknown>);
}

export async function removeUserProject(
  tokens: { localUserId?: string; supabaseAccessToken?: string },
  projectId: string
) {
  const sessionUser = await getCurrentSessionUser(tokens);
  if (!sessionUser) throw new Error("UNAUTHORIZED");

  if (sessionUser.mode === "local") {
    return deleteLocalProject(sessionUser.userId, projectId);
  }

  const supabase = createServerSupabaseClient(tokens.supabaseAccessToken)!;
  const { error } = await supabase
    .from("projects")
    .delete()
    .eq("id", projectId)
    .eq("user_id", sessionUser.userId);
  if (error) throw new Error(error.message);
}
