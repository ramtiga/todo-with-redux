import { useDispatch, useSelector } from 'react-redux'
import { toggleTodo } from '../actions'
import TodoList from '../components/TodoList'
import type { Todo } from '../types'

const TodoListContainer = () => {
  const todos = useSelector((state: Todo[]) => state)
  const dispatch = useDispatch()

  return (
    <TodoList todos={todos} toggleTodo={(id) => dispatch(toggleTodo(id))} />
  )
}

export default TodoListContainer
