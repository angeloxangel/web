export default function Hero() {
  return (
    <div className="min-h-screen bg-gray-900 flex items-center">
      <div className="max-w-7xl mx-auto px-6 py-24 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-indigo-400 font-semibold tracking-wide uppercase text-sm">
              Full-Stack Developer
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Hi, I'm{' '}
              <span className="text-indigo-400">angelo torres</span>
            </h1>
            <p className="mt-6 text-lg text-gray-400 leading-relaxed">
              I build exceptional digital experiences that live at the intersection of
              design and technology. Passionate about creating products that make a
              difference.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-md bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow hover:bg-indigo-400 transition"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="rounded-md border border-gray-600 px-6 py-3 text-sm font-semibold text-white hover:bg-white/5 transition"
              >
                Contact Me
              </a>
              <a
                href="#"
                className="rounded-md border border-gray-600 px-6 py-3 text-sm font-semibold text-white hover:bg-white/5 transition"
              >
                Download CV
              </a>
            </div>
            <div className="mt-10 flex items-center gap-6 text-gray-400">
              <span className="text-sm font-medium">Tech stack:</span>
              {['React', 'Node.js', 'TypeScript', 'Tailwind'].map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-mono bg-gray-800 px-2.5 py-1 rounded text-gray-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
          <div className="hidden lg:flex justify-center">
            <div className="relative">
              <div className="w-80 h-80 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-8xl text-white font-bold shadow-2xl">
                JD
              </div>
              <div className="absolute -bottom-4 -right-4 bg-indigo-500 rounded-full px-6 py-3 text-white font-semibold shadow-lg">
                +5 years exp.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
