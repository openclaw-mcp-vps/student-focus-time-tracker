export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6 border border-[#58a6ff]/20">
          For Students
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Study Smarter with{" "}
          <span className="text-[#58a6ff]">FocusTrack</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Pomodoro timer with subject-based analytics and distraction blocking — built for college students and online learners who want real results.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors duration-200"
        >
          Start Focusing — $5/mo
        </a>
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { icon: "⏱", title: "Pomodoro Timer", desc: "25/5 focus cycles with custom intervals and audio alerts." },
            { icon: "📊", title: "Study Analytics", desc: "Track hours by subject, streaks, and weekly progress charts." },
            { icon: "🚫", title: "Distraction Blocker", desc: "Block distracting sites automatically during focus sessions." }
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-2xl mb-2">{f.icon}</div>
              <h3 className="text-white font-semibold mb-1">{f.title}</h3>
              <p className="text-[#8b949e] text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-2xl p-8 text-center shadow-lg shadow-[#58a6ff]/5">
          <span className="text-[#58a6ff] text-xs font-semibold uppercase tracking-widest">Pro Plan</span>
          <div className="mt-3 mb-1">
            <span className="text-5xl font-extrabold text-white">$5</span>
            <span className="text-[#8b949e] text-sm">/month</span>
          </div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to ace your studies.</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited Pomodoro sessions",
              "Subject-based time analytics",
              "Weekly & monthly reports",
              "Distraction blocker (browser ext)",
              "Goal setting & streaks",
              "Priority support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-sm transition-colors duration-200"
          >
            Get Started Now
          </a>
          <p className="text-[#8b949e] text-xs mt-3">Cancel anytime. No hidden fees.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does the distraction blocker work?",
              a: "FocusTrack pairs with a lightweight browser extension that blocks sites you choose during active Pomodoro sessions. It automatically unblocks them on breaks."
            },
            {
              q: "Can I track multiple subjects?",
              a: "Yes. You can create unlimited subjects and tag each session. The analytics dashboard shows a breakdown of time spent per subject over any date range."
            },
            {
              q: "What happens if I cancel my subscription?",
              a: "You keep access until the end of your billing period. Your session history is retained for 30 days after cancellation so you can export it."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <h3 className="text-white font-semibold mb-2">{item.q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-[#8b949e] text-xs">
        © {new Date().getFullYear()} FocusTrack. All rights reserved.
      </footer>
    </main>
  );
}
