// Build CASE WHEN from config arrays
const siteWhenClauses = channel_mapping_config.SITE_CHANNELS.map(
  (s) => `    when lower(s.site_name) like '${s.pattern}' then '${s.channel}'`
).join("\n");

const placementWhenClauses = channel_mapping_config.PLACEMENT_PATTERNS.map(
  (p) => `    when lower(p.placement_name) like '${p.pattern}' then '${p.channel}'`
).join("\n");

const channelCase = `case
    -- Site-level mapping (unambiguous sites)
${siteWhenClauses}

    -- Placement name refinement (DSP/platform sites)
${placementWhenClauses}

    -- Default
    else '${channel_mapping_config.DEFAULT_CHANNEL}'
  end`;

publish("stg_cm360__dim_channels", {
  type: "table",
  schema: project_config.STAGING_DATASET,
  description:
    "Channel dimension resolved per placement. Unambiguous sites (e.g. Google Ads, Meta) map directly to a channel. DSP/platform sites (e.g. StackAdapt) are refined by keywords in the placement name. Falls back to Other if no match. Mapping maintained in includes/channel_mapping_config.js.",
  bigquery: {
    labels: {
      layer: "staging",
      table_name: "stg_cm360__dim_channels",
      project: `cm360_${project_config.CAMPAIGN_MANAGER_ACCOUNT_ID}`,
    },
  },
  tags: ["staging", "dimension"],
}).query(
  (ctx) => `
select
  s.site_id_dcm,
  s.site_name,
  p.placement_id,
  p.placement_name,
  ${channelCase} as channel
from
  ${ctx.ref("stg_cm360__dim_sites")} s
inner join ${ctx.ref("stg_cm360__dim_placements")} p
  on s.site_id_dcm = p.site_id_dcm`
);
