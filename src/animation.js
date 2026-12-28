// Turns the three 3D videos (aircraft, logo, engine) on and off.
// A video is downloaded only when animation is on and the video is near
// the screen. The still picture stays until its video is really playing.

const FADE_IN = "fade-in";
const FADE_OUT = "fade-out";
const LOADING = "loading";
const NEAR_SCREEN = "200px";

const videos = [...document.querySelectorAll(".image-3d")];
const nearScreen = new Set();
const waiting = new Set(); // videos that should play but haven't started yet

let isOn = false;
let button = null;

function updateLoadingState() {
    button.classList.toggle(LOADING, waiting.size > 0);
}

function stopWaiting(video) {
    waiting.delete(video);
    updateLoadingState();
}

function showVideo(video, visible) {
    const image = video.parentElement.querySelector(".image-2d");
    video.classList.toggle(FADE_IN, visible);
    video.classList.toggle(FADE_OUT, !visible);
    image.classList.toggle(FADE_IN, !visible);
    image.classList.toggle(FADE_OUT, visible);
}

function updateVideo(video) {
    if (isOn && nearScreen.has(video)) {
        if (!video.paused) return;
        waiting.add(video);
        updateLoadingState();
        // play() starts the download. If the browser refuses or the file
        // fails, the still picture simply stays.
        video.play().catch(() => {
            if (video.paused) stopWaiting(video);
        });
    } else {
        video.pause();
        stopWaiting(video);
        if (!isOn) showVideo(video, false);
    }
}

export function setAnimation(on) {
    isOn = on;
    videos.forEach(updateVideo);
}

export function initAnimation(toggleButton) {
    button = toggleButton;

    videos.forEach((video) => {
        video.addEventListener("playing", () => {
            stopWaiting(video);
            if (isOn) showVideo(video, true);
        });
    });

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(({ target, isIntersecting }) => {
                if (isIntersecting) nearScreen.add(target);
                else nearScreen.delete(target);
                updateVideo(target);
            });
        },
        { rootMargin: NEAR_SCREEN }
    );
    videos.forEach((video) => observer.observe(video));
}
