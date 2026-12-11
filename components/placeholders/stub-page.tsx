type StubPageProps = {
  title: string
}

export function StubPage({ title }: StubPageProps) {
  return (
    <main className="flex w-full flex-1 flex-col">
      <h1 className="text-xl font-bold text-foreground">{title}</h1>
      <p className="mt-3 text-sm text-muted-foreground">준비 중인 화면입니다.</p>
    </main>
  )
}