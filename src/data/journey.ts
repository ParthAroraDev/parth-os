export const milestones = [
  {
    id: 'university', label: 'University', chapter: 'B.Tech · Computer Science',
    title: 'Starting at YMCA',
    text: 'I started my first year at J.C. Bose UST, YMCA in Faridabad with computer systems, mathematics and the foundations of engineering.',
  },
  {
    id: 'algorithms', label: 'C++ and DSA', chapter: 'Algorithms',
    title: 'Learning how C++ handles data',
    text: 'Pointers made me think about where data lives in memory. I began working through sorting algorithms and data structures to see how those choices affect a program.',
  },
  {
    id: 'ideathon', label: 'First ideathon', chapter: 'Collaboration',
    title: 'Pitching an idea against the clock',
    text: 'At my first ideathon, my teammates and I had to decide which features mattered most and explain our idea in the time we had.',
  },
  {
    id: 'pygame', label: 'Game development', chapter: 'Python · Pygame',
    title: 'Building Snake and Pong',
    text: 'Snake taught me to handle turns on a grid. Pong made timing visible. I worked on game loops, keyboard input and keeping movement consistent across frame rates.',
  },
  {
    id: 'avani', label: 'AVANI', chapter: 'Smart India Hackathon',
    title: 'Making forecasts easier to read',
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
];

export const photos = {
  google: {
    file: 'WhatsApp_Image_2026-11-01_at_16.47.30__1__b313923c.jpeg',
    title: 'Inside Google', alt: 'Parth beside the Google wordmark in the reception area',
    width: 1600, height: 1200,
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
