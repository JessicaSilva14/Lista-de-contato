import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import styled, { keyframes } from 'styled-components'
import { removeContact, updateContact } from '../redux/actions'

/* ── Animations ── */
const slideIn = keyframes`
  from { opacity: 0; transform: translateY(-8px); }
  to   { opacity: 1; transform: translateY(0); }
`

/* ── Styled Components ── */
const Card = styled.div`
  background: var(--surface);
  border: 1px solid ${({ $editing }) => ($editing ? 'var(--accent2)' : 'var(--border)')};
  border-radius: var(--radius);
  padding: 20px 24px;
  display: flex;
  align-items: center;
  gap: 18px;
  animation: ${slideIn} 0.3s ease;
  transition: border-color 0.2s, transform 0.15s, background 0.2s;
  background: ${({ $editing }) => ($editing ? 'var(--surface2)' : 'var(--surface)')};

  &:hover {
    transform: translateX(3px);
  }

  @media (max-width: 600px) {
    flex-wrap: wrap;
  }
`

const Avatar = styled.div`
  width: 46px;
  height: 46px;
  border-radius: 12px;
  background: linear-gradient(135deg, var(--accent2), var(--accent));
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 17px;
  color: #0a0a0f;
  flex-shrink: 0;
`

const Info = styled.div`
  flex: 1;
  min-width: 0;
`

const Name = styled.p`
  font-family: var(--font-display);
  font-size: 16px;
  font-weight: 700;
  color: var(--text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`

const Details = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px 18px;
  margin-top: 6px;
`

const Detail = styled.span`
  font-size: 13px;
  color: var(--text-muted);
`

const InlineInput = styled.input`
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 5px 10px;
  font-size: 14px;
  color: var(--text);
  outline: none;
  width: 100%;
  margin-bottom: 6px;
  font-weight: ${({ $bold }) => ($bold ? '700' : '400')};
  transition: border-color 0.2s;

  &:focus {
    border-color: var(--accent2);
  }
`

const CardActions = styled.div`
  display: flex;
  gap: 8px;
  flex-shrink: 0;
`

const IconBtn = styled.button`
  width: 36px;
  height: 36px;
  border-radius: 9px;
  border: 1px solid var(--border);
  background: var(--surface2);
  color: var(--text-muted);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  transition: background 0.2s, color 0.2s, border-color 0.2s;

  &:hover {
    ${({ $variant }) => {
      if ($variant === 'edit')   return 'background:rgba(124,106,247,0.15);border-color:var(--accent2);color:var(--accent2);'
      if ($variant === 'delete') return 'background:rgba(255,85,102,0.12);border-color:var(--danger);color:var(--danger);'
      if ($variant === 'save')   return 'background:rgba(200,245,60,0.15);border-color:var(--accent);color:var(--accent);'
      if ($variant === 'cancel') return 'background:var(--surface);color:var(--text);'
    }}
  }
`

/* ── Helpers ── */
function getInitials(name) {
  return name.trim().split(' ').slice(0, 2).map((w) => w[0]).join('').toUpperCase() || '?'
}

/* ── Component ── */
function ContactCard({ contact }) {
  const dispatch = useDispatch()
  const [editing, setEditing] = useState(false)
  const [form, setForm]       = useState({ ...contact })

  function setField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  function handleSave() {
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) return
    dispatch(updateContact(form))
    setEditing(false)
  }

  function handleCancel() {
    setForm({ ...contact })
    setEditing(false)
  }

  function handleRemove() {
    dispatch(removeContact(contact.id))
  }

  return (
    <Card $editing={editing}>
      <Avatar>{getInitials(form.name)}</Avatar>

      <Info>
        {editing ? (
          <>
            <InlineInput $bold value={form.name}  onChange={(e) => setField('name',  e.target.value)} placeholder="Nome completo" />
            <InlineInput       value={form.email} onChange={(e) => setField('email', e.target.value)} placeholder="E-mail" />
            <InlineInput       value={form.phone} onChange={(e) => setField('phone', e.target.value)} placeholder="Telefone" />
          </>
        ) : (
          <>
            <Name>{contact.name}</Name>
            <Details>
              <Detail>✉ {contact.email}</Detail>
              <Detail>📞 {contact.phone}</Detail>
            </Details>
          </>
        )}
      </Info>

      <CardActions>
        {editing ? (
          <>
            <IconBtn $variant="save"   title="Salvar"    onClick={handleSave}>✓</IconBtn>
            <IconBtn $variant="cancel" title="Cancelar"  onClick={handleCancel}>✕</IconBtn>
          </>
        ) : (
          <>
            <IconBtn $variant="edit"   title="Editar"    onClick={() => setEditing(true)}>✎</IconBtn>
            <IconBtn $variant="delete" title="Remover"   onClick={handleRemove}>🗑</IconBtn>
          </>
        )}
      </CardActions>
    </Card>
  )
}

export default ContactCard
