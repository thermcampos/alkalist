export function PageContainer({
  title,
  intro,
  children,
}: {
  title: string
  intro?: string
  children: React.ReactNode
}) {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8 flex flex-col items-center">
      <h1 className="text-3xl sm:text-4xl font-bold mt-6 mb-4 text-center">{title}</h1>
      {intro && <p className="text-muted-foreground text-center max-w-xl mb-8">{intro}</p>}
      {children}
    </div>
  )
}
