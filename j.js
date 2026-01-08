const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});


const navbar = document.querySelector(".navbar");

scroll.on("scroll", (obj) => {
  if (obj.scroll.y > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});







 const IMAGES = [
 "https://imgs.search.brave.com/UEvxfW6xgEtC73HTzDwjrN_hp4U8dGvNqHtfShlSByQ/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMucGV4ZWxzLmNv/bS9waG90b3MvMTcy/MDk1Ny9wZXhlbHMt/cGhvdG8tMTcyMDk1/Ny5qcGVnP2F1dG89/Y29tcHJlc3MmY3M9/dGlueXNyZ2ImZHBy/PTEmdz01MDA",
  "https://imgs.search.brave.com/syz92KXbNKhT6oZeNsrs7uHKLH1vMICP6TymRd2mkLo/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/ZnJlZS1waG90by9t/b2Rlcm4tYmFzZWJh/bGwtY2FwLWRlc2ln/bi1lbGVnYW50LWdh/cm1lbnQtZ2VuZXJh/dGVkLWJ5LWFpXzE4/ODU0NC00MjEyNC5q/cGc",
  "https://imgs.search.brave.com/4zI2BO_3C8Ze7kHEPMPVis9oCw9w6Qo-gQk6ohvgn9M/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/cHJlbWl1bS1wc2Qv/ZnJvbnQtdmlldy1o/YXJkY292ZXItbm90/ZWJvb2stM2QtcmVu/ZGVyLW1vY2t1cC1p/c29sYXRlZF8xNTg3/NTctNDY1MC5qcGc_/c2VtdD1haXNfaHli/cmlkJnc9NzQwJnE9/ODA",
  "https://imgs.search.brave.com/zdryAxsX0BQIL7GTbhzDffkbgY1uukG8M9RZBCnbq8o/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/bWlsdG9uLmluL2Nk/bi9zaG9wL2ZpbGVz/L2dwc19nZW5lcmF0/ZWRfYTcyZDQ1Mzct/OWY4Ni00NGIyLWFj/ZTAtMDZlM2EzMWMw/NzJhLnBuZz92PTE3/MjI1ODQ1ODUmd2lk/dGg9MTAyNA",
  "https://imgs.search.brave.com/dZs_YxFxtwZX-Sja_WrMKyJGCEvsZBkzvidLOlK3yDc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/cGVyZnVtZXMuY29t/LnBoL2Nkbi9zaG9w/L2ZpbGVzL2Nocmlz/dGlhbi1kaW9yLXNh/dXZhZ2UtZWR0LWZv/ci1tZW4tMTAwbWwt/cGVyZnVtZS1waGls/aXBwaW5lcy1iZXN0/LXByaWNlLndlYnA_/dj0xNjk4MzE0MDUx/JndpZHRoPTEyMDA",
  "https://imgs.search.brave.com/TdyqRgzWPemhx2miDsKNRleSpXUucKSpxdUzvKmgZn0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMucGV4ZWxzLmNv/bS9waG90b3MvOTMx/MTU0L3BleGVscy1w/aG90by05MzExNTQu/anBlZz9hdXRvPWNv/bXByZXNzJmNzPXRp/bnlzcmdiJmRwcj0x/Jnc9NTAw",
    "https://imgs.search.brave.com/ftfKnDGBtwv1MWFuaeRdU7AmKMa0cCE9D59ZjFPfBcU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTM4/ODczNTY2OS9waG90/by93b21hbi1jaG9v/c2luZy1mb29kLWZv/ci1icmVha2Zhc3Qt/YXQtaG90ZWwtcmVz/dGF1cmFudC13b21h/bi10YWtpbmctZm9v/ZC1mcm9tLWEtYnVm/ZmV0LWxpbmUuanBn/P3M9NjEyeDYxMiZ3/PTAmaz0yMCZjPTFz/ZmxRd1RPckZZeGpO/bFdmNkNCakU2MGFK/WUx6MUxlekF3am9Q/UUM2Ukk9",
  "https://us-shop.kiwabi.com/cdn/shop/files/ImageStack_06_754077f2-db0a-45e6-b115-78291f38342f.png",
  "https://imgs.search.brave.com/hC0RUVuFzjn8ndcN_ujCituvFVcV7osWOjX1VLfRwKs/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzEzLzY0LzgyLzY5/LzM2MF9GXzEzNjQ4/MjY5NzVfTkpZQzJi/b1R0ODBPNGs5dFBs/TFFZT1F4QU5HZEg5/Q2EuanBn",
  "https://imgs.search.brave.com/KzLE3TyVnGlkchaq4UxdbwGjF4xx3JURlWM-VNmtb_A/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/cHJlbWl1bS1waG90/by9kZWxpdmVyeS1t/YW4tY291cmllci1z/ZXJ2aWNlLXdpdGgt/Y3VzdG9tZXItYm94/LWVjb21tZXJjZS1v/cmRlci1vbmxpbmUt/c2hvcHBpbmctb3Jk/ZXItbG9naXN0aWNz/LWhhcHB5LXdvcmtl/ci13aXRoLXBhY2th/Z2UtY2xpZW50LXN0/b3JlLXdpdGgtZGlz/dHJpYnV0aW9uLXN1/cHBseS1jaGFpbl81/OTA0NjQtMjA4MzY5/LmpwZz9zZW10PWFp/c19oeWJyaWQmdz03/NDAmcT04MA",
  "https://imgs.search.brave.com/FTQhKsBrX28kqb6ejDaANgA_jaNwkGAUM46MuTBPkHQ/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMudW5zcGxhc2gu/Y29tL3Bob3RvLTE2/MTc0NTk4NDA4OTIt/NmQ5N2U2MzU5ZWFl/P2ZtPWpwZyZxPTYw/Jnc9MzAwMCZpeGxp/Yj1yYi00LjEuMCZp/eGlkPU0zd3hNakEz/ZkRCOE1IeHpaV0Z5/WTJoOE1UQjhmSEJv/YjNSdlozSmhjR2g1/SlRJd1kyRnRaWEpo/ZkdWdWZEQjhmREI4/Zkh3dw",
  "https://imgs.search.brave.com/VzpFwHXnktxKbtIvz8AF4OgCZbedhHiLNRkIWm9ATu4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/cHJlbWl1bS1waG90/by9jdXAtY29mZmVl/LXdpdGgtc2F1Y2Vy/LWNvZmZlZS10YWJs/ZV80NDU5ODMtMzEy/MjcuanBnP3NlbXQ9/YWlzX2h5YnJpZCZ3/PTc0MCZxPTgw"
]

const TILE = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--tile')) || 100;
const GAP = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--gap')) || 14;
const DESIRED_COLS = 4;

const INFLUENCE_RADIUS = 180;
const REPULSION_STRENGTH = 8500;
const SPRING_K = 0.12;
const DAMPING = 0.85;

const board = document.getElementById('board');
const tiles = [];

const cols = Math.min(DESIRED_COLS, IMAGES.length);
const rows = Math.ceil(IMAGES.length / cols);

const boardWidth = cols * (TILE + GAP) + GAP;
const boardHeight = rows * (TILE + GAP) + GAP;

board.style.width = boardWidth + 'px';
board.style.height = boardHeight + 'px';






document.addEventListener("DOMContentLoaded", () => {

  const layer = document.querySelector('.balloon-layer');
  if (!layer) {
    console.error("❌ balloon-layer not found");
    return;
  }

  const colors = ['#ff6f61', '#ffd166', '#06d6a0', '#4dabf7', '#e599f7'];

  const corners = [
    { left: '2%', drift: '40px' },
    { left: '92%', drift: '-40px' }
  ];

  function createBalloon() {
    const b = document.createElement('div');
    b.className = 'balloon';

    const size = Math.random() * 20 + 40;
    b.style.width = size + 'px';
    b.style.height = size * 1.3 + 'px';

    const corner = corners[Math.floor(Math.random() * corners.length)];
    b.style.left = corner.left;
    b.style.setProperty('--drift', corner.drift);

    b.style.animationDuration = Math.random() * 6 + 8 + 's';
    b.style.setProperty('--clr', colors[Math.floor(Math.random() * colors.length)]);

    layer.appendChild(b);

    setTimeout(() => b.remove(), 15000);
  }

  setInterval(createBalloon, 900);
});

  












IMAGES.forEach((src, index) => {
  const r = Math.floor(index / cols);
  const c = index % cols;

  const el = document.createElement('div');
  el.className = 'tile';

  const img = document.createElement('img');
  img.src = src;
  img.alt = `tile-${index+1}`;   // FIXED ✔

  el.appendChild(img);
  board.appendChild(el);

  const ox = c * (TILE + GAP) + GAP;
  const oy = r * (TILE + GAP) + GAP;

  el.style.transform = `translate3d(${ox}px, ${oy}px, 0)`;   // FIXED ✔

  tiles.push({
    el,
    origin: { x: ox, y: oy },
    pos: { x: ox, y: oy },
    vel: { x: 0, y: 0 },
    mass: 1 + Math.random() * 0.6
  });
});


let pointer = { x: -9999, y: -9999, active: false };

function setPointer(clientX, clientY, active=true){
  const rect = board.getBoundingClientRect();
  pointer.x = clientX - rect.left;
  pointer.y = clientY - rect.top;
  pointer.active = active;
}
board.addEventListener('mousemove', e => setPointer(e.clientX, e.clientY, true));
board.addEventListener('mouseleave', () => { pointer.active=false; pointer.x=-9999; pointer.y=-9999; });

board.addEventListener('touchmove', e => {
  const t = e.touches[0];
  if(t) setPointer(t.clientX, t.clientY, true);
  e.preventDefault();
}, { passive:false });

board.addEventListener('touchend', () => { pointer.active=false; });


let last = performance.now();
function tick(now){
  const dt = Math.min(32, now - last) / 16;
  last = now;

  for (let t of tiles){
    let fx = 0, fy = 0;

    const cx = t.pos.x + TILE/2;
    const cy = t.pos.y + TILE/2;

    const dx = cx - pointer.x;
    const dy = cy - pointer.y;
    const dist = Math.sqrt(dx*dx + dy*dy) || 0.001;

    if(pointer.active && dist < INFLUENCE_RADIUS){
      const strength = (1 - dist / INFLUENCE_RADIUS);
      const force = (REPULSION_STRENGTH * strength) / Math.max(40, dist);

      fx += (dx / dist) * force;
      fy += (dy / dist) * force;

      fx += (Math.random() - 0.5) * 20 * strength;
      fy += (Math.random() - 0.5) * 20 * strength;
    }

    fx += (t.origin.x - t.pos.x) * SPRING_K;
    fy += (t.origin.y - t.pos.y) * SPRING_K;

    t.vel.x += (fx / t.mass) * dt;
    t.vel.y += (fy / t.mass) * dt;

    t.vel.x *= DAMPING;
    t.vel.y *= DAMPING;

    t.pos.x += t.vel.x * dt;
    t.pos.y += t.vel.y * dt;

    const rot = Math.max(-12, Math.min(12, t.vel.x * 0.02));
    t.el.style.transform =
      `translate3d(${t.pos.x}px, ${t.pos.y}px, 0) rotate(${rot}deg)`;   // FIXED ✔
  }

  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);





  (function(){
    const funBtn = document.querySelector('.page7 .funBtn');
    const funPopup = document.querySelector('.page7 .funPopup');
    const closeFun = document.querySelector('.page7 .closeFun');
    const sendFun = document.querySelector('.page7 .sendFun');
    const textarea = document.querySelector('.page7 #funTextarea');
    const toast = document.querySelector('.page7 .funToast');

    // open
    funBtn.addEventListener('click', () => {
      textarea.value = '';                  // clear
      funPopup.classList.add('show');
      funPopup.style.display = 'flex';
      textarea.focus();
    });

    // close
    closeFun.addEventListener('click', hidePopup);
    funPopup.addEventListener('click', (e) => {
      if (e.target === funPopup) hidePopup();
    });

    function hidePopup(){
      funPopup.classList.remove('show');
      // small timeout to allow fade out (optional)
      setTimeout(()=> funPopup.style.display = 'none', 220);
    }

    // send (just for fun)
    sendFun.addEventListener('click', () => {
      const txt = textarea.value.trim();
      if (!txt) {
        // small shake animation to indicate empty
        textarea.style.borderColor = '#e74c3c';
        textarea.animate([
          { transform: 'translateX(0)' },
          { transform: 'translateX(-6px)' },
          { transform: 'translateX(6px)' },
          { transform: 'translateX(0)' }
        ], { duration: 360, easing: 'ease' });
        setTimeout(()=> textarea.style.borderColor = '#ddd', 600);
        return;
      }

      // show fun toast and clear textarea
      toast.textContent = 'Message sent! ✨';
      funPopup.classList.add('show');   // reveal toast
      textarea.value = '';
      textarea.blur();

      // auto-hide toast after 1.6s and close popup shortly after
      setTimeout(()=> funPopup.classList.remove('show'), 1600);
      setTimeout(()=> funPopup.style.display = 'none', 1800);
    });

    // keyboard: ESC closes
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && funPopup.classList.contains('show')) hidePopup();
    });
  })();



