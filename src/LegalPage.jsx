const bold = (text) => text.split('**').map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))

function Block({ block }) {
  if (block.h) return <h3>{block.h}</h3>
  if (block.ul) return <ul>{block.ul.map((item) => <li key={item}>{bold(item)}</li>)}</ul>
  return <p>{bold(block)}</p>
}

export default function LegalPage({ doc }) {
  return (
    <main className="legal wrap">
      <title>{`${doc.title} | Zero To Consistency`}</title>
      <h1>{doc.title}</h1>
      {doc.date && <p className="legal-date">{doc.date}</p>}
      {doc.draft && <p className="draft">Draft. Not yet approved.</p>}
      {doc.sections.map((section, i) => (
        <section key={i}>
          {section.title && <h2>{section.title}</h2>}
          {section.blocks.map((block, j) => <Block key={j} block={block} />)}
        </section>
      ))}
      <a className="text-link" href={import.meta.env.BASE_URL}>Back to home</a>
    </main>
  )
}
