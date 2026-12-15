const pointer = document.createElement('div');
pointer.className = 'character-cursor';
pointer.hidden = true;
pointer.setAttribute('aria-hidden', 'true');
document.body.append(pointer);

const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
const idleSprite = new Image();
idleSprite.src = 'assets/Idle.png';
const walkSprite = new Image();
walkSprite.src = 'assets/walk.png';
let lastX;
let facing = 1;
let stopWalking;

function hidePointer() {
  pointer.hidden = true;
  document.documentElement.classList.remove('character-pointer');
  lastX = undefined;
  clearTimeout(stopWalking);
  pointer.classList.remove('walking');
}

function movePointer(event) {
  if (event.pointerType !== 'mouse' || !finePointer.matches) {
    hidePointer();
    return;
  }
  if (!idleSprite.complete || !idleSprite.naturalWidth) return;

  if (lastX !== undefined && event.clientX !== lastX) {
    facing = event.clientX > lastX ? 1 : -1;
  }
  lastX = event.clientX;
  pointer.style.transform = 'translate(' + (event.clientX - 15) + 'px,' +
    (event.clientY - 5) + 'px) scaleX(' + facing + ')';
  pointer.hidden = false;
  document.documentElement.classList.add('character-pointer');
}

function animateScroll() {
  if (pointer.hidden || !walkSprite.complete || !walkSprite.naturalWidth) return;
  pointer.classList.add('walking');
  clearTimeout(stopWalking);
  stopWalking = setTimeout(() => pointer.classList.remove('walking'), 190);
}

window.addEventListener('pointermove', movePointer, { passive: true });
document.documentElement.addEventListener('pointerleave', hidePointer);
window.addEventListener('blur', hidePointer);
window.addEventListener('scroll', animateScroll, { capture: true, passive: true });
window.addEventListener('wheel', animateScroll, { passive: true });
finePointer.addEventListener('change', hidePointer);
