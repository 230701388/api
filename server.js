import express from "express";

const app = express();

app.get("/users", (req, res) => res.send("users"));
app.post("/login", (req, res) => res.send("login"));

app.listen(3000);
