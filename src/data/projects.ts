export const PROJECT_DATA = {
  avani: {
    title: 'AVANI — Weather Intelligence',
    category: 'Hackathon Project · SIH Problem Statement',
    badge: 'Smart India Hackathon',
    tech: ['Python', 'Streamlit', 'Gemini API', 'Open-Meteo API'],
    description: 'I built AVANI around a Smart India Hackathon problem statement. It combines weather data from Open-Meteo with Gemini to answer questions in plain language. This demo uses sample forecasts.',
    learnings: [
      'API Integration: Bridging real-time Open-Meteo weather forecasts with generative AI reasoning.',
      'Conversational UX: Prompt structure allowing the model to summarize humidity, precipitation chances, and agricultural warnings concisely.',
      'Streamlit Deployment: Architecting reactive components and session states in pure Python.'
    ],
    filter: "development",
    label: "Weather intelligence",
    action: "Try simulator",
    summary: "Compare local conditions, monsoon forecasts and travel scenarios in a conversational weather demo.",
    github: 'https://github.com/ParthAroraDev/AVANI'
  },
  snake: {
    title: 'Retro Snake Game',
    category: 'Game Development Experiment',
    badge: 'Playable in browser',
    tech: ['Python', 'Pygame', 'Game Loops', '2D Coordinate Grids'],
    description: 'I built the original game in Python with Pygame. This browser version uses Canvas, a fixed grid and a short turn queue so quick swipes register in order.',
    learnings: [
      'Deterministic Game Loops: Fixed timestamp updates for smooth grid motion independent of frame rate.',
      'Queue-Based Body Mechanics: Managing coordinate arrays that shift dynamically on food ingestion.',
      'Collision Physics: Boundary detection and self-intersect checking.'
    ],
    filter: "games",
    label: "Arcade · Snake",
    action: "Play Snake",
    summary: "Thread your way around a wraparound grid. Collect food, grow longer and try to beat your best score.",
    github: 'https://github.com/ParthAroraDev/SnakeGame'
  },
  pong: {
    title: 'Pong Arcade Simulator',
    category: 'Arcade Game Development',
    badge: 'Playable in browser',
    tech: ['Python', 'Pygame', 'Physics Loops', 'Heuristic AI'],
    description: 'My Python and Pygame project explores paddle physics and computer opponents. In this Canvas version, the point of impact changes the return angle and each rally speeds up.',
    learnings: [
      'Elastic Collision Math: Calculating deflection vectors according to offset distance from paddle center.',
      'Heuristic AI Opponent: Limiting paddle speed so the ball can get past the opponent.',
      'Score State Management: Continuous win-condition evaluation and round resets.'
    ],
    filter: "games",
    label: "Arcade · Pong",
    action: "Play Pong",
    summary: "Take on a computer opponent. Change the difficulty and aim with the edge of your paddle.",
    github: 'https://github.com/ParthAroraDev/PongGame'
  },
  recipescaler: {
    title: 'Recipe Scaler',
    category: 'Web Development / Competition',
    badge: 'Live Interactive App',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Local Storage'],
    description: 'A responsive utility built for a rapid development competition. Ingredient quantities scale proportionally to the number of servings.',
    learnings: [
      'Input Validation: Keeping serving counts within range and displaying fractional amounts.',
      'Local Persistence: Caching custom recipes into browser localStorage without requiring a backend.',
      'State Reactivity: Instant calculations triggering zero-flicker DOM updates.'
    ],
    filter: "development",
    label: "Kitchen utility",
    action: "Scale a recipe",
    summary: "Adjust a recipe from one to 32 servings and see every ingredient change as you go.",
    github: 'https://github.com/ParthAroraDev/recipe-scaler'
  },
  swiggy: {
    title: 'Swiggy UI Clone',
    category: 'Frontend Engineering Practice',
    badge: 'Interface Recreation',
    tech: ['HTML5', 'CSS Grid', 'Flexbox', 'Responsive Design'],
    description: 'A frontend study of a food delivery interface. Recreated key layout components, responsive restaurant cards, filtering headers, and checkout mockups.',
    learnings: [
      'Complex Layout Systems: Coordinating multi-tier CSS Grid and Flexbox hierarchies across varying viewports.',
      'Mobile-First Responsiveness: Crafting bottom-navigation and drawer trays for thumb accessibility.',
      'Visual Consistency: Matching spacing rhythms, typography weights, and card shadow elevations.'
    ],
    filter: "experiments",
    label: "Responsive design",
    action: "Inspect layout",
    summary: "Compare wide and compact restaurant grids and see how filtering changes a food delivery interface.",
    github: 'https://github.com/ParthAroraDev/Swiggy-clone-ui'
  }
};

export type ProjectId = keyof typeof PROJECT_DATA;
