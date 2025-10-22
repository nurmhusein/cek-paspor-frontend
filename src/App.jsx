import Header from './components/Header'
import SearchCard from './components/SearchCard'

export default function App(){
  return (
    <div className="min-h-screen bg-navy-50 flex flex-col">
      <Header />
      <main className="container mx-auto px-4 py-8 flex-1">
        <div className="max-w-xl mx-auto">
          <SearchCard />
        </div>
      </main>
      <footer className="text-center text-sm text-gray-500 pb-6">
        © {new Date().getFullYear()} Kantor Imigrasi Kalianda
        <br />
        Created by : Nur M. Husein Paku Alamsyah
      </footer>
    </div>
  )
}
