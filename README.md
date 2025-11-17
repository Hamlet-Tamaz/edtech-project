# Rise Developer Challenge - Implementation

## Table of Contents

- [Part 1: The Coding Challenge](#part-1-the-coding-challenge)
  - [Implementation Notes](#implementation-notes)
  - [Getting Started](#getting-started)
  - [Rebuilding Docker Containers](#rebuilding-docker-containers)
  - [Clearing User Progress/State](#clearing-user-progressstate)
- [Part 2: Next Steps](#part-2-next-steps)
- [Implementation Summary](#implementation-summary)
  - [Completed Features](#completed-features)
  - [Application Structure](#application-structure)
  - [State Persistence](#state-persistence)
  - [Responsive Design](#responsive-design)
  - [Testing the Application](#testing-the-application)
  - [Key Technical Decisions](#key-technical-decisions)
- [API Reference](#api-reference)
  - [Lesson Endpoints](#lesson-endpoints)
  - [Block Endpoints](#block-endpoints)
  - [State Management Endpoints](#state-management-endpoints)
- [Debugging Guide](#debugging-guide)
  - [Viewing API Responses](#viewing-api-responses)
  - [Database Access](#database-access)
  - [Server Debugging](#server-debugging)
- [Project Structure](#project-structure)
- [Candidate Notes](#candidate-notes)
- [Future Enhancements](#future-enhancements)

---

## Part 1: The Coding Challenge

Rise allows customers to create responsive single page, vertically scrolling lessons which include a variety of modular elements called Blocks. These Blocks can be as simple as text and image layouts, videos, image galleries, to more complex components like interactive flash cards, tabbed modules and accordions.

Your goal is to implement one of Rise's interactive blocks (see [this Rise lesson](https://rise.articulate.com/share/YaZWnWdc2El8-M-4gcZ9eQD0lB9iRXDn#/lessons/lZ0qX7FvbGICXnk-30conqfR_JAFagbh) for an example).

At a minimum, your implementation should:

- [x] Decorate the knowledge block returned from [`getKnowledgeCheckBlocks`](/server/src/index.ts) with `questions`, `answers`, and `media` from the Postgres Database.
- [x] Populate your interactive block's configuration from the provided REST API (see [`/server`](/server/src/))
- [x] Use `react` and TypeScript to create a UI that replicates [the knowledge check block from this sample lesson](https://rise.articulate.com/share/YaZWnWdc2El8-M-4gcZ9eQD0lB9iRXDn#/lessons/lZ0qX7FvbGICXnk-30conqfR_JAFagbh)
  - You must use React for your UI components
- [x] Please stick to the visual styles we have in place. It's important that you implement the feature in full, so pay close attention to the details including how your block behaves across screen sizes. Responsiveness is a core component of Rise.
- [x] In addition to implementing the knowledge check block, your solution must also maintain its visual state across page refreshes. I.e., if you interact with your block and then refresh the page, the UI state of your interactive block should be the same. Extend the provided REST API to achieve this
  - Your interactive block's UI state must be persisted via the REST API (no storing it in localStorage, cookies, etc.)
- [x] Once completed, push your solution to the Github classroom for us to review. If additional setup steps beyond the ones provided are required, please include them in your submission.

What you choose to implement from there is up to you. :)

### Implementation notes

- You only need to implement the box under the "Knowledge Check Block" heading with the image, choices, and feedback; don't worry about implementing the sidebar or lesson header.
- Your interactive block implementation should live in the [`/client`](/client) directory, an app skeleton has been provided in the directory
- The beginnings of a REST API lives in [`/server`](/server/src/) and is reachable at <http://localhost:5001>
  - The REST API currently only returns the parent `knowledgeCheckBlock` with no questions, answers, or media tied to it.
- When we evaluate your submission, we will use the existing steps outlined in this [README](#getting-started) to run it.

### Getting started

The challenge should take between 3 and 5 hours depending on experience level and we prefer you not devote more time than that. Instead, we ask that you either self-review your PR or share notes in the "Candidate Notes" section below about features or other details that were omitted due to time constraints. This will give our team the opportunity to see how you prioritize you work and should limit the time commitment required.

Lastly, a "Feedback" pull request is automatically created by GitHub Classroom; please commit your work to the `master` branch and **do not merge** the pull request. When you are satisfied with your solution, share the link to the Feedback pull request with the recruiter. Reviewers will be able to review the diff in the pull request in GitHub. We encourage you to treat this submission as a PR that will contribute to an existing codebase and be ready to merge.

#### Install Docker

Install [Docker Community Edition](https://hub.docker.com/search?q=&type=edition&offering=community)

- :apple: [macOS](https://hub.docker.com/editions/community/docker-ce-desktop-mac)
- :penguin: [Linux](https://hub.docker.com/search/?type=edition&offering=community&operating_system=linux)
- 🪟 [Windows](https://hub.docker.com/editions/community/docker-ce-desktop-windows)

#### To get the Client up and running on your dev machine

1. `cd client`
1. `nvm install`
1. `yarn install` (or `npm install`)
1. `yarn start` (or `npm start`)
1. If `yarn start` is throwing errors, you may need to run: `npm_config_yes=true npx yarn-audit-fix`

The client will be available at port 3000

#### To get the REST API up and running on your dev machine

1. `cd server`
1. `docker-compose up`

The server will be available at port 5001 and the database will be available at port 7482

### Rebuilding Docker Containers

If you install any new packages or add a new database migration file you'll want to rebuild the docker containers. To do so:

1. Stop your docker containers with `CMD + C` or `CTRL + C`
1. `docker-compose down`
1. `docker-compose up --build`

### Clearing User Progress/State

If you want to clear all persisted user progress (answers, submissions, etc.) to start fresh, you have several options:

#### Option 1: Using the npm script (recommended)

```bash
cd server
npm run docker:clear:state
```

#### Option 2: Using the API endpoint

```bash
curl -X DELETE http://localhost:5001/user-block-states
```

#### Option 3: Reset entire database (clears everything including lessons)

```bash
cd server
npm run docker:db:reset
```

Note: The seed file automatically clears all user block states when it runs, so running `db:reset` will give you a completely fresh start.

## Part 2: Next Steps

Once submitted, your challenge will be reviewed by one or two engineers on the team. If the submission meets expectations for the role you will be scheduled to discuss the code and explain your decisions to a small group of developers and stakeholders at Articulate. The format is modeled after the way we conduct pairing sessions and is meant to give you a glimpse into the way we work. We are SUPER friendly and it will be a fun conversation.

---

## Implementation Summary

This document summarizes the implementation of the Rise Developer Challenge React SPA with full state persistence, responsive design, and modular component architecture.

### Completed Features

#### 1. Server API Extensions ✅

##### New Endpoints

- `GET /lessons` - Returns all lessons
- `GET /lessons/:lessonId` - Returns specific lesson
- `GET /lessons/:lessonId/knowledge-check-blocks` - Returns blocks for a lesson
- `GET /lessons/:lessonId/blocks` - Returns all blocks (Q&A and HTML content) for a lesson
- `GET /lessons/:lessonId/block-states` - Batch fetch all block states for a lesson
- `GET /lessons/:lessonId/status` - Get lesson completion status
- `GET /knowledge-check-blocks/:blockId/state` - Retrieves saved state
- `POST /knowledge-check-blocks/:blockId/state` - Saves state to database
- `DELETE /user-block-states` - Clear all user block states

**State Persistence:** All UI state is persisted to PostgreSQL database via REST API (no localStorage)

#### 2. Database Schema ✅

##### New Tables

- `lessons` - Stores lesson information (id, title, order, section, sectionOrder)
- `lessonBlocks` - Junction table linking lessons to blocks (supports Q&A and HTML content blocks)
- `lessonKnowledgeCheckBlocks` - Legacy junction table (maintained for compatibility)
- `htmlContentBlocks` - Stores HTML content blocks
- `userBlockStates` - Stores user interaction state for each block

##### Seed Data

- Multiple lessons organized by sections
- Knowledge check blocks with questions, answers, media, and feedback
- HTML content blocks for lesson structure
- Each block has questions, answers, media, and feedback

#### 3. React Application Structure ✅

```
client/src/
├── components/
│   ├── common/
│   │   ├── AuthorInfo/       # Author avatar and name
│   │   ├── Header/            # Top navigation with hamburger menu
│   │   ├── ImageModal/        # Image zoom/modal functionality
│   │   └── Sidebar/           # Left navigation panel with sections
│   ├── home/
│   │   ├── HomePage/          # Main home page container
│   │   ├── HeroBanner/        # Hero section with CTA
│   │   └── LessonCard/        # Individual lesson link cards
│   ├── lesson/
│   │   ├── LessonPage/        # Main lesson container
│   │   ├── LessonHeader/      # Lesson title and author
│   │   ├── LessonContent/     # Lesson content wrapper
│   │   └── Pagination/        # Lesson navigation
│   └── blocks/
│       ├── KnowledgeCheckBlock/  # Main quiz component
│       ├── QuestionBlock/        # Question and media display
│       ├── AnswerOption/         # Individual answer choice
│       ├── FeedbackBlock/        # Feedback after submission
│       └── HtmlContentBlock/     # HTML content rendering
├── pages/
│   ├── Home.tsx              # Home page with data fetching
│   └── Lesson.tsx           # Lesson page with data fetching
├── services/
│   └── api.ts                # API service layer with retry logic
├── types/
│   └── index.ts              # TypeScript type definitions
└── utils/
    ├── debounce.ts           # Debounce utility
    └── initials.ts           # Name to initials utility
```

#### 4. Routing ✅

##### Routes

- `/` - Home page
- `/lessons/:lessonId` - Individual lesson page

##### Navigation

- React Router for SPA navigation
- Links from home page to lessons
- Sidebar navigation between lessons with section grouping
- Back button to home
- Pagination controls in header and content area

#### 5. Responsive Design ✅

##### Breakpoints

- Mobile: < 640px
- Tablet: 640px - 959px
- Desktop: ≥ 960px

##### Sidebar Behavior

- < 960px: Hidden by default, slides in with overlay when opened
- ≥ 960px: Always visible, auto-opens
- Manual toggle via hamburger menu works at all sizes
- Section-based organization with expand/collapse

##### Mobile Optimizations

- Touch-friendly buttons (min 44x44px)
- Responsive typography
- Stacked layouts on small screens
- No horizontal scrolling
- Overlay menu for mobile navigation

#### 6. State Persistence ✅

##### What's Persisted

- Selected answer ID
- Submission status
- Correct/incorrect status
- Feedback visibility

##### How It Works

- On mount: Load saved state from API (batch fetch for performance)
- On change: Save state to API immediately with retry logic
- On refresh: UI restores exactly as it was
- Optimized with batch state fetching to reduce API calls

**Storage:** PostgreSQL database (not localStorage/cookies)

#### 7. Knowledge Check Block Features ✅

##### Interaction Flow

1. User selects an answer (radio button)
2. User clicks SUBMIT button
3. Feedback appears with animation
4. If incorrect, "TAKE AGAIN" button appears
5. If correct, shows success message

##### Visual States

- Default: Gray border
- Selected: Blue border
- Correct: Green border with checkmark
- Incorrect: Red border with X

##### Animations

- Feedback block fades in and slides up
- Smooth transitions on hover
- Image modal with zoom functionality

#### 8. Static Content ✅

##### Hardcoded Text

- Course title: "Rise Developer Challenge V2"
- Author name: "Rachel Donovan"
- Welcome messages on home page
- Button labels (RESUME COURSE, SUBMIT, TAKE AGAIN)
- Footer text: "That's all folks!"

##### Dynamic Content

- Lesson titles from database
- Questions, answers, feedback from database
- Media URLs from database
- Pagination calculations
- Section organization

#### 9. Author Information ✅

##### Current Implementation

- Hardcoded name: "Rachel Donovan"
- Dynamically generated initials: "RD"
- Circular avatar with blue background

##### Future TODOs (in code comments)

- Replace hardcoded author with user data from login flow
- Fetch author info from /api/user or similar endpoint
- Implement authentication and user session management

#### 10. Design Matching ✅

- Matches provided screenshots:
  - Hero banner with dark overlay
  - White content cards with shadows
  - Green for correct, red for incorrect
  - Blue accent color (#0097d6)
  - Professional typography and spacing
  - Section-based sidebar navigation

### Application Structure

The application follows a modular component architecture with clear separation of concerns:

- **Pages**: Top-level route components that handle data fetching
- **Components**: Reusable UI components organized by feature area
- **Services**: API communication layer with error handling and retry logic
- **Types**: TypeScript definitions for type safety
- **Utils**: Shared utility functions

### State Persistence

State persistence is implemented using:

- PostgreSQL database for storage
- REST API endpoints for state management
- Batch fetching for performance optimization
- Retry logic with exponential backoff for reliability
- Immediate persistence on user interaction

### Responsive Design

The application is fully responsive with:

- Mobile-first approach
- Progressive enhancement for larger screens
- Touch-friendly interactions
- Optimized layouts for all screen sizes
- Accessible navigation patterns

### Testing the Application

#### Start the Server

```bash
cd server
docker-compose up --build
```

#### Start the Client

```bash
cd client
npm install
npm start
```

#### Access the Application

- Client: <http://localhost:3000>
- API: <http://localhost:5001>

#### Test API Endpoints

```bash
# Get all lessons
curl http://localhost:5001/lessons

# Get blocks for lesson 1
curl http://localhost:5001/lessons/{lessonId}/blocks

# Get block state
curl http://localhost:5001/knowledge-check-blocks/{blockId}/state

# Save block state
curl -X POST -H "Content-Type: application/json" \
  -d '{"selectedAnswerId":"...","isSubmitted":true,"isCorrect":true,"feedbackShown":true}' \
  http://localhost:5001/knowledge-check-blocks/{blockId}/state

# Get lesson status
curl http://localhost:5001/lessons/{lessonId}/status
```

### Key Technical Decisions

1. **No CSS Framework:** Used custom CSS with CSS variables for full control over design
2. **Component Modularity:** Each component is self-contained with its own CSS
3. **Type Safety:** Full TypeScript typing throughout the application
4. **State Management:** Local component state with API persistence (no Redux needed)
5. **Responsive Strategy:** Mobile-first approach with progressive enhancement
6. **API Design:** RESTful endpoints following conventional patterns
7. **Performance:** Batch state fetching, retry logic, and debouncing where appropriate
8. **HTML Sanitization:** Server-side HTML sanitization for security

---

## API Reference

### Lesson Endpoints

#### `GET /lessons`

Returns all lessons ordered by `order` field.

##### Response

```json
[
  {
    "id": "uuid",
    "title": "Lesson Title",
    "order": 1,
    "section": "Section Name",
    "sectionOrder": 1
  }
]
```

#### `GET /lessons/:lessonId`

Returns a specific lesson by ID.

##### Response

```json
{
  "id": "uuid",
  "title": "Lesson Title",
  "order": 1,
  "section": "Section Name",
  "sectionOrder": 1
}
```

#### `GET /lessons/:lessonId/blocks`

Returns all blocks (Q&A and HTML content) for a lesson, ordered by their position in the lesson.

##### Response

```json
[
  {
    "type": "qa",
    "data": {
      "id": "uuid",
      "feedback": "Feedback text",
      "question": {
        "id": "uuid",
        "text": "Question text",
        "media": {
          "id": "uuid",
          "type": "image",
          "url": "https://..."
        }
      },
      "answers": [
        {
          "id": "uuid",
          "text": "Answer text",
          "isCorrect": true,
          "pos": 1
        }
      ]
    }
  },
  {
    "type": "html_content",
    "data": {
      "id": "uuid",
      "htmlContent": "<div>...</div>"
    }
  }
]
```

#### `GET /lessons/:lessonId/status`

Returns lesson completion status.

##### Response

```json
{
  "status": "not_started" | "in_progress" | "completed",
  "completedCount": 3,
  "totalCount": 5
}
```

### Block Endpoints

#### `GET /knowledge-check-blocks`

Returns all knowledge check blocks (legacy endpoint, maintained for compatibility).

#### `GET /lessons/:lessonId/knowledge-check-blocks`

Returns knowledge check blocks for a specific lesson (legacy endpoint).

### State Management Endpoints

#### `GET /knowledge-check-blocks/:blockId/state`

Retrieves saved state for a specific block.

##### Response

```json
{
  "selectedAnswerId": "uuid" | null,
  "isSubmitted": true,
  "isCorrect": true,
  "feedbackShown": true
}
```

##### Status Codes

- `200` - State found
- `404` - No state saved yet

#### `POST /knowledge-check-blocks/:blockId/state`

Saves state for a specific block.

##### Request Body

```json
{
  "selectedAnswerId": "uuid" | null,
  "isSubmitted": true,
  "isCorrect": true,
  "feedbackShown": true
}
```

##### Response

```json
{
  "success": true
}
```

#### `GET /lessons/:lessonId/block-states`

Batch fetch all block states for a lesson (optimized endpoint).

##### Response

```json
{
  "blockId1": {
    "selectedAnswerId": "uuid",
    "isSubmitted": true,
    "isCorrect": true,
    "feedbackShown": true
  },
  "blockId2": {
    "selectedAnswerId": null,
    "isSubmitted": false,
    "isCorrect": false,
    "feedbackShown": false
  }
}
```

#### `DELETE /user-block-states`

Clears all user block states (for development/testing).

##### Response

```json
{
  "success": true,
  "message": "All user block states cleared"
}
```

---

## Debugging Guide

### Viewing API Responses

#### In Browser

Simply navigate to any endpoint in your browser:

```
http://localhost:5001/lessons
http://localhost:5001/lessons/{lessonId}/blocks
http://localhost:5001/knowledge-check-blocks
```

The browser will show the JSON response. You can use browser extensions like "JSON Formatter" for better readability.

#### Using curl

```bash
# Get all lessons
curl http://localhost:5001/lessons

# Get blocks for a lesson
curl http://localhost:5001/lessons/{lessonId}/blocks

# Get block state
curl http://localhost:5001/knowledge-check-blocks/{blockId}/state
```

### Database Access

#### Quick Commands

##### List all tables

```bash
docker-compose -f server/docker-compose.yml exec postgres psql -U postgres -d postgres -c "\dt"
```

##### View all lessons

```bash
docker-compose -f server/docker-compose.yml exec postgres psql -U postgres -d postgres -c "SELECT * FROM lessons ORDER BY \"order\";"
```

##### View all knowledge check blocks

```bash
docker-compose -f server/docker-compose.yml exec postgres psql -U postgres -d postgres -c "SELECT * FROM \"knowledgeCheckBlocks\";"
```

##### View all questions

```bash
docker-compose -f server/docker-compose.yml exec postgres psql -U postgres -d postgres -c "SELECT * FROM questions;"
```

##### View all answers

```bash
docker-compose -f server/docker-compose.yml exec postgres psql -U postgres -d postgres -c "SELECT * FROM answers;"
```

##### View all media

```bash
docker-compose -f server/docker-compose.yml exec postgres psql -U postgres -d postgres -c "SELECT * FROM media;"
```

##### View all user block states

```bash
docker-compose -f server/docker-compose.yml exec postgres psql -U postgres -d postgres -c "SELECT * FROM \"userBlockStates\";"
```

##### View all lesson blocks

```bash
docker-compose -f server/docker-compose.yml exec postgres psql -U postgres -d postgres -c "SELECT * FROM \"lessonBlocks\";"
```

#### Interactive PostgreSQL Session

For an interactive session where you can run multiple queries:

```bash
docker-compose -f server/docker-compose.yml exec postgres psql -U postgres -d postgres
```

Then you can run SQL queries directly:

```sql
SELECT * FROM lessons ORDER BY "order";
SELECT * FROM "knowledgeCheckBlocks";
SELECT * FROM questions;
SELECT * FROM answers;
SELECT * FROM media;
SELECT * FROM "userBlockStates";
SELECT * FROM "lessonBlocks";
\q  -- to exit
```

### Server Debugging

#### Setup Complete ✅

The server is configured with `tsx` for TypeScript debugging. You can debug the server using VS Code's debugger.

#### Environment Variable Configuration

**Important:** Before launching the debugger, you must set the `DATABASE_URL` environment variable in your shell or `.env` file. The debugger configuration reads from your environment variables.

**Option A: Set in your shell (temporary)**

```bash
export DATABASE_URL="postgres://postgres@localhost:7482/postgres"
```

**Option B: Set in a `.env` file (persistent)**

Create a `.env` file in the `server` directory (or root directory if your environment loader supports it):

```bash
DATABASE_URL=postgres://postgres@localhost:7482/postgres
```

**Note:** The `.vscode/launch.json` file uses `${env:DATABASE_URL}` to read from your environment. Make sure the variable is set before starting the debugger, otherwise database connections will fail.

#### Option 1: Launch Server in Debug Mode (Recommended)

1. **Stop your current server** (if running via `npm start` or nodemon)
2. In VS Code, go to **Run and Debug** (Ctrl+Shift+D / Cmd+Shift+D)
3. Select **"Debug Server"** from the dropdown (if configured)
4. Press F5 or click the green play button
5. Set breakpoints in your code (click in the gutter next to line numbers)
6. When you call the API endpoint, the debugger will pause at your breakpoints

#### Option 2: Using `debugger` Statement

You can add `debugger;` statements in your code:

```typescript
const getLessons = async (req: Request, res: Response) => {
  debugger; // Execution will pause here if debugger is attached
  const lessons = await knex('lessons')
  // ...
}
```

**Important:** The `debugger` statement only works when:

- The server is running in debug mode, OR
- You've attached a debugger to the running process

#### Debugging Tips

- **Breakpoints**: Click in the gutter (left of line numbers) to set breakpoints
- **Step Over**: F10
- **Step Into**: F11
- **Step Out**: Shift+F11
- **Continue**: F5
- **Variables**: Hover over variables or check the Variables panel
- **Watch**: Add expressions to watch in the Watch panel

#### Common Issues

##### Why Only One Block?

The API **does return a list/array** - it just happens to have only one item because the seed data only inserts one `knowledgeCheckBlock` per lesson initially. The response structure is always an array. If you add more blocks to the database, they will all appear in this array.

##### CORS Issues

The server includes CORS middleware that allows all origins. If you encounter CORS issues, check that the middleware is properly configured in `server/src/index.ts`.

##### Database Connection Issues

Ensure Docker containers are running:

```bash
cd server
docker-compose up
```

Check container status:

```bash
docker-compose ps
```

---

## Project Structure

```
tech-challenge-Hamlet-Tamaz/
├── client/                    # React frontend application
│   ├── src/
│   │   ├── components/        # React components
│   │   ├── pages/            # Page-level components
│   │   ├── services/         # API service layer
│   │   ├── types/            # TypeScript definitions
│   │   └── utils/            # Utility functions
│   ├── package.json
│   └── vite.config.ts
├── server/                    # Express backend API
│   ├── src/
│   │   ├── index.ts          # Main server file
│   │   └── knex.ts           # Database connection
│   ├── migrations/           # Database migrations
│   ├── seeds/                # Database seed files
│   ├── scripts/              # Utility scripts
│   ├── docker-compose.yml    # Docker configuration
│   └── package.json
└── README.md                 # This file
```

### Key Files

#### Client

- `client/src/App.tsx` - Main app component with routing
- `client/src/pages/Home.tsx` - Home page
- `client/src/pages/Lesson.tsx` - Lesson page
- `client/src/services/api.ts` - API service layer

#### Server

- `server/src/index.ts` - Express server with all endpoints
- `server/migrations/` - Database schema migrations
- `server/seeds/initialize.ts` - Seed data

---

## Candidate Notes

### Design Decisions

- **Mobile Menu**: Implemented as an overlay when on mobile devices for better UX. The menu slides in from the left with a backdrop overlay.
- **Sidebar Placement**: Placed the expand/collapse caret icon to the right of the section name since the user's mouse typically comes from the right of the menu, making the entire row more visibly clickable.
- **Pagination**: Showing lesson pagination at top right header as well as top of page body. This location is always visible, even after scrolling.
- **Home Button**: Kept the home button visible along with the menu and pagination, as it's not always visible when scrolled down if only shown on scroll-up.
- **Extra Color**: Addd some saddtional color or highlihgt is some minor locaitons.

### Data Structure

- **Lesson Organization**: Presumed that the lesson builder tool would be used to generate various, dynamic pages. Added variability with sections and section ordering.
- **Block Reusability**: The first 3 lessons have the same questions which get dynamically referenced regardless of where you fill it in. This is intentional and demonstrates how blocks can be reused across lessons. To have same questions in different sections that don't link, simply give them different IDs.
- Migrations aren't intedndd for production use, but instead made to easily spin up and recreate this challenge.
- No table for courses, so we only have one course with a hard-coded name.
- The seeded data (questions, answers, and feedback on success/error) aren't necessarily accurate. We get the same feedback for both correct and incorrect answers.

### Implementation Approach

- **Component Architecture**: Used a modular component structure with clear separation of concerns. Each component is self-contained with its own CSS.
- **State Management**: Implemented local component state with API persistence rather than using Redux or other state management libraries, keeping the solution simple and focused.
- **Performance**: Implemented batch state fetching to reduce API calls, retry logic with exponential backoff for reliability, and debouncing where appropriate.
- **Type Safety**: Full TypeScript implementation throughout for type safety and better developer experience.

### Creative Freedoms

- Took some creative freedoms with the mobile menu design and small design improvements while maintaining the core requirements.
- Given more time, I can ensure that everything is pixel-perfect as designed.
- Added section-based organization to the sidebar for better navigation structure.

---

## Future Enhancements

The following features were identified but not implemented due to time constraints:

### High Priority

- [ ] The creator of the lesson should be able to choose: when a wrong answer is given, should the correct answer be shown or not?
- [ ] The lesson gets progressively completed as the user scrolls, opens all segments that can be expanded, or answers questions correctly; and it is marked completed when everything is done and they click to move onto the next question.
- [ ] Add error messages when clicking submit on a block with no answer selected
- [ ] Add a button at the bottom of every lesson that takes the user to the next lesson
- [ ] Ensure that all functions especially expensive queries are optimized and run efficient
- [ ] do a code review, analyze review from CodeRabbit to sensure to major flaws or security risks.

### Medium Priority

- [ ] Start initial scroll on lesson page a bit low and show the Home button when scrolling up past a certain point
- [ ] Add ability to have image/icon instead of "RD" initials for author
- [ ] Add ability to stretch Blocks
- [ ] Allow zoom in on image of Q&A block (partially implemented with ImageModal)
- [ ] Further align design with example (pixel-perfect matching)
- [ ] Add ability to have dropdown sections in sidebar
- [ ] Add smooth transitions everywhere (transition from home to lesson and back)

### Low Priority / Code Quality

- [ ] Remove menu from home page (if not needed)
- [ ] Fully convert to SCSS for better CSS organization
- [ ] Code cleanup; remove any duplicates and move to common location whatever possible
- [ ] Make sure all the fonts (sizes, weights, etc), margins/spacings, and colors are all accurate

### Additional Features

- [ ] Authentication system with user login/logout; need to add relevant DB fields
- [ ] Session management
- [ ] Dynamic author info from logged-in user
- [ ] Completion tracking across all courses
- [ ] Additional block types (text blocks, image galleries, video blocks, accordions, tabs)
- [ ] Unit tests for components
- [ ] Integration tests for API
- [ ] E2E tests for user flows

---

## Conclusion

The application is fully functional with all required features implemented:

- ✅ Multiple lessons with knowledge check blocks and HTML content
- ✅ Full state persistence via database
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Modular, reusable components
- ✅ Type-safe TypeScript implementation
- ✅ Matches design specifications
- ✅ Ready for review and deployment
