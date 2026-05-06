import { createStore } from 'redux'
import { contactsReducer } from './reducer'

export const store = createStore(
  contactsReducer,
  window.__REDUX_DEVTOOLS_EXTENSION__?.()
)
