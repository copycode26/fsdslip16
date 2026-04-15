const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/userauthdb")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  phone: String
});

const User = mongoose.model("User", userSchema);

// ================= HOME PAGE =================
app.get("/", (req, res) => {
  res.send(`
    <h2>User Authentication System</h2>

    <h3>Sign Up</h3>
    <form action="/signup" method="POST">
      Name: <input name="name" required><br>
      Email: <input name="email" required><br>
      Password: <input name="password" type="password" required><br>
      Phone: <input name="phone" required><br>
      <button>Sign Up</button>
    </form>

    <h3>Sign In</h3>
    <form action="/signin" method="POST">
      Email: <input name="email" required><br>
      Password: <input name="password" type="password" required><br>
      <button>Sign In</button>
    </form>
  `);
});


app.post("/signup", async (req, res) => {
  const { name, email, password, phone } = req.body;

  try {
    await User.create({ name, email, password, phone });
    res.send("<h3>Signup Successful </h3><a href='/'>Go Back</a>");
  } catch (err) {
    res.send("<h3>User already exists </h3><a href='/'>Go Back</a>");
  }
});

app.post("/signin", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email, password });

  if (user) {
    res.send(`<h3>Welcome ${user.name}</h3><a href="/">Logout</a>`);
  } else {
    res.send("<h3>Unauthorized user</h3><a href='/'>Try Again</a>");
  }
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});