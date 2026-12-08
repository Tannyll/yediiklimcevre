export const PANEL_BASE_PATH = "/vega" as const;

export const PANEL_PATHS = {
  root: PANEL_BASE_PATH,
  login: `${PANEL_BASE_PATH}/giris`,
  projects: `${PANEL_BASE_PATH}/projeler`,
  newProject: `${PANEL_BASE_PATH}/projeler/yeni`,
  editProject: (id: string) => `${PANEL_BASE_PATH}/projeler/${id}`,
  articles: `${PANEL_BASE_PATH}/mevzuat`,
  newArticle: `${PANEL_BASE_PATH}/mevzuat/yeni`,
  editArticle: (slug: string) => `${PANEL_BASE_PATH}/mevzuat/${slug}`,
  certifications: `${PANEL_BASE_PATH}/belgeler`,
  newCertification: `${PANEL_BASE_PATH}/belgeler/yeni`,
  editCertification: (id: string) => `${PANEL_BASE_PATH}/belgeler/${id}`,
  heroSlides: `${PANEL_BASE_PATH}/vitrin`,
  requests: `${PANEL_BASE_PATH}/talepler`,
  settings: `${PANEL_BASE_PATH}/ayarlar`,
} as const;
