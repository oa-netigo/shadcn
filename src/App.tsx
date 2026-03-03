import { TooltipProvider } from "@/components/ui/tooltip"
import Page from "@/app/dashboard/page"

function App() {
  return (
    <TooltipProvider>
      <Page />
    </TooltipProvider>
  )
}

export default App