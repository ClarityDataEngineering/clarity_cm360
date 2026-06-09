const tableNameOutput = (name) => {
    return `${name}_${project_config.CAMPAIGN_MANAGER_ACCOUNT_ID}`
}

// Generates countif columns for each channel from a given column name.
// Usage in SQLX: ${helpers.channelTouchpoints('touchpoint_channel')}
const channelTouchpoints = (column) =>
    channel_mapping_config.ALL_CHANNELS.map(
        (ch) =>
            `countif(${column} = '${ch}') as ${ch.toLowerCase().replace(/ /g, "_")}_touches`
    ).join("\n    , ");



module.exports = {
    tableNameOutput,
    channelTouchpoints
}