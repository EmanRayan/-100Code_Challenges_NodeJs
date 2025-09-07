const userSchema = new mongoose.Schema({
  email: { type: String, required: true, match: /\S+@\S+\.\S+/ }
});
