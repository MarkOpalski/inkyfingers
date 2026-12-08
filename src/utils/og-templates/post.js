import satori from "satori";
import { SITE } from "@/config";
import { formatDate } from "@/utils/formatDate";
import loadGoogleFonts, { FIELD_NOTES_OG_FONTS } from "../loadGoogleFont";

// Share image for a post, styled like the site and the default share image
// (public/field-notes-og.jpg): page background, mono label in the accent
// ink, sans title, a hairline rule, then the byline and date.
// Colours are the light-theme tokens in src/styles/global.css.
const COLORS = {
  page: "#f7f7f4", // --page
  accentInk: "#184f95", // --accent-ink
  textPrimary: "#0b0b0b", // --text-primary
  textSecondary: "#52514e", // --text-secondary
  textMuted: "#6b6963", // --text-muted
  rule: "#d3d2c9", // --gridline-strong
};

export default async post => {
  const label = SITE.title.toUpperCase();
  const date = formatDate(post.data.pubDatetime, post.data.timezone).display;
  const author = post.data.author;
  // Non-breaking hyphens keep hyphenated words (e.g. "Non-Negotiable") on one line.
  const title = post.data.title.replace(/-/g, "\u2011");

  return satori(
    {
      type: "div",
      props: {
        style: {
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: COLORS.page,
          padding: "88px 96px 72px",
        },
        children: [
          {
            type: "div",
            props: {
              style: { display: "flex", flexDirection: "column" },
              children: [
                {
                  type: "div",
                  props: {
                    style: {
                      fontFamily: "IBM Plex Mono",
                      fontWeight: 500,
                      fontSize: 26,
                      letterSpacing: 3,
                      color: COLORS.accentInk,
                      marginBottom: 28,
                    },
                    children: label,
                  },
                },
                {
                  type: "div",
                  props: {
                    style: {
                      fontFamily: "Inter",
                      fontWeight: 700,
                      fontSize: 68,
                      lineHeight: 1.12,
                      letterSpacing: -1,
                      color: COLORS.textPrimary,
                      lineClamp: 3,
                      display: "block",
                    },
                    children: title,
                  },
                },
              ],
            },
          },
          {
            type: "div",
            props: {
              style: {
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderTop: `2px solid ${COLORS.rule}`,
                paddingTop: 30,
              },
              children: [
                {
                  type: "div",
                  props: {
                    style: {
                      fontFamily: "Charis SIL",
                      fontSize: 36,
                      color: COLORS.textSecondary,
                    },
                    children: author,
                  },
                },
                {
                  type: "div",
                  props: {
                    style: {
                      fontFamily: "IBM Plex Mono",
                      fontWeight: 500,
                      fontSize: 24,
                      color: COLORS.textMuted,
                    },
                    children: date,
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      width: 1200,
      height: 630,
      embedFont: true,
      fonts: await loadGoogleFonts(
        label + title + author + date,
        FIELD_NOTES_OG_FONTS
      ),
    }
  );
};
