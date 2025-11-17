import express, { type Request, type Response} from 'express'
import morgan from 'morgan'
import { v4 as uuidv4 } from 'uuid'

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

// Get all lessons
const getLessons = async (req: Request, res: Response) => {
  try {
    const lessons = await knex('lessons')
      .select('id', 'title', 'order')
      .orderBy('order', 'asc')

    res.setHeader('Access-Control-Allow-Origin', '*')
    res.json(lessons)
  } catch (error) {
    console.error('Error fetching lessons:', error)
    res.status(500).json({ error: 'Failed to fetch lessons' })
  }
}

// Get a specific lesson by ID
const getLesson = async (req: Request, res: Response) => {
  try {
    const { lessonId } = req.params
    const lesson = await knex('lessons')
      .select('id', 'title', 'order', 'introText', 'descriptionText', 'blockSectionTitle', 'conclusionText')
      .where('id', lessonId)
      .first()

    if (!lesson) {
      res.status(404).json({ error: 'Lesson not found' })
      return
    }

    res.setHeader('Access-Control-Allow-Origin', '*')
    res.json(lesson)
  } catch (error) {
    console.error('Error fetching lesson:', error)
    res.status(500).json({ error: 'Failed to fetch lesson' })
  }
}

// Get knowledge check blocks for a specific lesson
const getLessonKnowledgeCheckBlocks = async (req: Request, res: Response) => {
  try {
    const { lessonId } = req.params

    // Get block IDs for this lesson
    const lessonBlocks = await knex('lessonKnowledgeCheckBlocks')
      .select('knowledgeCheckBlockId', 'order')
      .where('lessonId', lessonId)
      .orderBy('order', 'asc')

    if (lessonBlocks.length === 0) {
      res.setHeader('Access-Control-Allow-Origin', '*')
      res.json([])
      return
    }

    const blockIds = lessonBlocks.map(lb => lb.knowledgeCheckBlockId)

    // Fetch knowledge check blocks with related question and media
    const knowledgeCheckBlocks = await knex('knowledgeCheckBlocks')
      .leftJoin('questions', 'knowledgeCheckBlocks.questionId', 'questions.id')
      .leftJoin('media', 'questions.mediaId', 'media.id')
      .whereIn('knowledgeCheckBlocks.id', blockIds)
      .select(
        'knowledgeCheckBlocks.id',
        'knowledgeCheckBlocks.feedback',
        'questions.id as questionId',
        'questions.text as questionText',
        'media.id as mediaId',
        'media.type as mediaType',
        'media.url as mediaUrl'
      )

    // Fetch all answers for these blocks
    const answers = await knex('answers')
      .whereIn('knowledgeCheckBlockId', blockIds)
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

    // Sort response by lesson order
    const orderedResponse = lessonBlocks.map(lb =>
      response.find(block => block.id === lb.knowledgeCheckBlockId)
    ).filter(Boolean)

    res.setHeader('Access-Control-Allow-Origin', '*')
    res.json(orderedResponse)
  } catch (error) {
    console.error('Error fetching lesson knowledge check blocks:', error)
    res.status(500).json({ error: 'Failed to fetch knowledge check blocks' })
  }
}

// Get state for a specific knowledge check block
const getBlockState = async (req: Request, res: Response) => {
  try {
    const { blockId } = req.params

    const state = await knex('userBlockStates')
      .select('selectedAnswerId', 'isSubmitted', 'isCorrect', 'feedbackShown')
      .where('knowledgeCheckBlockId', blockId)
      .first()

    if (!state) {
      res.status(404).json({ error: 'State not found' })
      return
    }

    res.setHeader('Access-Control-Allow-Origin', '*')
    res.json(state)
  } catch (error) {
    console.error('Error fetching block state:', error)
    res.status(500).json({ error: 'Failed to fetch block state' })
  }
}

// Save state for a specific knowledge check block
const saveBlockState = async (req: Request, res: Response) => {
  try {
    const { blockId } = req.params
    const { selectedAnswerId, isSubmitted, isCorrect, feedbackShown } = req.body

    // Check if state already exists
    const existingState = await knex('userBlockStates')
      .where('knowledgeCheckBlockId', blockId)
      .first()

    if (existingState) {
      // Update existing state
      await knex('userBlockStates')
        .where('knowledgeCheckBlockId', blockId)
        .update({
          selectedAnswerId: selectedAnswerId || null,
          isSubmitted: isSubmitted || false,
          isCorrect: isCorrect || false,
          feedbackShown: feedbackShown || false,
          updatedAt: knex.fn.now(),
        })
    } else {
      // Insert new state - use uuid library
      await knex('userBlockStates').insert({
        id: uuidv4(),
        knowledgeCheckBlockId: blockId,
        selectedAnswerId: selectedAnswerId || null,
        isSubmitted: isSubmitted || false,
        isCorrect: isCorrect || false,
        feedbackShown: feedbackShown || false,
      })
    }

    res.setHeader('Access-Control-Allow-Origin', '*')
    res.status(200).json({ success: true })
  } catch (error) {
    console.error('Error saving block state:', error)
    res.status(500).json({ error: 'Failed to save block state' })
  }
}

const app = express()
const port = 5001

app.use(morgan('dev'))
app.use(express.json())

// Existing endpoint
app.get('/knowledge-check-blocks', getKnowledgeCheckBlocks)

// Lesson endpoints
app.get('/lessons', getLessons)
app.get('/lessons/:lessonId', getLesson)
app.get('/lessons/:lessonId/knowledge-check-blocks', getLessonKnowledgeCheckBlocks)

// State persistence endpoints
app.get('/knowledge-check-blocks/:blockId/state', getBlockState)
app.post('/knowledge-check-blocks/:blockId/state', saveBlockState)

// Get lesson completion status
const getLessonStatus = async (req: Request, res: Response) => {
  try {
    const { lessonId } = req.params

    // Get all blocks for this lesson
    const lessonBlocks = await knex('lessonKnowledgeCheckBlocks')
      .where('lessonId', lessonId)
      .select('knowledgeCheckBlockId')

    if (lessonBlocks.length === 0) {
      res.setHeader('Access-Control-Allow-Origin', '*')
      res.json({ status: 'not_started', completedCount: 0, totalCount: 0 })
      return
    }

    const blockIds = lessonBlocks.map(lb => lb.knowledgeCheckBlockId)

    // Get states for all blocks in this lesson
    const states = await knex('userBlockStates')
      .whereIn('knowledgeCheckBlockId', blockIds)
      .select('*')

    const totalBlocks = blockIds.length
    const completedBlocks = states.filter(s => s.isSubmitted && s.isCorrect).length

    let status: 'not_started' | 'in_progress' | 'completed'
    if (completedBlocks === 0) {
      status = 'not_started'
    } else if (completedBlocks === totalBlocks) {
      status = 'completed'
    } else {
      status = 'in_progress'
    }

    res.setHeader('Access-Control-Allow-Origin', '*')
    res.json({
      status,
      completedCount: completedBlocks,
      totalCount: totalBlocks
    })
  } catch (error) {
    console.error('Error fetching lesson status:', error)
    res.status(500).json({ error: 'Failed to fetch lesson status' })
  }
}

app.get('/lessons/:lessonId/status', getLessonStatus)

app.listen(port, () => console.log(`Listening on port ${port}`))