document.getElementById("submitEmail").addEventListener("click", function () {
    const input = document.getElementById("emailInput");

    if (input.value.trim() === "") {
        alert("Please enter an email address");
        return;
    }

    // Simulate submit
    alert("Email submitted successfully!");

    // Clear the input box
    input.value = "";
});


// PAGE 10 – hover font size decrease
const page10Texts = document.querySelectorAll(
  '.page10 h4, .page10 h2'
);

page10Texts.forEach((el) => {
  const originalFontSize = window.getComputedStyle(el).fontSize;

  el.addEventListener('mouseenter', () => {
    el.style.transition = 'font-size 0.3s ease';
    el.style.fontSize = '90%';   // decrease size
  });

  el.addEventListener('mouseleave', () => {
    el.style.fontSize = originalFontSize; // restore
  });
});






// FOOTER ANIMATION
gsap.from(".site-footer .footer-inner > div", {
  y: 60,
  opacity: 0,
  duration: 1,
  stagger: 0.2,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".site-footer",
    start: "top 85%"
  }
});






const heading = document.querySelector("#page1 h1");
const text = heading.textContent;

// Split text into spans
heading.innerHTML = "";
[...text].forEach(letter => {
  const span = document.createElement("span");
  span.classList.add("char");
  span.innerHTML = letter === " " ? "&nbsp;" : letter;
  heading.appendChild(span);
});

// Hover animation per letter
document.querySelectorAll(".char").forEach(char => {

  char.addEventListener("mouseenter", () => {
    gsap.to(char, {
      duration: 0.25,
      scale: 1.35,
      y: -6,
      fontWeight: 800,
      fontFamily: "'Playfair Display', serif",
      letterSpacing: "0.02em",
      ease: "power3.out"
    });
  });

  char.addEventListener("mouseleave", () => {
    gsap.to(char, {
      duration: 0.35,
      scale: 1,
      y: 0,
      fontWeight: 500,
      fontFamily: "'Segoe UI', system-ui, sans-serif",
      letterSpacing: "0.08em",
      ease: "power3.out"
    });
  });

});
