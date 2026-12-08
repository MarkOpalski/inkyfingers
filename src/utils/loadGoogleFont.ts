async function loadGoogleFont(
  font: string,
  text: string,
  weight: number
): Promise<ArrayBuffer> {
  const API = `https://fonts.googleapis.com/css2?family=${font}:wght@${weight}&text=${encodeURIComponent(text)}`;

  const css = await (
    await fetch(API, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Macintosh; U; Intel Mac OS X 10_6_8; de-at) AppleWebKit/533.21.1 (KHTML, like Gecko) Version/5.0.5 Safari/533.21.1",
      },
    })
  ).text();

  const resource = css.match(
    /src: url\((.+?)\) format\('(opentype|truetype)'\)/
  );

  if (!resource) throw new Error("Failed to download dynamic font");

  const res = await fetch(resource[1]);

  if (!res.ok) {
    throw new Error("Failed to download dynamic font. Status: " + res.status);
  }

  return res.arrayBuffer();
}

type FontConfig = {
  name: string;
  font: string; // Google Fonts family, "+" for spaces
  weight: number;
  style: string;
};

const DEFAULT_FONTS: FontConfig[] = [
  {
    name: "IBM Plex Mono",
    font: "IBM+Plex+Mono",
    weight: 400,
    style: "normal",
  },
  { name: "IBM Plex Mono", font: "IBM+Plex+Mono", weight: 700, style: "bold" },
];

/**
 * Fonts for the post share images, standing in for the site's system font
 * stacks (the build host has no system fonts): Inter for the sans title,
 * IBM Plex Mono for the mono label and date, Charis SIL (a Charter
 * derivative) for the serif byline.
 */
export const FIELD_NOTES_OG_FONTS: FontConfig[] = [
  { name: "Inter", font: "Inter", weight: 700, style: "normal" },
  {
    name: "IBM Plex Mono",
    font: "IBM+Plex+Mono",
    weight: 500,
    style: "normal",
  },
  { name: "Charis SIL", font: "Charis+SIL", weight: 400, style: "normal" },
];

async function loadGoogleFonts(
  text: string,
  fontsConfig: FontConfig[] = DEFAULT_FONTS
): Promise<
  Array<{ name: string; data: ArrayBuffer; weight: number; style: string }>
> {
  const fonts = await Promise.all(
    fontsConfig.map(async ({ name, font, weight, style }) => {
      const data = await loadGoogleFont(font, text, weight);
      return { name, data, weight, style };
    })
  );

  return fonts;
}

export default loadGoogleFonts;
