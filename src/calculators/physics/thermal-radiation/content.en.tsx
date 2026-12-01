import type { CalculatorContent } from '@/calculators/content-types';
import { Formula } from '@/components/calc/Formula';

const o = (r: { outputs: Record<string, unknown> }, k = 'result') => r.outputs[k] as number;

export const content: CalculatorContent = {
  name: 'Stefan–Boltzmann Law Calculator',
  promise: 'Power an object radiates, its net heat loss, or its temperature.',
  title: 'Stefan–Boltzmann Law Calculator: Radiated Power and Heat',
  description:
    'Find the power a surface radiates and its net heat loss to the surroundings from temperature, area and emissivity, or solve for the temperature instead.',
  summary:
    'Every object above absolute zero radiates energy, at a rate that grows with the fourth power of its absolute temperature. It also absorbs radiation from its surroundings, so what matters is the difference. Enter emissivity, surface area and both temperatures to get the net power, the emitted and absorbed parts, and the wavelength where a blackbody at that temperature glows most.',
  synonyms: [
    'blackbody radiation calculator',
    'radiant heat loss calculator',
    'thermal radiation calculator',
    'emissivity calculator',
    'Wien’s law calculator',
    'radiated power calculator',
  ],
  ui: {
    find: 'Solve for',
    'find.power': 'Net power',
    'find.temp': 'Temperature',
    e: 'Emissivity e (0 to 1)',
    'e.help':
      'A blackbody is 1. Skin is about 0.97 in the infrared, a tungsten filament about 0.5.',
    area: 'Surface area (m²)',
    tu: 'Temperature unit',
    'tu.C': '°C',
    'tu.K': 'K',
    tempsRow: 'Temperatures',
    t: 'Object',
    around: 'Surroundings',
    power: 'Net power lost (W)',
    'out.result': 'Result',
    'out.result.power': 'Net power lost (W)',
    'out.result.temp': 'Object temperature (chosen unit)',
    'out.emitted': 'Power emitted (W)',
    'out.absorbed': 'Power absorbed (W)',
    'out.flux': 'Emitted per square meter (W/m²)',
    'out.kelvin': 'Object temperature (K)',
    'out.peak': 'Peak wavelength (µm)',
    'explain.loses': 'The object loses {p} W to its surroundings by radiation.',
    'explain.gains': 'The surroundings are warmer, so the object gains {p} W by radiation.',
    'explain.balance': 'Object and surroundings are equally warm, so there is no net radiation.',
    'explain.temp': 'The object must be at {t} {u} to lose that much power.',
    'step.kelvin': 'Convert to kelvin: add 273.15.',
    'step.net': 'P = σ e A (T⁴ − Tₛ⁴).',
    'step.temp': 'T = (P ÷ (σ e A) + Tₛ⁴)^¼.',
    'step.wien': 'Wien’s law for a blackbody: λ = b ÷ T.',
    'warn.e': 'Emissivity must be above 0 and at most 1.',
    'warn.area': 'Enter a surface area above zero.',
    'warn.t': 'Temperatures cannot be below absolute zero.',
    'warn.power': 'The object cannot gain that much: it exceeds what the surroundings radiate.',
    rounding:
      'σ = 5.670374419 × 10⁻⁸ W/(m²·K⁴) and b = 2.897771955 × 10⁻³ m·K (CODATA 2022). Results are shown to 6 significant digits.',
  },
  HowItWorks: () => (
    <>
      <Formula label="Emitted power">{'P = σ e A T⁴'}</Formula>
      <Formula label="Net power lost">{'P_net = σ e A (T⁴ − Tₛ⁴)'}</Formula>
      <Formula label="Peak wavelength">{'λ_max = b ÷ T'}</Formula>
      <p>
        T is the object’s temperature and Tₛ that of uniform surroundings, both in kelvin. The same
        emissivity governs emission and absorption, so the color of the surroundings does not
        matter. A positive result means the object loses energy.
      </p>
    </>
  ),
  examples: [
    {
      id: 'person',
      title: 'A person with 33 °C skin in a 22 °C room',
      body: (r, fmt) => (
        <p>
          With 1.50 m² of skin and e = 0.97 the net loss is <strong>{fmt.sig(o(r), 2)} W</strong>,
          as in OpenStax <em>College Physics</em> Example 14.9, which writes it as −99 W because
          energy leaves the body.
        </p>
      ),
    },
    {
      id: 'dwarf',
      title: 'A white dwarf star at 25,000 K',
      body: (r, fmt) => (
        <p>
          Treated as a blackbody, each square meter emits{' '}
          <strong>{fmt.sig(o(r, 'flux'), 2)} W</strong>, or 2.2 × 10¹⁰ W, as in{' '}
          <em>University Physics</em> Volume 3 Example 6.2.
        </p>
      ),
    },
    {
      id: 'giant',
      title: 'A red giant star at 3,000 K',
      body: (r, fmt) => (
        <p>
          Each square meter emits <strong>{fmt.sig(o(r, 'flux'), 2)} W</strong>, about 4,820 times
          less than the white dwarf, and the spectrum peaks at {fmt.sig(o(r, 'peak'), 3)} µm.
        </p>
      ),
    },
  ],
  Guidance: () => (
    <ul>
      <li>
        <strong>Fourth power:</strong> doubling the absolute temperature multiplies the emitted
        power by 16. Going from 20 °C to 40 °C is not doubling, because kelvin is what counts.
      </li>
      <li>
        <strong>Radiation is only part of heat loss:</strong> conduction and convection carry energy
        away as well.
      </li>
      <li>
        <strong>Deep space as surroundings:</strong> set the surroundings to 0 K to get the emitted
        power alone, as for a star.
      </li>
    </ul>
  ),
  faqs: [
    {
      q: 'What is the Stefan–Boltzmann law?',
      a: 'It says the power an object radiates is P = σeAT⁴: the Stefan–Boltzmann constant times emissivity, surface area and the fourth power of absolute temperature. The constant σ is 5.670374419 × 10⁻⁸ W/(m²·K⁴).',
    },
    {
      q: 'What is emissivity?',
      a: 'A number from 0 to 1 that says how well a surface radiates compared with an ideal blackbody. A blackbody has an emissivity of 1 and a perfect reflector 0. Good emitters are equally good absorbers. Human skin is about 0.97 in the infrared.',
    },
    {
      q: 'Why must the temperature be in kelvin?',
      a: 'The law uses absolute temperature, measured from absolute zero, and raises it to the fourth power, so Celsius values would give nonsense. Enter °C if you like; the calculator adds 273.15 before applying the formula.',
    },
    {
      q: 'How do I find the peak wavelength?',
      a: 'Divide Wien’s constant, 2.897771955 × 10⁻³ m·K, by the absolute temperature. At 3,000 K the peak is about 0.966 µm. The result applies to a blackbody, and hotter objects peak at shorter wavelengths.',
    },
  ],
  ogSample: (r, fmt) => `33 °C skin in a 22 °C room → loses ${fmt.sig(o(r), 2)} W`,
};
