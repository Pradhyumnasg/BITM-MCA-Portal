interface ComingSoonProps {
  title: string
  subtitle: string
  description?: string
}

export default function ComingSoon({ title, subtitle, description }: ComingSoonProps) {
  return (
    <article className="bg-background">
      <header className="portal-masthead">
        <div className="container px-4 md:px-8">
          <p className="mb-3 text-sm">{subtitle}</p>
          <h1>{title}</h1>
        </div>
      </header>
      <section className="px-4 py-10 md:px-8">
        <h2 className="mb-2 text-2xl font-medium">Coming soon</h2>
        {description && <p className="max-w-prose leading-relaxed text-muted-foreground">{description}</p>}
      </section>
    </article>
  )
}
