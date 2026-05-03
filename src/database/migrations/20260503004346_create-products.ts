// Esse código é responsável por criar a tabela "products" no banco de dados, com as colunas "id", "name", "price", "created_at" e "updated_at". O método "up" é executado quando a migração é aplicada, enquanto o método "down" é executado quando a migração é revertida, removendo a tabela "products".

import type { Knex } from "knex";


export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable("products", (table) => {
    table.increments("id").primary(),
      table.text("name").notNullable(),
      table.decimal("price").notNullable(),
      table.timestamp("created_at").defaultTo(knex.fn.now())
    table.timestamp("updated_at").defaultTo(knex.fn.now())
  })
}


export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTable("products")
}

