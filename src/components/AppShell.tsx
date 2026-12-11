import type { ReactNode } from 'react'

export function AppShell({ children, preserveHash = false }: { children: ReactNode; preserveHash?: boolean }) {
  return (
    <>
      <a className="skip-link" href="#conteudo" onClick={preserveHash ? (event) => {
        event.preventDefault()
        document.getElementById('conteudo')?.focus()
      } : undefined}>Ir para o conteúdo</a>
      <main id="conteudo" className="page-content" tabIndex={-1}>{children}</main>
    </>
  )
}
