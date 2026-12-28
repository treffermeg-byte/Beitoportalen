export default function ButikkerCard() {
  return (
    <div
      className="relative overflow-hidden rounded-3xl shadow-lg"
      style={{
        backgroundImage: "url('/Butikk.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/55 to-black/20" />

      <div className="relative z-10 p-6">
        <h2 className="text-2xl font-bold text-white mb-6">
          🛒 Butikker & Mat
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Restauranter */}
          <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 p-4">
            <h3 className="font-bold text-xl text-white mb-4">
              🍽️ Restauranter
            </h3>

            <div className="space-y-3">

              <a
                href="https://www.google.com/maps/place/Huset-Steaks+%26+Bones/@61.2486499,8.9032195,96m/data=!3m1!1e3!4m15!1m8!3m7!1s0x4615451ef03bdda3:0xe618ff5901072f23!2s2953+Beitost%C3%B8len!3b1!8m2!3d61.2485809!4d8.9064937!16s%2Fm%2F0fqqzcm!3m5!1s0x4615451e44222011:0xe515fab798b7401d!8m2!3d61.2489107!4d8.9037523!16s%2Fg%2F11bzvzv9ys?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-xl bg-black/30 border border-white/20 p-3 text-white transition-all duration-300 hover:bg-black/40 hover:border-white/40"
              >
                <div className="font-semibold">
                  🥩 Huset-Steaks & Bones
                </div>
              </a>

              <a
                href="https://www.google.com/maps/place/Lodge+900/@61.2486503,8.9038863,192m/data=!3m1!1e3!4m6!3m5!1s0x461545ec0f8ab119:0x688e4a8707fe2f31!8m2!3d61.2492605!4d8.9052838!16s%2Fg%2F11h2hjytky?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-xl bg-black/30 border border-white/20 p-3 text-white transition-all duration-300 hover:bg-black/40 hover:border-white/40"
              >
                <div className="font-semibold">
                  🍽️ Lodge 900
                </div>
              </a>

              <a
                href="https://www.google.com/maps/place/Caf%C3%A9en+Beitost%C3%B8len/@61.2486503,8.9038863,192m/data=!3m1!1e3!4m6!3m5!1s0x4615450200e20db3:0xa38bee8d3a909b7e!8m2!3d61.2486599!4d8.9052713!16s%2Fg%2F11f9dsj64y?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-xl bg-black/30 border border-white/20 p-3 text-white transition-all duration-300 hover:bg-black/40 hover:border-white/40"
              >
                <div className="font-semibold">
                  ☕ Caféen
                </div>
              </a>

              <a
                href="https://www.google.com/maps/place/Casa+Montagna/@61.2496015,8.9057059,34m/data=!3m1!1e3!4m6!3m5!1s0x461545e9682be31b:0xebd60ebbced6b13a!8m2!3d61.2495698!4d8.9059333!16s%2Fg%2F11v5fc9npp?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-xl bg-black/30 border border-white/20 p-3 text-white transition-all duration-300 hover:bg-black/40 hover:border-white/40"
              >
                <div className="font-semibold">
                  🍝 Casa Montagna
                </div>
              </a>

              <a
                href="https://www.google.com/maps/place/Peppes+Pizza+-+Beitost%C3%B8len/@61.2484967,8.9076176,68m/data=!3m1!1e3!4m6!3m5!1s0x4615451ef03bdda3:0xa1a11854bca139ef!8m2!3d61.2485351!4d8.9075183!16s%2Fg%2F1tdqg11g?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-xl bg-black/30 border border-white/20 p-3 text-white transition-all duration-300 hover:bg-black/40 hover:border-white/40"
              >
                <div className="font-semibold">
                  🍕 Peppes Pizza
                </div>
              </a>

              <a
                href="https://www.google.com/maps/place/Jotunstogo+AS/@61.2487512,8.9064394,57m/data=!3m1!1e3!4m6!3m5!1s0x4615451874704699:0x41106f64a2e3dad1!8m2!3d61.2487648!4d8.9065089!16s%2Fg%2F1hbpwq4xp?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-xl bg-black/30 border border-white/20 p-3 text-white transition-all duration-300 hover:bg-black/40 hover:border-white/40"
              >
                <div className="font-semibold">
                  🍲 Jotunstogo
                </div>
              </a>

            </div>
          </div>

          {/* Butikker */}
          <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 p-4">
            <h3 className="font-bold text-xl text-white mb-4">
              🛒 Butikker
            </h3>

            <div className="space-y-3">

              <a
                href="https://www.google.com/maps/place/SPAR+Beitost%C3%B8len/"
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-xl bg-black/30 border border-white/20 p-3 text-white transition-all duration-300 hover:bg-black/40 hover:border-white/40"
              >
                <div className="font-semibold">
                  🛒 Spar
                </div>
              </a>

              <a
                href="https://www.google.com/maps/place/Extra+Beitost%C3%B8len/@61.246687,8.9102843,48m/data=!3m1!1e3!4m6!3m5!1s0x461545180ae7f4d9:0x39e9188176c78f8b!8m2!3d61.2466796!4d8.91015!16s%2Fg%2F12mkqyp4p?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-xl bg-black/30 border border-white/20 p-3 text-white transition-all duration-300 hover:bg-black/40 hover:border-white/40"
              >
                <div className="font-semibold">
                  🛒 Extra
                </div>
              </a>

              <a
                href="https://www.google.com/maps/place/KIWI+Beitost%C3%B8len/"
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-xl bg-black/30 border border-white/20 p-3 text-white transition-all duration-300 hover:bg-black/40 hover:border-white/40"
              >
                <div className="font-semibold">
                  🛒 Kiwi
                </div>
              </a>

              <a
                href="https://www.google.com/maps/place/Vinmonopolet/"
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-xl bg-black/30 border border-amber-400/40 p-3 text-white transition-all duration-300 hover:bg-black/40"
              >
                <div className="font-semibold">
                  🍷 Vinmonopolet
                </div>

                <div className="text-sm text-amber-200">
                  ⚠️ Stengt tirsdager
                </div>
              </a>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
