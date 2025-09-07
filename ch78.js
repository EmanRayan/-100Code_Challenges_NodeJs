import { Worker, MessageChannel } from "worker_threads";

const { port1, port2 } = new MessageChannel();

const worker = new Worker(`
  const { parentPort } = require('worker_threads');
   
  parentPort.on('message', msg => {
     
    if (msg) parentPort.postMessage(msg.toUpperCase());
  });
`, { eval: true });

worker.on('message', msg => console.log('From worker:', msg));

worker.postMessage('hello');
