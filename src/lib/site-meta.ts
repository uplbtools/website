export const SITE_ORIGIN = "https://www.uplb.tools";
export const SITE_NAME = "UPLB Tools";

export const DEFAULT_TITLE = "uplb.tools | Free campus tools for UP Los Baños";
export const DEFAULT_DESCRIPTION =
  "Open-source student apps for UPLB. Use Room TBA for campus rooms and Elbi GradeSim for GWA and graduation planning.";

export const DEFAULT_OG_IMAGE = "/og.jpg";
export const DEFAULT_OG_IMAGE_ALT =
  "uplb.tools preview showing Room TBA and Elbi GradeSim for UP Los Baños students";
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

export function absoluteUrl(path: string, origin = SITE_ORIGIN): string {
  return new URL(path, origin).href;
}
