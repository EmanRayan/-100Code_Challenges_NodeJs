import { Transform } from "stream";

const csvToJson = new Transform({
  readableObjectMode: true,
  transform(chunk, enc, cb) {
    const lines = chunk.toString().split("\n").filter(Boolean);
    lines.forEach(line => {
      const [name, age] = line.split(",");
      this.push(JSON.stringify({ name, age }) + "\n");
    });
    cb();
  }
});

process.stdin.pipe(csvToJson).pipe(process.stdout);
