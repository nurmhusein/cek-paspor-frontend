import { useState } from 'react'
import axios from 'axios'

function Spinner(){ 
  return (
    <svg className="animate-spin h-5 w-5 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
    </svg>
  )
}

export default function SearchCard(){
  const [nama, setNama] = useState('')
  const [tanggal, setTanggal] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  const submit = async (e) => {
    e.preventDefault()
    setError(null)
    setResult(null)
    setLoading(true)
    try{
      const payload = { nama, tanggalLahir: tanggal }
      const res = await axios.post('http://localhost:5000/api/check-status', payload, { timeout: 8000 })
      // expect res.data = { found: bool, status: '...' } 
      if(res.data){
        setResult(res.data)
      } else {
        setError('Respon tidak sesuai')
      }
    } catch(err){
      // fallback: try GET to older backend route /api/status
      try {
        const resp = await axios.get('http://localhost:5000/api/status', { params: { nama, tanggalLahir: tanggal }, timeout: 8000 })
        if(resp.data && resp.data.status){
          setResult({ found: resp.data.status !== 'Data tidak ditemukan', status: resp.data.status })
        } else {
          setError('Data tidak ditemukan')
        }
      } catch(e){
        setError('Gagal terhubung ke server. Pastikan backend berjalan di http://localhost:5000')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-navy-700 text-lg font-semibold mb-3">Masukkan Data Pemohon</h2>
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="text-sm text-gray-600">Nama Lengkap</label>
          <input type="text" className="mt-1 w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-navy-500" placeholder="Nama Pemohon" value={nama} onChange={e => setNama(e.target.value)} required />
        </div>
        <div>
          <label className="text-sm text-gray-600">Tanggal Lahir</label>
          <input type="date" className="mt-1 w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-navy-500" value={tanggal} onChange={e => setTanggal(e.target.value)} required />
        </div>
        <div className="flex items-center">
          <button type="submit" className="flex items-center justify-center gap-2 px-4 py-2 bg-navy-700 text-white rounded-md font-medium disabled:opacity-60" disabled={loading}>
            {loading && <Spinner/>}
            {loading ? 'Mencari...' : 'Cek Status'}
          </button>
        </div>
      </form>

      <div className="mt-6">
        {error && <div className="text-red-600 text-sm">{error}</div>}
        {result && (
          result.found ? (
            <div className="mt-4 p-4 rounded-lg bg-gradient-to-br from-navy-700 to-navy-800 text-white shadow">
              <div className="text-sm opacity-90">Status Paspor</div>
              <div className="mt-1 text-xl font-semibold">{result.status}</div>
            </div>
          ) : (
            <div className="mt-4 text-center text-gray-600">Data tidak ditemukan</div>
          )
        )}
      </div>
    </div>
  )
}
