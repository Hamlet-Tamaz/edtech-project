import express, { type Request, type Response} from 'express'
import morgan from 'morgan'
import { v4 as uuidv4 } from 'uuid'
import sanitizeHtml from 'sanitize-html'

import knex from './knex.ts'

// Sanitize HTML configuration
const sanitizeConfig = {
  allowedTags: ['div', 'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'strong', 'em', 'u', 'br', 'hr', 'ul', 'ol', 'li', 'a', 'img', 'span'],
  allowedAttributes: {
    'div': ['class'],
    'p': ['class'],
    'h1': ['class'],
    'h2': ['class'],
    'h3': ['class'],
    'h4': ['class'],
    'h5': ['class'],
    'h6': ['class'],
    'span': ['class'],
    'a': ['href', 'class', 'target', 'rel'],
    'img': ['src', 'alt', 'class', 'width', 'height'],
    'hr': ['class'],
  },
  allowedClasses: {
    'div': ['lesson-intro-cover', 'lesson-description', 'lesson-conclusion', 'wide-cover', 'emphasis-block'],
    'p': ['lesson-emoji', 'conclusion-text'],
    'h3': ['lesson-block-section-title'],
    'hr': ['conclusion-divider', 'cover-image-divider'],
  },
}

const getKnowledgeCheckBlocks = async (req: Request, res: Response) => {
  try {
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

    const blockIds = knowledgeCheckBlocks.map(block => block.id)

    // Fetch answers only for the knowledge check blocks we retrieved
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

    res.send(response)
  } catch (error) {
    console.error('Error fetching knowledge check blocks:', error)
    res.status(500).send({ error: 'Failed to fetch knowledge check blocks' })
  }
}

// Get all lessons
const getLessons = async (req: Request, res: Response) => {
  try {
    const lessons = await knex('lessons')
      .select('id', 'title', 'order', 'section', 'sectionOrder')
      .orderBy('order', 'asc')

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
      .select('id', 'title', 'order', 'section', 'sectionOrder')
      .where('id', lessonId)
      .first()

    if (!lesson) {
      res.status(404).json({ error: 'Lesson not found' })
      return
    }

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

    res.json(orderedResponse)
  } catch (error) {
    console.error('Error fetching lesson knowledge check blocks:', error)
    res.status(500).json({ error: 'Failed to fetch knowledge check blocks' })
  }
}

// Get all blocks (Q&A and HTML content) for a specific lesson
const getLessonBlocks = async (req: Request, res: Response) => {
  try {
    const { lessonId } = req.params

    // Fetch all block references for the lesson
    const blockRefs = await knex('lessonBlocks')
      .where('lessonId', lessonId)
      .orderBy('order', 'asc')

    if (blockRefs.length === 0) {
      res.json([])
      return
    }

    // Get all unique block IDs by type
    const qaBlockIds = blockRefs.filter(b => b.blockType === 'qa').map(b => b.blockId)
    const htmlBlockIds = blockRefs.filter(b => b.blockType === 'html_content').map(b => b.blockId)

    // Fetch all Q&A blocks in one query
    let qaBlocksMap: Record<string, any> = {}
    if (qaBlockIds.length > 0) {
      const knowledgeCheckBlocks = await knex('knowledgeCheckBlocks')
        .leftJoin('questions', 'knowledgeCheckBlocks.questionId', 'questions.id')
        .leftJoin('media', 'questions.mediaId', 'media.id')
        .whereIn('knowledgeCheckBlocks.id', qaBlockIds)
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
        .whereIn('knowledgeCheckBlockId', qaBlockIds)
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

      // Create map of Q&A blocks
      qaBlocksMap = knowledgeCheckBlocks.reduce((acc, block) => {
        acc[block.id] = {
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
        }
        return acc
      }, {} as Record<string, any>)
    }

    // Fetch all HTML content blocks in one query
    let htmlBlocksMap: Record<string, any> = {}
    if (htmlBlockIds.length > 0) {
      const htmlBlocks = await knex('htmlContentBlocks')
        .whereIn('id', htmlBlockIds)
        .select('*')

      // Sanitize HTML content
      htmlBlocksMap = htmlBlocks.reduce((acc, block) => {
        acc[block.id] = {
          id: block.id,
          htmlContent: sanitizeHtml(block.htmlContent, sanitizeConfig),
        }
        return acc
      }, {} as Record<string, any>)
    }

    // Build response array with blocks in order
    const blocks = blockRefs.map(ref => {
      if (ref.blockType === 'qa') {
        return {
          type: 'qa',
          data: qaBlocksMap[ref.blockId],
        }
      } else {
        return {
          type: 'html_content',
          data: htmlBlocksMap[ref.blockId],
        }
      }
    })

    res.json(blocks)
  } catch (error) {
    console.error('Error fetching lesson blocks:', error)
    res.status(500).json({ error: 'Failed to fetch lesson blocks' })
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
          selectedAnswerId: selectedAnswerId ?? null,
          isSubmitted: isSubmitted ?? false,
          isCorrect: isCorrect ?? false,
          feedbackShown: feedbackShown ?? false,
          updatedAt: knex.fn.now(),
        })
    } else {
      // Insert new state - use uuid library
      await knex('userBlockStates').insert({
        id: uuidv4(),
        knowledgeCheckBlockId: blockId,
        selectedAnswerId: selectedAnswerId ?? null,
        isSubmitted: isSubmitted ?? false,
        isCorrect: isCorrect ?? false,
        feedbackShown: feedbackShown ?? false,
      })
    }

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

