import React, { useEffect, useMemo, useState } from 'react'
import { useChatStore } from '../store/useChatStore'
import SideBar from '../components/SideBar';
import ChatContainer from '../components/ChatContainer';

const HomePage = () => {

  const { selectedUser } = useChatStore();
  const contacts = useMemo(
    () => [
      { id: 'u1', name: 'Aisha', status: 'online' },
      { id: 'u2', name: 'Omar', status: 'offline' },
      { id: 'u3', name: 'Mina', status: 'online' },
      { id: 'u4', name: 'Noah', status: 'away' },
      { id: 'u5', name: 'Sophia', status: 'online' },
    ],
    []
  )

  const [activeContactId, setActiveContactId] = useState(null)
  const [showOnlyOnline, setShowOnlyOnline] = useState(false)

  const activeContact = useMemo(
    () => contacts.find((c) => c.id === activeContactId) ?? null,
    [contacts, activeContactId]
  )

  const onlineContacts = useMemo(
    () => contacts.filter((c) => c.status === 'online'),
    [contacts]
  )

  const visibleContacts = useMemo(() => {
    if (!showOnlyOnline) return contacts
    return onlineContacts
  }, [contacts, onlineContacts, showOnlyOnline])

  useEffect(() => {
    if (!showOnlyOnline) return
    if (!activeContactId) return
    const stillVisible = onlineContacts.some((c) => c.id === activeContactId)
    if (!stillVisible) setActiveContactId(null)
  }, [activeContactId, onlineContacts, showOnlyOnline])

  const statusLabel = (status) => {
    if (status === 'online') return 'Online'
    if (status === 'away') return 'Away'
    return 'Offline'
  }

  const statusColor = (status) => {
    if (status === 'online') return '#22c55e'
    if (status === 'away') return '#f59e0b'
    return '#94a3b8'
  }

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.brand}>
          <div style={styles.brandDot} />
          <div>
            <div style={styles.brandTitle}>Chat App</div>
            <div style={styles.brandSubtitle}>Contacts • Online • Chat</div>
          </div>
        </div>
      </header>

      <main style={styles.layout}>
        <SideBar />



        <section style={styles.chat}>
          <div style={styles.chatHeader}>
            <div style={styles.chatTitle}>
              {activeContact ? activeContact.name : 'Select a contact'}
            </div>
            {activeContact ? (
              <div style={styles.chatMeta}>
                <span
                  aria-hidden="true"
                  style={{
                    ...styles.statusDot,
                    background: statusColor(activeContact.status),
                  }}
                />
                <span>{statusLabel(activeContact.status)}</span>
              </div>
            ) : (
              <div style={styles.chatMetaMuted}>No conversation opened</div>
            )}
          </div>

          <div style={styles.chatBody}>
            {selectedUser ? (
              <ChatContainer />
            ) : (
              <div style={styles.emptyState}>
                <div style={styles.emptyTitle}>Welcome to Chat App</div>
                <div style={styles.emptyText}>
                  Pick a contact on the left to open a chat. When you do, you’ll see a welcome message here.
                </div>
              </div>
            )}
          </div>


        </section>
      </main>
    </div>
  )
}

export default HomePage

