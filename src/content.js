export const email = 'zerotoconsistency@gmail.com'

// The owner's SEBI wording. Shown near the top, beside the booking button and in the footer.
export const sebiDisclaimer =
  'Zero To Consistency provides education on trading psychology only. We do not provide investment advice, research recommendations, stock tips or trading calls, and we do not promise profits. This service is outside SEBI’s purview, and no complaint can be raised with SEBI about it.'

// Ebook pages 6 to 12. Titles and lines are the ebook's own wording.
export const blockers = [
  { title: 'Emotion-Driven Execution', points: ['You exit winning trades early and hold losing trades too long.', 'Fear and hope override your trading rules under pressure.', 'Past wins or losses influence new trade decisions.'] },
  { title: 'Hesitation on Valid Setups', points: ['You hesitate to enter even when a setup matches your rules.', 'Fear or recent losses hold you back from acting on time.', 'You either miss the trade or enter late with poor risk-reward.'] },
  { title: 'Unstable Trading Confidence', points: ['Your confidence rises after wins and collapses after losses.', 'You doubt your decisions even when setups match your rules.', 'This instability leads to hesitation, early exits, and inconsistency.'] },
  { title: 'Trading Strategy Mis-Fit', points: ['The strategy doesn’t match your personality or mindset.', 'It conflicts with how you make decisions.', 'Consistent execution becomes difficult and forced.'] },
  { title: 'Unresolved Mental Blockers', points: ['Negative thoughts and self-doubt influence your trading decisions.', 'Past losses or experiences trigger fear, hesitation, or avoidance.', 'These patterns quietly affect how you execute and stay consistent.'] },
  { title: 'Not Knowing What to Fix', points: ['You’ve learned strategies, taken courses, and tried tools.', 'But you still don’t know what exactly needs to change.', 'Without clarity, consistency remains out of reach.'] },
]

// Ebook page 13.
export const principle = [
  'Trading is not a single skill; it is a system made up of connected parts.',
  'Within this system, some parts may be strong, some average, and some weak.',
  'The overall trading result is always limited by the weakest part of the system.',
  'Real improvement starts only when the weakest link is identified and fixed.',
]

export const ebook = {
  file: 'zero-to-consistency-ebook.pdf',
  details: 'Free PDF · 22 pages · 8.8 MB',
  inside: [
    { title: 'What’s blocking you', text: 'Six core problem areas behind trading inconsistency.' },
    { title: 'The weakest-link principle', text: 'Why your weakest part limits the whole system.' },
    { title: 'Your self-check', text: '12 YES / NO questions, with a guide to reading your score.' },
  ],
}

// TO CONFIRM: duration, price and booking link.
export const call = {
  duration: '30–45 minutes',
  price: '₹199',
  url: `mailto:${email}?subject=${encodeURIComponent('Book a 1:1 diagnostic call')}`,
  button: 'Book by email',
}

export const disclaimerPoints = [
  { title: 'No investment advice', text: 'Nothing here is a recommendation to buy, sell or hold.' },
  { title: 'Trading is risky', text: 'You may lose part or all of your capital.' },
  { title: 'Your decisions', text: 'Every trade you take is your own responsibility.' },
  { title: 'No guarantees', text: 'We do not guarantee profits, income or success.' },
]

export const privacyPoints = [
  { title: 'What we collect', text: 'Contact details, form answers, session records and site usage.' },
  { title: 'How we use it', text: 'To run sessions, support you and send updates. You can opt out of promotions.' },
  { title: 'Who sees it', text: 'We never sell it. Service providers get only what they need.' },
  { title: 'Recordings', text: 'Sessions may be recorded, and excerpts used for training or marketing.' },
]
