declare({
    schema: project_config.SOURCE_DATASET,
    ...(project_config.SOURCE_PROJECT) && {database: project_config.SOURCE_PROJECT},
    name: helpers.tableNameOutput('match_table_campaigns'),
    description: "Maps Campaign_ID to campaign names, start/end dates, and billing codes. Represents the overarching marketing initiatives."
});

declare({
    schema: project_config.SOURCE_DATASET,
    ...(project_config.SOURCE_PROJECT) && {database: project_config.SOURCE_PROJECT},
    name: helpers.tableNameOutput('match_table_sites'),
    description: "Maps Site_ID_DCM to publisher/platform names (e.g., YouTube, NYTimes). Essential for grouping performance by channel or media partner."
});

declare({
    schema: project_config.SOURCE_DATASET,
    ...(project_config.SOURCE_PROJECT) && {database: project_config.SOURCE_PROJECT},
    name: helpers.tableNameOutput('match_table_placements'),
    description: "Maps Placement_ID to specific ad slots or line items. Contains details on placement size, type (display/video), and compatibility."
});

declare({
    schema: project_config.SOURCE_DATASET,
    ...(project_config.SOURCE_PROJECT) && {database: project_config.SOURCE_PROJECT},
    name: helpers.tableNameOutput('match_table_placement_cost'),
    description: "Historical log of pricing models (CPM/CPC/Flat) and rates for placements over specific date ranges. Required for calculating media spend."
});

declare({
    schema: project_config.SOURCE_DATASET,
    ...(project_config.SOURCE_PROJECT) && {database: project_config.SOURCE_PROJECT},
    name: helpers.tableNameOutput('match_table_advertisers'),
    description: "Maps Advertiser_ID to the client or brand name. The top-level hierarchy for grouping all campaigns and activities."
});

declare({
    schema: project_config.SOURCE_DATASET,
    ...(project_config.SOURCE_PROJECT) && {database: project_config.SOURCE_PROJECT},
    name: helpers.tableNameOutput('match_table_activity_cats'),
    description: "Maps Activity_ID to Floodlight activity names and groups. Defines the specific conversion events (e.g., 'Purchase', 'Sign-up') being tracked."
});

declare({
    schema: project_config.SOURCE_DATASET,
    ...(project_config.SOURCE_PROJECT) && {database: project_config.SOURCE_PROJECT},
    name: helpers.tableNameOutput('match_table_activity_types'),
    description: "Maps Activity_Type codes and Activity_Group_IDs to human-readable Activity_Group names (e.g., 'Landing page', 'Form Submit'). Provides grouping categories for activities."
});

declare({
    schema: project_config.SOURCE_DATASET,
    ...(project_config.SOURCE_PROJECT) && {database: project_config.SOURCE_PROJECT},
    name: helpers.tableNameOutput('match_table_landing_page_url'),
    description: "Maps Landing_Page_URL_ID to the actual destination URLs. Used to analyze where users are being directed after clicking an ad."
});

declare({
    schema: project_config.SOURCE_DATASET,
    ...(project_config.SOURCE_PROJECT) && {database: project_config.SOURCE_PROJECT},
    name: helpers.tableNameOutput('match_table_browsers'),
    description: "Maps Browser_Platform_ID to browser names and versions for device analysis."
});

declare({
    schema: project_config.SOURCE_DATASET,
    ...(project_config.SOURCE_PROJECT) && {database: project_config.SOURCE_PROJECT},
    name: helpers.tableNameOutput('match_table_operating_systems'),
    description: "Maps Operating_System_ID to OS names for platform analysis."
});

declare({
    schema: project_config.SOURCE_DATASET,
    ...(project_config.SOURCE_PROJECT) && {database: project_config.SOURCE_PROJECT},
    name: helpers.tableNameOutput('match_table_ads'),
    description: "Maps Ad_ID to ad names, types, and campaign associations."
});

declare({
    schema: project_config.SOURCE_DATASET,
    ...(project_config.SOURCE_PROJECT) && {database: project_config.SOURCE_PROJECT},
    name: helpers.tableNameOutput('match_table_creatives'),
    description: "Maps Rendering_ID and Creative_ID to creative names, types, and sizes."
});

declare({
    schema: project_config.SOURCE_DATASET,
    ...(project_config.SOURCE_PROJECT) && {database: project_config.SOURCE_PROJECT},
    name: helpers.tableNameOutput('match_table_designated_market_areas'),
    description: "Maps DMA_ID to Designated Market Area names for geographic targeting analysis."
});

declare({
    schema: project_config.SOURCE_DATASET,
    ...(project_config.SOURCE_PROJECT) && {database: project_config.SOURCE_PROJECT},
    name: helpers.tableNameOutput('match_table_cities'),
    description: "Maps City_ID to city names, states, and countries for geographic analysis."
});

declare({
    schema: project_config.SOURCE_DATASET,
    ...(project_config.SOURCE_PROJECT) && {database: project_config.SOURCE_PROJECT},
    name: helpers.tableNameOutput('match_table_states'),
    description: "Maps State_Region codes to region names and countries for sub-national analysis."
});