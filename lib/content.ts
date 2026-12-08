import siteContent from "@/content/site.json";

export type ServiceTime = { label: string; time: string };
export type Ministry = { name: string; description: string; status?: string };
export type ChurchEvent = { title: string; date: string; description: string; link?: string };
export type Sermon = { title: string; speaker?: string; date: string; url?: string; description?: string };
export type SiteContent = {
  churchName: string; shortName: string; eyebrow: string; heroTitle: string; heroText: string;
  serviceTimes: ServiceTime[]; address: string; phone: string; email: string; whatsapp: string;
  youtube: string; instagram: string; facebook: string; aboutIntro: string; mission: string;
  vision: string; history: string; welcomeMessage: string; ministries: Ministry[];
  events: ChurchEvent[]; sermons: Sermon[]; announcements: string[];
  giving: { intro: string; bankName: string; accountName: string; accountNumber: string };
  livestreamUrl: string; lastUpdated: string;
};
export const content = siteContent as SiteContent;
