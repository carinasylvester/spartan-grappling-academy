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
    text: 'Kids learn to fall, find their balance and work with a partner. On Gi days they practice grips on sleeves and collars. On No-Gi days they learn to control the same positions without them.',
  },
  {
    id: 'mma',
    title: 'MMA & Kickboxing',
    photo: 'room',
    text: 'A jab looks different when your partner can shoot for a takedown. Work on footwork, striking and the transitions between standing and grappling.',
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
    id: 'wrestling',
    title: 'Wrestling',
    photo: 'youth',
    text: 'Friday starts on your feet. Work with a partner on changing levels, setting up a takedown and staying in control as you hit the mat.',
  },
  {
    id: 'competition',
    title: 'Competition Class',
    photo: 'women',
    text: 'You’re down two points with a minute left. What do you try next? Practice making decisions under the clock and putting your game plan to work against a resisting partner.',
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
  program: Exclude<Program, 'private'>
  name: string
  start: string
  audience: 'Ages 4+' | 'Adults' | 'All ages'
  style?: 'Gi' | 'No-Gi'
}
// ISO weekdays, with only the start times provided by the academy (Springtown local time).
function trainingDay(day: number, style: 'Gi' | 'No-Gi'): Session[] {
  return [
    { day, program: 'kids', name: 'Kids Jiu-Jitsu', start: '17:15', audience: 'Ages 4+', style },
    { day, program: 'mma', name: 'MMA & Kickboxing', start: '18:00', audience: 'Adults' },
    {
      day,
      program: style === 'Gi' ? 'gi' : 'nogi',
      name: style + ' Jiu-Jitsu',
      start: '19:00',
      audience: 'Adults',
    },
  ]
}
export const sessions: Session[] = [
  ...trainingDay(1, 'No-Gi'),
  ...trainingDay(2, 'Gi'),
  ...trainingDay(3, 'No-Gi'),
  ...trainingDay(4, 'Gi'),
  { day: 5, program: 'wrestling', name: 'Wrestling', start: '18:00', audience: 'All ages' },
  { day: 5, program: 'competition', name: 'Competition Class', start: '19:00', audience: 'Adults' },
]

// Regular classes suspended for the New Year break per the academy's holiday post.
export const suspendedDates = ['2026-12-31', '2027-01-01']
