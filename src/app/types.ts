export interface Theme {
  id: string;
  name: string;
  description: string;
  category: string;
  industry: string;
  style: string;
  thumbnail: string;
  pages: string[];
  featured?: boolean;
}

export interface Website {
  id: string;
  name: string;
  themeId: string;
  themeName: string;
  subdomain: string;
  status: 'draft' | 'published' | 'offline';
  createdAt: string;
  lastEdited: string;
  thumbnail: string;
  customDomain?: string;
}

export interface ContentBlock {
  id: string;
  type: 'heading' | 'paragraph' | 'image' | 'button' | 'hero' | 'features' | 'testimonials' | 'contact';
  content: any;
  page: string;
}

export interface DeploymentConfig {
  type: 'platform' | 'ftp' | 'domain';
  subdomain?: string;
  customDomain?: string;
  ftpHost?: string;
  ftpUsername?: string;
  ftpPassword?: string;
}

export interface Subscription {
  plan: 'free' | 'starter' | 'professional' | 'enterprise';
  status: 'trial' | 'active' | 'cancelled' | 'expired';
  trialEndsAt?: string;
  currentPeriodEnd?: string;
}
