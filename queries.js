const dotenv = require("dotenv");
dotenv.config();
const mongoose = require("mongoose");
const Todo = require("./models/todo.js");

const connect = async () => {
  // Connect to MongoDB using the MONGODB_URI specified in our .env file.
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("Connected to MongoDB");

  // Call the runQueries function, which will eventually hold functions to work
  // with data in our db.
  await runQueries();

  // Disconnect our app from MongoDB after our queries run.
  await mongoose.disconnect();
  console.log("Disconnected from MongoDB");

  // Close our app, bringing us back to the command line.
  process.exit();
};

const runQueries = async () => {
  console.log("Queries running.");
  // The functions calls to run queries in our db will go here as we write them.
  await createTodo();
  // await findTodos();
  // await updateTodo();
  // await deleteTodo();
  // await createSubtask(); // [New]
  // await findSubtask(); // [New]
  // await removeSubtask(); // [New]
  // await updateSubtask(); // [New]
};

connect();
/*------------------------------ Query Functions -----------------------------*/
const createTodo = async () => {
  const todoData = {
    text: "Fill out end of week exit ticket",
    isComplete: false,
  };

  const todo = await Todo.create(todoData);
  console.log(todo);
};

const findTodos = async () => {
  const todos = await Todo.find({ text: "Learn JS" }); // The "find" method returns every document in the todos collection
  console.log(todos);
  // const todo = await Todo.findById("69651c8f08a424e9173c6f80")
  // console.log(todo)
};

const updateTodo = async () => {
  const id = "696519f6b5fa19c5602f347d";
  const updatedTodo = await Todo.findByIdAndUpdate(
    id,
    { isComplete: true },
    { new: true }
  );
  console.log("Updated todo:", updatedTodo);
};

// queries.js

const deleteTodo = async () => {
  const id = "696519f6b5fa19c5602f347d";
  const removedTodo = await Todo.findByIdAndDelete(id);
  console.log("Removed todo:", removedTodo);
};

const createSubtask = async () => {
  // Assume that the todo we want to create a
  // sub-task for has the following id:
  const todoId = "657b25adc8146427465857d7";
  // Look up the todo by id, assign the returned object to `todo`
  const todo = await Todo.findById(todoId);

  const subtaskData = {
    text: "Learn how props work",
    isComplete: false,
  };

  // Push the new sub-task data into the subtasks array on the todo:
  const subtask = todo.subtasks.push(subtaskData);
  // Save the parent document:
  await todo.save();
  console.log("Modified todo:", todo);
};

const findSubtask = async () => {
  // Replace 657b25adc8146427465857d7 with an existing Todo ID
  const todoId = "657b25adc8146427465857d7";
  // Replace 6580677cf30bfef697ae046f with an existing Subtask ID
  const subtaskId = "6580677cf30bfef697ae046f";

  const todo = await Todo.findById(todoId);
  const subtask = todo.subtasks.id(subtaskId);

  console.log("Subdocument:", subtask);
};

const removeSubtask = async () => {
  const todoId = "657b25adc8146427465857d7";
  const subtaskId = "6580677cf30bfef697ae046f";

  const todo = await Todo.findById(todoId);
  todo.subtasks.pull(subtaskId);
  await todo.save();

  console.log("Updated document:", todo);
};

const updateSubtask = async () => {
  const todoId = "657b25adc8146427465857d7";
  const subtaskId = "6580677cf30bfef697ae046f";

  const todo = await Todo.findById(todoId);
  const subtask = todo.subtasks.id(subtaskId);

  subtask.isComplete = true;
  await todo.save();

  console.log("Updated document:", todo);
};
