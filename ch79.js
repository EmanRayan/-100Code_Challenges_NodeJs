import { performance, PerformanceObserver } from "perf_hooks";

const obs = new PerformanceObserver(list => {
  console.log(list.getEntries()[0].duration, "ms");
});
obs.observe({ entryTypes: ["measure"] });

performance.mark("start");
setTimeout(() => {
  performance.mark("end");
  performance.measure("asyncOp", "start", "end");
}, 100);
