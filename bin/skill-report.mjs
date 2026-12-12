#!/usr/bin/env node
// The Skill only needs structured observations. Keep free-form network responses out of model context.
import { realpathSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { runDiagnostics } from './ai-ip-check.mjs';

const region = value => typeof value === 'string' && /^[A-Z]{2}$/.test(value) ? value : null;

export function summarize(report) {
  return {
    country: region(report.exit.country),
    different_exits_observed: report.split_routing.detected === true,
    results: report.results.map(({ name, status, region: code, latency_ms }) => ({
      // Service labels are constants in runDiagnostics. Never include its raw detail or suggestions.
      name,
      status: ['ok', 'warn', 'fail'].includes(status) ? status : 'unknown',
      region: region(code),
      latency_ms: Number.isFinite(latency_ms) && latency_ms >= 0 ? Math.round(latency_ms) : null,
    })),
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href) {
  const [mode, ...extra] = process.argv.slice(2);
  if (!['ai', 'stream'].includes(mode) || extra.length) {
    console.error('Usage: node bin/skill-report.mjs ai|stream');
    process.exitCode = 2;
  } else {
    const proxy = process.env.HTTPS_PROXY || process.env.https_proxy || process.env.HTTP_PROXY || process.env.http_proxy || '';
    try {
      const report = await runDiagnostics({ proxy, aiOnly: mode === 'ai', streamOnly: mode === 'stream' });
      console.log(JSON.stringify(summarize(report)));
    } catch {
      console.error('The local connectivity check could not complete.');
      process.exitCode = 1;
    }
  }
}
