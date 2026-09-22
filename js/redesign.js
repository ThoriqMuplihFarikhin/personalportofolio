(function(){
  "use strict";

  /* =============================================
     PARTICLES HERO (vanilla canvas)
     ============================================= */
  var canvas=document.getElementById('particles');
  if(canvas){
    var ctx=canvas.getContext('2d');
    var particles=[];
    var P_COUNT=60;
    var prefersReduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function resize(){canvas.width=window.innerWidth;canvas.height=window.innerHeight}
    resize();
    window.addEventListener('resize',resize);

    function Particle(){
      this.x=Math.random()*canvas.width;
      this.y=Math.random()*canvas.height;
      this.vx=(Math.random()-.5)*.4;
      this.vy=(Math.random()-.5)*.4;
      this.r=Math.random()*2+.5;
      this.alpha=Math.random()*.5+.2;
    }

    for(var i=0;i<P_COUNT;i++) particles.push(new Particle());

    function drawParticles(){
      ctx.clearRect(0,0,canvas.width,canvas.height);
      for(var i=0;i<particles.length;i++){
        var p=particles[i];
        ctx.beginPath();
        ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
        ctx.fillStyle='rgba(255,172,0,'+p.alpha+')';
        ctx.fill();
        if(!prefersReduced){
          p.x+=p.vx;p.y+=p.vy;
          if(p.x<0||p.x>canvas.width)p.vx*=-1;
          if(p.y<0||p.y>canvas.height)p.vy*=-1;
        }
      }
      if(!prefersReduced)requestAnimationFrame(drawParticles);
    }
    if(!prefersReduced)drawParticles();
  }

  /* =============================================
     TYPING EFFECT
     ============================================= */
  var typedEl=document.querySelector('.typed');
  if(typedEl){
    var words=JSON.parse(typedEl.getAttribute('data-words')||'["web applications"]');
    var wordIdx=0,charIdx=0,deleting=false;
    var typeDelay=80,pauseDelay=2000;

    function typeLoop(){
      var word=words[wordIdx];
      if(deleting){
        charIdx--;
        typedEl.textContent=word.substring(0,charIdx);
      }else{
        charIdx++;
        typedEl.textContent=word.substring(0,charIdx);
      }

      var delay=deleting?typeDelay/2:typeDelay;

      if(!deleting&&charIdx===word.length){
        delay=pauseDelay;deleting=true;
      }else if(deleting&&charIdx===0){
        deleting=false;wordIdx=(wordIdx+1)%words.length;
        delay=400;
      }

      setTimeout(typeLoop,delay);
    }
    typeLoop();
  }

  /* =============================================
     NAVBAR SCROLL & TOGGLE
     ============================================= */
  var nav=document.querySelector('.nav');
  var navLinks=document.querySelector('.nav-links');
  var navToggle=document.querySelector('.nav-toggle');

  if(navToggle&&navLinks){
    navToggle.addEventListener('click',function(){
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click',function(){navLinks.classList.remove('open')});
    });
  }

  /* =============================================
     ACTIVE NAV ON SCROLL (scrollspy)
     ============================================= */
  function updateActiveNav(){
    var sections=document.querySelectorAll('section[id]');
    var scrollY=window.scrollY+200;
    var current='';
    sections.forEach(function(s){
      if(scrollY>=s.offsetTop)current=s.id;
    });
    document.querySelectorAll('.nav-links a').forEach(function(a){
      a.classList.remove('active');
      if(a.getAttribute('href')==='#'+current)a.classList.add('active');
    });
  }
  window.addEventListener('scroll',updateActiveNav);
  updateActiveNav();

  /* =============================================
     LIGHTBOX (native dialog)
     ============================================= */
  var lb=document.getElementById('lb');
  if(lb){
    var lbImg=lb.querySelector('img');
    var lbClose=lb.querySelector('.lb-close');

    document.querySelectorAll('.zoom').forEach(function(btn){
      btn.addEventListener('click',function(e){
        e.preventDefault();
        var src=btn.closest('.thumb')?btn.closest('.thumb').querySelector('img').src:btn.getAttribute('href');
        if(lbImg)lbImg.src=src;
        if(lb.showModal)lb.showModal();
      });
    });

    if(lbClose)lbClose.addEventListener('click',function(){lb.close()});
    lb.addEventListener('click',function(e){if(e.target===lb)lb.close()});
  }

  /* =============================================
     ROUTER (hash-based)
     ============================================= */
  var viewHome=document.getElementById('view-home');
  var viewProjects=document.getElementById('view-projects');
  var viewDetail=document.getElementById('view-detail');
  var allViews=[viewHome,viewProjects,viewDetail];

  function show(view){
    allViews.forEach(function(v){if(v)v.hidden=true});
    if(view)view.hidden=false;
    window.scrollTo(0,0);
  }

  function esc(s){var d=document.createElement('div');d.textContent=s;return d.innerHTML}

  function route(){
    var hash=location.hash||'';
    if(hash===''||hash==='#'||hash==='#beranda'){
      show(viewHome);document.title='Thoriq Muplih Farikhin — Portfolio';
    }else if(hash==='#/proyek'){
      show(viewProjects);document.title='Semua Proyek — Thoriq Muplih Farikhin';
      if(typeof renderAll==='function')renderAll();
    }else if(hash.indexOf('#/proyek/')===0){
      var slug=hash.replace('#/proyek/','');
      show(viewDetail);
      if(typeof renderDetail==='function')renderDetail(slug);
    }else{
      show(viewHome);document.title='Thoriq Muplih Farikhin — Portfolio';
    }
  }

  window.addEventListener('hashchange',route);

  /* =============================================
     PROJECT DATA
     ============================================= */
  var IMG={
    'bank-sampah-digital':'images/bank-sampah.webp',
    'marketplace-multi-vendor':null,
    'sistem-tabungan-digital':null,
    'geometry-dash-replica':'images/stratch.webp',
    'portofolio-v1':'images/portofolio-v1.webp'
  };

  // SVG placeholder for projects without screenshots
  function svgPlaceholder(title,color){
    color=color||'#ffac00';
    return '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400"><rect fill="#111827" width="600" height="400"/><text x="300" y="190" text-anchor="middle" fill="'+color+'" font-family="Poppins,sans-serif" font-size="20" font-weight="700">'+esc(title)+'</text><text x="300" y="220" text-anchor="middle" fill="#6b7280" font-family="Poppins,sans-serif" font-size="14">Tangkapan layar menyusul</text></svg>';
  }

  window.PROJ=[
    {
      slug:'bank-sampah-digital',
      title:'Bank Sampah Digital',
      cat:'laravel',
      tags:['Laravel','Filament','MySQL','PHP'],
      short:'Platform pengelolaan Bank Sampah Digital untuk komunitas pesantren.',
      lead:'Aplikasi web untuk mengelola setoran sampah santri dan mengubahnya menjadi nilai ekonomi.',
      media:{type:'img',key:'bank-sampah-digital',bar:'Bank Sampah Digital — Web Application',alt:'Screenshot Bank Sampah Digital'},
      about:[
        'Bank Sampah Digital adalah platform web yang dibangun untuk membantu komunitas pesantren mengelola limbah sampah menjadi nilai ekonomi. Dibangun dengan Laravel & Filament PHP.',
        'Sistem ini memungkinkan pencatatan setoran sampah santri secara digital, kalkulasi otomatis harga per kilogram, dan pelaporan keuangan transparan.'
      ],
      feats:[
        {i:'fa-solid fa-gauge-high',t:'Dashboard Admin',d:'Panel admin interaktif dengan Filament PHP untuk pemantauan data real-time.'},
        {i:'fa-solid fa-calculator',t:'Kalkulasi Otomatis',d:'Konversi berat sampah menjadi saldo tabungan santri secara otomatis.'},
        {i:'fa-solid fa-receipt',t:'Riwayat Transaksi',d:'Pencatatan lengkap setoran dan penarikan saldo santri.'},
        {i:'fa-solid fa-chart-bar',t:'Laporan Keuangan',d:'Statistik dan laporan keuangan untuk pengelola pesantren.'}
      ],
      meta:[
        ['Untuk','Komunitas Pesantren'],
        ['Peran','Full-Stack Developer'],
        ['Sejak','2026'],
        ['Jenis','Aplikasi Web']
      ],
      full:false,
      modulTitle:'Modul Panel Admin',
      modul:['Manajemen User','Setoran Sampah','Kalkulasi Harga','Saldo & Penarikan','Laporan']
    },
    {
      slug:'marketplace-multi-vendor',
      title:'Marketplace Multi-vendor',
      cat:'laravel',
      tags:['Laravel','Livewire','MySQL'],
      short:'Platform marketplace yang memungkinkan banyak vendor menjual produk.',
      lead:'Marketplace multi-vendor yang memungkinkan banyak penjual berjualan dalam satu platform.',
      media:{type:'svg',key:'market',bar:'Marketplace Multi-vendor — Web Application'},
      about:[
        'Marketplace Multi-vendor adalah proyek pembelajaran untuk memahami arsitektur platform e-commerce dengan banyak penjual.',
        'Proyek ini belum memiliki dokumentasi lengkap. Halaman ini masih dalam pengembangan.'
      ],
      feats:[],
      meta:[
        ['Untuk','Proyek Pembelajaran'],
        ['Peran','Developer'],
        ['Jenis','Aplikasi Web']
      ],
      full:false
    },
    {
      slug:'sistem-tabungan-digital',
      title:'Sistem Tabungan Digital',
      cat:'laravel',
      tags:['Laravel','MySQL','PHP'],
      short:'Sistem pencatatan tabungan digital untuk santri pesantren.',
      lead:'Aplikasi untuk mengelola tabungan santri secara digital dengan pencatatan transparan.',
      media:{type:'svg',key:'tab',bar:'Sistem Tabungan Digital — Web Application'},
      about:[
        'Sistem Tabungan Digital dirancang untuk membantu pesantren mengelola keuangan santri secara digital.',
        'Proyek ini belum memiliki dokumentasi lengkap. Halaman ini masih dalam pengembangan.'
      ],
      feats:[],
      meta:[
        ['Untuk','Pesantren'],
        ['Peran','Developer'],
        ['Jenis','Aplikasi Web']
      ],
      full:false
    },
    {
      slug:'geometry-dash-replica',
      title:'Geometry Dash Replica',
      cat:'game',
      tags:['Scratch','Game Dev'],
      short:'Replika permainan Geometry Dash dengan mekanik menantang.',
      lead:'Permainan video replika Geometry Dash — mekanik menantang dan interaktif di Scratch.',
      media:{type:'img',key:'geometry-dash-replica',bar:'Geometry Dash Replica — Scratch Game',alt:'Screenshot Geometry Dash Replica'},
      about:[
        'Geometry Dash Replica adalah proyek game pertama yang dibangun menggunakan Scratch. Permainan ini mereplikasi mekanik lompatan presisi dari game aslinya.',
        'Dibangun dengan variabel fisika gravitasional kustom dan collision detection untuk kontrol yang responsif.'
      ],
      feats:[
        {i:'fa-solid fa-gamepad',t:'Mekanik Lompatan',d:'Mekanik lompatan presisi dengan fisika kustom.'},
        {i:'fa-solid fa-rotate-right',t:'Reset Otomatis',d:'Sistem penentuan skor dan reset otomatis saat gagal.'},
        {i:'fa-solid fa-palette',t:'Efek Visual',d:'Animasi objek berbasis Scratch Vector.'}
      ],
      meta:[
        ['Untuk','Proyek Pribadi'],
        ['Peran','Game Developer'],
        ['Jenis','Game']
      ],
      full:true
    },
    {
      slug:'portofolio-v1',
      title:'Portfolio Website v1',
      cat:'frontend',
      tags:['HTML','CSS','JavaScript'],
      short:'Situs web portofolio pribadi pertama.',
      lead:'Situs web pribadi pertama — menandai awal perjalanan dalam pengembangan web.',
      media:{type:'img',key:'portofolio-v1',bar:'Portfolio v1 — Static Website',alt:'Screenshot Portfolio v1'},
      about:[
        'Portfolio Website v1 adalah situs web pribadi pertama yang dibangun dengan HTML5, CSS3, dan JavaScript murni.',
        'Situs ini menampilkan proyek-proyek awal dan informasi kontak, di-hosting gratis di GitHub Pages.'
      ],
      feats:[
        {i:'fa-solid fa-mobile-screen',t:'Responsif',t:'Layout responsif lintas perangkat.'},
        {i:'fa-solid fa-magnifying-glass',t:'SEO Dasar',t:'Pengoptimalan HTML semantic untuk SEO.'},
        {i:'fa-solid fa-globe',t:'GitHub Pages',t:'Hosting gratis berkinerja tinggi.'}
      ],
      meta:[
        ['Untuk','Proyek Pribadi'],
        ['Peran','Frontend Developer'],
        ['Jenis','Website Statis']
      ],
      full:true
    }
  ];

  var CATS={
    'semua':'Semua',
    'laravel':'Laravel',
    'frontend':'Frontend',
    'game':'Game'
  };

  function getMediaHTML(p,size){
    var src=IMG[p.media.key];
    var bar=p.media.bar||'';
    if(p.media.type==='img'&&src){
      return '<div class="media"><img src="'+src+'" alt="'+esc(p.title)+'" loading="lazy" width="600" height="400"><div class="bar"><span>'+esc(bar)+'</span><span>'+(p.media.alt||'')+'</span></div></div>';
    }
    return '<div class="media">'+svgPlaceholder(p.title)+'<div class="bar"><span>'+esc(bar)+'</span></div></div>';
  }

  function cardHTML(p){
    return '<div class="gcard" data-cat="'+esc(p.cat)+'" onclick="location.hash=\'#/proyek/'+esc(p.slug)+'\'">'+
      getMediaHTML(p)+
      '<div class="info"><h3>'+esc(p.title)+'</h3><p>'+esc(p.short)+'</p>'+
      '<div class="tags">'+p.tags.map(function(t){return '<span class="tag">'+esc(t)+'</span>'}).join('')+'</div></div></div>';
  }

  /* =============================================
     RENDER ALL PROJECTS
     ============================================= */
  var fchips=document.getElementById('fchips');
  var gGrid=document.querySelector('.ggrid');
  var gQ=document.getElementById('q');
  var gCount=document.getElementById('count');
  var emptyMsg=document.getElementById('emptyMsg');
  var activeFilter='semua';

  function renderChips(){
    if(!fchips)return;
    fchips.innerHTML='';
    Object.keys(CATS).forEach(function(key){
      var btn=document.createElement('button');
      btn.className='fchip'+(key===activeFilter?' on':'');
      btn.setAttribute('data-f',key);
      btn.textContent=CATS[key];
      btn.addEventListener('click',function(){
        activeFilter=key;
        fchips.querySelectorAll('.fchip').forEach(function(c){c.classList.remove('on')});
        btn.classList.add('on');
        renderAll();
      });
      fchips.appendChild(btn);
    });
  }

  function matches(p){
    var catMatch=activeFilter==='semua'||p.cat===activeFilter;
    var q=(gQ?gQ.value:'').toLowerCase().trim();
    var qMatch=!q||p.title.toLowerCase().indexOf(q)!==-1||p.short.toLowerCase().indexOf(q)!==-1||p.tags.join(' ').toLowerCase().indexOf(q)!==-1;
    return catMatch&&qMatch;
  }

  window.renderAll=function(){
    if(!gGrid)return;
    var filtered=PROJ.filter(matches);
    gGrid.innerHTML=filtered.map(cardHTML).join('');
    if(gCount)gCount.textContent=filtered.length+' proyek';
    if(emptyMsg)emptyMsg.style.display=filtered.length===0?'block':'none';
  };

  if(fchips)renderChips();
  if(gQ)gQ.addEventListener('input',renderAll);

  /* =============================================
     RENDER DETAIL PROYEK
     ============================================= */
  window.renderDetail=function(slug){
    var p=PROJ.find(function(x){return x.slug===slug});
    var main=viewDetail.querySelector('.dgrid .main');
    var side=viewDetail.querySelector('.dgrid .dside');
    if(!p||!main||!side)return;

    document.title=p.title+' — Thoriq Muplih Farikhin';

    var h1=viewDetail.querySelector('.dhead h1');
    if(h1)h1.textContent=p.title;

    var lead=viewDetail.querySelector('.dhead .lead');
    if(lead)lead.textContent=p.lead;

    var nav=viewDetail.querySelector('.dhead nav');
    if(nav)nav.innerHTML='<a href="#/proyek">Proyek</a><span>›</span>'+esc(p.title);

    var mediaHTML=getMediaHTML(p);
    var aboutHTML='<h2>Tentang proyek</h2>'+p.about.map(function(a){return '<p>'+esc(a)+'</p>'}).join('');

    var featsHTML='';
    if(p.feats&&p.feats.length){
      featsHTML='<h2>Fitur utama</h2><div class="feat-list">'+
        p.feats.map(function(f){
          return '<div class="feat-item"><div class="icon"><i class="'+esc(f.i)+'"></i></div><div><h5>'+esc(f.t)+'</h5><p>'+esc(f.d)+'</p></div></div>';
        }).join('')+'</div>';
    }

    var modulHTML='';
    if(p.modul){
      modulHTML='<h2>'+esc(p.modulTitle||'Modul')+'</h2><ul>'+
        p.modul.map(function(m){return '<li>'+esc(m)+'</li>'}).join('')+'</ul>';
    }

    var todoHTML='';
    if(!p.full){
      todoHTML='<div class="todo-box"><strong>⚠ Proyek ini masih dalam pengembangan.</strong> Informasi detail akan dilengkapi segera.</div>';
    }

    main.innerHTML=mediaHTML+aboutHTML+featsHTML+modulHTML+todoHTML;

    var metaHTML=p.meta.map(function(m){
      return '<div class="row"><span class="label">'+esc(m[0])+'</span><span class="val">'+esc(m[1])+'</span></div>';
    }).join('');

    var linksHTML='';
    if(p.slug==='bank-sampah-digital'){
      linksHTML='<button class="btn btn-outline" disabled style="opacity:.5"><i class="fa-solid fa-lock"></i> Private Repository</button>';
    }else if(p.slug==='geometry-dash-replica'){
      linksHTML='<a href="https://scratch.mit.edu/projects/1135475147/" target="_blank" rel="noopener" class="btn btn-accent"><i class="fa-solid fa-play"></i> Mainkan</a>';
    }else if(p.slug==='portofolio-v1'){
      linksHTML='<a href="https://github.com/ThoriqMuplihFarikhin/tmThedrick.github.io" target="_blank" rel="noopener" class="btn btn-accent"><i class="fa-brands fa-github"></i> Repository</a>';
    }

    side.innerHTML=
      '<div class="card"><h4>Ringkasan</h4>'+metaHTML+'</div>'+
      '<div class="card"><h4>Tautan</h4>'+linksHTML+'</div>';

    var other=PROJ.filter(function(x){return x.slug!==slug}).slice(0,2);
    if(other.length){
      side.innerHTML+='<div class="card"><h4>Proyek lainnya</h4>'+
        other.map(function(o){
          var src=IMG[o.media.key];
          var imgTag=src?'<img src="'+src+'" alt="'+esc(o.title)+'">':'<img src="'+svgURL(o.title)+'" alt="'+esc(o.title)+'">';
          return '<a class="ncard" href="#/proyek/'+esc(o.slug)+'" style="margin-bottom:10px">'+imgTag+'<div><div class="name">'+esc(o.title)+'</div><div class="cat">'+esc(o.tags[0]||'')+'</div></div></a>';
        }).join('')+'</div>';
    }
  };

  function svgURL(title){
    return 'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><rect fill="#111827" width="120" height="120"/><text x="60" y="55" text-anchor="middle" fill="#ffac00" font-size="11" font-family="sans-serif" font-weight="700">'+title.substring(0,12)+'</text><text x="60" y="72" text-anchor="middle" fill="#6b7280" font-size="9" font-family="sans-serif">Proyek</text></svg>');
  }

  /* =============================================
     SKILL BARS ANIMATION
     ============================================= */
  var sbFills=document.querySelectorAll('.sb-fill');
  if(sbFills.length){
    var sbObs=new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){
          sbFills.forEach(function(f){
            var w=f.getAttribute('data-width');
            if(w)f.style.width=w+'%';
          });
          sbObs.disconnect();
        }
      });
    },{threshold:.3});
    var aboutSec=document.getElementById('tentang');
    if(aboutSec)sbObs.observe(aboutSec);
  }

  /* =============================================
     STAT COUNTER
     ============================================= */
  var statNums=document.querySelectorAll('.stat-number[data-count]');
  if(statNums.length){
    var stObs=new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){
          statNums.forEach(function(el){
            var target=parseInt(el.getAttribute('data-count'));
            var current=0;
            var step=target/90;
            var timer=setInterval(function(){
              current+=step;
              if(current>=target){current=target;clearInterval(timer)}
              el.textContent=Math.floor(current);
            },16);
          });
          stObs.disconnect();
        }
      });
    },{threshold:.5});
    var heroSec=document.getElementById('beranda');
    if(heroSec)stObs.observe(heroSec);
  }

  /* =============================================
     CUSTOM CURSOR (skip touch)
     ============================================= */
  if(!window.matchMedia('(pointer: coarse)').matches){
    var cursor=document.getElementById('customCursor');
    var dot=document.getElementById('cursorDot');
    if(cursor&&dot){
      var mx=0,my=0,cx=0,cy=0;
      document.addEventListener('mousemove',function(e){
        mx=e.clientX;my=e.clientY;
        dot.style.left=mx+'px';dot.style.top=my+'px';
      });
      (function animCursor(){
        cx+=(mx-cx)*.12;cy+=(my-cy)*.12;
        cursor.style.left=cx+'px';cursor.style.top=cy+'px';
        requestAnimationFrame(animCursor);
      })();
      document.querySelectorAll('a,button,.gcard,.cert,.pcard').forEach(function(el){
        el.addEventListener('mouseenter',function(){cursor.classList.add('hovering')});
        el.addEventListener('mouseleave',function(){cursor.classList.remove('hovering')});
      });
    }
  }

  /* =============================================
     FOOTER YEAR
     ============================================= */
  var yearEl=document.getElementById('year');
  if(yearEl)yearEl.textContent=new Date().getFullYear();

  /* =============================================
     INITIAL ROUTE
     ============================================= */
  route();

})();
