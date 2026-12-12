import React from 'react';
import { Monitor, Moon, Sun } from 'lucide-react';

const options = [
  ['light', 'Light mode', Sun],
  ['dark', 'Dark mode', Moon],
  ['system', 'Use system theme', Monitor],
];

// The shared layout handles changes, including before the directory hydrates.
export default function ThemeSwitch() {
  return (
    <div className="theme-switch" role="radiogroup" aria-label="Appearance">
      {options.map(([value, label, Icon]) => (
        <label key={value} title={label}>
          <input type="radio" name="theme" value={value} aria-label={label} />
          <Icon aria-hidden="true" size={17} />
        </label>
      ))}
    </div>
  );
}
