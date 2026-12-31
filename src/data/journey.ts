export const milestones = [
  {
    id: 'university', label: 'University', chapter: 'B.Tech · Computer Science',
    title: 'Starting at YMCA',
    images: ['ymca'],
    text: 'I started my first year at J.C. Bose UST, YMCA in Faridabad with computer systems, mathematics and the foundations of engineering.',
  },
  {
    id: 'pygame', label: 'Game development', chapter: 'Python · Pygame',
    title: 'Building Snake and Pong',
    images: ['snake', 'pong'],
    text: 'Snake taught me to handle turns on a grid. Pong made timing visible. I worked on game loops, keyboard input and keeping movement consistent across frame rates.',
  },
  {
    id: 'zerocode', label: 'ZeroCode Competition', chapter: 'ZeroCode Competition',
    title: 'Building Recipe Scaler',
    images: ['techfest'],
    text: 'I built Recipe Scaler for the ZeroCode Competition at the Delhi Zonals of IIT Bombay’s Techfest. If a recipe serves two and I’m cooking for five, I can change the serving count once and see how much of each ingredient I need.',
  },
  {
    id: 'avani', label: 'AVANI', chapter: 'Smart India Hackathon',
    title: 'Making forecasts easier to read',
    images: ['forecast'],
    text: 'For a Smart India Hackathon problem statement, I explored how AVANI could turn weather data into plain-language answers using Open-Meteo, Gemini and Streamlit.',
  },
  {
    id: 'visits', label: 'Industry visits', chapter: 'Google · Paytm',
    title: 'Visiting Google and Paytm',
    text: 'I visited the Google campus and Paytm offices to get a closer look at the places where engineering teams work.',
  },
  {
    id: 'build-with-codex', label: 'Build with Codex', chapter: 'Workshop',
    title: 'Build with Codex',
    text: 'I was shortlisted for the Build with Codex workshop and attended it in person.',
  },
] satisfies Array<{
  id: string; label: string; chapter: string; title: string; text: string;
  images?: PhotoId[];
}>;

export const photos = {
  google: {
    file: 'WhatsApp_Image_2026-11-01_at_16.47.30__1__b313923c.jpeg',
    title: 'Inside Google', alt: 'Parth beside the Google wordmark in the reception area',
    width: 1600, height: 1200,
  },
  ymca: {
    file: 'college_photo.png', title: 'J.C. Bose UST, YMCA',
    alt: 'Students along the tree-lined road beside the red brick campus buildings in Faridabad',
    width: 872, height: 581,
  },
  snake: {
    file: 'snake.png', title: 'Snake',
    alt: 'A green snake turning on a dark grid with red food in the lower right',
    width: 1337, height: 737,
  },
  pong: {
    file: 'pong.png', title: 'Pong',
    alt: 'Two cyan paddles and the ball in a game of Pong with the score at 0–3',
    width: 1342, height: 750,
  },
  techfest: {
    file: 'zero_code_techfest.jpg', title: 'IIT Bombay Techfest · Delhi Zonals',
    alt: 'The auditorium stage with the IIT Bombay Techfest Delhi Zonals slide on screen',
    width: 1280, height: 960,
  },
  forecast: {
    file: 'avani_sih.png', title: 'AVANI · Faridabad',
    alt: 'AVANI dashboard showing weather, air quality and a 24-hour outlook for Faridabad',
    width: 937, height: 605,
  },
  campus: {
    file: 'WhatsApp_Image_2026-11-01_at_16.47.30__2__e2448378.jpeg',
    title: 'Google campus', alt: 'Parth beside the multicoloured G on the Google campus',
    width: 1200, height: 1600,
  },
  paytm: {
    file: 'WhatsApp_Image_2026-11-01_at_16.47.30_21b89c1d.jpeg',
    title: 'Paytm reception', alt: 'Parth standing in front of the Paytm reception desk',
    width: 1600, height: 1200,
  },
  codex: {
    file: 'WhatsApp Image 2026-12-30 at 15.55.36.jpeg',
    title: 'Build with Codex workshop', alt: 'Parth beside a waterfall and flower-lined steps at Build with Codex',
    width: 602, height: 1099,
  },
};

export type PhotoId = keyof typeof photos;
