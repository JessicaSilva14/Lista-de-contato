import React from 'react'
import styled from 'styled-components'

const Wrapper = styled.header`
  margin-bottom: 48px;
`

const Label = styled.p`
  font-family: var(--font-display);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 12px;
`

const Title = styled.h1`
  font-family: var(--font-display);
  font-size: clamp(2rem, 6vw, 3.5rem);
  font-weight: 800;
  line-height: 1.05;
  color: var(--text);

  span {
    color: var(--accent2);
  }
`

const Subtitle = styled.p`
  margin-top: 12px;
  font-size: 15px;
  color: var(--text-muted);
  font-weight: 300;
`

const CountBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 20px;
  background: var(--surface2);
  border: 1px solid var(--border);
  border-radius: 999px;
  padding: 6px 16px;
  font-size: 13px;
  color: var(--text-muted);

  strong {
    color: var(--accent);
    font-family: var(--font-display);
    font-weight: 700;
  }
`

function Header({ count }) {
  return (
    <Wrapper>
      <Label>✦ Agenda Pessoal</Label>
      <Title>
        Lista de<br />
        <span>Contatos</span>
      </Title>
      <Subtitle>Gerencie seus contatos com facilidade</Subtitle>
      <CountBadge>
        <strong>{count}</strong>
        {count === 1 ? ' contato salvo' : ' contatos salvos'}
      </CountBadge>
    </Wrapper>
  )
}

export default Header
