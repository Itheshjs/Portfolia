// Morphing neon title
const titles = ["Coder", "Designer", "Security Enthusiast", "Blogger"];
let titleIndex = 0;
setInterval(() => {
  titleIndex = (titleIndex + 1) % titles.length;
  const el = document.getElementById("morph-title");
  gsap.to(el, { opacity: 0, duration: 0.5, onComplete: () => {
    el.textContent = titles[titleIndex];
    gsap.to(el, { opacity: 1, duration: 0.5 });
  }});
}, 2000);

// GSAP section reveal animations
window.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.cyber-section').forEach(section => {
    gsap.from(section, {
      scrollTrigger: {
        trigger: section,
        start: "top 80%",
        toggleActions: "play none none none"
      },
      y: 50,
      opacity: 0,
      duration: 1,
      ease: "power2.out"
    });
  });

  // Scroll nav highlight
  const sections = document.querySelectorAll('main section');
  const navLinks = document.querySelectorAll('nav a');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const id = entry.target.getAttribute('id');
        const navLink = document.querySelector(`nav a[href="#${id}"]`);
        if (entry.isIntersecting) {
          navLinks.forEach((link) => link.classList.remove('active'));
          if (navLink) navLink.classList.add('active');
        }
      });
    },
    { threshold: 0.5 }
  );
  sections.forEach((section) => {
    observer.observe(section);
  });
});

// AI Assistant Bubble
const tips = [
  "Stay curious. Hack the planet!",
  "Every bug is an opportunity to learn.",
  "Security is a journey, not a destination.",
  "Keep your code clean and your passwords cleaner.",
  "Remember: The best firewall is between your ears."
];
const bubble = document.getElementById('ai-bubble');
let open = false;
bubble.textContent = "🤖";
bubble.onclick = () => {
  open = !open;
  if (open) {
    bubble.classList.add('open');
    bubble.textContent = tips[Math.floor(Math.random() * tips.length)];
  } else {
    bubble.classList.remove('open');
    bubble.textContent = "🤖";
  }
};

// 3D Background with Three.js
const canvas = document.getElementById('bg-canvas');
if (canvas && window.THREE) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
  camera.position.z = 5;
  const particles = [];
  const geometry = new THREE.SphereGeometry(0.05, 8, 8);
  const material = new THREE.MeshBasicMaterial({ color: 0x00fff7 });
  for (let i = 0; i < 100; i++) {
    const mesh = new THREE.Mesh(geometry, material.clone());
    mesh.position.set(
      (Math.random() - 0.5) * 10,
      (Math.random() - 0.5) * 6,
      (Math.random() - 0.5) * 6
    );
    scene.add(mesh);
    particles.push(mesh);
  }
  function animate() {
    requestAnimationFrame(animate);
    particles.forEach((p, i) => {
      p.position.x += Math.sin(Date.now()/1000 + i) * 0.0005;
      p.position.y += Math.cos(Date.now()/1000 + i) * 0.0005;
    });
    renderer.render(scene, camera);
  }
  animate();
  window.addEventListener('resize', () => {
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
  });
}

// Command Palette
const palette = document.getElementById('cmd-palette');
const sectionsList = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' }
];
palette.innerHTML = `<ul>${sectionsList.map(s => `<li data-id="${s.id}">${s.label}</li>`).join('')}</ul>`;
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    palette.classList.toggle('active');
  }
});
palette.addEventListener('click', e => {
  if (e.target.tagName === 'LI') {
    document.getElementById(e.target.dataset.id).scrollIntoView({ behavior: 'smooth' });
    palette.classList.remove('active');
  }
});

// Light/Dark Theme Toggle
const themeBtn = document.getElementById('theme-toggle');
themeBtn.onclick = () => {
  document.body.classList.toggle('light');
  themeBtn.textContent = document.body.classList.contains('light') ? '🌑' : '🌙';
}; 