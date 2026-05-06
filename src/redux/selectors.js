export const selectAllContacts = (state) => state

export const selectFilteredContacts = (state, query) => {
  if (!query.trim()) return state
  const q = query.toLowerCase()
  return state.filter(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      c.phone.includes(q)
  )
}
