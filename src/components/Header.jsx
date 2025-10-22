export default function Header(){
  return (
    <header className="bg-gradient-to-r from-navy-700 to-navy-800 text-white shadow">
      <div className="container mx-auto px-4 py-4 flex items-center gap-4">
        <img src="/logo.svg" alt="Kanim Kalianda" className="w-12 h-12 rounded-md bg-white/5 p-1"/>
        <div>
          <h1 className="text-lg md:text-2xl font-semibold">SIPANDA</h1>
          <p className="text-sm opacity-80">Sistem Informasi Cek Status Paspor Kantor Imigrasi Kalianda</p>
        </div>
      </div>
    </header>
  )
}
