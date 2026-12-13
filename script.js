/* =====================================================
   SCRIPT.JS - how to edit
   1. PROJECTS: the "R" list, shown inside the H.
   2. SCENES: the picture seen through each letter.
   3. LETTERS: the shapes of M, I, H, I, R.
   4. THE DIVE: the scroll-driven camera (timings on top).
   5. STORY RAIL: the stops on the right edge.
   6. WHAT I DO: the "S" list, shown inside the M.
   7. AWAY FROM THE KEYBOARD: the "AFK" picture stacks.
   8. EMAIL: FORM_URL, and the address in index.html.
   Experience, certifications, the hobby lines and contact
   are plain HTML in index.html.
   ===================================================== */
(function(){
  var $=function(i){return document.getElementById(i)};

  /* 1. PROJECTS
     n: name   at: where   when: dates   cap: one-sentence summary
     pts: up to three short points   stack: tools   links: [["Label","https://..."]] */
  var R=[
    {n:"Fiori monitor",at:"Capgemini · client Volvo",when:"2025 – now",
     cap:"A Python monitor that checks 17 SAP Fiori systems and reports which are up or down.",
     pts:["HTTP health checks with timeouts, retries and TLS handling, so there are no false alarms.",
          "Microsoft Teams alerts through a Power Automate webhook, listing the systems that are down.",
          "Every run is logged to Excel with a CSV fallback, building an availability history."],
     stack:["Python","REST APIs","SAP Fiori","Power Automate","Linux"],links:[]},
    {n:"Data pipelines on SAP DI",at:"Capgemini · client Volvo",when:"2025 – now",
     cap:"Production Python data services and orchestration pipelines on SAP Data Intelligence.",
     pts:["REST API-driven pipelines kept highly available, with less manual operational work.",
          "I diagnose execution failures and tune workflow performance, so downstream data stays fresh."],
     stack:["Python","REST APIs","SAP Data Intelligence","Linux"],links:[]},
    {n:"CloudCostBot",at:"Personal project",when:"2026",
     cap:"A cloud cost dashboard that watches AWS spending, flags spikes and sends Slack digests.",
     pts:["Pulls spend from the AWS Cost Explorer API and finds anomalies with Pandas.",
          "An event-driven Lambda and EventBridge service posts the Slack digest.",
          "Terraform and GitHub Actions set it all up, entirely within the AWS free tier."],
     stack:["Python","AWS Lambda","Pandas","Streamlit","Terraform"],
     links:[["Code ↗","https://github.com/MihirShrivaastav/CloudCostBot"],["Live ↗","https://cloud-cost-intelligence-xwekuc44vmyhfixgbegi4a.streamlit.app/"]]},
    {n:"Shadow-Jumper",at:"Personal project · game",when:"2026",
     cap:"A calm puzzle game: a small creature can only walk in shadow, and you turn the sun to make its path.",
     pts:["Four worlds and 46 levels, each world built around one new idea.",
          "All art is vector shapes drawn in code and all sound is synthesised, so there are no asset files.",
          "A solver checks every level, and a headless-browser playtest plays them all before a release."],
     stack:["TypeScript","Phaser 3","Vite","WebAudio","Android"],links:[]},
    {n:"Churn model",at:"Personal project",when:"2024",
     cap:"Machine-learning models that find what drives customer churn.",
     pts:["Logistic Regression and Random Forest models trained on 10,000+ customer records.",
          "Exploratory analysis, feature engineering and evaluation with Scikit-learn and Pandas.",
          "Results visualised so stakeholders can follow them."],
     stack:["Python","Scikit-learn","Pandas","Matplotlib"],
     links:[["Code ↗","https://github.com/MihirShrivaastav/Churn-Prediction"]]}
  ];

  /* 2. SCENES: one per letter, in order. Each function returns SVG drawn on a 1000 x 1000
     square, in shades of wine. To use your own picture instead, return
     '<image href="./assets/your-cover.jpg" width="1000" height="1000" preserveAspectRatio="xMidYMid slice"/>'. */
  var INK="#0b090a",PALE="#f3e6df",BLUSH="#e8b9b0",seed=11;
  function rnd(){seed=seed*16807%2147483647;return seed/2147483647}
  function bg(c){return '<rect width="1000" height="1000" fill="'+c+'"/>'}
  var SCENES=[
    function(){ /* M, what I do: pipelines */
      var s=bg("#4d1024"),i,k,y,x;
      for(i=0;i<7;i++){y=80+i*140;x=160+(i*290)%780;
        s+='<path d="M0 '+y+'H1000M'+x+' '+y+'v140" stroke="'+BLUSH+'" stroke-width="14" opacity=".22" fill="none"/>';}
      for(i=0;i<7;i++)for(k=0;k<4;k++){y=80+i*140;x=(i%2?120:260)+k*280;
        s+='<circle cx="'+x+'" cy="'+y+'" r="30" fill="'+((i+k)%3?"#c4526b":BLUSH)+'" stroke="'+INK+'" stroke-width="7"/>';}
      return s;},
    function(){ /* I, experience: a wall built row by row */
      var s=bg("#a63d55"),op=[.08,.2,.13,.3,.1],r,c,x,y,j;
      for(r=0;r<8;r++)for(c=0;c<5;c++){x=c*250-(r%2?125:0);y=r*125;
        s+='<rect x="'+(x+7)+'" y="'+(y+7)+'" width="236" height="111" rx="16" fill="#fff" opacity="'+op[(r*2+c)%5]+'"/>';
        for(j=1;j<5;j++)s+='<path d="M'+(x+j*50)+' '+(y+28)+'v69" stroke="'+INK+'" stroke-width="5" stroke-linecap="round" opacity=".2"/>';}
      return s;},
    function(){ /* H, projects: a board of tiles, three lit */
      var s=bg("#7a1c36"),r,c,x,y,lit;
      for(r=0;r<5;r++)for(c=0;c<5;c++){x=20+c*200;y=20+r*200;lit=(r*5+c===6||r*5+c===17||r*5+c===14);
        s+='<rect x="'+x+'" y="'+y+'" width="160" height="160" rx="30" fill="'+(lit?BLUSH:"#fff")+'" opacity="'+(lit?.95:.09)+'"/>'+
           '<circle cx="'+(x+40)+'" cy="'+(y+42)+'" r="13" fill="'+INK+'" opacity=".6"/>'+
           '<rect x="'+(x+28)+'" y="'+(y+104)+'" width="'+(lit?46:100)+'" height="14" rx="7" fill="'+INK+'" opacity=".35"/>';}
      return s;},
    function(){ /* I, away from the keyboard: a low sun over hills */
      var s=bg("#2c0a15"),i;
      s+='<circle cx="170" cy="230" r="150" fill="'+BLUSH+'" opacity=".14"/><circle cx="170" cy="230" r="86" fill="'+BLUSH+'"/>'+
         '<path d="M0 1000V620L170 420 340 690 520 520 760 780 1000 600V1000Z" fill="#7a1c36" opacity=".75"/>'+
         '<path d="M0 1000V820L210 640 420 860 640 720 1000 900V1000Z" fill="#a63d55" opacity=".5"/>';
      for(i=0;i<14;i++)s+='<circle cx="'+(40+rnd()*920).toFixed(0)+'" cy="'+(40+rnd()*520).toFixed(0)+'" r="6" fill="'+PALE+'" opacity=".7"/>';
      return s;},
    function(){ /* R, contact: a ping going out */
      var s=bg("#8f2443"),r;
      for(r=90;r<1000;r+=105)s+='<circle cx="430" cy="330" r="'+r+'" fill="none" stroke="'+BLUSH+'" stroke-width="13" opacity="'+(.5-r/2400).toFixed(2)+'"/>';
      return s+'<circle cx="430" cy="330" r="40" fill="'+PALE+'"/>';}
  ];

  /* 3. LETTERS: each letter is a list of outlines, each outline a list of corners
     [x, y, roundness] on a strip 880 tall. The second outline of the R is its hole.
     Every letter starts with a 220-wide upright on its left: that is where the camera lands. */
  var LM=[[0,880,60],[0,0,95],[240,0,45],[440,320,30],[640,0,45],[880,0,95],[880,880,60],[660,880,60],[660,380,24],[485,660,36],[395,660,36],[220,380,24],[220,880,60]],
      LI=[[0,880,60],[0,0,60],[220,0,60],[220,880,60]],
      LH=[[0,880,60],[0,0,60],[220,0,60],[220,330,24],[520,330,24],[520,0,60],[740,0,60],[740,880,60],[520,880,60],[520,550,24],[220,550,24],[220,880,60]],
      LR=[[0,880,60],[0,0,95],[700,0,210],[700,530,210],[400,530,24],[700,880,50],[440,880,50],[220,623,16],[220,880,60]],
      LRhole=[[220,220,45],[480,220,45],[480,310,45],[220,310,45]];
  var WORD=[{c:"M",o:[LM],w:880},{c:"I",o:[LI],w:220},{c:"H",o:[LH],w:740},{c:"I",o:[LI],w:220},{c:"R",o:[LR,LRhole],w:700}],
      GAP=70,WH=880,TX=110,TY=440;   /* TX, TY: the landing spot inside each letter's left upright */
  function outline(P,dx){
    return P.map(function(p,i){
      var n=P.length,a=P[(i+n-1)%n],b=P[(i+1)%n];
      function len(q){return Math.sqrt((q[0]-p[0])*(q[0]-p[0])+(q[1]-p[1])*(q[1]-p[1]))}
      var r=Math.min(p[2],len(a)/2,len(b)/2);
      function toward(q){var l=len(q);return (dx+p[0]+(q[0]-p[0])*r/l).toFixed(1)+" "+(p[1]+(q[1]-p[1])*r/l).toFixed(1)}
      return (i?"L":"M")+toward(a)+"Q"+(dx+p[0])+" "+p[1]+" "+toward(b);
    }).join("")+"Z";
  }
  var N=WORD.length,WW=0,LX=[],word=$("word");
  $("scenes").innerHTML=SCENES.map(function(f,i){return '<symbol id="s'+i+'" viewBox="0 0 1000 1000">'+f()+'</symbol>'}).join("");
  word.innerHTML=WORD.map(function(L,k){
    var x=WW,d=L.o.map(function(P){return outline(P,x)}).join("");LX.push(x);WW+=L.w+GAP;
    return '<clipPath id="c'+k+'"><path d="'+d+'" clip-rule="evenodd"/></clipPath>'+
      '<g clip-path="url(#c'+k+')"><use href="#s'+(k%SCENES.length)+'" x="'+(x-60)+'" y="-60" width="1000" height="1000"/></g>'+
      '<path class="m-line" d="'+d+'"/>';
  }).join("");
  WW-=GAP;
  var panels=[].slice.call($("panels").children);

  /* 4. THE DIVE: scroll position drives a camera (the SVG's viewBox).
     Lengths are in screens of scrolling: REST on the landing, then for every letter
     TRAVEL to fly in and STAY[k] with its chapter open. The H (PJ, the projects
     chapter) stays longest because scrolling there also steps through the projects. */
  var REST=.15,TRAVEL=.9,STAY=[1,1.1,2.6,1.1,.8],PJ=2,A=[],TOTAL=REST;
  STAY.forEach(function(s){A.push(TOTAL);TOTAL+=TRAVEL+s});     /* A[k]: where the flight to letter k starts */
  var gate=$("top"),stage=$("stage"),win=$("win"),
      rmq=matchMedia("(prefers-reduced-motion: reduce)"),rm=rmq.matches,
      v0,v1,cx0,cy0,asp,SH=1,pos=0,want=0,running=false;
  function clamp(v){return Math.max(0,Math.min(1,v))}
  function smooth(t){return t*t*(3-2*t)}
  function measure(){
    var b=word.getBoundingClientRect(),w=b.width||innerWidth,h=b.height||innerHeight,small=w<700,at=small?.3:.36,vh0;
    SH=h;asp=w/h;
    v0=Math.max(WW/(small?.86:.74),asp*WH/.36);vh0=v0/asp;   /* starting view: the whole word */
    v1=Math.min(170,700*asp);                                  /* close view: inside a letter's upright */
    cx0=WW/2;cy0=WH/2+(.5-at)*vh0;
    /* tell the CSS where the word ends so the text can sit right under it */
    stage.style.setProperty("--wb",((WH-(cy0-vh0/2))/vh0*h).toFixed(0)+"px");
    read();pos=want;draw();
  }
  function letterAt(u){var k=0;while(k<N-1&&u>=A[k+1])k++;return k}
  /* where the camera is after u screens of scrolling */
  function camera(u){
    if(u<=REST)return {x:cx0,y:cy0,v:v0};
    var k=letterAt(u),s=clamp((u-A[k])/TRAVEL),bx=LX[k]+TX,ax,vm,f,g,s1;
    if(k===0){                                  /* first dive: straight in from the wide view */
      s1=v1/v0;f=Math.pow(s1,s);g=(f-s1)/(1-s1);
      return {x:bx+(cx0-bx)*g,y:TY+(cy0-TY)*g,v:v0*f};
    }
    ax=LX[k-1]+TX;vm=Math.max((bx-ax)*1.7,v1*4);  /* later dives: pull back, slide across, drop in */
    return {x:ax+(bx-ax)*smooth(clamp((s-.18)/.64)),y:TY,v:v1*Math.pow(vm/v1,Math.sin(Math.PI*s))};
  }
  function read(){want=rm?0:Math.max(0,Math.min(TOTAL,-gate.getBoundingClientRect().top/SH))}
  function draw(){
    var u=pos,c=camera(u),vh=c.v/asp;
    word.setAttribute("viewBox",(c.x-c.v/2).toFixed(2)+" "+(c.y-vh/2).toFixed(2)+" "+c.v.toFixed(2)+" "+vh.toFixed(2));
    win.style.opacity=1-clamp((u-.03)/.3);
    win.style.pointerEvents=u>.2?"none":"";
    panels.forEach(function(p,k){
      var arrive=A[k]+TRAVEL,leave=arrive+STAY[k],
          a=rm?1:clamp((u-(arrive-.22))/.22)*(k===N-1?1:1-clamp((u-leave)/.14));
      p.style.opacity=a;p.style.visibility=a>0?"visible":"hidden";p.style.pointerEvents=a>.6?"auto":"none";
      p.style.transform=rm?"none":"translateY("+((1-a)*28).toFixed(1)+"px) scale("+(.95+.05*a).toFixed(3)+")";
    });
    /* inside the H, scrolling steps through the projects */
    if(!rm)show(Math.min(R.length-1,Math.floor(clamp((u-A[PJ]-TRAVEL)/STAY[PJ])*R.length)));
    mark();
  }
  /* the camera glides after the scroll position instead of snapping to it */
  function tick(){
    var d=want-pos;
    if(Math.abs(d)<.0008){pos=want;running=false}else{pos+=d*.14;requestAnimationFrame(tick)}
    draw();
  }
  function kick(){read();if(!running){running=true;requestAnimationFrame(tick)}}
  function mode(){
    rm=rmq.matches;document.documentElement.classList.toggle("rm",rm);
    gate.style.height=rm?"":((1+TOTAL)*100)+"svh";
    measure();
  }
  addEventListener("scroll",kick,{passive:true});
  addEventListener("resize",measure);
  if(rmq.addEventListener)rmq.addEventListener("change",mode);

  /* project tabs and the detail pane */
  var tabs=$("tabs"),detail=$("detail"),shown=-1,swap;
  tabs.innerHTML=R.map(function(r,i){return '<li><button type="button" data-i="'+i+'" aria-current="false"><i>'+(i+1)+'</i>'+r.n+'</button></li>'}).join("");
  var tabBtns=[].slice.call(tabs.querySelectorAll("button"));
  function fillDetail(i){
    var r=R[i];
    detail.innerHTML='<p class="meta">'+r.at+' · '+r.when+'</p><h3>'+r.n+'</h3><p class="cap">'+r.cap+'</p>'+
      '<ul class="pts">'+r.pts.map(function(p){return '<li>'+p+'</li>'}).join("")+'</ul>'+
      '<ul class="pills">'+r.stack.map(function(t){return '<li>'+t+'</li>'}).join("")+'</ul>'+
      (r.links.length?'<div class="cta">'+r.links.map(function(l){return '<a class="btn small" href="'+l[1]+'" target="_blank" rel="noreferrer">'+l[0]+'</a>'}).join("")+'</div>':'');
    detail.classList.remove("out");
  }
  function show(i){
    if(i===shown)return;
    var first=shown<0;shown=i;
    tabBtns.forEach(function(b,j){b.setAttribute("aria-current",j===i)});
    clearTimeout(swap);
    if(first||rm){fillDetail(i);return}
    detail.classList.add("out");swap=setTimeout(function(){fillDetail(shown)},170);
  }
  tabs.onclick=function(e){
    var b=e.target.closest("button");if(!b)return;
    if(rm)show(+b.dataset.i);else goU(A[PJ]+TRAVEL+(+b.dataset.i+.5)*STAY[PJ]/R.length);
  };
  show(0);

  /* 5. STORY RAIL: a stop for the landing and for each letter */
  var stops=[];
  function goU(u){scrollTo({top:gate.getBoundingClientRect().top+scrollY+u*SH,behavior:rm?"auto":"smooth"})}
  function goChapter(k){if(rm)panels[k].scrollIntoView();else goU(A[k]+TRAVEL+.12)}
  function stop(label,title,go){
    var b=document.createElement("button");b.type="button";b.textContent=label;b.title=title;b.setAttribute("aria-label",title);
    b.onclick=go;$("rail").appendChild(b);stops.push(b);
  }
  stop("~","Start",function(){goU(0)});
  WORD.forEach(function(L,k){stop(L.c,panels[k].querySelector("h2").textContent,function(){goChapter(k)})});
  [].forEach.call(document.querySelectorAll("[data-go]"),function(a){a.onclick=function(e){e.preventDefault();goChapter(+a.dataset.go)}});
  $("back").onclick=function(){goU(0)};
  function mark(){
    var i=0,j,half=innerHeight*.5;
    if(rm){for(j=0;j<N;j++)if(panels[j].getBoundingClientRect().top<half)i=j+1}
    else if(pos>=A[0]+TRAVEL*.5){i=1;for(j=1;j<N;j++)if(pos>=A[j]+TRAVEL*.5)i=j+1}
    stops.forEach(function(b,n){b.className=n===i?"on":n<i?"past":""});
  }

  /* 6. WHAT I DO: ["Title", "Description", ["Tool", "Tool"]] */
  var S=[
    ["Python backends","Services and REST APIs that move data reliably and take manual work away.",["Python","FastAPI","Flask","SQL"]],
    ["CI/CD pipelines","Automated build, test and release flows, so changes ship safely.",["Jenkins","GitHub Actions","Git"]],
    ["Infrastructure as code","Repeatable cloud environments, defined in code and kept in version control.",["Terraform","AWS"]],
    ["Containers & orchestration","Packaged apps running on Kubernetes, on Linux hosts.",["Docker","Kubernetes","Helm","Linux"]],
    ["Monitoring & alerting","Health checks, dashboards and alerts that catch problems early.",["Prometheus","Grafana","CloudWatch"]]
  ];
  $("svc").innerHTML=S.map(function(s){
    return '<li><div><h3>'+s[0]+'</h3><p>'+s[1]+'</p></div><ul class="pills">'+s[2].map(function(t){return '<li>'+t+'</li>'}).join("")+'</ul></li>';
  }).join("");

  /* 7. AWAY FROM THE KEYBOARD: stacks of pictures from assets/AFK.
     ["Stack title", "word used in the alt text", ["file", "file", ...]]  First file is on top.
     Hovering a stack fans it out; a click, the arrows or the arrow keys go through it. */
  var AFK=[
    ["Sketches","Sketch",["s.jpg","s1.jpg","s2.jpg","s3.jpg","s4.jpeg"]],
    ["Photography & travel","Photo",["p1.jpeg","p2.jpeg","p3.jpeg","p4.jpeg","p5.jpeg","p6.jpeg","p7.jpeg","p8.jpeg"]]
  ];
  $("stacks").innerHTML=AFK.map(function(a){
    return '<figure class="stack"><div class="pile" tabindex="0" role="group" aria-label="'+a[0]+': '+a[2].length+' pictures. Click or use the arrow keys to go through them.">'+
      a[2].map(function(f,i){return '<img src="./assets/AFK/'+f+'" alt="'+a[1]+' '+(i+1)+' of '+a[2].length+'" draggable="false" />'}).join("")+
      '<button class="nav prev" type="button" aria-label="Previous picture">←</button><button class="nav next" type="button" aria-label="Next picture">→</button></div>'+
      '<figcaption><b>'+a[0]+'</b><span></span></figcaption></figure>';
  }).join("");
  [].forEach.call(document.querySelectorAll(".stack"),function(st){
    var pile=st.querySelector(".pile"),cards=[].slice.call(pile.querySelectorAll("img")),n=cards.length,
        count=st.querySelector("figcaption span"),top=0,lock=false;
    /* depth 0 is the top card; each card keeps its own slight tilt */
    function lay(){
      cards.forEach(function(c,i){
        var d=(i-top+n)%n;
        c.style.setProperty("--d",d);c.style.setProperty("--tilt",((i*37)%9-4)+"deg");
        c.style.zIndex=n-d;c.classList.toggle("deep",d>3);c.classList.remove("fly");
      });
      count.textContent=(top+1)+" / "+n;
    }
    function go(dir){
      if(lock)return;
      if(dir>0){                       /* the top card flies off, then slips underneath */
        lock=true;cards[top].classList.add("fly");
        setTimeout(function(){top=(top+1)%n;lay();lock=false},rm?0:260);
      }else{                           /* the bottom card comes back on top */
        top=(top-1+n)%n;lay();
      }
    }
    pile.onclick=function(e){go(e.target.classList.contains("prev")?-1:1)};
    pile.onkeydown=function(e){
      if(e.key==="ArrowRight"){e.preventDefault();go(1)}
      else if(e.key==="ArrowLeft"){e.preventDefault();go(-1)}
      else if((e.key==="Enter"||e.key===" ")&&e.target===pile){e.preventDefault();go(1)}
    };
    lay();
  });

  mode();

  /* TOAST + COPY EMAIL */
  var toast=$("toast"),tt;
  function say(m){toast.textContent=m;toast.classList.add("show");clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove("show")},2400)}
  $("copy").onclick=function(){
    (navigator.clipboard?navigator.clipboard.writeText($("mail").textContent):Promise.reject()).then(function(){say("Email copied")},function(){say("Copy failed. Select the address manually.")});
  };

  /* MESSAGE POPUP: any element with data-open opens it */
  var dlg=$("dlg");
  [].forEach.call(document.querySelectorAll("[data-open]"),function(a){a.onclick=function(e){e.preventDefault();dlg.showModal()}});
  $("close").onclick=function(){dlg.close()};
  dlg.onclick=function(e){if(e.target===dlg)dlg.close()};

  /* 8. CONTACT FORM
     Emails each message to you through FormSubmit (free, no backend).
     To change where mail goes, edit FORM_URL. FIRST TIME ONLY: FormSubmit
     emails you an "Activate form" link after the first test message. */
  var FORM_URL="https://formsubmit.co/ajax/mihir.srivastava001@gmail.com";
  $("form").onsubmit=function(e){
    e.preventDefault();
    var f=e.target,b=f.querySelector("button[type=submit]"),old=b.textContent;
    b.disabled=true;b.textContent="Sending...";
    fetch(FORM_URL,{
      method:"POST",
      headers:{"Content-Type":"application/json","Accept":"application/json"},
      body:JSON.stringify({
        name:f.name.value,email:f.email.value,subject:f.subject.value,message:f.msg.value,
        _subject:"Portfolio message: "+(f.subject.value||f.name.value),
        _replyto:f.email.value,_template:"table",_captcha:"false",_honey:f._honey.value
      })
    }).then(function(r){return r.json().then(function(d){if(!r.ok||d.success==="false")throw 0})})
    .then(function(){f.reset();dlg.close();say("Message sent. Thank you!")})
    .catch(function(){
      say("Could not send. Opening your email app instead");
      location.href="mailto:mihir.srivastava001@gmail.com?subject="+encodeURIComponent(f.subject.value||"Portfolio message")+"&body="+encodeURIComponent(f.msg.value+"\n\nFrom: "+f.name.value+" <"+f.email.value+">");
    })
    .then(function(){b.disabled=false;b.textContent=old});
  };

  $("year").textContent=new Date().getFullYear();
})();
