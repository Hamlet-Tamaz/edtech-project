import type { Knex } from 'knex'

export async function up(knex: Knex): Promise<void> {
  // Drop text columns from lessons table (now stored in htmlContentBlocks)
  await knex.schema.table('lessons', table => {
    table.dropColumn('introText')
    table.dropColumn('descriptionText')
    table.dropColumn('blockSectionTitle')
    table.dropColumn('conclusionText')
  })
}

export async function down(knex: Knex): Promise<void> {
  // Re-add the text columns if we need to rollback
  await knex.schema.table('lessons', table => {
    table.text('introText').nullable()
    table.text('descriptionText').nullable()
    table.string('blockSectionTitle').nullable()
    table.string('conclusionText').nullable()
  })
}
