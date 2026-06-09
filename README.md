# Clarity CM360 Dataform Model

Dataform project for processing Campaign Manager 360 (CM360) data transfer service (DTS) exports. This is the agency-level model — one CM360 account (`2605415`), with an advertiser per client. Client-specific reporting tables are generated from a central config.

## Project Structure

```
definitions/
  1. marts/
    core/                          # Base mart tables (all advertisers)
    clients/                       # Config-driven per-client filtered tables
  2. intermediate/                 # Enriched events, user journeys
  3. staging/                      # Standardised event + dimension tables
  4. sources/                      # Raw source declarations + seed tables
includes/
  project_config.js                # Datasets, account ID, incremental settings
  client_config.js                 # Client definitions + core mart registry
  channel_config.js                # Site and placement channel mapping rules
  helpers.js                       # Table name helper
```

## Data Flow

```
Raw DTS Tables (p_activity, p_click, p_impression + 13 match tables)
    |
Staging (standardise columns, cast types, filter _LATEST_DATE)
    |
Intermediate
    ├── int_cm360__events_union         Clicks + impressions unionised
    ├── int_cm360__events_enriched      Union + all dimension joins + cost calculation
    └── int_cm360__user_journeys        Conversions joined to touchpoints (30/60/90 day windows)
    |
Marts (Core)
    ├── final_daily_performance              Full granular delivery metrics (no conversions)
    ├── final_daily_media_performance         Site/placement delivery + attributed conversions
    ├── final_daily_campaign_summary          Campaign/channel delivery + attributed conversions
    ├── final_daily_conversions               Floodlight activity breakdown by campaign/site/placement
    ├── final_attribution_paths               Conversion journeys with attribution models
    └── final_attribution_touchpoint_credit   Per-touchpoint attribution credit
    |
Marts (Clients)
    └── {client}__{mart_name}                 Filtered by advertiser_id, written to client project/dataset
```

## Mart Tables

| Table | Grain | Delivery | Conversions | Use Case |
|---|---|---|---|---|
| `final_daily_performance` | date / campaign / placement / ad / creative / device / geo | Yes | No | Deep dives — creative, device, geo analysis |
| `final_daily_media_performance` | date / campaign / site / placement | Yes | Yes | Primary dashboard — site/placement performance |
| `final_daily_campaign_summary` | date / campaign / channel | Yes | Yes | High-level campaign overview |
| `final_daily_conversions` | date / campaign / site / placement / floodlight activity | No | Yes | Conversion breakdown by floodlight |
| `final_attribution_paths` | conversion / attribution window | No | Yes | Journey-level attribution analysis |
| `final_attribution_touchpoint_credit` | touchpoint / conversion / attribution window | No | Yes | Touchpoint-level attribution credit |

## Attribution Models

Four models are calculated simultaneously across 30, 60, and 90 day lookback windows:

- **Linear** — equal credit to all touchpoints
- **First-touch** — 100% if single touch, 40% to first touch in multi-touch
- **Last-touch** — 100% if single touch, 40% to last touch in multi-touch
- **U-shaped** — 40% first, 40% last, 20% shared among middle touchpoints

## Client Configuration

Clients are defined in `includes/client_config.js`. Each client gets filtered copies of all core mart tables written to their specified project/dataset.

```js
chubb: {
  advertiser_id: 16726778,
  project: 'chubb-analytics',
  dataset: 'cm360_reporting',
  type: 'analytics',
  extract_naming: false,
},
```

**Standard clients** — paid media only, tables stay in the `clarity-paid` project, standard dashboard.

**Analytics clients** — tables pushed to the client's own GCP project. A separate lightweight Dataform repo in the client's project handles any bespoke transformations.

### Cross-Project Permissions

For cross-project clients, grant the Dataform service account in `clarity-paid` the following roles in the target project:

- **BigQuery Data Editor** (`roles/bigquery.dataEditor`) — create and write tables
- **BigQuery Job User** (`roles/bigquery.jobUser`) — run queries (project-level only)

## Channel Mapping

Channel is resolved per placement in `stg_cm360__dim_channels`, which joins sites to placements and applies a two-tier CASE WHEN:

1. **Unambiguous sites** map directly — Google Ads → Search, Meta → Social, Insurance Times → Trade Media, etc.
2. **DSP/platform sites** (StackAdapt, Taboola, etc.) are refined by keywords in the placement name — `%ctv%` → Video, `%audio%` → Audio, `%native%` → Native.
3. **Default** — anything unmatched falls back to Display.

To add a new site or placement pattern, edit `includes/channel_config.js`.

Channel values: `Search`, `Display`, `Social`, `Video`, `Audio`, `Native`, `Trade Media`

## Key Configuration

All in `includes/project_config.js`:

| Setting | Value | Description |
|---|---|---|
| `CAMPAIGN_MANAGER_ACCOUNT_ID` | `2605415` | CM360 account — suffixes raw table names |
| `START_DATE` | `2025-01-01` | Data processing start date |
| `STATIC_INCREMENTAL_DAYS` | `3` | Days to rebuild on incremental runs |
| `LOOKBACK_DAYS_ATTRIBUTION` | `90` | Default attribution window for summary tables |

## Incremental Processing

All event and mart tables use an incremental pattern:

1. `event_date_checkpoint` — calculated as max date minus `STATIC_INCREMENTAL_DAYS`
2. Pre-operation deletes records from the checkpoint onwards
3. Query re-inserts fresh data from the checkpoint onwards

This ensures late-arriving events are captured within the rebuild window.

## Naming Conventions (Planned)

Architecture is designed for config-driven naming convention extraction from campaign/placement/creative names. When ready:

1. Define position-to-field mapping per client in `includes/`
2. Shortcode lookups via seed tables (e.g. `FR` -> `France`)
3. Toggle per client via `extract_naming` flag in client config
