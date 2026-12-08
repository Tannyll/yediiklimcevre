const BLOB_BASE = "https://dgsqp3lcdfikiyjy.public.blob.vercel-storage.com/yediiklim/images";

export const SITE_MEDIA = {
  heroForest: `${BLOB_BASE}/hero-forest.jpg`,
  canopyForest: `${BLOB_BASE}/canopy-forest.jpg`,
  energyWind: `${BLOB_BASE}/energy-wind.jpg`,
  gridInfrastructure: `${BLOB_BASE}/grid-infrastructure.jpg`,
  solarFacility: `${BLOB_BASE}/solar-facility.jpg`,
} as const;

export const MEDIA_PRESETS = [
  { label: "Orman & Doğa", src: SITE_MEDIA.heroForest },
  { label: "Rüzgar Enerjisi", src: SITE_MEDIA.energyWind },
  { label: "Güneş Enerjisi", src: SITE_MEDIA.solarFacility },
  { label: "Sanayi & Altyapı", src: SITE_MEDIA.gridInfrastructure },
  { label: "Ekosistem", src: SITE_MEDIA.canopyForest },
] as const;
