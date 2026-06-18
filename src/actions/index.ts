import type { AddTodoAction, ToggleTodoAction } from '../types'

let nextTodoId = 0

export const addTodo = (text: string): AddTodoAction => ({
  type: 'ADD_TODO',
  id: nextTodoId++,
  text,
})

export const toggleTodo = (id: number): ToggleTodoAction => ({
  type: 'TOGGLE_TODO',
  id,
})
