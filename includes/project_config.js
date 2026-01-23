// Schema Config
const SOURCE_PROJECT = '';
const SOURCE_DATASET = 'clarity_cm360_raw';
const INTERMEDIATE_DATASET = 'clarity_cm360_intermediate';
const STAGING_DATASET = 'clarity_cm360_staging';
const OUTPUT_DATASET = 'clarity_cm360_output';

// The ID of the cm360 account - should match the suffix of tables in the source dataset
const CAMPAIGN_MANAGER_ACCOUNT_ID = '2605415';

// Data processing config - from when data should start processing from and the number of days incremental tables should rebuild on daily runs
const START_DATE = '2025-01-01'
const STATIC_INCREMENTAL_DAYS = 3

// Attribution Lookback Window Config
const LOOKBACK_DAYS_EVENTS = 90;
const LOOKBACK_DAYS_ATTRIBUTION = 90;



module.exports = {
    SOURCE_PROJECT,
    SOURCE_DATASET,
    INTERMEDIATE_DATASET,
    STAGING_DATASET,
    OUTPUT_DATASET,
    CAMPAIGN_MANAGER_ACCOUNT_ID,
    START_DATE,
    STATIC_INCREMENTAL_DAYS,
    LOOKBACK_DAYS_EVENTS,
    LOOKBACK_DAYS_ATTRIBUTION
}