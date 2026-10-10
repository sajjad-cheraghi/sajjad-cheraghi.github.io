    function alarm() {
        try {
            let C = window.AudioContext || window.webkitAudioContext,
                a = new C(),
                o = a.createOscillator(),
                g = a.createGain();
            o.frequency.value = 880;
            g.gain.value = .12;
            o.connect(g);
            g.connect(a.destination);
            o.start();
            setTimeout(() => {
                o.stop();
                a.close()
            }, 900)
        } catch (e) {}
        startLoop();
        let b = document.getElementById("next");
        if (b) {
            b.classList.add("pulse");
            b.textContent = "🔔 زمان تمام شد — مرحله بعد →"
        }
    }

    function startLoop() {
        if (state.audio || !stages[state.i].finish_sound) return;
        try {
            state.audio = new Audio(stages[state.i].finish_sound);
            state.audio.loop = true;
            state.audio.volume = .45;
            state.audio.play().catch(() => {})
        } catch (e) {}
    }

    function stopLoop() {
        if (state.audio) {
            try {
                state.audio.pause();
                state.audio.currentTime = 0
            } catch (e) {}
            state.audio = null
        }
    }