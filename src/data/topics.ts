// The app's six topics, in its order, with prompts from its seed data
// (supabase/migrations/20261114120100_seed_prompts.sql in the app repo).
export const TOPICS = [
  {
    label: 'Food',
    prompts: [
      'What dish reminds you of home, and who taught you to make it?',
      'Describe a meal your family makes for a special occasion.',
      'What food from your culture do you wish more people knew about?',
    ],
  },
  {
    label: 'Music',
    prompts: [
      'What song did your family play at celebrations?',
      'Tell us about a song that someone older sang or played for you.',
      'What music makes you feel connected to where you come from?',
    ],
  },
  {
    label: 'Beliefs',
    prompts: [
      'What saying or piece of advice was passed down in your family?',
      'Describe a tradition or ritual that is meaningful to you.',
      'What is a value your family holds that shapes who you are?',
    ],
  },
  {
    label: 'Dance',
    prompts: [
      'Is there a dance from your culture you remember seeing or learning?',
      'Tell us about a celebration where everyone danced.',
      'Who taught you to dance, and what do you remember about it?',
    ],
  },
  {
    label: 'Fashion',
    prompts: [
      'Describe a piece of clothing that has meaning in your family or culture.',
      'What did people wear for a special event you remember?',
      'Is there an item of clothing or jewelry that was passed down to you?',
    ],
  },
  {
    label: 'Heritage',
    prompts: [
      'Tell us a story about where your family comes from.',
      'What is something about your heritage you are proud of?',
      'Describe a place that feels connected to your family’s history.',
    ],
  },
]
