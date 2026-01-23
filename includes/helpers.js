const tableNameOutput = (name) => {
    return `${name}_${project_config.CAMPAIGN_MANAGER_ACCOUNT_ID}`
}

module.exports = {
    tableNameOutput
}