exports.up = async function (knex) {
  await knex.schema.createTable("pais", (table) => {
    table.increments("id").primary();
    table.string("nombre", 120).notNullable().unique();
    table.string("codigo", 3).notNullable().unique();
    table.string("capital", 120).notNullable();
    table.string("continente", 80).notNullable();
    table.timestamps(true, true);
  });
};

exports.down = async function (knex) {
  await knex.schema.dropTableIfExists("pais");
};
