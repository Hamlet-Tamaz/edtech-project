import type { Knex } from 'knex'

export async function up(knex: Knex): Promise<void> {
  await knex.schema.table('lessons', table => {
    table.string('section').nullable()
    table.integer('sectionOrder').nullable()
  })
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.table('lessons', table => {
    table.dropColumn('section')
    table.dropColumn('sectionOrder')
  })
}
