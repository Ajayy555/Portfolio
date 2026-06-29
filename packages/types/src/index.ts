export type AvatarState = "idle" | "listening" | "thinking" | "speaking" | "success" | "error";

export type ProjectStatus = "draft" | "published" | "archived";
export type LeadStatus = "new" | "qualified" | "contacted" | "booked" | "closed" | "spam";
export type MessageRole = "user" | "assistant" | "system" | "tool";

export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle?: string | null;
  summary?: string | null;
  problem?: string | null;
  solution?: string | null;
  role?: string | null;
  impact?: string | null;
  tech_stack: string[];
  live_url?: string | null;
  repo_url?: string | null;
  cover_image_url?: string | null;
  featured: boolean;
  status: ProjectStatus;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  location?: string | null;
  summary?: string | null;
  highlights: string[];
  start_date?: string | null;
  end_date?: string | null;
  is_current: boolean;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  level: number;
  featured: boolean;
}

export interface Service {
  id: string;
  slug: string;
  title: string;
  description?: string | null;
  deliverables: string[];
  starting_price?: string | null;
  featured: boolean;
}

export interface Testimonial {
  id: string;
  person_name: string;
  person_title?: string | null;
  company?: string | null;
  quote: string;
  avatar_url?: string | null;
  featured: boolean;
}

export interface PortfolioProfile {
  id: string;
  display_name: string;
  headline?: string | null;
  bio?: string | null;
  location?: string | null;
  email?: string | null;
  avatar_url?: string | null;
  social_links: Record<string, string>;
}

export interface PortfolioPayload {
  profile: PortfolioProfile | null;
  projects: Project[];
  experiences: Experience[];
  skills: Skill[];
  services: Service[];
  testimonials: Testimonial[];
}

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  created_at: string;
}

export interface LeadInput {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  role?: string;
  budget?: string;
  timeline?: string;
  need_summary?: string;
  source?: string;
}

export interface ApiResponse<T> {
  data: T;
  error: null;
}

export interface ApiErrorResponse {
  data: null;
  error: {
    message: string;
    code?: string;
  };
}
