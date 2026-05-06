import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import styled from 'styled-components'
import { addContact } from '../redux/actions'

/* ── Styled Components ── */
const Card = styled.div`
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 28px;
  margin-bottom: 36px;
  transition: border-color 0.3s;

  &:focus-within {
    border-color: var(--accent2);
  }
`

const FormTitle = styled.p`
  font-family: var(--font-display);
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-muted);
  margin-bottom: 20px;
`

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  ${({ $full }) => $full && 'grid-column: 1 / -1;'}
`

const Label = styled.label`
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.05em;
  color: var(--text-muted);
  text-transform: uppercase;
`

const Input = styled.input`
  background: var(--surface2);
  border: 1px solid ${({ $error }) => ($error ? 'var(--danger)' : 'var(--border)')};
  border-radius: 10px;
  padding: 12px 16px;
  font-size: 15px;
  color: var(--text);
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;

  &::placeholder {
    color: var(--text-muted);
    opacity: 0.5;
  }

  &:focus {
    border-color: var(--accent2);
    box-shadow: 0 0 0 3px rgba(124, 106, 247, 0.15);
  }
`

const ErrorMsg = styled.span`
  font-size: 11px;
  color: var(--danger);
`

const Actions = styled.div`
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
`

const BtnPrimary = styled.button`
  font-family: var(--font-display);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.05em;
  padding: 11px 24px;
  border-radius: 10px;
  border: none;
  cursor: pointer;
  background: var(--accent);
  color: #0a0a0f;
  transition: transform 0.15s, opacity 0.15s;

  &:hover { opacity: 0.88; }
  &:active { transform: scale(0.97); }
`

/* ── Helpers ── */
let nextId = 100

function validate(form) {
  const errors = {}
  if (!form.name.trim())  errors.name  = 'Nome obrigatório'
  if (!form.email.trim()) errors.email = 'E-mail obrigatório'
  else if (!/\S+@\S+\.\S+/.test(form.email)) errors.email = 'E-mail inválido'
  if (!form.phone.trim()) errors.phone = 'Telefone obrigatório'
  return errors
}

/* ── Component ── */
function AddContactForm() {
  const dispatch = useDispatch()
  const [form, setForm]     = useState({ name: '', email: '', phone: '' })
  const [errors, setErrors] = useState({})

  function setField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: '' }))
  }

  function handleSubmit() {
    const errs = validate(form)
    if (Object.keys(errs).length) { setErrors(errs); return }
    dispatch(addContact({ id: ++nextId, ...form }))
    setForm({ name: '', email: '', phone: '' })
  }

  return (
    <Card>
      <FormTitle>✦ Novo Contato</FormTitle>

      <Grid>
        <Field $full>
          <Label>Nome Completo</Label>
          <Input
            placeholder="Ex: Maria Silva Santos"
            value={form.name}
            onChange={(e) => setField('name', e.target.value)}
            $error={!!errors.name}
          />
          {errors.name && <ErrorMsg>{errors.name}</ErrorMsg>}
        </Field>

        <Field>
          <Label>E-mail</Label>
          <Input
            placeholder="nome@email.com"
            value={form.email}
            onChange={(e) => setField('email', e.target.value)}
            $error={!!errors.email}
          />
          {errors.email && <ErrorMsg>{errors.email}</ErrorMsg>}
        </Field>

        <Field>
          <Label>Telefone</Label>
          <Input
            placeholder="(00) 00000-0000"
            value={form.phone}
            onChange={(e) => setField('phone', e.target.value)}
            $error={!!errors.phone}
          />
          {errors.phone && <ErrorMsg>{errors.phone}</ErrorMsg>}
        </Field>
      </Grid>

      <Actions>
        <BtnPrimary onClick={handleSubmit}>+ Adicionar</BtnPrimary>
      </Actions>
    </Card>
  )
}

export default AddContactForm
