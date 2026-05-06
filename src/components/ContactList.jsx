import React from 'react'
import { useSelector } from 'react-redux'
import styled from 'styled-components'
import ContactCard from './ContactCard'
import { selectFilteredContacts } from '../redux/selectors'

const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`

const EmptyState = styled.div`
  text-align: center;
  padding: 64px 24px;
  color: var(--text-muted);
`

const EmptyIcon = styled.div`
  font-size: 48px;
  margin-bottom: 16px;
  opacity: 0.4;
`

const EmptyText = styled.p`
  font-size: 15px;
`

function ContactList({ search }) {
  const contacts = useSelector((state) => selectFilteredContacts(state, search))

  if (contacts.length === 0) {
    return (
      <EmptyState>
        <EmptyIcon>📭</EmptyIcon>
        <EmptyText>
          {search
            ? 'Nenhum contato encontrado para essa busca.'
            : 'Nenhum contato ainda. Adicione o primeiro!'}
        </EmptyText>
      </EmptyState>
    )
  }

  return (
    <List>
      {contacts.map((contact) => (
        <ContactCard key={contact.id} contact={contact} />
      ))}
    </List>
  )
}

export default ContactList
