export interface SkillGroupItem {
  title: string;
  targetRole: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  org: string;
  period: string;
  points: string[];
}

export interface EducationItem {
  school: string;
  degree: string;
  period: string;
  highlight: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  context: string;
}

export interface PortfolioProfile {
  id: string;
  userId: string;
  slug: string;
  email: string;
  fullName: string;
  brandMark: string;
  headline: string;
  heroKicker: string;
  heroTitle: string;
  heroSubtitle: string;
  bio: string;
  location: string;
  availabilityLabel: string;
  ctaPrimaryText: string;
  ctaSecondaryText: string;
  heroVideoUrl: string;
  heroPosterUrl: string;
  avatarUrl?: string;
  themeMode: "light" | "dark";
  accentColor: string;
  courtBlueColor: string;
  textColor?: string;
  socialGithub: string;
  socialLinkedin: string;
  socialInstagram: string;
  socialWebsite: string;
  whatsappNumber?: string;
  cvUrl?: string;
  aboutApproachTitle?: string;
  aboutApproachBody?: string;
  aboutValueTitle?: string;
  aboutValueBody?: string;
  skillsGroups?: SkillGroupItem[];
  experiences?: ExperienceItem[];
  education?: EducationItem[];
  testimonials?: TestimonialItem[];
  approvalStatus: "pending" | "approved" | "rejected";
  isAdmin: boolean;
  statYears: string;
  statProjects: string;
  statFocus: string;
  isFeatured: boolean;
  updatedAt: string;
}

export interface PortfolioProject {
  id: string;
  userId: string;
  title: string;
  summary: string;
  category: string;
  year: string;
  client: string;
  tags: string[];
  imageUrl: string;
  liveUrl: string;
  repoUrl: string;
  metricsHighlight: string;
  displayOrder: number;
  isPublished: boolean;
  updatedAt: string;
}

export interface PublicPortfolioBundle {
  profile: PortfolioProfile;
  projects: PortfolioProject[];
}

export interface LocalAccountRecord {
  userId: string;
  email: string;
  password: string;
  slug: string;
}

export interface AuthUserSession {
  userId: string;
  email: string;
  slug: string;
  fullName: string;
  isAdmin: boolean;
  approvalStatus: "pending" | "approved" | "rejected";
  mode: "supabase" | "local";
}

export type ProfileUpdateInput = Partial<
  Omit<PortfolioProfile, "id" | "userId" | "email" | "updatedAt">
>;

export type ProjectUpsertInput = {
  title: string;
  summary: string;
  category: string;
  year: string;
  client: string;
  tags: string[];
  imageUrl: string;
  liveUrl: string;
  repoUrl: string;
  metricsHighlight: string;
  displayOrder: number;
  isPublished: boolean;
};
