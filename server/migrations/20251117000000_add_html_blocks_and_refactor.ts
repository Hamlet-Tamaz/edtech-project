import type { Knex } from 'knex'

export async function up(knex: Knex): Promise<void> {
  // Create htmlContentBlocks table
  await knex.schema.createTable('htmlContentBlocks', table => {
    table.uuid('id').primary()
    table.text('htmlContent').notNullable()
    table.timestamp('createdAt').defaultTo(knex.fn.now())
    table.timestamp('updatedAt').defaultTo(knex.fn.now())
  })

  // Create generic lessonBlocks junction table
  await knex.schema.createTable('lessonBlocks', table => {
    table.uuid('id').primary()
    table.uuid('lessonId').notNullable()
    table.string('blockType').notNullable() // 'qa' or 'html_content'
    table.uuid('blockId').notNullable() // references the specific block type table
    table.integer('order').notNullable()
  })

  // Add foreign key for lessonId
  await knex.schema.table('lessonBlocks', table => {
    table.foreign('lessonId').references('lessons.id').onDelete('CASCADE')
  })

  // Drop old lessonKnowledgeCheckBlocks table (will be replaced by lessonBlocks)
  await knex.schema.table('lessonKnowledgeCheckBlocks', table => {
    table.dropForeign('lessonId')
    table.dropForeign('knowledgeCheckBlockId')
  })

  await knex.schema.dropTable('lessonKnowledgeCheckBlocks')
}

export async function down(knex: Knex): Promise<void> {
  // Recreate lessonKnowledgeCheckBlocks table
  await knex.schema.createTable('lessonKnowledgeCheckBlocks', table => {
    table.uuid('id').primary()
    table.uuid('lessonId').notNullable()
    table.uuid('knowledgeCheckBlockId').notNullable()
    table.integer('order').notNullable()
  })

  await knex.schema.table('lessonKnowledgeCheckBlocks', table => {
    table.foreign('lessonId').references('lessons.id').onDelete('CASCADE')
    table.foreign('knowledgeCheckBlockId').references('knowledgeCheckBlocks.id').onDelete('CASCADE')
  })

  // Drop new tables
  await knex.schema.table('lessonBlocks', table => {
    table.dropForeign('lessonId')
  })

  await knex.schema.dropTable('lessonBlocks')
  await knex.schema.dropTable('htmlContentBlocks')
}
