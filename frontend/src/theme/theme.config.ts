export type ThemeConfig = {
  projectName: string;
  displayName: string;
  domain: string;
  designTemplateId?: string;
  designTemplateName?: string;
  style: string;
  styleDescription?: string;
  colors: Record<string, string>;
  radius: string;
  density: string;
  vector: string;
  vectorFamily?: string;
  illustration?: {
    title: string;
    motifs: string[];
  };
  sidebarVariant: string;
  cardStyle: string;
  layout?: Record<string, string>;
};

export const themeConfig: ThemeConfig = {
  "projectName": "cart-management-system",
  "displayName": "Cart Management",
  "domain": "retail-cart",
  "designTemplateId": "retail-process-board",
  "designTemplateName": "Cart Management Process Board",
  "style": "retail-major-project",
  "styleDescription": "Cart Management layout with retail-dashboard visuals and domain-specific controls.",
  "colors": {
    "primary": "#c2410c",
    "accent": "#2563eb",
    "background": "#fff7ed",
    "surface": "#ffffff",
    "muted": "#fed7aa",
    "text": "#111827"
  },
  "radius": "10px",
  "density": "comfortable",
  "vector": "retail-dashboard",
  "vectorFamily": "retail-cart",
  "illustration": {
    "title": "Cart Management visual",
    "motifs": [
      "Cart Products",
      "Cart Customers",
      "Cart Orders",
      "Cart Payments"
    ]
  },
  "sidebarVariant": "process-board",
  "cardStyle": "insight-panel",
  "layout": {
    "variant": "process-board"
  }
};
