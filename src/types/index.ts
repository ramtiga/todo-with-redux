// Todoアイテムの型
export type Todo = {
  id: number
  text: string
  completed: boolean
}

// Action型
export type AddTodoAction = {
  type: 'ADD_TODO'
  id: number
  text: string
}

export type ToggleTodoAction = {
  type: 'TOGGLE_TODO'
  id: number
}

export type TodoAction = AddTodoAction | ToggleTodoAction
