// ===================================
// الصفحة الرئيسية: المصباح والغبار
// ===================================

const lantern = document.getElementById("magic-lantern");

if (lantern) {
  lantern.addEventListener("click", () => {
    window.location.href = "next.html";
  });
}

const particleLayer = document.getElementById("magic-particles");

if (particleLayer) {

  // إنشاء الغبار السحري
  for (let i = 0; i < 55; i++) {
    const particle = document.createElement("span");

    particle.className = "magic-dust";

    const size = Math.random() * 2 + 1;

    particle.style.setProperty("--size", `${size}px`);
    particle.style.setProperty("--x", `${Math.random() * 100}%`);
    particle.style.setProperty("--y", `${Math.random() * 100}%`);
    particle.style.setProperty("--duration", `${2 + Math.random() * 4}s`);
    particle.style.setProperty("--delay", `${Math.random() * -5}s`);

    particleLayer.appendChild(particle);
  }

  // نقاط تدور حول المصباح
  const orbit = document.createElement("div");
  orbit.className = "lantern-orbit";

  particleLayer.appendChild(orbit);

  for (let i = 0; i < 14; i++) {
    const particle = document.createElement("span");

    particle.className = "orbit-particle";

    const angle = (360 / 14) * i;
    const radius = 23 + Math.random() * 27;

    particle.style.setProperty("--angle", `${angle}deg`);
    particle.style.setProperty("--radius", `${radius}px`);
    particle.style.setProperty("--size", `${1.5 + Math.random() * 2}px`);
    particle.style.setProperty("--duration", `${1.5 + Math.random() * 2}s`);
    particle.style.setProperty("--delay", `${Math.random() * -3}s`);

    orbit.appendChild(particle);
  }
}


// ===================================
// صفحة الفيديو والرسالة
// ===================================

const roseVideo = document.getElementById("roseVideo");
const letterScene = document.getElementById("letterScene");
const envelope = document.getElementById("envelope");
const letterCard = document.getElementById("letterCard");

if (roseVideo && letterScene && envelope && letterCard) {

  let letterStarted = false;

  roseVideo.addEventListener("timeupdate", () => {

    if (roseVideo.currentTime >= 7 && !letterStarted) {

      letterStarted = true;

      // دخول المشهد والظرف
      letterScene.classList.add("show");

      // فتح الظرف
      setTimeout(() => {
        envelope.classList.add("open");
      }, 650);

      // الرسالة تنفصل وتهبط نحو المنتصف
      setTimeout(() => {
        letterCard.classList.add("drop");
      }, 1200);

      // الظرف يغادر الشاشة
      setTimeout(() => {
        envelope.classList.add("depart");
      }, 1550);

      // ظهور الكتابة
      setTimeout(() => {
        letterCard.classList.add("reveal");
      }, 2150);

    }

  });

}


/* =========================================
   MAGICAL PARTICLES OVER THE LETTER
========================================= */


/* =====================================
   MAGICAL GOLDEN PARTICLES - FINGER TRAIL
===================================== */


const letterSceneElement = document.getElementById("letterScene");

if (letterSceneElement) {
  const canvas = document.createElement("canvas");
  canvas.id = "magic-letter-canvas";
  letterSceneElement.appendChild(canvas);

  const ctx = canvas.getContext("2d");

  let particles = [];
  let mouse = { x: null, y: null, active: false };

  function resizeCanvas() {
    const rect = letterSceneElement.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    canvas.style.width = rect.width + "px";
    canvas.style.height = rect.height + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  function createParticle(x, y) {
    particles.push({
      x,
      y,
      size: Math.random() * 1.2 + 1.1,
      driftX: (Math.random() - 0.5) * 0.35,
      driftY: (Math.random() - 0.5) * 0.35,
      angle: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.5 + 0.2
    });
  }

  // الحبيبات تظهر فوق الرسالة تلقائياً
  function initializeParticles() {
    const rect = letterSceneElement.getBoundingClientRect();

    particles = [];

    for (let i = 0; i < 500; i++) {
      createParticle(
        Math.random() * rect.width,
        Math.random() * rect.height
      );
    }
  }

  // تتبع الإصبع أو مؤشر الفأرة
  document.addEventListener("pointermove", (event) => {
    if (!letterSceneElement.classList.contains("show")) return;

    const rect = letterSceneElement.getBoundingClientRect();

    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    ) {
      mouse.active = false;
      return;
    }

    mouse.x = event.clientX - rect.left;
    mouse.y = event.clientY - rect.top;
    mouse.active = true;
  });

  document.addEventListener("pointerleave", () => {
    mouse.active = false;
  });

  // إنشاء الحبيبات بعد ظهور الرسالة بقليل
    const observer = new MutationObserver(() => {
      if (letterSceneElement.classList.contains("show")) {
        setTimeout(() => {
        resizeCanvas();
        initializeParticles();
        }, 2500);
      }
    });

  observer.observe(letterSceneElement, {
    attributes: true,
    attributeFilter: ["class"]
  });

  
  function animateParticles() {
  const rect = letterSceneElement.getBoundingClientRect();

  ctx.clearRect(0, 0, rect.width, rect.height);

  particles.forEach((particle) => {

    if (mouse.active) {
      const dx = mouse.x - particle.x;
      const dy = mouse.y - particle.y;

      // تجمع سريع
      particle.x += dx * 0.06;
      particle.y += dy * 0.06;

    } else {
      // انتشار سريع
      particle.x += particle.driftX * 8;
      particle.y += particle.driftY * 8;
    }

    // حدود المشهد
    if (particle.x < 0) particle.x = rect.width;
    if (particle.x > rect.width) particle.x = 0;
    if (particle.y < 0) particle.y = rect.height;
    if (particle.y > rect.height) particle.y = 0;

    // رسم الحبيبة
    ctx.beginPath();
    ctx.arc(
      particle.x,
      particle.y,
      particle.size,
      0,
      Math.PI * 2
    );

    ctx.shadowBlur = 12;
    ctx.shadowColor = "rgba(255, 190, 80, 0.9)";
    ctx.fillStyle = "rgba(255, 225, 165, 0.9)";
    ctx.fill();

    ctx.shadowBlur = 0;
  });

  requestAnimationFrame(animateParticles);
}

  // تشغيل الحبيبات
  animateParticles();

}

// منع قائمة الخيارات عند الضغط المطوّل على الفيديو
const roseVideoElement = document.getElementById("roseVideo");

if (roseVideoElement) {
  roseVideoElement.addEventListener("contextmenu", (event) => {
    event.preventDefault();
  });
}