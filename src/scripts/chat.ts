import type { Result } from '@/lib/search'

type Message = { role: 'user' | 'assistant'; content: string }

function renderText(container: Element, text: string) {
  for (const paragraph of text.split(/\n\n+/).filter(Boolean)) {
    const p = document.createElement('p')
    for (const part of paragraph.split(/(https?:\/\/[^\s]+)/g)) {
      if (!/^https?:\/\//.test(part)) {
        p.append(part)
        continue
      }
      const link = document.createElement('a')
      const url = part.replace(/[),.]$/, '')
      link.href = url
      link.textContent = url
      link.target = '_blank'
      link.rel = 'noopener noreferrer'
      p.append(link, part.slice(url.length))
    }
    container.append(p)
  }
}

class FlowChat extends HTMLElement {
  private events = new AbortController()
  private conversation = 0
  private panel = this.querySelector('section')!
  private launcher = this.querySelector<HTMLButtonElement>('[data-launcher]')!
  private closeButton = this.querySelector<HTMLButtonElement>('[data-close]')!
  private reset = this.querySelector<HTMLButtonElement>('[data-reset]')!
  private welcome = this.querySelector<HTMLElement>('[data-welcome]')!
  private feed = this.querySelector<HTMLElement>('[data-messages]')!
  private history = this.querySelector<HTMLElement>('[data-history]')!
  private typing = this.querySelector<HTMLElement>('[data-typing]')!
  private error = this.querySelector<HTMLElement>('[role=status]')!
  private input = this.querySelector('textarea')!
  private send = this.querySelector<HTMLButtonElement>('[type=submit]')!

  connectedCallback() {
    this.events = new AbortController()
    const { signal } = this.events
    this.launcher.addEventListener('click', () => this.setOpen(!!this.panel.hidden), { signal })
    this.closeButton.addEventListener('click', () => this.setOpen(false), { signal })
    document.addEventListener(
      'keydown',
      (event) => {
        if (!this.panel.hidden && event.key === 'Escape') this.setOpen(false)
      },
      { signal },
    )
    document.addEventListener(
      'pointerdown',
      (event) => {
        if (
          !this.panel.hidden &&
          event.target instanceof Node &&
          !this.contains(event.target) &&
          !matchMedia('(max-width: 640px)').matches
        )
          this.setOpen(false)
      },
      { signal },
    )
    this.reset.addEventListener(
      'click',
      () => {
        this.conversation++
        this.querySelector('[data-mode]')!.textContent = 'Site guide'
        this.history.replaceChildren()
        this.reset.hidden = this.typing.hidden = this.error.hidden = true
        this.welcome.hidden = false
        this.input.value = ''
        this.updateComposer()
        this.feed.scrollTop = 0
        this.input.focus()
      },
      { signal },
    )
    for (const button of this.querySelectorAll<HTMLButtonElement>('[data-prompt]')) {
      button.addEventListener('click', () => this.submit(button.dataset.prompt!), { signal })
    }
    this.input.addEventListener('input', () => this.updateComposer(), { signal })
    this.input.addEventListener(
      'keydown',
      (event) => {
        if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
          event.preventDefault()
          this.submit(this.input.value)
        }
      },
      { signal },
    )
    this.querySelector('form')!.addEventListener(
      'submit',
      (event) => {
        event.preventDefault()
        this.submit(this.input.value)
      },
      { signal },
    )
  }

  disconnectedCallback() {
    this.events.abort()
  }

  private setOpen(open: boolean) {
    this.panel.hidden = !open
    this.launcher.ariaExpanded = String(open)
    this.launcher.ariaLabel = open ? 'Close Flow AI chat' : 'Open Flow AI chat'
    this.querySelector('[data-tooltip]')?.remove()
    if (open) {
      this.updateComposer()
      this.feed.scrollTop = this.history.childElementCount ? this.feed.scrollHeight : 0
      this.closeButton.focus({ preventScroll: true })
    } else {
      this.launcher.focus({ preventScroll: true })
    }
  }

  private updateComposer() {
    this.send.disabled = !this.input.value.trim() || !this.typing.hidden
    this.input.style.height = '0px'
    this.input.style.height = Math.min(this.input.scrollHeight, 132) + 'px'
  }

  private addMessage(message: Message, sources: Result[] = []) {
    const template = this.querySelector<HTMLTemplateElement>(`template[data-role="${message.role}"]`)!
    const row = document.importNode(template.content, true)
    const text = row.querySelector('[data-text]')!
    renderText(text, message.content)
    for (const source of sources) {
      const link = document.createElement('a')
      link.href = source.url
      link.textContent = source.title
      const p = document.createElement('p')
      p.append(link)
      text.append(p)
    }
    row.querySelector('time')!.textContent = new Date().toLocaleTimeString([], {
      hour: 'numeric',
      minute: '2-digit',
    })
    this.history.append(row)
  }

  private async submit(text: string) {
    const content = text.trim()
    if (!content || !this.typing.hidden) return
    const conversation = this.conversation
    this.error.hidden = this.welcome.hidden = true
    this.reset.hidden = this.typing.hidden = false
    this.addMessage({ role: 'user', content })
    this.input.value = ''
    this.updateComposer()
    this.input.focus({ preventScroll: true })
    this.feed.scrollTop = this.feed.scrollHeight
    try {
      const { answer } = await import('@/lib/assistant')
      const result = await answer(content)
      if (conversation !== this.conversation) return
      this.querySelector('[data-mode]')!.textContent = result.generated ? 'On-device AI' : 'Site results'
      this.addMessage({ role: 'assistant', content: result.reply }, result.sources)
    } catch {
      if (conversation !== this.conversation) return
      this.error.textContent = 'Flow AI could not respond right now. Please try again.'
      this.error.hidden = false
    }
    this.typing.hidden = true
    this.updateComposer()
    this.feed.scrollTop = this.feed.scrollHeight
  }
}

customElements.define('flow-chat', FlowChat)
