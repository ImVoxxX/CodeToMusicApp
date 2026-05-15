export type Language = 'javascript' | 'typescript';

export interface CodeTemplate {
  id: string;
  name: string;
  language: Language;
  vibe: string;
  code: string;
}

export const TEMPLATES: CodeTemplate[] = [
  {
    id: 'ambient',
    name: 'Ambient',
    language: 'javascript',
    vibe: 'sparse · reflective · high reverb',
    code: `// A breath between thoughts.
// Each constant is a note left to resonate.

// The sky at five in the morning.
const horizon = 0x1a2540;

// Tea, half-cooled.
const warmth = 38;

// A door, left open.
const threshold = true;

// Silence is a kind of waveform too.
const silence = 0;

// What remains, after the noise.
const trace = horizon * warmth;
`
  },

  {
    id: 'fibonacci',
    name: 'Fibonacci memoized',
    language: 'javascript',
    vibe: 'recursion · balanced melody',
    code: `// Fibonacci with memoization
function fibonacci(n, cache = {}) {
  if (n in cache) return cache[n];
  if (n <= 1) return n;

  cache[n] = fibonacci(n - 1, cache) + fibonacci(n - 2, cache);
  return cache[n];
}

// Generate the first 10 Fibonacci numbers
function generate() {
  const results = [];
  for (let i = 0; i < 10; i++) {
    results.push(fibonacci(i));
  }
  return results;
}

console.log(generate());
`
  },

  {
    id: 'quicksort',
    name: 'Quicksort',
    language: 'javascript',
    vibe: 'divide & conquer · cascading recursion',
    code: `// Quicksort — divide and conquer
function quicksort(arr) {
  if (arr.length <= 1) return arr;

  const pivot = arr[Math.floor(arr.length / 2)];
  const left = [];
  const right = [];
  const equal = [];

  for (const x of arr) {
    if (x < pivot) left.push(x);
    else if (x > pivot) right.push(x);
    else equal.push(x);
  }

  return [...quicksort(left), ...equal, ...quicksort(right)];
}

console.log(quicksort([3, 6, 1, 8, 2, 9, 4, 7, 5]));
`
  },

  {
    id: 'pipeline',
    name: 'Stream pipeline',
    language: 'typescript',
    vibe: 'typed channels · functional flow',
    code: `// Stream processor with reducers
type Event<T> = { kind: string; payload: T };

function pipeline<T>(events: Event<T>[]): Map<string, T[]> {
  const buckets = new Map<string, T[]>();

  for (const ev of events) {
    if (!buckets.has(ev.kind)) {
      buckets.set(ev.kind, []);
    }
    buckets.get(ev.kind)!.push(ev.payload);
  }

  return buckets;
}

const sample: Event<number>[] = [
  { kind: 'click', payload: 1 },
  { kind: 'hover', payload: 2 },
  { kind: 'click', payload: 3 }
];

console.log(pipeline(sample));
`
  },

  {
    id: 'gameLoop',
    name: 'Game loop',
    language: 'javascript',
    vibe: 'fixed timestep · rhythmic · drum-heavy',
    code: `// Fixed-timestep render loop
const TIMESTEP = 1000 / 60;
let lastTime = 0;
let accumulator = 0;

function update(dt) {
  // physics, ai, input...
  return dt;
}

function render(alpha) {
  // draw the frame
  return alpha;
}

function tick(now) {
  const frame = now - lastTime;
  lastTime = now;
  accumulator += frame;

  while (accumulator >= TIMESTEP) {
    update(TIMESTEP);
    accumulator -= TIMESTEP;
  }

  for (let layer = 0; layer < 4; layer++) {
    render(accumulator / TIMESTEP);
  }

  requestAnimationFrame(tick);
}

requestAnimationFrame(tick);
`
  },

  {
    id: 'observer',
    name: 'Event bus',
    language: 'typescript',
    vibe: 'oop · structured phrases',
    code: `// Typed pub/sub event bus
type Handler<T> = (payload: T) => void;

class Emitter<E extends Record<string, unknown>> {
  private handlers = new Map<keyof E, Set<Handler<unknown>>>();

  on<K extends keyof E>(event: K, handler: Handler<E[K]>): () => void {
    if (!this.handlers.has(event)) {
      this.handlers.set(event, new Set());
    }
    this.handlers.get(event)!.add(handler as Handler<unknown>);
    return () => {
      this.handlers.get(event)?.delete(handler as Handler<unknown>);
    };
  }

  emit<K extends keyof E>(event: K, payload: E[K]): void {
    const set = this.handlers.get(event);
    if (set) {
      set.forEach((h) => h(payload));
    }
  }
}

const bus = new Emitter<{ click: number; hover: string }>();
bus.on('click', (n) => console.log('clicked', n));
bus.emit('click', 42);
`
  },

  {
    id: 'stateMachine',
    name: 'State machine',
    language: 'typescript',
    vibe: 'heavy branching · minor key',
    code: `// Traffic light state machine — exercises the branch mapper
type State = 'red' | 'yellow' | 'green' | 'flashing';
type Signal = 'tick' | 'pedestrian' | 'emergency';

function transition(state: State, signal: Signal): State {
  if (signal === 'emergency') return 'flashing';

  if (state === 'red') {
    if (signal === 'tick') return 'green';
    if (signal === 'pedestrian') return 'red';
  }

  if (state === 'green') {
    if (signal === 'tick') return 'yellow';
    if (signal === 'pedestrian') return 'yellow';
  }

  if (state === 'yellow') {
    if (signal === 'tick') return 'red';
  }

  if (state === 'flashing') {
    if (signal === 'tick') return 'red';
  }

  return state;
}

console.log(transition('green', 'pedestrian'));
`
  },

  {
    id: 'chaos',
    name: 'Tangled control flow',
    language: 'javascript',
    vibe: 'deep nesting · dissonant peaks',
    code: `// Stress test — deeply nested branches and loops
function tangled(input) {
  if (input > 0) {
    if (input < 100) {
      if (input % 2 === 0) {
        for (let i = 0; i < input; i++) {
          if (i % 3 === 0) {
            if (i > 10) {
              for (let j = i; j > 0; j--) {
                if (j === 7) return 'lucky';
                if (j === 13) return 'cursed';
              }
            }
          }
        }
      } else {
        if (input === 1) return 'first';
        if (input === 9) return 'nine';
      }
    }
  }
  return 'fallthrough';
}

console.log(tangled(42));
`
  }
];

export const DEFAULT_TEMPLATE_ID = 'fibonacci';

export function getTemplate(id: string): CodeTemplate {
  return TEMPLATES.find((t) => t.id === id) ?? TEMPLATES[0];
}
