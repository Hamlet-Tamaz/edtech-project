import knex from '../src/knex.ts'

async function clearAllBlockStates() {
  try {
    await knex('userBlockStates').del()
    console.log('✅ All user block states cleared successfully!')
    process.exit(0)
  } catch (error) {
    console.error('❌ Error clearing block states:', error)
    process.exit(1)
  }
}

clearAllBlockStates()
