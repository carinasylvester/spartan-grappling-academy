export const business = {
  name: 'Spartan Grappling Academy',
  street: '554 J E Woody Rd',
  city: 'Springtown',
  state: 'TX',
  zip: '76082',
  tel: '+19183990531',
  phone: '(918) 399-0531',
  facebook: 'https://www.facebook.com/springtownspartans',
  instagram: 'https://www.instagram.com/spartanfitspringtown/',
  timezone: 'America/Chicago',
}
export const locality = [business.city + ',', business.state, business.zip].join(' ')
export const address = business.street + ', ' + locality

export const programs = [
  {
    id: 'kids',
    title: 'Kids Jiu-Jitsu',
    photo: 'kids',
    text: 'Learning to fall, finding balance, taking turns. Our two kids’ groups give young partners a place to practice together, one small skill at a time.',
  },
  {
    id: 'teen',
    title: 'Teenish',
    photo: 'youth',
    text: 'For young people and teens learning to grapple in the Gi. Work with a partner on posture, control and staying calm when a position changes.',
  },
  {
    id: 'gi',
    title: 'Adult Gi',
    photo: 'hero',
    text: 'The Gi is a heavy cotton jacket and pants. Learn to use a sleeve or lapel to break a partner’s balance, hold a position or set up a sweep.',
  },
  {
    id: 'nogi',
    title: 'Adult No-Gi',
    photo: 'nogi',
    text: 'Without the jacket, you trade cloth grips for wrist control, underhooks and body position. For adults who want to work on timing and transitions.',
  },
  {
    id: 'women',
    title: 'Women’s Only',
    photo: 'women',
    text: 'Dedicated sessions for women to drill and roll together. Try the same position with and without the Gi and feel how a change in grip changes the round.',
  },
  {
    id: 'fundamentals',
    title: 'Fundamentals',
    photo: 'grip',
    text: 'For anyone looking to understand the basic positions. Learn where to put your hands, how to make space and what to look for when you’re underneath.',
  },
  {
    id: 'private',
    title: 'Private Training & Workshops',
    photo: 'belt',
    text: 'Bring a specific question to a one-on-one lesson. Ask about kids’ private training, MMA instruction and upcoming workshops. Contact us to arrange a time.',
  },
] as const
export type Program = (typeof programs)[number]['id']
export const weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
export type Session = {
  day: number
  program: Program
  name: string
  start: string
  end: string
  style: 'Gi' | 'No-Gi' | 'Gi/No-Gi'
  ages?: string
}
// Days are ISO weekdays. Times are local to the academy, using a 24-hour clock.
function kids(day: number, style: Session['style']): Session[] {
  return [
    { day, program: 'kids', name: 'Pregogee', ages: '4–6', start: '16:15', end: '16:45', style },
    { day, program: 'kids', name: 'Agogee', ages: '6–10', start: '17:15', end: '18:00', style },
  ]
}
export const sessions: Session[] = [
  ...kids(1, 'No-Gi'),
  { day: 1, program: 'women', name: 'Women’s Only', start: '18:00', end: '19:00', style: 'No-Gi' },
  { day: 1, program: 'nogi', name: 'Adult', start: '19:00', end: '20:00', style: 'No-Gi' },
  ...kids(2, 'Gi'),
  { day: 2, program: 'gi', name: 'Adult', start: '18:00', end: '19:00', style: 'Gi' },
  { day: 2, program: 'teen', name: 'Teenish', start: '19:00', end: '20:00', style: 'Gi' },
  ...kids(3, 'No-Gi'),
  { day: 3, program: 'nogi', name: 'Adult', start: '19:00', end: '20:00', style: 'No-Gi' },
  ...kids(4, 'Gi'),
  { day: 4, program: 'gi', name: 'Adult', start: '18:00', end: '19:00', style: 'Gi' },
  { day: 4, program: 'private', name: 'MMA Private', start: '19:00', end: '20:00', style: 'Gi' },
  {
    day: 5,
    program: 'private',
    name: 'Kids Private Class',
    start: '16:15',
    end: '16:45',
    style: 'Gi/No-Gi',
  },
  { day: 5, program: 'women', name: 'Women’s Only', start: '18:00', end: '19:00', style: 'Gi' },
  {
    day: 5,
    program: 'fundamentals',
    name: 'Fundamentals',
    start: '19:00',
    end: '20:00',
    style: 'Gi',
  },
]

// Regular classes suspended for the New Year break per the academy's holiday post.
export const suspendedDates = ['2026-12-31', '2027-01-01']
