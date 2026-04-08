const audio = document.getElementById('background-audio');
const audioStatus = document.getElementById('audio-status');

const playAudio = async () => {
  if (!audio) {
    return;
  }

  try {
    audio.volume = 1;
    await audio.play();
    audioStatus.textContent = 'Am thanh dang tu dong phat';
  } catch (error) {
    audioStatus.textContent = 'Trinh duyet dang chan autoplay, am thanh se thu phat lai khi co tuong tac';
  }
};

if (audio) {
  audio.addEventListener('canplaythrough', playAudio, { once: true });
  audio.addEventListener('playing', () => {
    audioStatus.textContent = 'Am thanh dang tu dong phat';
  });
}

window.addEventListener('load', playAudio);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    playAudio();
  }
});

const retryEvents = ['touchstart', 'pointerdown', 'click'];
for (const eventName of retryEvents) {
  document.addEventListener(
    eventName,
    () => {
      playAudio();
    },
    { once: true, passive: true },
  );
}
