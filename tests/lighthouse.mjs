import lighthouse from 'lighthouse';
import { withPreview } from './preview.mjs';

await withPreview(async (_, url, port) => {
  const runs = Number(process.env.AUDIT_RUNS || 1);
  for (let run = 0; run < runs; run++) {
    const { lhr, artifacts } = await lighthouse(url, {
      port, output: 'json', logLevel: 'error',
      onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
    });
    if (lhr.runtimeError) throw new Error(lhr.runtimeError.message);
    if (process.env.TRACE_AUDIT) {
      const events = artifacts.Trace.traceEvents;
      console.log(lhr.audits['long-tasks'].details.items.slice(0, 6));
      const renderers = new Set(events.filter(e => e.name === 'thread_name' && e.args.name === 'CrRendererMain').map(e => e.tid));
      const tasks = events.filter(e => renderers.has(e.tid) && e.name === 'RunTask' && e.dur > 50000).sort((a,b) => b.dur - a.dur);
      for (const task of tasks.slice(0,4)) {
        const children = events.filter(e => e !== task && e.ts >= task.ts && e.ts < task.ts + task.dur && e.tid === task.tid && e.pid === task.pid && e.dur > 1000);
        console.log('Long task (ms)', Math.round(task.dur/1000), children.sort((a,b)=>b.dur-a.dur).slice(0,5).map(e=>e.name + ' ' + Math.round(e.dur/1000)));
      }
    }
    console.log(Object.fromEntries(Object.entries(lhr.categories).map(([key, value]) => [key, Math.round(value.score * 100)])));
    for (const [id, audit] of Object.entries(lhr.audits)) {
      if (['first-contentful-paint','largest-contentful-paint','total-blocking-time','cumulative-layout-shift','total-byte-weight','speed-index'].includes(id)
        || audit.score === 0) console.log(id, audit.displayValue ?? audit.title);
    }
  }
}, true);
