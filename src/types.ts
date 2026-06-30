export type CategoryId = 'stats' | 'manual' | 'vaccine' | 'info';

export interface SiteItem {
  id: string;
  name: string;
  url: string;
  category: CategoryId;
  description: string;
}

export interface CategoryInfo {
  id: CategoryId;
  name: string;
  description: string;
  colorTheme: {
    bgLight: string;
    border: string;
    text: string;
    badgeBg: string;
    badgeText: string;
    iconBg: string;
    iconColor: string;
    accentColor: string;
    shadowColor: string;
  };
}
