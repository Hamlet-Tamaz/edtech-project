import type { Knex } from 'knex'

export async function up(knex: Knex): Promise<void> {
  // Create lessons table
  await knex.schema.createTable('lessons', table => {
    table.uuid('id').primary()
    table.string('title').notNullable()
    table.integer('order').notNullable()
  })

  // Create junction table for lessons and knowledge check blocks
  await knex.schema.createTable('lessonKnowledgeCheckBlocks', table => {
    table.uuid('id').primary()
    table.uuid('lessonId').notNullable()
    table.uuid('knowledgeCheckBlockId').notNullable()
    table.integer('order').notNullable()
  })

  // Create user block states table for state persistence
  await knex.schema.createTable('userBlockStates', table => {
    table.uuid('id').primary()
    table.uuid('knowledgeCheckBlockId').notNullable()
    table.uuid('selectedAnswerId').nullable()
    table.boolean('isSubmitted').defaultTo(false)
    table.boolean('isCorrect').defaultTo(false)
    table.boolean('feedbackShown').defaultTo(false)
    table.timestamp('updatedAt').defaultTo(knex.fn.now())
  })

  // Add foreign keys
  await knex.schema.table('lessonKnowledgeCheckBlocks', table => {
    table.foreign('lessonId').references('lessons.id').onDelete('CASCADE')
    table.foreign('knowledgeCheckBlockId').references('knowledgeCheckBlocks.id').onDelete('CASCADE')
  })

  await knex.schema.table('userBlockStates', table => {
    table.foreign('knowledgeCheckBlockId').references('knowledgeCheckBlocks.id').onDelete('CASCADE')
    table.foreign('selectedAnswerId').references('answers.id').onDelete('SET NULL')
  })
}

export async function down(knex: Knex): Promise<void> {
  // Drop foreign keys first
  await knex.schema.table('lessonKnowledgeCheckBlocks', table => {
    table.dropForeign('lessonId')
    table.dropForeign('knowledgeCheckBlockId')
  })

  await knex.schema.table('userBlockStates', table => {
    table.dropForeign('knowledgeCheckBlockId')
    table.dropForeign('selectedAnswerId')
  })

  // Drop tables
  await knex.schema.dropTable('userBlockStates')
  await knex.schema.dropTable('lessonKnowledgeCheckBlocks')
  await knex.schema.dropTable('lessons')
}
