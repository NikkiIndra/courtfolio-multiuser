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
  listLocalCreators,
  registerLocalUser,
  slugifyName,
  updateLocalProfile,
  updateLocalProject,
} from "@/lib/local-store";
import { DEFAULT_PROFILES } from "@/lib/seed-data";

export const SUPABASE_TOKEN_COOKIE = "courtfolio_sb_token";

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
    accentColor: String(row.accent_color ?? "#FACC15"),
    courtBlueColor: String(row.court_blue_color ?? "#0B3B8C"),
    socialGithub: String(row.social_github ?? ""),
    socialLinkedin: String(row.social_linkedin ?? ""),
    socialInstagram: String(row.social_instagram ?? ""),
    socialWebsite: String(row.social_website ?? ""),
    statYears: String(row.stat_years ?? "05+"),
    statProjects: String(row.stat_projects ?? "12"),
    statFocus: String(row.stat_focus ?? "99"),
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
  if (patch.accentColor !== undefined) map.accent_color = patch.accentColor;
  if (patch.courtBlueColor !== undefined)
    map.court_blue_color = patch.courtBlueColor;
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
    availableCreators: profiles.map((p) => ({
      slug: p.slug,
      fullName: p.fullName,
      headline: p.headline,
      brandMark: p.brandMark,
    })),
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
    .select("slug, full_name")
    .eq("user_id", userRes.user.id)
    .maybeSingle();

  return {
    userId: userRes.user.id,
    email: userRes.user.email ?? "",
    slug: String(profileRow?.slug ?? slugifyName(userRes.user.email ?? "user")),
    fullName: String(profileRow?.full_name ?? "Creator"),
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
    throw new Error(error?.message || "Invalid Supabase credentials.");
  }

  const authed = createServerSupabaseClient(data.session.access_token)!;
  const { data: profileRow } = await authed
    .from("profiles")
    .select("slug, full_name")
    .eq("user_id", data.user.id)
    .maybeSingle();

  return {
    user: {
      userId: data.user.id,
      email: data.user.email ?? email,
      slug: String(profileRow?.slug ?? slugifyName(email.split("@")[0])),
      fullName: String(profileRow?.full_name ?? "Creator"),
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
    throw new Error(error?.message || "Unable to register user in Supabase.");
  }
  if (!data.session) {
    throw new Error(
      "Account created. Please verify your email in Supabase before logging in."
    );
  }

  const authed = createServerSupabaseClient(data.session.access_token)!;
  const slug = `${slugifyName(input.fullName)}-${data.user.id.slice(0, 4)}`;
  const defaults = DEFAULT_PROFILES[0];
  await authed.from("profiles").insert({
    user_id: data.user.id,
    slug,
    email: input.email,
    full_name: input.fullName,
    brand_mark: input.fullName.slice(0, 2).toUpperCase() || "CF",
    headline: input.headline || defaults.headline,
  });

  return {
    user: {
      userId: data.user.id,
      email: input.email,
      slug,
      fullName: input.fullName,
      mode: "supabase" as const,
    },
    accessToken: data.session.access_token,
  };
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
  const { data: profileRow, error: profErr } = await supabase
    .from("profiles")
    .select("*")
    .eq("user_id", sessionUser.userId)
    .single();
  if (profErr || !profileRow) throw new Error("Profile not found.");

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
