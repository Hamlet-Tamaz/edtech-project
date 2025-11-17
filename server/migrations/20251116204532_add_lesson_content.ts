import type { Knex } from 'knex'

export async function up(knex: Knex): Promise<void> {
  await knex.schema.table('lessons', table => {
    table.text('introText').nullable()
    table.text('descriptionText').nullable()
    table.string('blockSectionTitle').nullable()
    table.text('conclusionText').nullable()
  })
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.table('lessons', table => {
    table.dropColumn('introText')
    table.dropColumn('descriptionText')
    table.dropColumn('blockSectionTitle')
    table.dropColumn('conclusionText')
  })
}
