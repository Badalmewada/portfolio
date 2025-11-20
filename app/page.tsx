import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      
      {/* HERO SECTION */}
      <section id="home" className="w-full min-h-screen flex flex-col justify-center items-center text-center px-4 pt-20">
        <div className="space-y-6 max-w-4xl">
          <div className="inline-block px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-sm font-medium mb-4 animate-pulse">
            Available for freelance & contracts
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white">
            Building the <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Decentralized</span> Future
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            I bridge the gap between complex smart contracts and intuitive user interfaces. 
            Specializing in Solidity, Next.js, and Onchain Mini Apps.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <a href="#projects" className="px-8 py-4 rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-bold hover:opacity-90 transition-opacity shadow-lg shadow-cyan-500/20">
              View My Work
            </a>
            <a href="#contact" className="px-8 py-4 rounded-lg border border-slate-700 hover:border-slate-500 text-slate-300 font-medium transition-colors bg-slate-800/50">
              Contact Me
            </a>
          </div>
        </div>
      </section>

      {/* TECH STACK SECTION */}
      <section id="tech" className="w-full py-24 bg-slate-900/50 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-16 text-white">My Tech Stack</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { name: "Solidity", desc: "Smart Contracts", color: "border-gray-600" },
              { name: "Next.js 14", desc: "App Router & SSR", color: "border-white" },
              { name: "React.js", desc: "Frontend UI", color: "border-blue-400" },
              { name: "ethers.js", desc: "Chain Integration", color: "border-orange-400" },
              { name: "Hardhat", desc: "Testing & Deploy", color: "border-yellow-400" },
              { name: "Tailwind", desc: "Styling", color: "border-cyan-400" },
              { name: "IPFS", desc: "Decentralized Storage", color: "border-teal-400" },
              { name: "TypeScript", desc: "Type Safety", color: "border-blue-600" },
            ].map((tech, index) => (
              <div key={index} className={`p-6 rounded-xl border ${tech.color} border-opacity-20 bg-slate-800/50 hover:bg-slate-800 transition-all hover:-translate-y-1 cursor-default`}>
                <h3 className="text-xl font-bold text-slate-100">{tech.name}</h3>
                <p className="text-sm text-slate-400 mt-2">{tech.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="w-full py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-white">Featured Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Project 1 */}
            <div className="group relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-900">
              <div className="h-48 bg-gradient-to-br from-purple-900 to-slate-900 flex items-center justify-center">
                <span className="text-4xl">⛓️</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">Onchain Mini App</h3>
                <p className="text-slate-400 text-sm mb-4">
                  A Telegram-integrated mini app allowing users to mint NFTs directly within the chat interface.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="text-xs px-2 py-1 rounded bg-purple-500/10 text-purple-400 border border-purple-500/20">Solidity</span>
                  <span className="text-xs px-2 py-1 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">React</span>
                </div>
                <div className="flex gap-4">
                  <button className="text-sm font-medium text-white hover:text-cyan-400 transition-colors">Live Demo →</button>
                  <button className="text-sm font-medium text-slate-400 hover:text-white transition-colors">GitHub</button>
                </div>
              </div>
            </div>

            {/* Project 2 */}
            <div className="group relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-900">
              <div className="h-48 bg-gradient-to-br from-blue-900 to-slate-900 flex items-center justify-center">
                <span className="text-4xl">🏦</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">DeFi Dashboard</h3>
                <p className="text-slate-400 text-sm mb-4">
                  Real-time asset tracking dashboard connecting to multiple blockchains to display user portfolio data.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="text-xs px-2 py-1 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">Next.js</span>
                  <span className="text-xs px-2 py-1 rounded bg-orange-500/10 text-orange-400 border border-orange-500/20">Ethers.js</span>
                </div>
                <div className="flex gap-4">
                  <button className="text-sm font-medium text-white hover:text-cyan-400 transition-colors">Live Demo →</button>
                  <button className="text-sm font-medium text-slate-400 hover:text-white transition-colors">GitHub</button>
                </div>
              </div>
            </div>

             {/* Project 3 */}
             <div className="group relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-900">
              <div className="h-48 bg-gradient-to-br from-green-900 to-slate-900 flex items-center justify-center">
                <span className="text-4xl">🗳️</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">DAO Voting System</h3>
                <p className="text-slate-400 text-sm mb-4">
                  A decentralized voting mechanism using smart contracts to allow token holders to govern protocol changes.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="text-xs px-2 py-1 rounded bg-green-500/10 text-green-400 border border-green-500/20">Smart Contracts</span>
                  <span className="text-xs px-2 py-1 rounded bg-yellow-500/10 text-yellow-400 border border-yellow-500/20">Hardhat</span>
                </div>
                <div className="flex gap-4">
                  <button className="text-sm font-medium text-white hover:text-cyan-400 transition-colors">Live Demo →</button>
                  <button className="text-sm font-medium text-slate-400 hover:text-white transition-colors">GitHub</button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="w-full py-24 bg-slate-900/50 border-t border-slate-800">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6 text-white">Let's Build Together</h2>
          <p className="text-slate-400 mb-8">
            I am currently open for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
          <a href="mailto:your-email@example.com" className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-slate-900 bg-pink-400 hover:bg-pink-500 transition-colors">
            Say Hello
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="w-full py-8 border-t border-slate-800 text-center text-slate-500 text-sm">
        <p>© 2024 Web3 Dev Portfolio. Built with Next.js & Solidity.</p>
      </footer>
    </main>
  );
}