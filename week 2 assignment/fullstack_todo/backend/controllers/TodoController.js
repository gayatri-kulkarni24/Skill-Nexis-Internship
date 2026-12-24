const Todo = require("../models/Todo");

// CREATE
exports.createTodo = async (req, res) => {
  try {
    const { title } = req.body;
    const todo = await Todo.create({
      title,
      user: req.user.id,
    });

    res.status(201).json(todo);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET
exports.getTodos = async (req, res) => {
  try {
    const { search, sort,status } = req.query;

    let query = { user: req.user.id };
    //search
    if (search) {
      query.title = { $regex: search, $options: "i" };
    }

    // filter
    if (status === "active") {
      query.is_completed = false;
    } else if (status === "done") {
      query.is_completed = true;
    }
    
    //sort
    let sortOption = { createdAt: -1 }; 

    if (sort === "old") {
      sortOption = { createdAt: 1 };
    }

    const todos = await Todo.find(query).sort(sortOption);

    res.status(200).json(todos);
  } catch (error) {
    console.error("GET TODOS ERROR:", error);
    res.status(500).json({ message: "Failed to get todos" });
  }
};

// UPDATE
exports.updateTodo = async (req, res) => {
  try {
    const updated = await Todo.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE
exports.deleteTodo = async (req, res) => {
  try {
    await Todo.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
