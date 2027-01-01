(function(){
  var SLIDES=[
    'images/Picture(1).jpeg',
    'images/Picture(10).jpeg',
    'images/Picture(12).jpeg',
    'images/Picture(15).jpeg',
    'images/PICTUre(9).jpeg',
    'images/Picture(5).jpeg',
    'images/Picture(7).jpeg',
    'images/Picture(2).jpeg'
  ];
  
  var SECONDS_PER_SLIDE=3;   

  var gift=document.getElementById('gift'), hint=document.getElementById('hint'),
      dots=document.querySelectorAll('.dots i'), site=document.getElementById('site'),
      strip=document.getElementById('strip'), track=document.getElementById('track'),
      cv=document.getElementById('fx'), ctx=cv.getContext('2d'),
      song=document.getElementById('song'), pp=document.getElementById('pp'), vol=document.getElementById('vol'),
      reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var clicks=0, busy=false, parts=[], raf=null, musicStarted=false;
  var scales=[1,1.4,1.85,2.3];
  var msgs=[
    'Tap to open the box',
    'Bigger! Keep going',
    'One more tap…'
    ];
  var colors=[
    '#e0201b',
    '#5aa7e0',
    '#ffd166',
    '#7bd389',
    '#c58af9',
    '#ff9ecd',
    '#ffffff'
  ];

  /*music*/
  song.volume=parseFloat(vol.value);
  function ui(){var on=!song.paused;pp.innerHTML=on?'&#10074;&#10074;':'&#9654;';pp.setAttribute('aria-pressed',on);pp.setAttribute('aria-label',on?'Pause music':'Play music')}
  song.addEventListener('play',ui);song.addEventListener('pause',ui);
  pp.addEventListener('click',function(){musicStarted=true;if(song.paused){song.play().catch(function(){})}else{song.pause()}});
  vol.addEventListener('input',function(){song.volume=parseFloat(vol.value)});

  /*slideshow*/
  function frame(src){var d=document.createElement('div');d.className='frame';d.style.backgroundImage='url("'+src+'")';return d}
  function buildStrip(){
    var w=strip.clientWidth; if(!w||!SLIDES.length) return;
    track.innerHTML='';
    var probe=frame(SLIDES[0]); track.appendChild(probe);
    var unit=probe.offsetWidth+parseFloat(getComputedStyle(probe).marginRight);
    track.innerHTML='';
    var reps=Math.max(1,Math.ceil(w/(SLIDES.length*unit))), list=[];
    for(var r=0;r<reps;r++) list=list.concat(SLIDES);
    list.concat(list).forEach(function(s){track.appendChild(frame(s))});
    track.style.setProperty('--dur',(list.length*SECONDS_PER_SLIDE)+'s');
  }
  var rt; addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(buildStrip,200)});

  /*confetti explosion*/
  function size(){var d=devicePixelRatio||1;cv.width=innerWidth*d;cv.height=innerHeight*d;ctx.setTransform(d,0,0,d,0,0)}
  size(); addEventListener('resize',size);
  function burst(x,y,n,power){
    for(var i=0;i<n;i++){
      var a=Math.random()*Math.PI*2, v=(Math.random()*.6+.4)*power;
      parts.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-power*.35,w:6+Math.random()*7,h:4+Math.random()*6,
        r:Math.random()*6.28,vr:(Math.random()-.5)*.4,c:colors[(Math.random()*colors.length)|0],life:1,round:Math.random()<.25});
    }
    if(!raf) raf=requestAnimationFrame(tick);
  }
  function tick(){
    ctx.clearRect(0,0,innerWidth,innerHeight);
    parts=parts.filter(function(p){return p.life>0&&p.y<innerHeight+40});
    parts.forEach(function(p){
      p.vy+=.28;p.vx*=.992;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;p.life-=.0045;
      ctx.save();ctx.globalAlpha=Math.min(1,p.life*2);ctx.translate(p.x,p.y);ctx.rotate(p.r);ctx.fillStyle=p.c;
      if(p.round){ctx.beginPath();ctx.arc(0,0,p.w/2,0,6.28);ctx.fill()}else ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h);
      ctx.restore();
    });
    raf=parts.length?requestAnimationFrame(tick):null;
    if(!raf) ctx.clearRect(0,0,innerWidth,innerHeight);
  }
  function center(){var r=document.getElementById('giftimg').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]}

  /*gift clicks*/
  gift.addEventListener('click',function(){
    if(busy) return;
    clicks++;
    if(!musicStarted){musicStarted=true;song.play().catch(function(){})}  /*first tap = allowed to play audio*/
    dots.forEach(function(d,i){d.classList.toggle('on',i<clicks)});
    gift.style.setProperty('--s',scales[clicks]);
    gift.classList.remove('shake');void gift.offsetWidth;gift.classList.add('shake');
    if(clicks<3){hint.textContent=msgs[clicks];var c=center();burst(c[0],c[1],18,6);return}
    busy=true;hint.style.opacity=0;gift.classList.remove('shake');gift.classList.add('pop');
    var c2=center();
    if(!reduce){
      burst(c2[0],c2[1],160,15);
      setTimeout(function(){burst(c2[0],c2[1],120,11)},180);
      setTimeout(function(){burst(innerWidth*.15,innerHeight,70,16);burst(innerWidth*.85,innerHeight,70,16)},420);
    }
    setTimeout(function(){
      site.classList.add('show');buildStrip();document.body.classList.remove('locked');
      site.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});
    },1400);
  });

  document.getElementById('again').addEventListener('click',function(){
    document.getElementById('gate').scrollIntoView({behavior:reduce?'auto':'smooth'});
    setTimeout(function(){
      site.classList.remove('show');document.body.classList.add('locked');
      clicks=0;busy=false;gift.classList.remove('pop','shake');gift.style.setProperty('--s',1);
      dots.forEach(function(d){d.classList.remove('on')});hint.textContent=msgs[0];hint.style.opacity=1;
      window.scrollTo(0,0);
    },reduce?0:800);
  });
})();
