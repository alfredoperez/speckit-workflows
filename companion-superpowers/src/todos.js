// A todo list. Each todo: { id, title, done }.
export const todos = [];

export function add(title) {
  const todo = { id: todos.length + 1, title, done: false };
  todos.push(todo);
  return todo;
}

export function complete(id) {
  const todo = todos.find(t => t.id === id);
  if (todo) todo.done = true;
  return todo;
}

export function list() {
  return todos.slice();
}
