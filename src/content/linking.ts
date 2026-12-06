import type { CategoryKey } from '@/components/ui/CategoryGlyph';

type Guide = readonly { id: string; text: string }[];

/** Short "which calculator?" guide on each category page, per locale (ADR-031). */
export const HUB_GUIDES: Record<string, Partial<Record<CategoryKey, Guide>>> = {
  en: {
    finance: [
      { id: 'mortgage', text: 'Buying a home? Start with the {link}.' },
      { id: 'loan', text: 'For any other loan with fixed payments, use the {link}.' },
      { id: 'compound-interest', text: 'To see savings grow, use the {link}.' },
      { id: 'debt-payoff', text: 'To plan your way out of several debts, use the {link}.' },
    ],
    math: [
      { id: 'percentage', text: 'For a percentage of a number, use the {link}.' },
      { id: 'percentage-change', text: 'For the change between two numbers, use the {link}.' },
      { id: 'fraction', text: 'To add, subtract, multiply or divide fractions, use the {link}.' },
      { id: 'slope', text: 'For the line through two points, use the {link}.' },
    ],
    health: [
      { id: 'bmi', text: 'To relate weight to height, use the {link}.' },
      { id: 'calorie', text: 'To estimate daily energy needs, use the {link}.' },
      { id: 'heart-rate', text: 'For training zones, use the {link}.' },
    ],
    'date-time': [
      { id: 'time', text: 'Adding or subtracting hours and minutes? Use the {link}.' },
      { id: 'time-duration', text: 'Between two clock times? Use the {link}.' },
      { id: 'date-add', text: 'A date some days from now? Use the {link}.' },
      { id: 'date-difference', text: 'Days between two dates? Use the {link}.' },
      { id: 'hours-worked', text: 'Totaling shifts? Use the {link}.' },
    ],
    conversion: [
      {
        id: 'unit-converter',
        text: 'To switch between many kinds of unit in one place, use the {link}.',
      },
      { id: 'temperature-converter', text: 'For °C, °F and kelvin, use the {link}.' },
      { id: 'currency-converter', text: 'For money, use the {link}.' },
    ],
    education: [
      { id: 'test-score', text: 'One test? Use the {link}.' },
      { id: 'grade', text: 'One course with weighted work? Use the {link}.' },
      { id: 'gpa', text: 'Several courses? Use the {link}.' },
      { id: 'final-grade', text: 'Need a target for the final exam? Use the {link}.' },
    ],
    everyday: [
      { id: 'discount', text: 'For a sale price, use the {link}.' },
      { id: 'unit-price', text: 'To compare package sizes, use the {link}.' },
      { id: 'tip', text: 'At a restaurant, use the {link}.' },
    ],
    geometry: [
      { id: 'area', text: 'For a flat shape, use the {link}.' },
      { id: 'volume', text: 'For the space inside a solid, use the {link}.' },
      { id: 'surface-area', text: 'For the outside of a solid, use the {link}.' },
      { id: 'pythagorean', text: 'For a right triangle, use the {link}.' },
    ],
    statistics: [
      { id: 'standard-deviation', text: 'To describe one list of numbers, use the {link}.' },
      { id: 't-test', text: 'To test one mean, use the {link}.' },
      { id: 'two-sample-t-test', text: 'To compare two groups, use the {link}.' },
      { id: 'anova', text: 'For three or more groups, use the {link}.' },
      { id: 'probability', text: 'For chances of events, use the {link}.' },
    ],
    physics: [
      { id: 'speed-distance-time', text: 'For steady motion, use the {link}.' },
      { id: 'acceleration', text: 'When speed changes, use the {link}.' },
      { id: 'force', text: 'For force, mass and acceleration, use the {link}.' },
      { id: 'kinetic-energy', text: 'For energy of motion, use the {link}.' },
    ],
    electronics: [
      { id: 'ohms-law', text: 'For voltage, current and resistance, use the {link}.' },
      { id: 'resistors', text: 'To combine resistors, use the {link}.' },
      { id: 'electricity-cost', text: 'For the cost of running an appliance, use the {link}.' },
    ],
    chemistry: [
      { id: 'molar-mass', text: 'To find the mass of one mole, use the {link}.' },
      { id: 'molarity', text: 'For the concentration of a solution, use the {link}.' },
      { id: 'ph', text: 'For acidity, use the {link}.' },
      { id: 'ideal-gas', text: 'For gases, use the {link}.' },
    ],
    construction: [
      { id: 'concrete', text: 'For slabs and footings, use the {link}.' },
      { id: 'board-feet', text: 'For lumber, use the {link}.' },
      { id: 'stairs', text: 'For steps, use the {link}.' },
    ],
  },
};

/**
 * Calculators featured on the home page: everyday ones that stand on their own. Not labelled
 * "popular", because that would be a claim about traffic.
 */
export const START_HERE = [
  'fraction',
  'time-duration',
  'time',
  'date-add',
  'volume',
  'slope',
  'ratio',
  'discount',
  'percentage-change',
  'percentage',
  'age',
  'mortgage',
] as const;
