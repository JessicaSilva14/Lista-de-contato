import { ADD_CONTACT, REMOVE_CONTACT, UPDATE_CONTACT } from './actionTypes'

export const addContact = (contact) => ({
  type: ADD_CONTACT,
  payload: contact,
})

export const removeContact = (id) => ({
  type: REMOVE_CONTACT,
  payload: id,
})

export const updateContact = (contact) => ({
  type: UPDATE_CONTACT,
  payload: contact,
})
