import { useState } from 'react'
import LoginPage from './pages/LoginPage'
import NexusDashboard from './pages/NexusDashboard'

function App() {
  const [user, setUser] = useState(null)
  
  if (!user) {
    return <LoginPage onLogin={setUser} />
  }

  return (
    <NexusDashboard user={user} onLogout={() => setUser(null)} />
    // <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.18),_transparent_35%),linear-gradient(180deg,_#020617_0%,_#0f172a_100%)] px-6 py-8 text-white sm:px-10">
    //   <div className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-5xl items-center">
    //     <div className="w-full rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-cyan-950/30 backdrop-blur md:p-12">
    //       <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Nexus Dashboard</p>
    //       <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">Welcome, {user.email}</h1>
    //       <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
    //         You are signed in with a record from the users table.
    //       </p>
    //       <button
    //         onClick={() => setUser(null)}
    //         className="mt-8 rounded-full bg-cyan-400 px-5 py-3 font-medium text-slate-950 transition hover:bg-cyan-300"
    //       >
    //         Logout
    //       </button>
    //     </div>
    //   </div>
    // </div>
  )
}

export default App