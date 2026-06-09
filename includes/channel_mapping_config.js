// Channel mapping configuration.
// Used by stg_cm360__dim_channels to resolve channel per placement.
//
// Two tiers:
//   1. SITE_CHANNELS — unambiguous sites that always map to the same channel
//   2. PLACEMENT_PATTERNS — keywords in placement name that refine DSP/platform sites
//
// If neither matches, the placement defaults to 'Display'.

const DEFAULT_CHANNEL = "Other";

// Matched with lower(site_name) like pattern. Use % wildcards for partial matches.
const SITE_CHANNELS = [
  // Search
  { pattern: "google ads", channel: "Search" },

  // Social
  { pattern: "%facebook%", channel: "Social" },
  { pattern: "%meta%", channel: "Social" },
  { pattern: "%linkedin%", channel: "Social" },

  // Trade Media
  { pattern: "insurance times", channel: "Trade Media" },
  { pattern: "insurance age", channel: "Trade Media" },
  { pattern: "irish broker", channel: "Trade Media" },
  { pattern: "fortune", channel: "Trade Media" },
  { pattern: "%usine nouvelle%", channel: "Trade Media" },
  { pattern: "%argusdelassurance%", channel: "Trade Media" },

  // Direct buy publishers (site name indicates channel)
  { pattern: "display -%", channel: "Display" },
];

// Checked against lower(placement_name). Order matters — first match wins.
const PLACEMENT_PATTERNS = [
  { pattern: "%ctv%", channel: "Video" },
  { pattern: "%video%", channel: "Video" },
  { pattern: "%audio%", channel: "Audio" },
  { pattern: "%native%", channel: "Native" },
  { pattern: "%display%", channel: "Display" },
  { pattern: "%dooh%", channel: "Display" },
];


// Derive unique channel list from all three sources (site, placement, default).
const ALL_CHANNELS = [
  ...new Set([
    ...SITE_CHANNELS.map((s) => s.channel),
    ...PLACEMENT_PATTERNS.map((p) => p.channel),
    DEFAULT_CHANNEL,
  ]),
].sort();


module.exports = {
  DEFAULT_CHANNEL,
  SITE_CHANNELS,
  PLACEMENT_PATTERNS,
  ALL_CHANNELS
};
