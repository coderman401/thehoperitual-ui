import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { parseArgs } from 'node:util';

const usage = 'Usage: thehoperitual-theme --primary "#58cc02" --secondary "#1cb0f6" [--out src/theme.css] [--audit]';

export function runThemeCli(args, { generateTheme, themeToCss, auditTheme }) {
  try {
    const { values } = parseArgs({
      args,
      options: {
        primary: { type: 'string' },
        secondary: { type: 'string' },
        tertiary: { type: 'string' },
        success: { type: 'string' },
        danger: { type: 'string' },
        warning: { type: 'string' },
        info: { type: 'string' },
        radius: { type: 'string' },
        depth: { type: 'string' },
        border: { type: 'string' },
        scope: { type: 'string' },
        out: { type: 'string' },
        'no-system': { type: 'boolean' },
        audit: { type: 'boolean' },
        help: { type: 'boolean', short: 'h' },
      },
    });

    if (values.help) {
      console.log(usage);
      return 0;
    }
    if (!values.primary || !values.secondary) throw new Error('Provide both --primary and --secondary colors.');

    const numberOption = (name) => {
      if (values[name] === undefined) return undefined;
      const number = Number(values[name]);
      if (!values[name].trim() || !Number.isFinite(number)) throw new Error(`--${name} must be a number.`);
      return number;
    };
    const theme = generateTheme({
      primary: values.primary,
      secondary: values.secondary,
      tertiary: values.tertiary,
      success: values.success,
      danger: values.danger,
      warning: values.warning,
      info: values.info,
      radius: numberOption('radius'),
      depth: numberOption('depth'),
      borderWidth: numberOption('border'),
      scope: values.scope,
      followSystem: !values['no-system'],
    });

    if (values.audit) {
      const checks = auditTheme(theme);
      for (const check of checks) {
        console.error(`${check.pass ? 'PASS' : 'FAIL'}  ${check.mode.padEnd(5)} ${check.ratio.toFixed(2)}:1  ${check.label}`);
      }
      if (checks.some((check) => !check.pass)) return 1;
    }

    const css = themeToCss(theme);
    if (values.out) {
      const path = resolve(values.out);
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(path, css);
      console.log(`Wrote ${values.out}`);
    } else {
      process.stdout.write(css);
    }
    return 0;
  } catch (error) {
    console.error(error.message);
    console.error(usage);
    return 1;
  }
}
