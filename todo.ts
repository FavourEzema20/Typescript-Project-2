interface TodoItem {
  id: number;
  completed: boolean;
  task: string;
  dueDate: Date;
}

class TodoList {
  todos: TodoItem[] = [];

  addTodo(task: string, dueDate: Date): void {
    const newTodo: TodoItem = {
      id: Date.now(),
      task: task,
      completed: false,
      dueDate: dueDate,
    };

    this.todos.push(newTodo);
    console.log(`Added todo: ${task} with due date: ${dueDate}`);
  }

  listTodos(): void {
    console.log(this.todos);
  }

  updateTodo(id: number, newTask: string): void {
    const todo = this.todos.find((todo) => todo.id === id);

    if (todo) {
      todo.task = newTask;
      console.log("Todo updated");
    } else {
      console.log("Todo not found");
    }
  }

  filterTodos(completed: boolean): void {
    const filteredTodos = this.todos.filter(
      (todo) => todo.completed === completed,
    );
    console.log(filteredTodos);
  }

  clearCompletedtodos(): void {
    this.todos = this.todos.filter((todo) => todo.completed === false);

    console.log("Cleared todos completed ");
  }
}

const myTodos = new TodoList();

myTodos.addTodo("Learning typescript ", new Date("2026-05-17"));

myTodos.addTodo("Build a todo app", new Date("2007-11-10"));

myTodos.listTodos();
