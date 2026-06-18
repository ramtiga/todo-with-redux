import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { createStore } from 'redux'
import todoReducer from './reducers/index.ts'
import { Provider } from 'react-redux'

const store = createStore(todoReducer)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)
