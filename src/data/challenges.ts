export type ExampleChallenge = {
  id: string
  title: string
  topic: string
  summary: string
  focus: string
  duration: string
}

// These are previews only. Opening, submitting, and saving attempts come later.
export const exampleChallenges: ExampleChallenge[] = [
  {
    id: 'execution-order',
    title: 'Trace the execution order',
    topic: 'JavaScript fundamentals',
    summary: 'Predict the order of synchronous code, promises, and timers, then explain why.',
    focus: 'Execution flow',
    duration: '15 min',
  },
  {
    id: 'request-path',
    title: 'Follow an HTTP request',
    topic: 'Backend foundations',
    summary: 'Map a request from the browser through middleware and a route to its response.',
    focus: 'Data flow',
    duration: '20 min',
  },
  {
    id: 'debug-failure',
    title: 'Investigate a failed fetch',
    topic: 'Debugging practice',
    summary: 'Use the evidence in an error and a network response to find the first failing step.',
    focus: 'Debugging',
    duration: '15 min',
  },
]
