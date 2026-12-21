import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

function App() {
  return (
    <main className="mx-auto flex min-h-svh max-w-2xl flex-col items-start justify-center gap-6 p-6">
      <Badge variant="highlight">Sample business</Badge>
      <h1 className="font-serif text-5xl font-semibold text-balance">
        Insurance for Willow Bakery
      </h1>
      <p className="text-lg text-muted-foreground">
        Answer a few questions about the business to get a quote.
      </p>
      <Button>Start a quote</Button>
    </main>
  )
}

export default App
