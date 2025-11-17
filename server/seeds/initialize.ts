import type { Knex } from 'knex'

export const seed = async (knex: Knex) => {
  // Deletes ALL existing entries
  await knex('userBlockStates').del()
  await knex('lessonBlocks').del()
  await knex('htmlContentBlocks').del()
  await knex('lessons').del()
  await knex('answers').del()
  await knex('knowledgeCheckBlocks').del()
  await knex('questions').del()
  await knex('media').del()

  // Inserts seed entries
  await knex('media').insert([
    {
      id: '9b18dff4-8891-4874-a43d-ccc00477a19b',
      type: 'image',
      url: 'https://images.articulate.com/f:jpg%7Cpng,a:retain,b:fff/rise/courses/S3jQ2LjHDoRsPUQmR7dp6hA7-IaoYPA4/d229V-nstxA6tZdi.gif',
    },
    {
      id: 'c86232bb-2bca-4c72-a046-e7f6dc78b4a6',
      type: 'image',
      url: 'https://images.articulate.com/f:jpg%7Cpng,a:retain,b:fff/rise/courses/S3jQ2LjHDoRsPUQmR7dp6hA7-IaoYPA4/d229V-nstxA6tZdi.gif',
    },
    {
      id: 'eb3af7b2-b216-47a1-8216-7817420f5773',
      type: 'image',
      url: 'https://images.articulate.com/f:jpg%7Cpng,a:retain,b:fff/rise/courses/S3jQ2LjHDoRsPUQmR7dp6hA7-IaoYPA4/d229V-nstxA6tZdi.gif',
    },
    {
      id: 'a49284ac-dbf8-4081-8efb-4527d3f90d17',
      type: 'image',
      url: 'https://images.articulate.com/f:jpg%7Cpng,a:retain,b:fff/rise/courses/S3jQ2LjHDoRsPUQmR7dp6hA7-IaoYPA4/d229V-nstxA6tZdi.gif',
    },
    {
      id: '5fc1fbe0-4e6f-47db-855c-6d15f808e657',
      type: 'image',
      url: 'https://images.articulate.com/f:jpg%7Cpng,a:retain,b:fff/rise/courses/S3jQ2LjHDoRsPUQmR7dp6hA7-IaoYPA4/d229V-nstxA6tZdi.gif',
    },
    // Media for Lesson 4 (React)
    {
      id: 'aa000000-0000-0000-0000-000000000001',
      type: 'image',
      url: 'https://images.articulate.com/f:jpg%7Cpng,a:retain,b:fff/rise/courses/S3jQ2LjHDoRsPUQmR7dp6hA7-IaoYPA4/d229V-nstxA6tZdi.gif',
    },
    {
      id: 'aa000000-0000-0000-0000-000000000002',
      type: 'image',
      url: 'https://images.articulate.com/f:jpg%7Cpng,a:retain,b:fff/rise/courses/S3jQ2LjHDoRsPUQmR7dp6hA7-IaoYPA4/d229V-nstxA6tZdi.gif',
    },
    {
      id: 'aa000000-0000-0000-0000-000000000003',
      type: 'image',
      url: 'https://images.articulate.com/f:jpg%7Cpng,a:retain,b:fff/rise/courses/S3jQ2LjHDoRsPUQmR7dp6hA7-IaoYPA4/d229V-nstxA6tZdi.gif',
    },
    // Media for Lesson 5 (JavaScript)
    {
      id: 'bb000000-0000-0000-0000-000000000001',
      type: 'image',
      url: 'https://images.articulate.com/f:jpg%7Cpng,a:retain,b:fff/rise/courses/S3jQ2LjHDoRsPUQmR7dp6hA7-IaoYPA4/d229V-nstxA6tZdi.gif',
    },
    {
      id: 'bb000000-0000-0000-0000-000000000002',
      type: 'image',
      url: 'https://images.articulate.com/f:jpg%7Cpng,a:retain,b:fff/rise/courses/S3jQ2LjHDoRsPUQmR7dp6hA7-IaoYPA4/d229V-nstxA6tZdi.gif',
    },
    {
      id: 'bb000000-0000-0000-0000-000000000003',
      type: 'image',
      url: 'https://images.articulate.com/f:jpg%7Cpng,a:retain,b:fff/rise/courses/S3jQ2LjHDoRsPUQmR7dp6hA7-IaoYPA4/d229V-nstxA6tZdi.gif',
    },
    // Media for Lesson 6 (TypeScript)
    {
      id: 'cc000000-0000-0000-0000-000000000001',
      type: 'image',
      url: 'https://images.articulate.com/f:jpg%7Cpng,a:retain,b:fff/rise/courses/S3jQ2LjHDoRsPUQmR7dp6hA7-IaoYPA4/d229V-nstxA6tZdi.gif',
    },
    {
      id: 'cc000000-0000-0000-0000-000000000002',
      type: 'image',
      url: 'https://images.articulate.com/f:jpg%7Cpng,a:retain,b:fff/rise/courses/S3jQ2LjHDoRsPUQmR7dp6hA7-IaoYPA4/d229V-nstxA6tZdi.gif',
    },
    {
      id: 'cc000000-0000-0000-0000-000000000003',
      type: 'image',
      url: 'https://images.articulate.com/f:jpg%7Cpng,a:retain,b:fff/rise/courses/S3jQ2LjHDoRsPUQmR7dp6hA7-IaoYPA4/d229V-nstxA6tZdi.gif',
    },
  ])

  await knex('questions').insert([
    {
      id: 'a8ebfafd-d81a-42ec-b54c-c14d007cd54e',
      text: 'What is this a picture of?',
      mediaId: '9b18dff4-8891-4874-a43d-ccc00477a19b',
    },
    {
      id: '5c96f2bd-090a-4d8a-80b8-4d90c4299101',
      text: 'Who is this a picture of?',
      mediaId: 'c86232bb-2bca-4c72-a046-e7f6dc78b4a6',
    },
    {
      id: '66a06031-128d-494e-933c-3ddf0ccc395e',
      text: 'Why is this a picture?',
      mediaId: 'eb3af7b2-b216-47a1-8216-7817420f5773',
    },
    {
      id: '70026c75-39ba-414e-9a8d-389258dece28',
      text: 'Where is this picture from?',
      mediaId: 'a49284ac-dbf8-4081-8efb-4527d3f90d17',
    },
    {
      id: 'c2fc1261-a638-433e-8995-4897052ca15f',
      text: 'When is this picture from?',
      mediaId: '5fc1fbe0-4e6f-47db-855c-6d15f808e657',
    },
    // Questions for Lesson 4 (React)
    {
      id: 'aa100000-0000-0000-0000-000000000001',
      text: 'What is React?',
      mediaId: 'aa000000-0000-0000-0000-000000000001',
    },
    {
      id: 'aa100000-0000-0000-0000-000000000002',
      text: 'What are React hooks?',
      mediaId: 'aa000000-0000-0000-0000-000000000002',
    },
    {
      id: 'aa100000-0000-0000-0000-000000000003',
      text: 'What is JSX?',
      mediaId: 'aa000000-0000-0000-0000-000000000003',
    },
    // Questions for Lesson 5 (JavaScript)
    {
      id: 'bb100000-0000-0000-0000-000000000001',
      text: 'What is a closure in JavaScript?',
      mediaId: 'bb000000-0000-0000-0000-000000000001',
    },
    {
      id: 'bb100000-0000-0000-0000-000000000002',
      text: 'What does async/await do?',
      mediaId: 'bb000000-0000-0000-0000-000000000002',
    },
    {
      id: 'bb100000-0000-0000-0000-000000000003',
      text: 'What are arrow functions?',
      mediaId: 'bb000000-0000-0000-0000-000000000003',
    },
    // Questions for Lesson 6 (TypeScript)
    {
      id: 'cc100000-0000-0000-0000-000000000001',
      text: 'What is TypeScript?',
      mediaId: 'cc000000-0000-0000-0000-000000000001',
    },
    {
      id: 'cc100000-0000-0000-0000-000000000002',
      text: 'What are TypeScript interfaces?',
      mediaId: 'cc000000-0000-0000-0000-000000000002',
    },
    {
      id: 'cc100000-0000-0000-0000-000000000003',
      text: 'What is type inference?',
      mediaId: 'cc000000-0000-0000-0000-000000000003',
    },
  ])

  await knex('knowledgeCheckBlocks').insert([
    {
      id: 'e50acfd3-a870-4cad-9ef2-a2ca30d24d81',
      questionId: 'a8ebfafd-d81a-42ec-b54c-c14d007cd54e',
      feedback: 'I just love cookies and a warm cup of coffee!',
    },
    {
      id: 'd6e66ed2-d5e1-46e9-aaf7-4d31b8625ce0',
      questionId: '5c96f2bd-090a-4d8a-80b8-4d90c4299101',
      feedback: 'Great observation! This picture shows a person enjoying their favorite treat.',
    },
    {
      id: 'df351bd7-7451-412d-a7dc-0e6133def875',
      questionId: '66a06031-128d-494e-933c-3ddf0ccc395e',
      feedback: 'Exactly right! This image captures a moment of simple pleasure.',
    },
    {
      id: 'ea39f39f-7150-43d8-8713-da016ec5334c',
      questionId: '70026c75-39ba-414e-9a8d-389258dece28',
      feedback: 'Perfect! This scene could be from a cozy café or home kitchen.',
    },
    {
      id: '299d8227-ee88-4cc8-8f67-35fa992c38c4',
      questionId: 'c2fc1261-a638-433e-8995-4897052ca15f',
      feedback: 'Well done! This timeless moment could be from any era.',
    },
    // Knowledge check blocks for Lesson 4 (React)
    {
      id: 'aa200000-0000-0000-0000-000000000001',
      questionId: 'aa100000-0000-0000-0000-000000000001',
      feedback: 'Exactly! React is a JavaScript library for building user interfaces.',
    },
    {
      id: 'aa200000-0000-0000-0000-000000000002',
      questionId: 'aa100000-0000-0000-0000-000000000002',
      feedback: 'Perfect! Hooks let you use state and other React features in function components.',
    },
    {
      id: 'aa200000-0000-0000-0000-000000000003',
      questionId: 'aa100000-0000-0000-0000-000000000003',
      feedback: 'Great job! JSX is a syntax extension that looks like HTML in JavaScript.',
    },
    // Knowledge check blocks for Lesson 5 (JavaScript)
    {
      id: 'bb200000-0000-0000-0000-000000000001',
      questionId: 'bb100000-0000-0000-0000-000000000001',
      feedback: 'Correct! A closure gives you access to an outer function\'s scope from an inner function.',
    },
    {
      id: 'bb200000-0000-0000-0000-000000000002',
      questionId: 'bb100000-0000-0000-0000-000000000002',
      feedback: 'Well done! Async/await makes asynchronous code look more synchronous and readable.',
    },
    {
      id: 'bb200000-0000-0000-0000-000000000003',
      questionId: 'bb100000-0000-0000-0000-000000000003',
      feedback: 'Excellent! Arrow functions provide a shorter syntax and lexical this binding.',
    },
    // Knowledge check blocks for Lesson 6 (TypeScript)
    {
      id: 'cc200000-0000-0000-0000-000000000001',
      questionId: 'cc100000-0000-0000-0000-000000000001',
      feedback: 'Perfect! TypeScript is JavaScript with syntax for types, helping catch errors early.',
    },
    {
      id: 'cc200000-0000-0000-0000-000000000002',
      questionId: 'cc100000-0000-0000-0000-000000000002',
      feedback: 'Great! Interfaces define the shape of objects and enable powerful type checking.',
    },
    {
      id: 'cc200000-0000-0000-0000-000000000003',
      questionId: 'cc100000-0000-0000-0000-000000000003',
      feedback: 'Spot on! Type inference lets TypeScript automatically determine types from context.',
    },
  ])

  await knex('answers').insert([
    // Answers for "What is this a picture of?"
    {
      id: '023d3f04-194a-484e-aad4-800ee04de372',
      knowledgeCheckBlockId: 'e50acfd3-a870-4cad-9ef2-a2ca30d24d81',
      text: 'Cookies and coffee',
      isCorrect: true,
      pos: 0,
    },
    {
      id: 'e676187a-4b38-4d7c-8274-89c7e7c2fed6',
      knowledgeCheckBlockId: 'e50acfd3-a870-4cad-9ef2-a2ca30d24d81',
      text: 'Donuts and cider',
      isCorrect: false,
      pos: 1,
    },
    // Answers for "Who is this a picture of?"
    {
      id: '782bab13-8c55-44d8-b2ec-4f889b62fcba',
      knowledgeCheckBlockId: 'd6e66ed2-d5e1-46e9-aaf7-4d31b8625ce0',
      text: 'A person enjoying a snack',
      isCorrect: true,
      pos: 0,
    },
    {
      id: 'ca8b3a57-8d57-4f18-9d72-8e9108355e01',
      knowledgeCheckBlockId: 'd6e66ed2-d5e1-46e9-aaf7-4d31b8625ce0',
      text: 'A professional chef',
      isCorrect: false,
      pos: 1,
    },
    {
      id: '1bfacb01-10a1-45c8-806d-10eb547a1c03',
      knowledgeCheckBlockId: 'd6e66ed2-d5e1-46e9-aaf7-4d31b8625ce0',
      text: 'A restaurant server',
      isCorrect: false,
      pos: 2,
    },
    // Answers for "Why is this a picture?"
    {
      id: 'd2929110-e20e-4f0d-b3d7-07b8cc43b81f',
      knowledgeCheckBlockId: 'df351bd7-7451-412d-a7dc-0e6133def875',
      text: 'To capture a moment of enjoyment',
      isCorrect: true,
      pos: 0,
    },
    {
      id: '9a9e9687-e4c9-4906-a2ad-143200478c6a',
      knowledgeCheckBlockId: 'df351bd7-7451-412d-a7dc-0e6133def875',
      text: 'To advertise a product',
      isCorrect: false,
      pos: 1,
    },
    {
      id: '5799936a-cdba-4d18-9db0-8054eb28518b',
      knowledgeCheckBlockId: 'df351bd7-7451-412d-a7dc-0e6133def875',
      text: 'To document an event',
      isCorrect: false,
      pos: 2,
    },
    // Answers for "Where is this picture from?"
    {
      id: '612cae16-f84f-4b65-846a-da2ad517d677',
      knowledgeCheckBlockId: 'ea39f39f-7150-43d8-8713-da016ec5334c',
      text: 'A cozy café or kitchen',
      isCorrect: true,
      pos: 0,
    },
    {
      id: '60daa7f7-561d-46c8-8336-e5db2d20d293',
      knowledgeCheckBlockId: 'ea39f39f-7150-43d8-8713-da016ec5334c',
      text: 'A fancy restaurant',
      isCorrect: false,
      pos: 1,
    },
    {
      id: '715d6bbf-7779-46b1-9f8e-b6c0847fa857',
      knowledgeCheckBlockId: 'ea39f39f-7150-43d8-8713-da016ec5334c',
      text: 'A food market',
      isCorrect: false,
      pos: 2,
    },
    // Answers for "When is this picture from?"
    {
      id: '4d6345ac-5342-49f4-9793-7b61ccf62d40',
      knowledgeCheckBlockId: '299d8227-ee88-4cc8-8f67-35fa992c38c4',
      text: 'A timeless moment',
      isCorrect: true,
      pos: 0,
    },
    {
      id: '5ba761c1-8f59-4782-9fe7-6247788036d2',
      knowledgeCheckBlockId: '299d8227-ee88-4cc8-8f67-35fa992c38c4',
      text: 'The 1980s',
      isCorrect: false,
      pos: 1,
    },
    {
      id: '9ca41c04-ee11-4d4a-a3ed-2a94b25fc1af',
      knowledgeCheckBlockId: '299d8227-ee88-4cc8-8f67-35fa992c38c4',
      text: 'The 2020s',
      isCorrect: false,
      pos: 2,
    },
    // Answers for Lesson 4 - "What is React?"
    {
      id: 'aa300000-0000-0000-0000-000000000001',
      knowledgeCheckBlockId: 'aa200000-0000-0000-0000-000000000001',
      text: 'A JavaScript library for building UIs',
      isCorrect: true,
      pos: 0,
    },
    {
      id: 'aa300000-0000-0000-0000-000000000002',
      knowledgeCheckBlockId: 'aa200000-0000-0000-0000-000000000001',
      text: 'A CSS framework',
      isCorrect: false,
      pos: 1,
    },
    {
      id: 'aa300000-0000-0000-0000-000000000003',
      knowledgeCheckBlockId: 'aa200000-0000-0000-0000-000000000001',
      text: 'A database system',
      isCorrect: false,
      pos: 2,
    },
    // Answers for Lesson 4 - "What are React hooks?"
    {
      id: 'aa300000-0000-0000-0000-000000000004',
      knowledgeCheckBlockId: 'aa200000-0000-0000-0000-000000000002',
      text: 'Functions that let you use state in function components',
      isCorrect: true,
      pos: 0,
    },
    {
      id: 'aa300000-0000-0000-0000-000000000005',
      knowledgeCheckBlockId: 'aa200000-0000-0000-0000-000000000002',
      text: 'CSS selectors',
      isCorrect: false,
      pos: 1,
    },
    {
      id: 'aa300000-0000-0000-0000-000000000006',
      knowledgeCheckBlockId: 'aa200000-0000-0000-0000-000000000002',
      text: 'DOM manipulation methods',
      isCorrect: false,
      pos: 2,
    },
    // Answers for Lesson 4 - "What is JSX?"
    {
      id: 'aa300000-0000-0000-0000-000000000007',
      knowledgeCheckBlockId: 'aa200000-0000-0000-0000-000000000003',
      text: 'A syntax extension that looks like HTML',
      isCorrect: true,
      pos: 0,
    },
    {
      id: 'aa300000-0000-0000-0000-000000000008',
      knowledgeCheckBlockId: 'aa200000-0000-0000-0000-000000000003',
      text: 'A JavaScript testing library',
      isCorrect: false,
      pos: 1,
    },
    {
      id: 'aa300000-0000-0000-0000-000000000009',
      knowledgeCheckBlockId: 'aa200000-0000-0000-0000-000000000003',
      text: 'A package manager',
      isCorrect: false,
      pos: 2,
    },
    // Answers for Lesson 5 - "What is a closure in JavaScript?"
    {
      id: 'bb300000-0000-0000-0000-000000000001',
      knowledgeCheckBlockId: 'bb200000-0000-0000-0000-000000000001',
      text: 'A function with access to outer scope',
      isCorrect: true,
      pos: 0,
    },
    {
      id: 'bb300000-0000-0000-0000-000000000002',
      knowledgeCheckBlockId: 'bb200000-0000-0000-0000-000000000001',
      text: 'A way to close the browser',
      isCorrect: false,
      pos: 1,
    },
    {
      id: 'bb300000-0000-0000-0000-000000000003',
      knowledgeCheckBlockId: 'bb200000-0000-0000-0000-000000000001',
      text: 'A type of loop',
      isCorrect: false,
      pos: 2,
    },
    // Answers for Lesson 5 - "What does async/await do?"
    {
      id: 'bb300000-0000-0000-0000-000000000004',
      knowledgeCheckBlockId: 'bb200000-0000-0000-0000-000000000002',
      text: 'Makes asynchronous code look synchronous',
      isCorrect: true,
      pos: 0,
    },
    {
      id: 'bb300000-0000-0000-0000-000000000005',
      knowledgeCheckBlockId: 'bb200000-0000-0000-0000-000000000002',
      text: 'Speeds up the code execution',
      isCorrect: false,
      pos: 1,
    },
    {
      id: 'bb300000-0000-0000-0000-000000000006',
      knowledgeCheckBlockId: 'bb200000-0000-0000-0000-000000000002',
      text: 'Converts promises to callbacks',
      isCorrect: false,
      pos: 2,
    },
    // Answers for Lesson 5 - "What are arrow functions?"
    {
      id: 'bb300000-0000-0000-0000-000000000007',
      knowledgeCheckBlockId: 'bb200000-0000-0000-0000-000000000003',
      text: 'A shorter syntax with lexical this binding',
      isCorrect: true,
      pos: 0,
    },
    {
      id: 'bb300000-0000-0000-0000-000000000008',
      knowledgeCheckBlockId: 'bb200000-0000-0000-0000-000000000003',
      text: 'Functions that draw arrows',
      isCorrect: false,
      pos: 1,
    },
    {
      id: 'bb300000-0000-0000-0000-000000000009',
      knowledgeCheckBlockId: 'bb200000-0000-0000-0000-000000000003',
      text: 'A navigation method',
      isCorrect: false,
      pos: 2,
    },
    // Answers for Lesson 6 - "What is TypeScript?"
    {
      id: 'cc300000-0000-0000-0000-000000000001',
      knowledgeCheckBlockId: 'cc200000-0000-0000-0000-000000000001',
      text: 'JavaScript with syntax for types',
      isCorrect: true,
      pos: 0,
    },
    {
      id: 'cc300000-0000-0000-0000-000000000002',
      knowledgeCheckBlockId: 'cc200000-0000-0000-0000-000000000001',
      text: 'A completely different language than JavaScript',
      isCorrect: false,
      pos: 1,
    },
    {
      id: 'cc300000-0000-0000-0000-000000000003',
      knowledgeCheckBlockId: 'cc200000-0000-0000-0000-000000000001',
      text: 'A text editor',
      isCorrect: false,
      pos: 2,
    },
    // Answers for Lesson 6 - "What are TypeScript interfaces?"
    {
      id: 'cc300000-0000-0000-0000-000000000004',
      knowledgeCheckBlockId: 'cc200000-0000-0000-0000-000000000002',
      text: 'Definitions for object shapes',
      isCorrect: true,
      pos: 0,
    },
    {
      id: 'cc300000-0000-0000-0000-000000000005',
      knowledgeCheckBlockId: 'cc200000-0000-0000-0000-000000000002',
      text: 'UI components',
      isCorrect: false,
      pos: 1,
    },
    {
      id: 'cc300000-0000-0000-0000-000000000006',
      knowledgeCheckBlockId: 'cc200000-0000-0000-0000-000000000002',
      text: 'API endpoints',
      isCorrect: false,
      pos: 2,
    },
    // Answers for Lesson 6 - "What is type inference?"
    {
      id: 'cc300000-0000-0000-0000-000000000007',
      knowledgeCheckBlockId: 'cc200000-0000-0000-0000-000000000003',
      text: 'Automatic type determination from context',
      isCorrect: true,
      pos: 0,
    },
    {
      id: 'cc300000-0000-0000-0000-000000000008',
      knowledgeCheckBlockId: 'cc200000-0000-0000-0000-000000000003',
      text: 'Manual type conversion',
      isCorrect: false,
      pos: 1,
    },
    {
      id: 'cc300000-0000-0000-0000-000000000009',
      knowledgeCheckBlockId: 'cc200000-0000-0000-0000-000000000003',
      text: 'Error message generation',
      isCorrect: false,
      pos: 2,
    },
  ])

  // Insert lessons (without text fields - those are now in HTML content blocks)
  await knex('lessons').insert([
    {
      id: '1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d',
      title: 'Sample Lesson 1',
      order: 1,
      section: 'Section 1',
      sectionOrder: 1,
    },
    {
      id: '2b3c4d5e-6f7a-8b9c-0d1e-2f3a4b5c6d7e',
      title: 'Sample Lesson 2',
      order: 2,
      section: 'Section 1',
      sectionOrder: 1,
    },
    {
      id: '3c4d5e6f-7a8b-9c0d-1e2f-3a4b5c6d7e8f',
      title: 'Sample Lesson 3',
      order: 3,
      section: 'Section 1',
      sectionOrder: 1,
    },
    {
      id: '4d5e6f7a-8b9c-0d1e-2f3a-4b5c6d7e8f9a',
      title: 'Understanding React',
      order: 4,
      section: 'Section 2',
      sectionOrder: 2,
    },
    {
      id: '5e6f7a8b-9c0d-1e2f-3a4b-5c6d7e8f9a0b',
      title: 'JavaScript Basics',
      order: 5,
      section: 'Section 2',
      sectionOrder: 2,
    },
    {
      id: '6f7a8b9c-0d1e-2f3a-4b5c-6d7e8f9a0b1c',
      title: 'TypeScript Fundamentals',
      order: 6,
      section: 'Section 3',
      sectionOrder: 3,
    },
  ])

  // Create HTML content blocks for intro/description content
  const introHtmlBlockIds = [
    'f1a2b3c4-5e6f-7a8b-9c0d-1e2f3a4b5c6d',
    'f2b3c4d5-6e7f-8a9b-0c1d-2e3f4a5b6c7d',
    'f3c4d5e6-7f8a-9b0c-1d2e-3f4a5b6c7d8e',
    'f4a2b3c4-5e6f-7a8b-9c0d-1e2f3a4b5c6d',
    'f5b3c4d5-6e7f-8a9b-0c1d-2e3f4a5b6c7d',
    'f6c4d5e6-7f8a-9b0c-1d2e-3f4a5b6c7d8e',
  ]

  const conclusionHtmlBlockIds = [
    'f4d5e6f7-8a9b-0c1d-2e3f-4a5b6c7d8e9f',
    'f5e6f7a8-9b0c-1d2e-3f4a-5b6c7d8e9f0a',
    'f6f7a8b9-0c1d-2e3f-4a5b-6c7d8e9f0a1b',
    'f7d5e6f7-8a9b-0c1d-2e3f-4a5b6c7d8e9f',
    'f8e6f7a8-9b0c-1d2e-3f4a-5b6c7d8e9f0a',
    'f9f7a8b9-0c1d-2e3f-4a5b-6c7d8e9f0a1b',
  ]

  // HTML content for intro sections (intro + description + section title)
  const introHtmlContent = `
    <div class="lesson-intro-cover wide-cover">
      <hr class="cover-image-divider" />
      <p>In Rise, we use blocks to create custom lessons. Blocks are components you stack to create unique lessons that look gorgeous on every device, in every orientation.</p>
    </div>
    <div class="lesson-description">
      <p>Below is an example of Rise's knowledge check block for you to play with. We can't wait to see what you can do!</p>
    </div>
    <div class="lesson-description emphasis-block wide-cover">
      <p class="lesson-emoji">👉 Consider how your block will look with different types of content.</p>
    </div>
    <h3 class="lesson-block-section-title">Knowledge Check Block</h3>
  `

  const conclusionHtmlContent = `
    <div class="lesson-conclusion">
      <hr class="conclusion-divider" />
      <p class="conclusion-text">That's all folks!</p>
    </div>
  `

  // Insert HTML content blocks
  await knex('htmlContentBlocks').insert([
    ...introHtmlBlockIds.map(id => ({
      id,
      htmlContent: introHtmlContent,
    })),
    ...conclusionHtmlBlockIds.map(id => ({
      id,
      htmlContent: conclusionHtmlContent,
    })),
  ])

  // Create lessonBlocks associations with proper ordering
  const lessonIds = [
    '1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d',
    '2b3c4d5e-6f7a-8b9c-0d1e-2f3a4b5c6d7e',
    '3c4d5e6f-7a8b-9c0d-1e2f-3a4b5c6d7e8f',
    '4d5e6f7a-8b9c-0d1e-2f3a-4b5c6d7e8f9a',
    '5e6f7a8b-9c0d-1e2f-3a4b-5c6d7e8f9a0b',
    '6f7a8b9c-0d1e-2f3a-4b5c-6d7e8f9a0b1c',
  ]

  // Q&A blocks for original lessons (all share the same 5 blocks, but in different orders)
  const qaBlockIds = [
    'e50acfd3-a870-4cad-9ef2-a2ca30d24d81',
    'd6e66ed2-d5e1-46e9-aaf7-4d31b8625ce0',
    'df351bd7-7451-412d-a7dc-0e6133def875',
    'ea39f39f-7150-43d8-8713-da016ec5334c',
    '299d8227-ee88-4cc8-8f67-35fa992c38c4',
  ]

  // Lesson 2: Different order (reversed)
  const lesson2QaBlockIds = [
    '299d8227-ee88-4cc8-8f67-35fa992c38c4',
    'ea39f39f-7150-43d8-8713-da016ec5334c',
    'df351bd7-7451-412d-a7dc-0e6133def875',
    'd6e66ed2-d5e1-46e9-aaf7-4d31b8625ce0',
    'e50acfd3-a870-4cad-9ef2-a2ca30d24d81',
  ]

  // Lesson 3: Different order (middle-out)
  const lesson3QaBlockIds = [
    'df351bd7-7451-412d-a7dc-0e6133def875',
    'e50acfd3-a870-4cad-9ef2-a2ca30d24d81',
    '299d8227-ee88-4cc8-8f67-35fa992c38c4',
    'd6e66ed2-d5e1-46e9-aaf7-4d31b8625ce0',
    'ea39f39f-7150-43d8-8713-da016ec5334c',
  ]

  // Q&A blocks for Lesson 4 (React)
  const lesson4QaBlockIds = [
    'aa200000-0000-0000-0000-000000000001',
    'aa200000-0000-0000-0000-000000000002',
    'aa200000-0000-0000-0000-000000000003',
  ]

  // Q&A blocks for Lesson 5 (JavaScript)
  const lesson5QaBlockIds = [
    'bb200000-0000-0000-0000-000000000001',
    'bb200000-0000-0000-0000-000000000002',
    'bb200000-0000-0000-0000-000000000003',
  ]

  // Q&A blocks for Lesson 6 (TypeScript)
  const lesson6QaBlockIds = [
    'cc200000-0000-0000-0000-000000000001',
    'cc200000-0000-0000-0000-000000000002',
    'cc200000-0000-0000-0000-000000000003',
  ]

  // Map of lesson-specific Q&A blocks
  const lessonQaBlocks = [
    qaBlockIds,        // Lesson 1: original order
    lesson2QaBlockIds, // Lesson 2: reversed order
    lesson3QaBlockIds, // Lesson 3: middle-out order
    lesson4QaBlockIds,
    lesson5QaBlockIds,
    lesson6QaBlockIds,
  ]

  const lessonBlocksData = []
  let blockOrder = 0

  // Pre-defined UUIDs for lessonBlocks entries
  const lessonBlockUuids = [
    // Lesson 1 blocks
    'a1000000-0000-0000-0000-000000000000', // intro
    'a1000001-0000-0000-0000-000000000000', // qa 1
    'a1000002-0000-0000-0000-000000000000', // qa 2
    'a1000003-0000-0000-0000-000000000000', // qa 3
    'a1000004-0000-0000-0000-000000000000', // qa 4
    'a1000005-0000-0000-0000-000000000000', // qa 5
    'a1000006-0000-0000-0000-000000000000', // conclusion
    // Lesson 2 blocks
    'a2000000-0000-0000-0000-000000000000', // intro
    'a2000001-0000-0000-0000-000000000000', // qa 1
    'a2000002-0000-0000-0000-000000000000', // qa 2
    'a2000003-0000-0000-0000-000000000000', // qa 3
    'a2000004-0000-0000-0000-000000000000', // qa 4
    'a2000005-0000-0000-0000-000000000000', // qa 5
    'a2000006-0000-0000-0000-000000000000', // conclusion
    // Lesson 3 blocks
    'a3000000-0000-0000-0000-000000000000', // intro
    'a3000001-0000-0000-0000-000000000000', // qa 1
    'a3000002-0000-0000-0000-000000000000', // qa 2
    'a3000003-0000-0000-0000-000000000000', // qa 3
    'a3000004-0000-0000-0000-000000000000', // qa 4
    'a3000005-0000-0000-0000-000000000000', // qa 5
    'a3000006-0000-0000-0000-000000000000', // conclusion
    // Lesson 4 blocks (React - 3 Q&A blocks)
    'a4000000-0000-0000-0000-000000000000', // intro
    'a4000001-0000-0000-0000-000000000000', // qa 1
    'a4000002-0000-0000-0000-000000000000', // qa 2
    'a4000003-0000-0000-0000-000000000000', // qa 3
    'a4000004-0000-0000-0000-000000000000', // conclusion
    // Lesson 5 blocks (JavaScript - 3 Q&A blocks)
    'a5000000-0000-0000-0000-000000000000', // intro
    'a5000001-0000-0000-0000-000000000000', // qa 1
    'a5000002-0000-0000-0000-000000000000', // qa 2
    'a5000003-0000-0000-0000-000000000000', // qa 3
    'a5000004-0000-0000-0000-000000000000', // conclusion
    // Lesson 6 blocks (TypeScript - 3 Q&A blocks)
    'a6000000-0000-0000-0000-000000000000', // intro
    'a6000001-0000-0000-0000-000000000000', // qa 1
    'a6000002-0000-0000-0000-000000000000', // qa 2
    'a6000003-0000-0000-0000-000000000000', // qa 3
    'a6000004-0000-0000-0000-000000000000', // conclusion
  ]

  let uuidIndex = 0

  for (let lessonIndex = 0; lessonIndex < lessonIds.length; lessonIndex++) {
    const lessonId = lessonIds[lessonIndex]

    // Add intro HTML content block (order 0)
    lessonBlocksData.push({
      id: lessonBlockUuids[uuidIndex++],
      lessonId,
      blockType: 'html_content',
      blockId: introHtmlBlockIds[lessonIndex],
      order: blockOrder++,
    })

    // Add all Q&A blocks for this lesson
    for (const qaBlockId of lessonQaBlocks[lessonIndex]) {
      lessonBlocksData.push({
        id: lessonBlockUuids[uuidIndex++],
        lessonId,
        blockType: 'qa',
        blockId: qaBlockId,
        order: blockOrder++,
      })
    }

    // Add conclusion HTML content block (order 6)
    lessonBlocksData.push({
      id: lessonBlockUuids[uuidIndex++],
      lessonId,
      blockType: 'html_content',
      blockId: conclusionHtmlBlockIds[lessonIndex],
      order: blockOrder++,
    })

    // Reset block order for next lesson
    blockOrder = 0
  }

  await knex('lessonBlocks').insert(lessonBlocksData)
}
