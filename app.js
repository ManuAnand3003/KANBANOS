
import { db } from "./firebase.js";
import {
    collection,
    addDoc,
    onSnapshot,
    orderBy,
    query,
    updateDoc,
    doc,
    deleteDoc
} from "firebase/firestore";

// Add event listener for Add Task button
document.addEventListener("DOMContentLoaded", () => {
    const addTaskBtn = document.getElementById("add-task-btn");
    if (addTaskBtn) {
        addTaskBtn.addEventListener("click", addTodo);
    }
    fetchTodos();
});

function addTodo() {
    const input = document.getElementById("todo-input");
    const task = input.value.trim();
    if (task) {
        addTaskBtn.disabled = true;
        addDoc(collection(db, "todos"), {
            task,
            completed: false,
            createdAt: new Date()
        })
            .then(() => {
                input.value = "";
            })
            .catch((error) => {
                console.error("Error adding task: ", error);
            })
            .finally(() => {
                addTaskBtn.disabled = false;
            });
    }
}

function fetchTodos() {
    const todosContainer = document.getElementById("todos-container");
    const q = query(collection(db, "todos"), orderBy("createdAt"));
    onSnapshot(q, (snapshot) => {
        todosContainer.innerHTML = "";
        snapshot.forEach((docSnap) => {
            const todo = docSnap.data();
            const todoElement = document.createElement("div");
            todoElement.className = "todo-item";
            todoElement.innerHTML = `
                <p>${todo.task} - ${todo.completed ? "Completed" : "Pending"}</p>
                <button class="complete-btn">Mark as Completed</button>
                <button class="delete-btn">Delete</button>
            `;
            todoElement.querySelector(".complete-btn").addEventListener("click", () => markTodoAsCompleted(docSnap.id));
            todoElement.querySelector(".delete-btn").addEventListener("click", () => deleteTodo(docSnap.id));
            todosContainer.appendChild(todoElement);
        });
    });
}

function markTodoAsCompleted(todoId) {
    updateDoc(doc(db, "todos", todoId), { completed: true })
        .then(() => {
            console.log("Task marked as completed!");
        })
        .catch((error) => {
            console.error("Error updating task: ", error);
        });
}

function deleteTodo(todoId) {
    deleteDoc(doc(db, "todos", todoId))
        .then(() => {
            console.log("Task deleted successfully!");
        })
        .catch((error) => {
            console.error("Error deleting task: ", error);
        });
}