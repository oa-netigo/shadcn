import { TooltipProvider } from "@/components/ui/tooltip"
import ContactPage from "@/app/contact/page"
import BlobCursor from "@/components/BlobCursor"

function App() {
  return (
    <TooltipProvider>
      <div className="relative min-h-screen">
        <ContactPage />
        <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 100 }}>
          <div className="w-full h-full pointer-events-auto">
            <BlobCursor fillColor="red" />
          </div>
        </div>
      </div>
    </TooltipProvider>
  )
}

export default App