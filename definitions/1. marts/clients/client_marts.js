Object.entries(client_config.CLIENTS).forEach(([clientName, clientSettings]) => {
  client_config.CORE_MARTS.forEach((mart) => {
    const tableName = `${clientName}__${mart.name}`;

    publish(tableName, {
      type: "incremental",
      schema: clientSettings.dataset,
      database: clientSettings.project,
      uniqueKey: mart.unique_key,
      tags: ["marts", "client", clientName, clientSettings.type],
      description: mart.description(clientName),
      bigquery: {
        partitionBy: mart.partition_by,
        clusterBy: mart.cluster_by,
        labels: {
          layer: "marts",
          client: clientName,
          client_type: clientSettings.type,
          source_table: mart.name,
        },
      },
    }).query(
      (ctx) => `
select *
from ${ctx.ref(mart.name)}
where advertiser_id = ${clientSettings.advertiser_id}
  and ${mart.date_column} >= ${ctx.when(
        ctx.incremental(),
        `(select date_sub(max(${mart.date_column}), interval ${project_config.STATIC_INCREMENTAL_DAYS} day) from ${ctx.self()})`,
        `cast('${project_config.START_DATE}' as date)`
      )}`
    ).preOps(
      (ctx) => `
${ctx.when(
  ctx.incremental(),
  `delete from ${ctx.self()} where ${mart.date_column} >= (select date_sub(max(${mart.date_column}), interval ${project_config.STATIC_INCREMENTAL_DAYS} day) from ${ctx.self()})`
)}`
    );
  });
});
