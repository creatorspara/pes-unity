export interface AdsterraBannerConfig {
  key: string;
  width: number;
  height: number;
  scriptUrl: string;
}

export type AdBannerFormat = "160x300" | "468x60" | "728x90" | "320x50";

export interface AdsterraDirectLinkConfig {
  enabled: boolean;
  url: string;
  label: string;
  shortLabel: string;
}

export interface AdsterraConfig {
  enabled: boolean;
  socialBar: {
    enabled: boolean;
    scriptUrl: string;
  };
  popunder: {
    enabled: boolean;
    scriptUrl: string;
  };
  native: {
    enabled: boolean;
    containerId: string;
    scriptUrl: string;
  };
  directLink: AdsterraDirectLinkConfig;
  smartlink: AdsterraDirectLinkConfig;
  banners: Record<AdBannerFormat, AdsterraBannerConfig>;
}

export const ADSTERRA_CONFIG: AdsterraConfig = {
  // Global ad delivery master toggle
  enabled: true,

  // A. Social Bar — ENABLED globally
  socialBar: {
    enabled: true,
    scriptUrl: "https://bauval.org/14/491807f6306dcc65df73c8e0d77e16f6",
  },

  // B. Popunder — ENABLED (Adsterra JavaScript SYNC Popunder)
  popunder: {
    enabled: true,
    scriptUrl: "https://abscloud.org/1/5eaf6cc88d27e2bdca76a02f9c173e9d",
  },

  // C. Native Banner — ENABLED in suitable content sections
  native: {
    enabled: true,
    containerId: "container-23c3a4cc568a89d1846694c61794e1a9",
    scriptUrl: "https://bauval.org/21/23c3a4cc568a89d1846694c61794e1a9",
  },

  // D. Adsterra Smartlink / Direct Link — ENABLED as a clickable sponsored destination
  smartlink: {
    enabled: true,
    url: "https://araplhn.org/4/1d491c719356f757de40d7dc5e167950",
    label: "Explore Gaming Deals & Partner Offers",
    shortLabel: "Sponsored Partner",
  },

  // Direct Link alias pointing to the same Smartlink configuration
  directLink: {
    enabled: true,
    url: "https://araplhn.org/4/1d491c719356f757de40d7dc5e167950",
    label: "Explore Gaming Deals & Partner Offers",
    shortLabel: "Sponsored Partner",
  },

  // Standard Display Iframe Banners
  banners: {
    // D. 160×300 Desktop Sidebar
    "160x300": {
      key: "5f5ab79fadccbbb68043304b9792c8ea",
      width: 160,
      height: 300,
      scriptUrl: "https://bauval.org/22/5f5ab79fadccbbb68043304b9792c8ea",
    },
    // E. 468×60 Desktop/Tablet Content
    "468x60": {
      key: "4e464ab5cac3cc862cf458fe364db3cc",
      width: 468,
      height: 60,
      scriptUrl: "https://bauval.org/22/4e464ab5cac3cc862cf458fe364db3cc",
    },
    // F. 728×90 Desktop Header/Content
    "728x90": {
      key: "33a715d6cb592acaa90e63ea72b3ef68",
      width: 728,
      height: 90,
      scriptUrl: "https://bauval.org/22/33a715d6cb592acaa90e63ea72b3ef68",
    },
    // G. 320×50 Mobile Banner
    "320x50": {
      key: "ecbf522d39fbe1099ab0d88dae5ce865",
      width: 320,
      height: 50,
      scriptUrl: "https://bauval.org/22/ecbf522d39fbe1099ab0d88dae5ce865",
    },
  },
};
