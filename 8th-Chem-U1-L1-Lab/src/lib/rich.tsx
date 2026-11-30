import { memo, useMemo, type ReactNode } from 'react'
import katex from 'katex'
import 'katex/contrib/mhchem'

/** Raw string tag so that LaTeX backslashes survive inside template literals. */
export const r = String.raw

/** Render a KaTeX expression. Always an isolated LTR island, so Arabic RTL never reorders it. */
export const Tex = memo(function Tex({ c, block = false, className = '' }: { c: string; block?: boolean; className?: string }) {
  const html = useMemo(
    () =>
      katex.renderToString(c, {
        throwOnError: false,
        displayMode: block,
        strict: 'ignore',
        trust: false,
      }),
    [c, block],
  )
  return (
    <span
      dir="ltr"
      className={(block ? 'tex-block ' : 'tex-inline ') + className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
})

/** Chemistry shortcut: renders with mhchem */
export const Ce = ({ c, block = false, className = '' }: { c: string; block?: boolean; className?: string }) => (
  <Tex c={`\\ce{${c}}`} block={block} className={className} />
)

/**
 * Rich text: `$...$` → inline KaTeX (mhchem available through \ce{}), `**...**` → bold.
 * Everything else is plain Arabic text that follows the RTL flow of the page.
 */
export const Rich = memo(function Rich({ children }: { children: string }) {
  const parts = useMemo(() => children.split(/(\$[^$]+\$|\*\*[^*]+\*\*)/g), [children])
  return (
    <>
      {parts.map((p, i) => {
        if (!p) return null
        if (p.startsWith('$') && p.endsWith('$') && p.length > 2) return <Tex key={i} c={p.slice(1, -1)} />
        if (p.startsWith('**') && p.endsWith('**') && p.length > 4)
          return (
            <strong key={i} className="font-semibold text-leaf-900">
              {p.slice(2, -2)}
            </strong>
          )
        return <span key={i}>{p}</span>
      })}
    </>
  )
})

export const P = ({ children, className = '' }: { children: string; className?: string }) => (
  <p className={'text-[0.98rem] leading-[1.95] text-leaf-900/90 ' + className}>
    <Rich>{children}</Rich>
  </p>
)

export const Row = ({ children }: { children: ReactNode }) => <div className="flex flex-wrap items-center gap-2">{children}</div>
