const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const { 
    createTodo,
    getTodos,
    updateTodo, 
    deleteTodo,
} = require("../controllers/todocontroller");

router.use(auth);

router.post("/",createTodo);
router.get("/", getTodos);
router.put("/:id", updateTodo);
router.post("/:id", deleteTodo);

module.exports = router;