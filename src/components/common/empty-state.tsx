type EmptyStateProps = {
  title: string
  description?: string
}

export function EmptyState({ description, title }: EmptyStateProps) {
  return (
    <div className="rounded-md border border-dashed border-border p-8 text-center">
      <h2 className="text-base font-medium text-foreground">{title}</h2>
      {description ? (
        <p className="mt-2 text-sm text-muted-foreground">{description}</p>
      ) : null}
    </div>
  )
}
