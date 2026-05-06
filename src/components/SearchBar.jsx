import React from 'react'
import styled from 'styled-components'

const Wrapper = styled.div`
  position: relative;
  margin-bottom: 24px;
`

const Icon = styled.span`
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-muted);
  font-size: 16px;
  pointer-events: none;
`

const Input = styled.input`
  width: 100%;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 14px 16px 14px 46px;
  font-size: 15px;
  color: var(--text);
  outline: none;
  transition: border-color 0.2s;

  &::placeholder {
    color: var(--text-muted);
    opacity: 0.5;
  }

  &:focus {
    border-color: var(--accent2);
  }
`

function SearchBar({ value, onChange }) {
  return (
    <Wrapper>
      <Icon>🔍</Icon>
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Buscar por nome, e-mail ou telefone…"
      />
    </Wrapper>
  )
}

export default SearchBar
