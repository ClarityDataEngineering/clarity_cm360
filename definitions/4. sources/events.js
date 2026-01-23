declare({
    schema: project_config.SOURCE_DATASET,
    ...(project_config.SOURCE_PROJECT) && {database: project_config.SOURCE_PROJECT},
    name: helpers.tableNameOutput('p_activity'),
    description: "Raw, event-level paritioned table of Floodlight activities (conversions)"
});

declare({
    schema: project_config.SOURCE_DATASET,
    ...(project_config.SOURCE_PROJECT) && {database: project_config.SOURCE_PROJECT},
    name: helpers.tableNameOutput('p_click'),
    description: "Raw, event-level paritioned table of user clicks"
});

declare({
    schema: project_config.SOURCE_DATASET,
    ...(project_config.SOURCE_PROJECT) && {database: project_config.SOURCE_PROJECT},
    name: helpers.tableNameOutput('p_impression'),
    description: "Raw, event-level paritioned table of ad impressions"
});
