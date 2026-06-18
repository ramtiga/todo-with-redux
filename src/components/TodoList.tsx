import Todo from './Todo'
import type { Todo as TodoType } from '../types'

type Props = {
  todos: TodoType[]
  toggleTodo: (id: number) => void
}

const TodoList = ({ todos, toggleTodo }: Props) => (
  <ul>
    {todos.map((todo) => (
      <Todo key={todo.id} {...todo} onClick={() => toggleTodo(todo.id)} />
    ))}
  </ul>
)

export default TodoList
