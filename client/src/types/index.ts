// Type definitions for the Rise Developer Challenge

// Media types
export interface Media {
  id: string
  type: string
  url: string
}

// Question types
export interface Question {
  id: string
  text: string
  media: Media | null
}

// Answer types
export interface Answer {
  id: string
  text: string
  isCorrect: boolean
  pos: number
}

// Knowledge Check Block types
export interface KnowledgeCheckBlock {
  id: string
  feedback: string
  question: Question
  answers: Answer[]
}

// Lesson types
export interface Lesson {
  id: string
  title: string
  order: number
  section: string | null
  sectionOrder: number | null
}

// HTML Content Block types
export interface HtmlContentBlock {
  id: string
  htmlContent: string
}

// Lesson Block types (union of Q&A and HTML content)
export type LessonBlock =
  | { type: 'qa'; data: KnowledgeCheckBlock }
  | { type: 'html_content'; data: HtmlContentBlock }


// Block State types for state persistence
export interface BlockState {
  selectedAnswerId: string | null
  isSubmitted: boolean
  isCorrect: boolean
  feedbackShown: boolean
}

// API Response types
export interface LessonsResponse {
  lessons: Lesson[]
}

export interface LessonResponse {
  lesson: Lesson
  knowledgeCheckBlocks: KnowledgeCheckBlock[]
}

export interface BlockStateResponse {
  state: BlockState
}
