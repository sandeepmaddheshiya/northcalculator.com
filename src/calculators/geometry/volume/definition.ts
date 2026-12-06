import type { CalculatorDefinition } from '@/calculators/types';

export const SOLIDS = ['box', 'cube', 'cylinder', 'sphere', 'cone'] as const;
const dim = (id: 'a' | 'b' | 'c', def: number, shapes: readonly string[]) => ({
  id,
  param: id,
  type: 'number' as const,
  labelKey: id,
  labelBy: 'shape',
  default: def,
  min: 0,
  max: 1e9,
  showIf: { input: 'shape', in: shapes },
});

export const definition: CalculatorDefinition = {
  id: 'volume',
  slug: { en: 'volume-calculator' },
  category: 'geometry',
  tags: [
    'volume calculator',
    'surface area',
    'volume of a cylinder',
    'volume of a sphere',
    'volume of a cone',
    'cubic units',
  ],
  difficulty: 'basic',
  ymyl: false,
  schemaCategory: 'EducationalApplication',
  roundingKey: 'rounding',
  inputs: [
    {
      id: 'shape',
      param: 's',
      type: 'select',
      labelKey: 'shape',
      default: 'box',
      options: SOLIDS.map((s) => ({ value: s, labelKey: `shape.${s}` })),
    },
    dim('a', 14, SOLIDS),
    dim('b', 9, ['box', 'cylinder', 'cone']),
    dim('c', 17, ['box']),
  ],
  outputs: [
    { id: 'volume', labelKey: 'out.volume', format: 'sig', decimals: 10, primary: true },
    { id: 'surface', labelKey: 'out.surface', format: 'sig', decimals: 10 },
  ],
  sources: [
    {
      title: 'Prealgebra 2e, 9.6 Solve Geometry Applications: Volume and Surface Area',
      publisher: 'OpenStax, Rice University',
      url: 'https://openstax.org/books/prealgebra-2e/pages/9-6-solve-geometry-applications-volume-and-surface-area',
      accessed: '2026-11-24',
      locator:
        'box V = LWH, S = 2LH + 2LW + 2WH (Example 9.47: 14 × 9 × 17 → 2,142, S = 1,034); cube 2.5 → 15.625, 37.5; sphere r = 6 → V ≈ 904.32, S ≈ 452.16; cylinder r = 3, h = 5 → V ≈ 141.3, S ≈ 150.72; cone r = 2, h = 6 → V ≈ 25.12 (π ≈ 3.14)',
    },
    {
      title: 'Prealgebra 2e, C Geometric Formulas',
      publisher: 'OpenStax, Rice University',
      url: 'https://openstax.org/books/prealgebra-2e/pages/c-geometric-formulas',
      accessed: '2026-11-24',
      locator:
        'volume and surface area formulas for rectangular solids, cubes, spheres, cylinders and cones',
    },
    {
      title:
        'Specifications, Tolerances, and Other Technical Requirements for Weighing and Measuring Devices (Handbook 44), Appendix C',
      publisher: 'National Institute of Standards and Technology',
      url: 'https://www.nist.gov/pml/owm/nist-handbook-44-current-edition',
      accessed: '2026-11-24',
      locator:
        '1 yd = 0.9144 m (so 1 in = 2.54 cm) and 1 US gallon = 231 in³, for the capacity table',
    },
    {
      title: 'The International System of Units (SI Brochure), 9th edition',
      publisher: 'Bureau International des Poids et Mesures (BIPM)',
      url: 'https://www.bipm.org/en/publications/si-brochure',
      accessed: '2026-11-24',
      locator: 'Table 8: the litre, 1 L = 1 dm³ = 1,000 cm³',
    },
  ],
  review: { status: 'reviewed', reviewer: 'Sandeep Maddheshiya', date: '2026-12-06' },
  draftedWith: 'ai-assisted',
  version: '1.1.0',
  changelog: [
    {
      version: '1.1.0',
      date: '2026-12-06',
      note: 'Added everyday examples, a formula table and how the calculator is checked.',
    },
    { version: '1.0.0', date: '2026-11-24', note: 'First published.' },
  ],
  related: ['surface-area', 'area', 'volume-converter', 'density', 'concrete', 'board-feet'],
  examples: [
    {
      id: 'box',
      inputs: { shape: 'box', a: 14, b: 9, c: 17 },
      expect: { volume: 2142, surface: 1034 },
    },
    {
      id: 'cylinder',
      inputs: { shape: 'cylinder', a: 4, b: 13 },
      expect: { volume: 653.451271947 },
    },
    { id: 'sphere', inputs: { shape: 'sphere', a: 6 }, expect: { volume: 904.778684234 } },
    {
      id: 'aquarium',
      inputs: { shape: 'box', a: 60, b: 30, c: 40 },
      expect: { volume: 72000, surface: 10800 },
    },
    { id: 'mulch', inputs: { shape: 'box', a: 3, b: 1.2, c: 0.075 }, expect: { volume: 0.27 } },
  ],
  locales: ['en'],
  contentUpdated: '2026-12-06',
};
