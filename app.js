const express = require("express");
const todoRoutes = require("./routes/todo");
const userRoutes=require('./routes/user')

const server = express();

server.use(express.json());

server.use("/todo", todoRoutes);
server.use("/user", userRoutes);

server.listen(3002, () => {
  console.log("server connected!");
});
