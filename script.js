document.addEventListener('DOMContentLoaded', () => {
  const hr = document.querySelector('#hr');
  const mn = document.querySelector('#mn');
  const sc = document.querySelector('#sc');
  const digitalTime = document.querySelector('#digitalTime');
  const dialMarks = document.querySelector('#dialMarks');

  // Build 60 dial tick marks
  for (let i = 0; i < 60; i += 1) {
    const tick = document.createElement('div');
    tick.className = i % 5 === 0 ? 'tick major' : 'tick';
    tick.style.setProperty('--i', i);
    dialMarks.appendChild(tick);
  }

  // Keep numeral text upright
  document.querySelectorAll('.numerals span').forEach((span) => {
    const n = Number(span.textContent);
    const angle = n * 30;
    span.style.transform = `rotate(${angle}deg)`;
    span.innerHTML = `<b style="display:inline-block;transform:rotate(${-angle}deg);font-weight:600;">${n}</b>`;
  });

  const updateClock = () => {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const ms = now.getMilliseconds();

    const sDeg = (seconds + ms / 1000) * 6;
    const mDeg = (minutes + seconds / 60) * 6;
    const hDeg = ((hours % 12) + minutes / 60) * 30;

    hr.style.transform = `rotate(${hDeg}deg)`;
    mn.style.transform = `rotate(${mDeg}deg)`;
    sc.style.transform = `rotate(${sDeg}deg)`;

    if (digitalTime) {
      digitalTime.textContent = now.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
    }
  };

  updateClock();
  setInterval(updateClock, 250);
});
