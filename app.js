// server
// create endpoints

const express = require("express");
let todos = require("./todosData.json");
let statusEnum = require("./utils/status");
const { body, validationResult } = require("express-validator");

const server = express();

// middleware
// run before every request
// server.use((req,res,next)=>{
//     console.log(req.url);
//     // forword
//     next()
// })
const simpleLogger = (req, res, next) => {
  console.log(`LOGGED: Received ${req.method} request at ${req.url}`);
  // Call next() to pass control to the next middleware/route handler
  next();
};
// server.use(simpleLogger)
server.use(express.json());

// status code
// todoApp
// 1
// GET ,/todos ===>all todos
server.get("/todos", (req, res) => {
  res.json(todos).status(200);
});
// GET ,/todo/id ==>single todo with this id
// route params
server.get("/todo/:id", simpleLogger, (req, res) => {
  const todoId = +req.params.id;
  let todo = todos.find((todo) => todo.id == todoId);
  if (!todo) return res.status(404).json({ message: "No Todo with this id" });
  res.status(200).json(todo);
});
// POST ,/addtodo,request body ===>Post created sucssessfully
// request encode
server.post("/addtodo", (req, res) => {
  let newTodo = req.body;
  newTodo.id = todos.length + 1;
  todos.push(newTodo);
  res.json({ message: "todo added successfully", todo: newTodo });
});

// Put /todo/
// validation

server.put(
  "/todo/:id",
  [
    body("title")
      .exists()
      .withMessage("Title is required")
      .isString()
      .withMessage("title must be string")
      .isLength({ min: 3 })
      .withMessage("must be at least 3 char"),
    body("status")
      .exists()
      .withMessage("status is required")
      .isString()
      .withMessage("status must be a string")
      .isIn(statusEnum)
      .withMessage(`status must be one of: ${statusEnum.join(", ")}`),
  ],
  (req, res) => {
    const todoId = +req.params.id;
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array(),
      });
    }
    let index = todos.findIndex((todo) => todo.id == todoId);
    if (index == -1) {
      return res.status(404).json({ message: "No Todo with this id" });
    }
    let { title, status } = req.body;
    todos[index] = { id: todoId, title, status };
    res.status(200).json({
      message: "Todo updated Successfully",
      data: todos[index],
    });
  }
);

server.delete("/todo/:id", (req, res) => {
  let todoId = +req.params.id;
  let todo = todos.find((todo) => todo.id == todoId);
  if (!todo) {
    return res.status(404).json({ message: "No Todo with this id" });
  }

  todos = todos.filter((todo) => todo.id != todoId);
  res.json({ message: "Todo deleted!" });
});

server.listen(3002, () => {
  console.log("server connected!");
});
