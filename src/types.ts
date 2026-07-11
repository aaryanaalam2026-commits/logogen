/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface LogoConfig {
  businessName: string;
  businessSlogan: string;
  industry: string;
  logoStyle: string;
  primaryColor: string;
  secondaryColor: string;
  typography: string;
  iconStyle: string;
  logoShape: string;
  logoSize: number;
  transparent: boolean;
  background: string;
}

export interface LogoResult {
  id: string;
  svgContent: string;
  name: string;
  slogan: string;
  style: string;
  industry: string;
  primaryColor: string;
  secondaryColor: string;
  prompt: string;
  explanation: string;
  isFavorite?: boolean;
  timestamp: string;
}

export interface LogoTemplate {
  id: string;
  name: string;
  industry: string;
  style: string;
  colors: string[];
  description: string;
  config: LogoConfig;
}

export interface BlogArticle {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  date: string;
  readTime: string;
  author: string;
  authorRole: string;
  category: string;
  image: string;
  tags: string[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
}
