import type {
  KnowledgeCheckBlock,
  Lesson,
  BlockState,
  LessonBlock,
} from '../types'

const API_BASE_URL = 'http://localhost:5001'

/**
 * Generic error handler for API calls
 */
async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`API Error (${response.status}): ${errorText}`)
  }
  return response.json()
}

/**
 * Fetch all lessons
 */
export async function fetchLessons(): Promise<Lesson[]> {
  const response = await fetch(`${API_BASE_URL}/lessons`)
  return handleResponse<Lesson[]>(response)
}

/**
 * Fetch a specific lesson by ID
 */
export async function fetchLesson(lessonId: string): Promise<Lesson> {
  const response = await fetch(`${API_BASE_URL}/lessons/${lessonId}`)
  return handleResponse<Lesson>(response)
}

/**
 * Fetch knowledge check blocks for a specific lesson
 */
export async function fetchKnowledgeCheckBlocks(lessonId: string): Promise<KnowledgeCheckBlock[]> {
  const response = await fetch(`${API_BASE_URL}/lessons/${lessonId}/knowledge-check-blocks`)
  return handleResponse<KnowledgeCheckBlock[]>(response)
}

/**
 * Fetch all blocks (Q&A and HTML content) for a specific lesson
 */
export async function fetchLessonBlocks(lessonId: string): Promise<LessonBlock[]> {
  const response = await fetch(`${API_BASE_URL}/lessons/${lessonId}/blocks`)
  return handleResponse<LessonBlock[]>(response)
}

/**
 * Fetch all knowledge check blocks (original endpoint)
 * Note: This may be deprecated once lesson-specific endpoints are implemented
 */
export async function fetchAllKnowledgeCheckBlocks(): Promise<KnowledgeCheckBlock[]> {
  const response = await fetch(`${API_BASE_URL}/knowledge-check-blocks`)
  return handleResponse<KnowledgeCheckBlock[]>(response)
}

/**
 * Fetch saved state for a specific knowledge check block
 */
export async function fetchBlockState(blockId: string): Promise<BlockState | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/knowledge-check-blocks/${blockId}/state`)
    if (response.status === 404) {
      // No state saved yet, return null
      return null
    }
    return handleResponse<BlockState>(response)
  } catch (error) {
    console.error('Error fetching block state:', error)
    // Return default state if fetch fails
    return null
  }
}

/**
 * Save state for a specific knowledge check block
 */
export async function saveBlockState(blockId: string, state: BlockState): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/knowledge-check-blocks/${blockId}/state`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(state),
  })

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`Failed to save block state (${response.status}): ${errorText}`)
  }
}

/**
 * Fetch lesson status (not_started, in_progress, completed)
 */
export async function fetchLessonStatus(lessonId: string): Promise<{
  status: 'not_started' | 'in_progress' | 'completed'
  completedCount: number
  totalCount: number
}> {
  const response = await fetch(`${API_BASE_URL}/lessons/${lessonId}/status`)
  return handleResponse<{
    status: 'not_started' | 'in_progress' | 'completed'
    completedCount: number
    totalCount: number
  }>(response)
}
