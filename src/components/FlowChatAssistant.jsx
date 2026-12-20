import { useEffect, useId, useRef, useState } from 'react'
import {
  ArrowUp,
  ChatCircleDots,
  PaperPlaneRight,
  Plus,
  X,
} from '@phosphor-icons/react'
import logo from '../images/logo.svg'
import styles from './FlowChatAssistant.module.css'
import { FLOW_CHAT_CONFIG, sendMessageToFlowAI } from '../data/flowChat.js'

function createMessage(role, content) {
  return {
    id: `${role}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    role,
    content,
    time: new Date(),
  }
}

function formatTime(date) {
  try {
    return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
  } catch {
    return ''
  }
}

function renderTextWithLinks(text) {
  const parts = String(text).split(/(https?:\/\/[^\s]+)/g)
  return parts.map((part, i) => {
    if (/^https?:\/\/[^\s]+$/.test(part)) {
      const clean = part.replace(/[),.]$/, '')
      const trailing = part.slice(clean.length)
      return (
        <span key={i}>
          <a className={styles.messageLink} href={clean} target="_blank" rel="noopener noreferrer">
            {clean}
          </a>
          {trailing}
        </span>
      )
    }
    return <span key={i}>{part}</span>
  })
}

function MessageBubble({ message }) {
  const isUser = message.role === 'user'
  const paragraphs = String(message.content).split(/\n\n+/).filter(Boolean)

  return (
    <div className={`${styles.messageRow} ${isUser ? styles.messageRowUser : styles.messageRowAssistant}`}>
      {!isUser && <div className={styles.avatar} aria-hidden="true">F</div>}
      <div className={`${styles.bubble} ${isUser ? styles.bubbleUser : styles.bubbleAssistant}`}>
        <div className={styles.bubbleText}>
          {paragraphs.map((part, i) => (
            <p key={i} className={styles.bubbleParagraph}>{renderTextWithLinks(part)}</p>
          ))}
        </div>
        <span className={styles.messageMeta}>{isUser ? 'You' : FLOW_CHAT_CONFIG.name} · {formatTime(message.time)}</span>
      </div>
    </div>
  )
}

export default function FlowChatAssistant() {
  const [isOpen, setIsOpen] = useState(false)
  const [hasOpened, setHasOpened] = useState(false)
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [error, setError] = useState('')
  const [showIntro, setShowIntro] = useState(true)

  const panelId = useId()
  const rootRef = useRef(null)
  const launcherRef = useRef(null)
  const closeRef = useRef(null)
  const textareaRef = useRef(null)
  const messagesRef = useRef(null)
  const wasOpenRef = useRef(false)

  const hasConversation = messages.length > 0

  useEffect(() => {
    if (isOpen) {
      setHasOpened(true)
      setShowIntro(false)
      const t = window.setTimeout(() => {
        (closeRef.current || textareaRef.current)?.focus({ preventScroll: true })
      }, 60)
      return () => window.clearTimeout(t)
    }
    if (wasOpenRef.current) {
      launcherRef.current?.focus({ preventScroll: true })
    }
    wasOpenRef.current = isOpen
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    const node = messagesRef.current
    if (!node) return
    node.scrollTop = node.scrollHeight
  }, [messages, isTyping, isOpen])

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        setIsOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    const onPointerDown = (e) => {
      const root = rootRef.current
      if (!root) return
      if (window.matchMedia('(max-width: 640px)').matches) return
      if (!root.contains(e.target)) setIsOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('touchstart', onPointerDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('touchstart', onPointerDown)
    }
  }, [isOpen])

  const resizeComposer = () => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = '0px'
    el.style.height = `${Math.min(el.scrollHeight, 132)}px`
  }

  useEffect(() => {
    resizeComposer()
  }, [input, isOpen])

  const submitMessage = async (text) => {
    const trimmed = text.trim()
    if (!trimmed || isTyping) return

    setError('')
    const userMessage = createMessage('user', trimmed)
    const nextMessages = [...messages, userMessage]
    setMessages(nextMessages)
    setInput('')
    setIsTyping(true)

    try {
      const result = await sendMessageToFlowAI(nextMessages)
      const reply = result?.reply || 'Sorry, I could not generate a response right now.'
      setMessages((prev) => [...prev, createMessage('assistant', reply)])
    } catch {
      setError('Flow AI could not respond right now. Please try again.')
    } finally {
      setIsTyping(false)
      window.setTimeout(() => textareaRef.current?.focus({ preventScroll: true }), 40)
    }
  }

  const onSubmit = (e) => {
    e.preventDefault()
    submitMessage(input)
  }

  const onComposerKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      submitMessage(input)
    }
  }

  const startNewConversation = () => {
    setMessages([])
    setError('')
    setInput('')
    setIsTyping(false)
    window.setTimeout(() => textareaRef.current?.focus({ preventScroll: true }), 40)
  }

  return (
    <div className={styles.root} ref={rootRef}>
      {isOpen && (
        <section
          id={panelId}
          className={styles.panel}
          aria-label="Flow AI chat"
          role="dialog"
          aria-modal="false"
        >
          <header className={styles.header}>
            <div className={styles.headerBrand}>
              <div className={styles.headerText}>
                <div className={styles.titleRow}>
                  <span className={styles.titleLogo} aria-hidden="true">
                    <img src={logo} alt="" className={styles.titleLogoImg} />
                  </span>
                  <h2 className={styles.title}>{FLOW_CHAT_CONFIG.name}</h2>
                  <span className={styles.modeBadge}>{FLOW_CHAT_CONFIG.mode}</span>
                </div>
                <p className={styles.status}>
                  <span className={styles.statusDot} aria-hidden="true" />
                  {FLOW_CHAT_CONFIG.status}
                </p>
              </div>
            </div>

            <div className={styles.headerActions}>
              {hasConversation && (
                <button
                  type="button"
                  className={styles.iconButton}
                  aria-label="Start a new conversation"
                  onClick={startNewConversation}
                >
                  <Plus size={18} aria-hidden="true" />
                </button>
              )}
              <button
                ref={closeRef}
                type="button"
                className={styles.iconButton}
                aria-label="Close chat"
                onClick={() => setIsOpen(false)}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
          </header>

          <div className={styles.messages} ref={messagesRef} aria-live="polite">
            {!hasConversation && (
              <div className={styles.welcome}>
                <p className={styles.welcomeEyebrow}>Flow Research</p>
                <h3 className={styles.welcomeHeadline}>{FLOW_CHAT_CONFIG.welcomeHeadline}</h3>
                <p className={styles.welcomeText}>{FLOW_CHAT_CONFIG.welcomeText}</p>

                <div className={styles.prompts} aria-label="Suggested questions">
                  {FLOW_CHAT_CONFIG.starterPrompts.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className={styles.prompt}
                      onClick={() => submitMessage(item.prompt)}
                    >
                      <span className={styles.promptLabel}>{item.label}</span>
                      <span className={styles.promptText}>{item.prompt}</span>
                      <ArrowUp size={14} weight="bold" className={styles.promptIcon} aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}

            {isTyping && (
              <div className={`${styles.messageRow} ${styles.messageRowAssistant}`} aria-label="Flow AI is typing">
                <div className={styles.avatar} aria-hidden="true">F</div>
                <div className={`${styles.bubble} ${styles.bubbleAssistant} ${styles.typingBubble}`}>
                  <span className={styles.typingDot} />
                  <span className={styles.typingDot} />
                  <span className={styles.typingDot} />
                </div>
              </div>
            )}

            {error && <p className={styles.error} role="status">{error}</p>}
          </div>

          <form className={styles.composer} onSubmit={onSubmit}>
            <label className={styles.srOnly} htmlFor={`${panelId}-input`}>
              Ask Flow AI a question
            </label>
            <div className={styles.composerShell}>
              <textarea
                ref={textareaRef}
                id={`${panelId}-input`}
                className={styles.input}
                rows={1}
                value={input}
                placeholder={FLOW_CHAT_CONFIG.placeholder}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onComposerKeyDown}
                aria-label="Message Flow AI"
              />
              <button
                type="submit"
                className={styles.sendButton}
                aria-label="Send message"
                disabled={!input.trim() || isTyping}
              >
                <PaperPlaneRight size={18} weight="fill" aria-hidden="true" />
              </button>
            </div>
            <p className={styles.composerNote}>
              Demo interface. Responses are illustrative until connected to a Flow Research knowledge base.
            </p>
          </form>
        </section>
      )}

      <button
        ref={launcherRef}
        type="button"
        className={`${styles.launcher} ${isOpen ? styles.launcherOpen : ''} ${!hasOpened && showIntro ? styles.launcherIntro : ''}`}
        aria-label={isOpen ? 'Close Flow AI chat' : 'Open Flow AI chat'}
        aria-expanded={isOpen}
        aria-controls={isOpen ? panelId : undefined}
        onClick={() => setIsOpen((v) => !v)}
      >
        <span className={styles.launcherIcon} aria-hidden="true">
          <ChatCircleDots size={26} weight="fill" className={styles.launcherChatIcon} />
          <X size={24} weight="bold" className={styles.launcherCloseIcon} />
        </span>
        {!isOpen && !hasConversation && showIntro && (
          <span className={styles.launcherTooltip} aria-hidden="true">Ask Flow</span>
        )}
      </button>
    </div>
  )
}
