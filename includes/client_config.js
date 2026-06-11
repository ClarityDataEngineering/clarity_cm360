// Client config format:
// {
//   client_key: {
//     advertiser_id: 12345678 (CM360 advertiser ID),
//     project: 'GCP project to write tables to',
//     dataset: 'BigQuery dataset name',
//     type: 'standard' (clarity-paid project) | 'analytics' (client's own GCP project),
//     extract_naming: false (reserved for naming convention extraction),
//   }
// }

const CLIENTS = {
  chubb: {
    advertiser_id: 16726778,
    project: 'chubb-analytics',
    dataset: 'cm360_raw',
    type: 'analytics',
    extract_naming: false,
  },
};


// These marts are replicated in the clients dataset / project 
const CORE_MARTS = [
  {
    name: "final_cm360__daily_performance",
    partition_by: "event_date",
    cluster_by: ["campaign_id", "placement_id"],
    unique_key: ["event_date", "campaign_id", "placement_id", "ad_id", "rendering_id", "browser_platform_id", "operating_system_id", "country_code", "dma_id"],
    date_column: "event_date",
    description: (clientName) =>
      `Daily CM360 delivery performance for ${clientName}. Contains impressions, clicks, media spend, viewability, and user metrics at the most granular level: campaign, placement, ad, creative, device, and geo dimensions. One row per unique combination of date and all dimensions. Does not include conversion metrics — use final_cm360__daily_media_performance or final_cm360__daily_conversions for attributed conversions. Source: Campaign Manager 360 Data Transfer Service.`,
  },
  {
    name: "final_cm360__attribution_paths",
    partition_by: "conversion_date",
    cluster_by: ["attribution_window_days"],
    unique_key: ["user_id", "conversion_timestamp", "activity_id", "attribution_window_days"],
    date_column: "conversion_date",
    description: (clientName) =>
      `Conversion journey paths for ${clientName}. One row per conversion per attribution window (30, 60, 90 days). Contains the full touchpoint path (channel sequence), first and last touch details, journey length, and attributed revenue/cost under four models: linear, first-touch, last-touch, and u-shaped. Only includes conversions from consented users with at least one matched touchpoint. Source: Campaign Manager 360 Data Transfer Service.`,
  },
  {
    name: "final_cm360__attribution_touchpoint_credit",
    partition_by: "conversion_date",
    cluster_by: ["touchpoint_channel", "attribution_window_days"],
    unique_key: ["user_id", "conversion_timestamp", "activity_id", "attribution_window_days", "touchpoint_timestamp"],
    date_column: "conversion_date",
    description: (clientName) =>
      `Per-touchpoint attribution credit for ${clientName}. One row per touchpoint per conversion per attribution window (30, 60, 90 days). Shows the fractional credit each touchpoint receives under four attribution models: linear, first-touch, last-touch, and u-shaped. Aggregate by channel, campaign, site, or placement to calculate attributed conversions and revenue. Includes touchpoint IDs (campaign_id, site_id, placement_id) for reliable joins to delivery tables. Source: Campaign Manager 360 Data Transfer Service.`,
  },
  {
    name: "final_cm360__daily_campaign_summary",
    partition_by: "event_date",
    cluster_by: ["campaign_id", "channel"],
    unique_key: ["event_date", "advertiser_id", "campaign_id", "channel"],
    date_column: "event_date",
    description: (clientName) =>
      `Daily campaign-level summary for ${clientName} combining delivery metrics and 90-day attributed conversions. Grain: date, campaign, channel. Contains impressions, clicks, media spend, viewability, and attributed conversions/revenue under four models (linear, first-touch, last-touch, u-shaped). All metrics are additive — fractional metrics (CTR, CPA, ROAS) should be calculated in the BI layer. Source: Campaign Manager 360 Data Transfer Service.`,
  },
  {
    name: "final_cm360__daily_media_performance",
    partition_by: "event_date",
    cluster_by: ["campaign_id", "site_id_dcm"],
    unique_key: ["event_date", "advertiser_id", "campaign_id", "site_id_dcm", "placement_id"],
    date_column: "event_date",
    description: (clientName) =>
      `Daily media performance for ${clientName} at site and placement level, combining delivery metrics with 90-day attributed conversions. Grain: date, campaign, site, placement. Contains impressions, clicks, media spend, viewability, and attributed conversions/revenue under four models (linear, first-touch, last-touch, u-shaped). Primary table for media reporting dashboards. All metrics are additive — fractional metrics should be calculated in the BI layer. Source: Campaign Manager 360 Data Transfer Service.`,
  },
  {
    name: "final_cm360__daily_conversions",
    partition_by: "event_date",
    cluster_by: ["campaign_id", "activity_id"],
    unique_key: ["event_date", "advertiser_id", "campaign_id", "site_id_dcm", "placement_id", "activity_id"],
    date_column: "event_date",
    description: (clientName) =>
      `Daily attributed conversions for ${clientName} broken down by Floodlight activity. Grain: date, campaign, site, placement, floodlight activity. Contains attributed conversions and revenue under four models (linear, first-touch, last-touch, u-shaped) with a 90-day attribution window. Includes attribution type (post-click vs post-impression) and floodlight activity dimensions (name, category, type). No delivery metrics — join to final_cm360__daily_media_performance on date, campaign_id, site_id_dcm, and placement_id for combined reporting. Source: Campaign Manager 360 Data Transfer Service.`,
  },
];

module.exports = {
  CLIENTS,
  CORE_MARTS,
};
