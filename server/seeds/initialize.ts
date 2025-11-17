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
  ])

  // Insert lessons (without text fields - those are now in HTML content blocks)
  await knex('lessons').insert([
    {
      id: '1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d',
      title: 'Sample Lesson 1',
      order: 1,
    },
    {
      id: '2b3c4d5e-6f7a-8b9c-0d1e-2f3a4b5c6d7e',
      title: 'Sample Lesson 2',
      order: 2,
    },
    {
      id: '3c4d5e6f-7a8b-9c0d-1e2f-3a4b5c6d7e8f',
      title: 'Sample Lesson 3',
      order: 3,
    },
  ])

  // Create HTML content blocks for intro/description content
  const introHtmlBlockIds = [
    'f1a2b3c4-5e6f-7a8b-9c0d-1e2f3a4b5c6d',
    'f2b3c4d5-6e7f-8a9b-0c1d-2e3f4a5b6c7d',
    'f3c4d5e6-7f8a-9b0c-1d2e-3f4a5b6c7d8e',
  ]

  const conclusionHtmlBlockIds = [
    'f4d5e6f7-8a9b-0c1d-2e3f-4a5b6c7d8e9f',
    'f5e6f7a8-9b0c-1d2e-3f4a-5b6c7d8e9f0a',
    'f6f7a8b9-0c1d-2e3f-4a5b-6c7d8e9f0a1b',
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
  ]

  const qaBlockIds = [
    'e50acfd3-a870-4cad-9ef2-a2ca30d24d81',
    'd6e66ed2-d5e1-46e9-aaf7-4d31b8625ce0',
    'df351bd7-7451-412d-a7dc-0e6133def875',
    'ea39f39f-7150-43d8-8713-da016ec5334c',
    '299d8227-ee88-4cc8-8f67-35fa992c38c4',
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

    // Add all Q&A blocks (order 1-5)
    for (const qaBlockId of qaBlockIds) {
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
