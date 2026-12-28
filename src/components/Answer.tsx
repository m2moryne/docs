import { CodeBlock } from './CodeBlock'

/** Links in a run of plain text: full https:// addresses, and markdown [text](https://…). */
function Linked({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\(https?:\/\/[^\s)]+\)|https?:\/\/[^\s)<]+[^\s)<.,;:!?'"])/)
  return (
    <>
      {parts.map((part, index) => {
        const markdown = /^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/.exec(part)
        const href = markdown ? markdown[2] : /^https?:\/\//.test(part) ? part : null
        if (!href) return part
        return (
          <a key={index} href={href} target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:opacity-70">
            {markdown ? markdown[1] : part.replace(/^https:\/\//, '')}
          </a>
        )
      })}
    </>
  )
}

/** `inline code` and links inside a line of text. */
function Inline({ text }: { text: string }) {
  return (
    <>
      {text.split(/(`[^`]+`)/).map((part, index) =>
        part.startsWith('`') && part.endsWith('`') && part.length > 2 ? (
          <code key={index} className="bg-charcoal/[0.08] px-1 font-mono text-[0.8125rem]">
            {part.slice(1, -1)}
          </code>
        ) : (
          <Linked key={index} text={part} />
        ),
      )}
    </>
  )
}

/** Just enough markdown for AI answers: paragraphs, lists, **bold**, `code`, links and fenced code. */
export function Answer({ text }: { text: string }) {
  const pieces = text.split(/```[\w-]*\n?/)
  return (
    <>
      {pieces.map((piece, index) =>
        index % 2 === 1 ? (
          <CodeBlock key={index} label="Code" code={piece.replace(/\n$/, '')} />
        ) : (
          piece
            .split(/\n{2,}/)
            .filter((block) => block.trim())
            .map((block, blockIndex) => {
              const lines = block.split('\n').filter(Boolean)
              const listed = lines.every((line) => /^\s*([-*]|\d+\.)\s/.test(line))
              const clean = (line: string) => line.replace(/^\s*([-*]|\d+\.)\s/, '').replace(/\*\*(.+?)\*\*/g, '$1')
              return listed ? (
                <ul key={`${index}-${blockIndex}`} className="list-disc space-y-1 pl-5">
                  {lines.map((line, lineIndex) => (
                    <li key={lineIndex}>
                      <Inline text={clean(line)} />
                    </li>
                  ))}
                </ul>
              ) : (
                <p key={`${index}-${blockIndex}`} className="whitespace-pre-line">
                  <Inline text={block.replace(/\*\*(.+?)\*\*/g, '$1').replace(/^#+\s*/gm, '')} />
                </p>
              )
            })
        ),
      )}
    </>
  )
}