// CORS middleware - must be before routes
app.use((req, res, next) => {
  // Get allowed origins from environment variable, default to localhost:3000 for dev
  const allowedOrigins = process.env.ALLOWED_ORIGINS
    ? process.env.ALLOWED_ORIGINS.split(',').map(origin => origin.trim())
    : ['http://localhost:3000']

  const origin = req.headers.origin

  // Only set Access-Control-Allow-Origin if origin matches allowed list
  if (origin && allowedOrigins.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin)
  }

  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')

  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    res.sendStatus(200)
    return
  }

  next()
})

// Existing endpoint
app.get('/knowledge-check-blocks', getKnowledgeCheckBlocks)

// Lesson endpoints
app.get('/lessons', getLessons)
app.get('/lessons/:lessonId', getLesson)
app.get('/lessons/:lessonId/knowledge-check-blocks', getLessonKnowledgeCheckBlocks)
app.get('/lessons/:lessonId/blocks', getLessonBlocks)

// State persistence endpoints
app.get('/knowledge-check-blocks/:blockId/state', getBlockState)
app.post('/knowledge-check-blocks/:blockId/state', saveBlockState)

// Get all block states for a lesson (batch endpoint)
const getLessonBlockStates = async (req: Request, res: Response) => {
  try {
    const { lessonId } = req.params

    // Get all Q&A blocks for this lesson (not HTML content blocks)
    const lessonBlocks = await knex('lessonBlocks')
      .where('lessonId', lessonId)
      .where('blockType', 'qa')
      .select('blockId')

    if (lessonBlocks.length === 0) {
      res.json({})
      return
    }

    const blockIds = lessonBlocks.map(lb => lb.blockId)

    // Get states for all Q&A blocks in this lesson
    const states = await knex('userBlockStates')
      .whereIn('knowledgeCheckBlockId', blockIds)
      .select('knowledgeCheckBlockId', 'selectedAnswerId', 'isSubmitted', 'isCorrect', 'feedbackShown')

    // Convert array to object keyed by block ID for easy lookup
    const statesMap = states.reduce((acc, state) => {
      acc[state.knowledgeCheckBlockId] = {
        selectedAnswerId: state.selectedAnswerId,
        isSubmitted: state.isSubmitted,
        isCorrect: state.isCorrect,
        feedbackShown: state.feedbackShown,
      }
      return acc
    }, {} as Record<string, { selectedAnswerId: string | null; isSubmitted: boolean; isCorrect: boolean; feedbackShown: boolean }>)

    res.json(statesMap)
  } catch (error) {
    console.error('Error fetching lesson block states:', error)
    res.status(500).json({ error: 'Failed to fetch lesson block states' })
  }
}

app.get('/lessons/:lessonId/block-states', getLessonBlockStates)

// Clear all user block states (for development/testing)
const clearAllBlockStates = async (req: Request, res: Response) => {
  try {
    await knex('userBlockStates').del()
    res.json({ success: true, message: 'All user block states cleared' })
  } catch (error) {
    console.error('Error clearing block states:', error)
    res.status(500).json({ error: 'Failed to clear block states' })
  }
}

app.delete('/user-block-states', clearAllBlockStates)

// Get lesson completion status
const getLessonStatus = async (req: Request, res: Response) => {
  try {
    const { lessonId } = req.params

    // Get all Q&A blocks for this lesson (not HTML content blocks)
    const lessonBlocks = await knex('lessonBlocks')
      .where('lessonId', lessonId)
      .where('blockType', 'qa')
      .select('blockId')

    if (lessonBlocks.length === 0) {
      res.json({ status: 'not_started', completedCount: 0, totalCount: 0 })
      return
    }

    const blockIds = lessonBlocks.map(lb => lb.blockId)

    // Get states for all Q&A blocks in this lesson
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
