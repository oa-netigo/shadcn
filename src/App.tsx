import { TooltipProvider } from "@/components/ui/tooltip"
import ContactPage from "@/app/contact/page"

function App() {
  return (
    <TooltipProvider>
      <ContactPage />
    </TooltipProvider>
  )
}

export default App