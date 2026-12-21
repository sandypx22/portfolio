const body=document.body,themeToggle=document.getElementById('themeToggle'),themeText=themeToggle.querySelector('.theme-text');
const savedTheme=localStorage.getItem('sandra-theme');if(savedTheme!=='day'){body.classList.add('dusk');themeText.textContent='claro'}
themeToggle.addEventListener('click',()=>{body.classList.toggle('dusk');const dusk=body.classList.contains('dusk');themeText.textContent=dusk?'claro':'oscuro';localStorage.setItem('sandra-theme',dusk?'dusk':'day')});
if(!localStorage.getItem('sandra-theme'))localStorage.setItem('sandra-theme','dusk');
const orb=document.querySelector('.cursor-orb');if(window.matchMedia('(pointer:fine)').matches){body.classList.add('has-pointer');window.addEventListener('pointermove',e=>{orb.style.left=e.clientX+'px';orb.style.top=e.clientY+'px'});document.querySelectorAll('a,button').forEach(el=>{el.addEventListener('mouseenter',()=>{orb.style.width='36px';orb.style.height='36px';orb.style.background='rgba(121,169,79,.24)'});el.addEventListener('mouseleave',()=>{orb.style.width='22px';orb.style.height='22px';orb.style.background='rgba(255,127,178,.26)'})})}
const revealables=document.querySelectorAll('.section-heading,.about-story,.field-note,.project-plot,.toolbox-world,.now-board,.contact-copy');revealables.forEach(el=>el.classList.add('reveal'));const io=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');io.unobserve(entry.target)}}),{threshold:.13});revealables.forEach(el=>io.observe(el));
const toolDetail=document.getElementById('toolDetail');document.querySelectorAll('.tool').forEach(tool=>tool.addEventListener('click',()=>{document.querySelectorAll('.tool').forEach(t=>t.classList.remove('active'));tool.classList.add('active');toolDetail.textContent=tool.dataset.detail}));
const scene=document.querySelector('.hero-scene');if(scene&&window.matchMedia('(pointer:fine)').matches){scene.addEventListener('pointermove',e=>{const r=scene.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;scene.querySelectorAll('.sprite').forEach((sprite,i)=>{const a=(i+1)*4;sprite.style.translate=`${x*a}px ${y*a}px`})});scene.addEventListener('pointerleave',()=>scene.querySelectorAll('.sprite').forEach(s=>s.style.translate='0 0'))}

// Retro CRT interaction: a tiny easter egg in the contact section
const crtPower = document.getElementById('crtPower');
const crtScreen = document.getElementById('crtScreen');
if (crtPower && crtScreen) {
  let alternate = false;
  crtPower.addEventListener('click', () => {
    alternate = !alternate;
    crtScreen.classList.toggle('screen-alt', alternate);
    const label = crtScreen.querySelector('.mail-label');
    const strong = crtScreen.querySelector('.mail-window strong');
    const small = crtScreen.querySelector('.mail-window small');
    if (alternate) {
      label.textContent = 'channel open ✓';
      strong.innerHTML = 'message ready<span class="blink-cursor">_</span>';
      small.textContent = 'email · github';
    } else {
      label.textContent = 'new connection?';
      strong.innerHTML = 'say hello<span class="blink-cursor">_</span>';
      small.textContent = 'click the power button';
    }
  });
}

// Give the new pixel desktop icons a tiny mouse-follow parallax on desktop
if (window.matchMedia('(pointer:fine)').matches) {
  document.querySelectorAll('.section').forEach((section) => {
    const floats = section.querySelectorAll('.section-float, .project-file-icon');
    if (!floats.length) return;
    section.addEventListener('pointermove', (e) => {
      const r = section.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      floats.forEach((item, i) => {
        const amount = 4 + i * 2;
        item.style.translate = `${x * amount}px ${y * amount}px`;
      });
    });
    section.addEventListener('pointerleave', () => {
      floats.forEach((item) => item.style.translate = '0 0');
    });
  });
}