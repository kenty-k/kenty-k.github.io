/**
 * Who this site is about. Everything a visitor can contact or follow lives here.
 *
 * Rules
 * - Leave a value as '' when it is not ready to be public: the link, button, vCard field
 *   and structured-data entry all disappear automatically. Never put a placeholder URL.
 * - Personal accounts only. No employer e-mail address, phone number or home address.
 */
export const profile = {
  name: 'Kento Kawai',
  nameJa: '河合 健斗',
  givenName: 'Kento',
  familyName: 'Kawai',
  givenNameJa: '健斗',
  familyNameJa: '河合',

  role: { en: 'AI & Robotics Research Engineer', ja: 'AI・ロボティクス リサーチエンジニア' },

  /** Listed as career history only — never as an endorsement of personal projects. */
  employer: { en: 'Toyota Motor Corporation', ja: 'トヨタ自動車株式会社' },

  /**
   * Profile photo. Put the file in src/assets/profile/ and set its file name here,
   * e.g. 'kento.jpg'. With '' the layouts fall back to a typographic monogram.
   */
  photo: 'kento.jpg',

  links: {
    /** Personal e-mail (not the employer's). Example: 'name@example.com' */
    email: 'kento.kawai.work@gmail.com',
    linkedin: 'https://www.linkedin.com/in/kento-kawai-80744936a/',
    /** Personal GitHub profile URL. */
    github: 'https://github.com/kenty-k',
    googleScholar: '',
    x: '',
    /** Independent project — public. */
    orimiru: 'https://orimiru.github.io/vision-playground/',
    orimiruGithub: 'https://github.com/orimiru',
  },

  /** Main "try it" destination used by the hero and the Quick Profile card. */
  demoUrl: 'https://orimiru.github.io/vision-playground/playground/count-anything?sample=vegetable-stand',
} as const;

export type LinkKey = keyof typeof profile.links;
