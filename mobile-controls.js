(() => {
  const base = document.getElementById('stickBase');
  const knob = document.getElementById('stickKnob');
  if (!base || !knob) return;

  const active = new Set();
  let pointer = null;
  let rect = null;
  const radius = 46;
  const deadzone = 0.22;

  function keyEvent(key, down) {
    const code = key === 'w' ? 'KeyW' : key === 'a' ? 'KeyA' : key === 's' ? 'KeyS' : key === 'd' ? 'KeyD' : 'ShiftLeft';
    window.dispatchEvent(new KeyboardEvent(down ? 'keydown' : 'keyup', {
      key: key === 'shift' ? 'Shift' : key,
      code,
      bubbles: true,
      cancelable: true
    }));
  }

  function setKey(key, down) {
    if (down && !active.has(key)) {
      active.add(key);
      keyEvent(key, true);
    } else if (!down && active.has(key)) {
      active.delete(key);
      keyEvent(key, false);
    }
  }

  function releaseAll() {
    for (const key of [...active]) setKey(key, false);
    knob.style.transform = 'translate(0px, 0px)';
    pointer = null;
  }

  function update(e) {
    if (pointer !== e.pointerId) return;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    let dx = e.clientX - cx;
    let dy = e.clientY - cy;
    const distance = Math.hypot(dx, dy);
    if (distance > radius) {
      dx = dx / distance * radius;
      dy = dy / distance * radius;
    }
    knob.style.transform = `translate(${dx}px, ${dy}px)`;
    const nx = dx / radius;
    const ny = dy / radius;
    setKey('a', nx < -deadzone);
    setKey('d', nx > deadzone);
    setKey('w', ny < -deadzone);
    setKey('s', ny > deadzone);
  }

  base.addEventListener('pointerdown', e => {
    e.preventDefault();
    if (pointer !== null) return;
    pointer = e.pointerId;
    rect = base.getBoundingClientRect();
    base.setPointerCapture(pointer);
    update(e);
  });
  base.addEventListener('pointermove', update);
  base.addEventListener('pointerup', releaseAll);
  base.addEventListener('pointercancel', releaseAll);
  base.addEventListener('lostpointercapture', releaseAll);
  window.addEventListener('blur', releaseAll);

  const run = document.getElementById('run');
  if (run) {
    run.addEventListener('pointerdown', e => {
      e.preventDefault();
      run.setPointerCapture(e.pointerId);
      setKey('shift', true);
    });
    const stopRun = () => setKey('shift', false);
    run.addEventListener('pointerup', stopRun);
    run.addEventListener('pointercancel', stopRun);
    run.addEventListener('lostpointercapture', stopRun);
  }
})();