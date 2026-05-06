import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import styled from 'styled-components'
import Header from './components/Header'
import AddContactForm from './components/AddContactForm'
import SearchBar from './components/SearchBar'
import ContactList from './components/ContactList'
import { selectAllContacts } from './redux/selectors'

const Wrapper = styled.div`
  position: relative;
  z-index: 1;
`

const Container = styled.main`
  max-width: 820px;
  margin: 0 auto;
  padding: 48px 24px 80px;
`

function App() {
  const [search, setSearch] = useState('')
  const contacts = useSelector(selectAllContacts)

  return (
    <Wrapper>
      <Container>
        <Header count={contacts.length} />
        <AddContactForm />
        <SearchBar value={search} onChange={setSearch} />
        <ContactList search={search} />
      </Container>
    </Wrapper>
  )
}

export default App
