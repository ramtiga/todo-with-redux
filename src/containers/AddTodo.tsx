import { useDispatch } from 'react-redux'
import { addTodo } from '../actions'
import { useRef } from 'react'

const AddTodo = () => {
  const dispatch = useDispatch()
  const inputRef = useRef<HTMLInputElement>(null)

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (!inputRef.current?.value.trim()) return
          dispatch(addTodo(inputRef.current.value))
          inputRef.current.value = ''
        }}
      >
        <input ref={inputRef} />
        <button type="submit">Add Todo</button>
      </form>
    </div>
  )
}

export default AddTodo
