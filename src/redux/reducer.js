import { ADD_CONTACT, REMOVE_CONTACT, UPDATE_CONTACT } from './actionTypes'

const initialState = [
  { id: 1, name: 'Ana Beatriz Costa',  email: 'ana.costa@email.com',   phone: '(11) 99812-3456' },
  { id: 2, name: 'Carlos Mendes',      email: 'carlos.m@empresa.com',  phone: '(21) 98745-6789' },
  { id: 3, name: 'Juliana Ferreira',   email: 'ju.ferreira@mail.com',  phone: '(31) 97634-2210' },
]

export function contactsReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_CONTACT:
      return [action.payload, ...state]

    case REMOVE_CONTACT:
      return state.filter((c) => c.id !== action.payload)

    case UPDATE_CONTACT:
      return state.map((c) => (c.id === action.payload.id ? action.payload : c))

    default:
      return state
  }
}
