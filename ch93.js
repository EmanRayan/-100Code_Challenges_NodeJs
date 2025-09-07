import fs from "fs";

jest.mock("fs", () => ({
  readFile: (path, cb) => cb(null, "hello")
}));

test("fs.readFile mock returns hello", (done) => {
  fs.readFile("anyfile", (err, data) => {
    expect(data).toBe("hello");
    done();
  });
});
