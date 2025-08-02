import Header from "@/components/Header"
import SearchSection from "@/components/SearchSection"
import ServiceProviders from "@/components/ServiceProviders"
import Sidebar from "@/components/Sidebar"

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <SearchSection />
            <ServiceProviders />
          </div>
          <div className="lg:col-span-1">
            <Sidebar />
          </div>
        </div>
      </main>
    </div>
  )
}
