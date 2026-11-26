#!/usr/bin/env node
import * as generator from '@thehoperitual/ui/theme';
import { runThemeCli } from './theme-cli.mjs';

process.exitCode = runThemeCli(process.argv.slice(2), generator);
