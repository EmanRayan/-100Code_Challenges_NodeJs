import { Queue, Worker } from "bullmq";
 
const queue = new Queue("email-send");
 
new Worker("email-send", async job => {
  console.log("Processing job:", job.data);
}, { concurrency: 5 });
 
queue.add("job1", { to: "a@b.com", subject: "Hello" });
