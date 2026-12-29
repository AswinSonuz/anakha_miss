document.addEventListener("DOMContentLoaded", () => {

    const openButton = document.getElementById("open-invitation");

    const landingPage = document.querySelector(".landing-page");

    const homePage = document.querySelector(".home-page");

    const music = document.getElementById("wedding-music");

    const musicControl = document.getElementById("music-control");

    const musicIcon = musicControl.querySelector(".music-control-icon");

    const musicLabel = musicControl.querySelector(".music-control-label");


    let invitationOpened = false;


    /* =========================================
       01. INITIAL PAGE LOCK
    ========================================= */

    document.body.classList.add("invitation-locked");

    window.scrollTo(0, 0);

    /* =========================================
       02. MUSIC BUTTON STATE
    ========================================= */

    function showMusicState() {

        const isPlaying = !music.paused;

        if (isPlaying) {

            musicIcon.textContent = music.muted ? "♪̸" : "♫";

            musicLabel.textContent = music.muted ? "UNMUTE" : "MUTE";

            musicControl.setAttribute(
                "aria-label",
                music.muted ? "Unmute music" : "Mute music"
            );

            musicControl.setAttribute(
                "aria-pressed",
                String(music.muted)
            );

        } else {

            musicIcon.textContent = "▶";

            musicLabel.textContent = "PLAY";

            musicControl.setAttribute(
                "aria-label",
                "Play music"
            );

            musicControl.setAttribute(
                "aria-pressed",
                "false"
            );

        }

    }


    /* =========================================
       03. OPEN INVITATION
    ========================================= */

    openButton.addEventListener("click", () => {

        if (invitationOpened) return;

        invitationOpened = true;

        openButton.disabled = true;


        // Opening the invitation must not wait on media permissions or network
        // loading. Some mobile browsers leave play() pending for a long time.
        try {
            const playRequest = music.play();
            if (playRequest && typeof playRequest.catch === "function") {
                playRequest.catch((error) => {
                    console.warn("Music playback was blocked:", error);
                    showMusicState();
                });
            }
        } catch (error) {
            console.warn("Music playback was blocked:", error);
        }

        showMusicState();
        musicControl.hidden = false;


        // Start landing page animation.

        landingPage.classList.add("opening");


        // Remove the landing page permanently.

        window.setTimeout(() => {

            document.body.classList.remove("invitation-locked");

            document.body.classList.add("invitation-opened");

            landingPage.setAttribute("aria-hidden", "true");

            landingPage.inert = true;

            homePage.classList.add("is-active");

            window.scrollTo({
                top: 0,
                behavior: "auto"
            });

        }, 650);

    });


    /* =========================================
       04. MUSIC CONTROL
    ========================================= */

    musicControl.addEventListener("click", async () => {

        if (music.paused) {

            // Manually resume music.

            try {

                await music.play();

            } catch (error) {

                console.warn(
                    "Music playback was blocked:",
                    error
                );

            }

        } else {

            // Toggle mute/unmute.

            music.muted = !music.muted;

        }

        showMusicState();

    });


    /* =========================================
       05. PAUSE WHEN TAB IS HIDDEN
    ========================================= */

    document.addEventListener("visibilitychange", () => {

        if (document.hidden) {

            music.pause();

            showMusicState();

        }

    });


    /* =========================================
       06. PAUSE WHEN LEAVING PAGE
    ========================================= */

    window.addEventListener("pagehide", () => {

        music.pause();

    });


    /* =========================================
       07. KEEP BUTTON UPDATED
    ========================================= */

    music.addEventListener("play", showMusicState);

    music.addEventListener("pause", showMusicState);

    music.addEventListener("volumechange", showMusicState);


    // Initial button state.

    showMusicState();

});
