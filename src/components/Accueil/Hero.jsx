import React from 'react'
import { useNavigate } from 'react-router-dom'
import { FaRocket, FaPlay, FaGithub, FaLinkedin } from 'react-icons/fa'

const Hero = () => {
  const navigate = useNavigate()

  const user = {
    name: "Zied Ben Moussa",
    title: "Étudiant en développement web",
    description:
      "Développeur passionné spécialisé en React, WordPress et solutions POS. Basé en Tunisie, je crée des expériences web futuristes et performantes.",
    location: "Tunisie",
    email: "ziedbenmoussa800@gmail.com",
    socials: {
      github: "https://github.com/zied89",
      linkedin: "https://www.linkedin.com/in/zied-ben-moussa-80b636243/"
    },
    stats: {
      projects: 50,
      clients: 98,
      support: "24/7"
    }
  }

  return (
    <section className="relative min-h-screen flex items-center bg-black overflow-hidden text-white">

      {/* BACKGROUND NEON */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#00ffff22,transparent_60%),radial-gradient(circle_at_bottom,#ff00ff22,transparent_60%)]"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-24 z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* TEXTE */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-cyan-400/40 text-cyan-300 shadow-[0_0_15px_#00ffff55]">
              ⚡ {user.location} • CYBER MODE
            </div>

            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
              Bonjour, je suis
              <span className="block bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 bg-clip-text text-transparent drop-shadow-[0_0_20px_#00ffff]">
                {user.name}
              </span>
            </h1>

            <h2 className="text-2xl md:text-3xl font-semibold text-purple-300 tracking-wide">
              {user.title}
            </h2>

            <p className="text-lg text-gray-300 max-w-xl leading-relaxed">
              {user.description}
            </p>

            {/* BOUTONS */}
            <div className="flex flex-wrap gap-6 pt-6">
              <button
                onClick={() => navigate("/projects")}
                className="relative px-8 py-4 rounded-xl font-semibold text-black bg-cyan-400 hover:bg-cyan-300 transition shadow-[0_0_25px_#00ffff] flex items-center gap-2"
              >
                <FaRocket />
                Voir mes projets
              </button>

              <button
                onClick={() => window.location.href = `mailto:${user.email}`}
                className="relative px-8 py-4 rounded-xl border border-pink-400 text-pink-300 hover:bg-pink-400/10 transition shadow-[0_0_20px_#ff00ff66] flex items-center gap-2"
              >
                <FaPlay />
                Me contacter
              </button>
            </div>

            {/* SOCIALS */}
            <div className="flex gap-5 pt-6">
              {[FaGithub, FaLinkedin].map((Icon, index) => (
                <a
                  key={index}
                  href={index === 0 ? user.socials.github : user.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl border border-cyan-400/40 text-cyan-300 hover:text-white hover:scale-110 transition shadow-[0_0_15px_#00ffff66]"
                >
                  <Icon className="text-2xl" />
                </a>
              ))}
            </div>

            {/* STATS */}
            <div className="flex gap-10 pt-10 border-t border-white/10">
              {Object.entries(user.stats).map(([key, value]) => (
                <div key={key}>
                  <p className="text-3xl font-bold text-cyan-300 drop-shadow-[0_0_10px_#00ffff]">
                    {value}
                  </p>
                  <p className="text-xs uppercase tracking-widest text-gray-400">
                    {key}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* AVATAR NEON */}
          <div className="relative flex items-center justify-center">
            <div className="absolute w-80 h-80 rounded-full bg-gradient-to-tr from-cyan-400 to-pink-500 blur-3xl opacity-40 animate-pulse"></div>

            <div className="relative w-72 h-72 rounded-full p-1 bg-gradient-to-tr from-cyan-400 to-pink-500 shadow-[0_0_30px_#00ffff]">
              <img
                src="/program.jpg"
                alt="Zied Ben Moussa"
                className="rounded-full w-full h-full object-cover"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Hero