const styles = {
  page: {
    minHeight: '100vh',
    background: 'linear-gradient(180deg, #0b1220 0%, #070b13 100%)',
    color: '#e5e7eb',
    display: 'flex',
    flexDirection: 'column',
  },
  header: {
    padding: '18px 20px',
    borderBottom: '1px solid rgba(148, 163, 184, 0.15)',
    position: 'sticky',
    top: 0,
    backdropFilter: 'blur(10px)',
    background: 'rgba(7, 11, 19, 0.65)',
    zIndex: 10,
  },
  brand: { display: 'flex', alignItems: 'center', gap: 12 },
  brandDot: {
    width: 12,
    height: 12,
    borderRadius: 999,
    background: '#60a5fa',
    boxShadow: '0 0 0 6px rgba(96, 165, 250, 0.15)',
  },
  brandTitle: { fontSize: 16, fontWeight: 700, letterSpacing: 0.2 },
  brandSubtitle: { fontSize: 12, color: '#94a3b8', marginTop: 2 },
  layout: {
    flex: 1,
    display: 'grid',
    gridTemplateColumns: '280px 1fr',
    gap: 14,
    padding: 14,
    maxWidth: 1200,
    width: '100%',
    margin: '0 auto',
  },
  panel: {
    background: 'rgba(15, 23, 42, 0.6)',
    border: '1px solid rgba(148, 163, 184, 0.15)',
    borderRadius: 14,
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    minHeight: 0,
  },
  panelTitle: {
    padding: '12px 12px',
    fontWeight: 700,
    fontSize: 13,
    letterSpacing: 0.3,
    borderBottom: '1px solid rgba(148, 163, 184, 0.12)',
    background: 'rgba(2, 6, 23, 0.25)',
  },
  panelTitleRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  panelTitleMeta: {
    marginLeft: 8,
    fontSize: 12,
    fontWeight: 600,
    color: '#94a3b8',
    letterSpacing: 0,
  },
  checkboxLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    fontSize: 12,
    fontWeight: 600,
    color: '#cbd5e1',
    letterSpacing: 0,
    userSelect: 'none',
    cursor: 'pointer',
  },
  list: { padding: 8, overflow: 'auto' },
  contactRow: {
    width: '100%',
    border: '1px solid rgba(148, 163, 184, 0.0)',
    background: 'transparent',
    color: 'inherit',
    padding: '10px 10px',
    borderRadius: 12,
    display: 'grid',
    gridTemplateColumns: '12px 1fr auto',
    alignItems: 'center',
    gap: 10,
    cursor: 'pointer',
    textAlign: 'left',
  },
  contactRowActive: {
    background: 'rgba(96, 165, 250, 0.12)',
    border: '1px solid rgba(96, 165, 250, 0.35)',
  },
  contactName: { fontWeight: 600 },
  contactStatus: { fontSize: 12, color: '#94a3b8' },
  onlineRow: {
    padding: '10px 10px',
    borderRadius: 12,
    display: 'grid',
    gridTemplateColumns: '12px 1fr',
    alignItems: 'center',
    gap: 10,
    background: 'rgba(2, 6, 23, 0.12)',
    border: '1px solid rgba(148, 163, 184, 0.08)',
    marginBottom: 8,
  },
  muted: { color: '#94a3b8', fontSize: 13, padding: 10 },
  chat: {
    background: 'rgba(15, 23, 42, 0.6)',
    border: '1px solid rgba(148, 163, 184, 0.15)',
    borderRadius: 14,
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    minHeight: 0,
  },
  chatHeader: {
    padding: '12px 12px',
    borderBottom: '1px solid rgba(148, 163, 184, 0.12)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    background: 'rgba(2, 6, 23, 0.25)',
  },
  chatTitle: { fontWeight: 800, letterSpacing: 0.2 },
  chatMeta: { display: 'flex', alignItems: 'center', gap: 8, color: '#cbd5e1', fontSize: 12 },
  chatMetaMuted: { color: '#94a3b8', fontSize: 12 },
  chatBody: { flex: 1, padding: 14, overflow: 'auto' },
  emptyState: {
    height: '100%',
    minHeight: 240,
    display: 'grid',
    placeContent: 'center',
    textAlign: 'center',
    padding: 16,
  },
  emptyTitle: { fontSize: 18, fontWeight: 900, marginBottom: 6 },
  emptyText: { color: '#94a3b8', maxWidth: 520 },
  welcomeCard: {
    padding: 14,
    borderRadius: 14,
    border: '1px solid rgba(96, 165, 250, 0.3)',
    background: 'rgba(96, 165, 250, 0.1)',
    maxWidth: 720,
  },
  welcomeTitle: { fontWeight: 800, marginBottom: 6 },
  welcomeText: { color: '#cbd5e1' },
  chatComposer: {
    padding: 12,
    borderTop: '1px solid rgba(148, 163, 184, 0.12)',
    display: 'flex',
    gap: 10,
    background: 'rgba(2, 6, 23, 0.2)',
    marginTop: 'auto'
  },
  composerInput: {
    flex: 1,
    height: 42,
    borderRadius: 12,
    border: '1px solid rgba(148, 163, 184, 0.22)',
    background: 'rgba(2, 6, 23, 0.35)',
    color: '#e5e7eb',
    padding: '0 12px',
    outline: 'none',
  },
  sendBtn: {
    height: 42,
    padding: '0 14px',
    borderRadius: 12,
    border: '1px solid rgba(96, 165, 250, 0.5)',
    background: 'rgba(96, 165, 250, 0.2)',
    color: '#e5e7eb',
    fontWeight: 800,
    cursor: 'pointer',
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 999,
    boxShadow: '0 0 0 3px rgba(148, 163, 184, 0.12)',
  },
}