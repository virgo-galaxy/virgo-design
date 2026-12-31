import type { ComponentMetadata } from '../../metadata/ComponentMetadata';
export const stepsMetadata = {
  name: 'Steps',
  package: '@virgo-design/ui',
  category: 'Navigation',
  description:
    'An ordered sequence of stages with consumer-owned progress and optional action triggers.',
  import: "import { Steps } from '@virgo-design/ui';",
  states: ['upcoming', 'current', 'complete', 'focus-visible', 'disabled'],
  anatomy: [
    { name: 'Steps.Root', description: 'Defines the orientation of the ordered list.' },
    { name: 'Steps.Item', description: 'Carries the progress status of a single step.' },
    { name: 'Steps.Trigger', description: 'Optional button for navigating between steps.' },
    { name: 'Steps.Indicator', description: 'Decorative number or completion mark.' },
    { name: 'Steps.Title', description: 'Names the step.' },
    { name: 'Steps.Description', description: 'Explains the task at this step.' },
  ],
  capabilities: { nativeSemantics: true },
  accessibility: [
    'An ordered sequence of stages with consumer-owned progress and optional action triggers.',
  ],
  examples: [],
} as const satisfies ComponentMetadata;
