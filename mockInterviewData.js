export const mockInterviewData = [
  {
    id: 'int-1',
    category: 'Technical Interview',
    role: 'Frontend / React Engineer',
    difficulty: 'Intermediate',
    question: 'Explain the difference between React state and props, and when you should elevate state.',
    expectedPoints: [
      'Props are read-only inputs passed from parent to child components (unidirectional data flow).',
      'State is local, mutable data owned and managed by the component itself via useState/useReducer.',
      'State lifting is required when multiple sibling components need to share or reflect changes from the same single source of truth.',
      'Alternative state distribution methods include React Context or external stores (Zustand/Redux) for deeply nested trees.'
    ],
    aiModelAnswer: 'In React, **Props** (short for properties) are immutable parameters passed downward from parent to child components, establishing predictable one-way data flow. A child component cannot modify its received props.\n\n**State**, on the other hand, represents local, encapsulated data managed within the component itself that can change over time in response to user actions or network events, triggering component re-renders.\n\n**When to lift state up:** When two or more sibling components need access to the same synchronized data, you elevate state to their closest common ancestor. The ancestor owns the state and passes both the data and callback functions down to the children as props.',
    tips: 'Mention immutability, unidirectional data flow, and how excessive state lifting can lead to prop drilling, which is solved by Context or state managers.'
  },
  {
    id: 'int-2',
    category: 'Technical Interview',
    role: 'Frontend / JavaScript',
    difficulty: 'Advanced',
    question: 'How does the React Virtual DOM diffing algorithm work, and why are unique keys crucial in lists?',
    expectedPoints: [
      'Virtual DOM is a lightweight in-memory representation of real DOM nodes.',
      'Reconciliation uses a heuristic O(n) algorithm comparing tree element types.',
      'If element types differ, React destroys and rebuilds the entire sub-tree.',
      'List keys provide stable identity across renders, preventing unneeded DOM remounts and preserving input focus/state.'
    ],
    aiModelAnswer: 'React maintains a lightweight JavaScript object representation of the UI called the **Virtual DOM**. During rendering, React creates a new virtual tree and runs the **Reconciliation** algorithm to compare it against the previous tree.\n\nBecause finding minimum tree edits is generally O(n³), React implements a heuristic **O(n) algorithm** based on two assumptions:\n1. Two elements of different types will produce different trees.\n2. Developers can hint which elements are stable across renders using the `key` prop.\n\n**Why Keys Matter:** In lists, keys give elements a stable identity. Without unique keys (or when using array indices that change on sorting/filtering), React cannot distinguish which items were inserted, deleted, or reordered, causing unnecessary DOM destruction, lost form inputs, and subtle rendering glitches.',
    tips: 'Emphasize that using array indices as keys is an anti-pattern when items can be filtered, sorted, or reordered.'
  },
  {
    id: 'int-3',
    category: 'Technical Interview',
    role: 'Web Architecture',
    difficulty: 'Intermediate',
    question: 'What is a REST API and how does it compare to GraphQL?',
    expectedPoints: [
      'REST relies on HTTP verbs (GET, POST, PUT, DELETE) and resource-oriented endpoints (e.g., /api/users).',
      'REST can suffer from over-fetching or under-fetching data across multiple round trips.',
      'GraphQL utilizes a single endpoint with strongly typed schemas where clients request exact field payloads.',
      'REST offers native HTTP caching, whereas GraphQL requires client-level normalized caching (Apollo/Relay).'
    ],
    aiModelAnswer: '**REST** (Representational State Transfer) is an architectural style utilizing standard HTTP methods and URL endpoints to manipulate resources. Each endpoint typically represents an entity.\n\n**GraphQL** is a query language and runtime with a single POST endpoint where the client specifies precisely what fields and relationships it needs.\n\n**Key Comparisons:**\n- **Over/Under-fetching:** REST often returns unnecessary fields (over-fetching) or requires sequential calls (under-fetching). GraphQL solves both.\n- **Caching:** REST leverages browser/CDN caching out-of-the-box. GraphQL typically relies on specialized client caches.\n- **Schema:** GraphQL provides strong typing and auto-generated documentation.',
    tips: 'Highlight that GraphQL is great for complex mobile apps and dashboards, while REST is simpler to implement and cache.'
  },
  {
    id: 'int-4',
    category: 'HR Interview',
    role: 'General / Culture',
    difficulty: 'Beginner',
    question: 'Tell me about yourself and why you want to join our engineering team.',
    expectedPoints: [
      'Present-Past-Future narrative structure.',
      'Highlight 1-2 proud technical achievements.',
      'Demonstrate genuine knowledge of the company product and engineering mission.'
    ],
    aiModelAnswer: 'I follow the **Present-Past-Future framework**:\n\n1. **Present:** "I am currently a Frontend Developer specializing in React and modern UI engineering, where I build high-performance web applications with a focus on speed and accessibility."\n2. **Past:** "Over the past 3+ years, I led the redesign of our core customer dashboard, cutting bundle sizes by 38% and significantly improving user engagement."\n3. **Future & Why Here:** "I’ve followed your product innovations in AI and developer tools closely. I am excited to bring my passion for component architecture and high-fidelity user experiences to help scale your next-generation platform."',
    tips: 'Keep your response under 2 minutes. Focus on impact and metrics rather than reciting your resume line by line.'
  },
  {
    id: 'int-5',
    category: 'Behavioral Interview',
    role: 'Engineering Collaboration',
    difficulty: 'Intermediate',
    question: 'Describe a situation where you had a disagreement with a teammate over a technical decision and how you resolved it.',
    expectedPoints: [
      'STAR Method: Situation, Task, Action, Result.',
      'Focus on objective criteria (benchmarks, user experience, maintainability) rather than personal ego.',
      'Commitment to team alignment once a decision is made.'
    ],
    aiModelAnswer: 'Using the **STAR method**:\n\n- **Situation:** While planning a new analytics module, a senior colleague preferred introducing an entirely new heavy charting framework, while I advocated for optimizing our existing lightweight visualization library.\n- **Task:** We needed to deliver interactive charts within a 2-week sprint without degrading page load metrics.\n- **Action:** Instead of debating in meetings, I created a quick side-by-side prototype testing bundle weight, rendering time with 10k data points, and accessibility compliance. We reviewed the numbers together over coffee.\n- **Result:** The data clearly showed that optimizing our existing library saved 140KB in bundle payload while meeting all UX specs. We documented our decision criteria for future team references.',
    tips: 'Always frame disagreements around customer impact, team velocity, and empirical data rather than personal preference.'
  }
];
