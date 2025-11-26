
(function(){
  const body = document.body;
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('overlay');
  const hamburger = document.querySelector('.hamburger');
  const modeToggle = document.querySelector('.mode-toggle');

  function openSidebar(){
    sidebar.classList.add('open');
    overlay.classList.add('show');
    overlay.setAttribute('aria-hidden','false');
  }
  function closeSidebar(){
    sidebar.classList.remove('open');
    overlay.classList.remove('show');
    overlay.setAttribute('aria-hidden','true');
  }

  hamburger.addEventListener('click', ()=>{
    if(sidebar.classList.contains('open')) closeSidebar(); else openSidebar();
  });
  overlay.addEventListener('click', closeSidebar);
  document.addEventListener('keydown', (e)=>{ if(e.key==='Escape') closeSidebar(); });

  // Theme
  try{
    const saved = localStorage.getItem('theme');
    if(saved==='light') body.classList.add('light');
  }catch(e){}
  modeToggle.addEventListener('click', ()=>{
    body.classList.toggle('light');
    try{ localStorage.setItem('theme', body.classList.contains('light')?'light':'dark'); }catch(e){}
  });

  // Scroll fade-in
  const observer = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{ if(entry.isIntersecting){ entry.target.classList.add('visible'); } });
  },{threshold:0.15});
  document.querySelectorAll('.fade-in').forEach(el=>observer.observe(el));
})();
