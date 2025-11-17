import express, { type Request, type Response} from 'express'
import morgan from 'morgan'

import knex from './knex.ts'

const getKnowledgeCheckBlocks = async (req: Request, res: Response) => {
  // Fetch knowledge check blocks with related question and media
  const knowledgeCheckBlocks = await knex('knowledgeCheckBlocks')
    .leftJoin('questions', 'knowledgeCheckBlocks.questionId', 'questions.id')
    .leftJoin('media', 'questions.mediaId', 'media.id')
    .select(
      'knowledgeCheckBlocks.id',
      'knowledgeCheckBlocks.feedback',
      'questions.id as questionId',
      'questions.text as questionText',
      'media.id as mediaId',
      'media.type as mediaType',
      'media.url as mediaUrl'
    )

  // Fetch all answers for each knowledge check block
  const answers = await knex('answers')
    .select('*')
    .orderBy('pos', 'asc')

  // Group answers by knowledgeCheckBlockId
  const answersByBlockId = answers.reduce((acc, answer) => {
    if (!acc[answer.knowledgeCheckBlockId]) {
      acc[answer.knowledgeCheckBlockId] = []
    }
    acc[answer.knowledgeCheckBlockId].push({
      id: answer.id,
      text: answer.text,
      isCorrect: answer.isCorrect,
      pos: answer.pos,
    })
    return acc
  }, {} as Record<string, Array<{ id: string; text: string; isCorrect: boolean; pos: number }>>)

  // Structure the response with nested data
  const response = knowledgeCheckBlocks.map(block => ({
    id: block.id,
    feedback: block.feedback,
    question: {
      id: block.questionId,
      text: block.questionText,
      media: block.mediaId ? {
        id: block.mediaId,
        type: block.mediaType,
        url: block.mediaUrl,
      } : null,
    },
    answers: answersByBlockId[block.id] || [],
  }))

  res.setHeader('Access-Control-Allow-Origin', '*')
  res.send(response)
}

const app = express()
const port = 5001

app.use(morgan('dev'))

app.get('/knowledge-check-blocks', getKnowledgeCheckBlocks)

app.listen(port, () => console.log(`Listening on port ${port}`))
