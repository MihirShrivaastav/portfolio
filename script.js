/* =====================================================
   SCRIPT.JS - how to edit
   0. ROOMS: the "R" list. Each room is one piece of work
      shown as a card and on its own case study page.
      SCENES (0b) are the pictures, also seen through the
      letters of MIHIR on the landing screen (0c).
   1. TOOLS: add or rename tools (icon + sticker color).
   2. SERVICE CARDS: the "S" list.
   3. EMAIL: FORM_URL (section 6) and the address in index.html.
   ===================================================== */
(function(){
  var $=function(i){return document.getElementById(i)};
  var D="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/";

  /* 0. ROOMS
     n: short name   l: one line   cap: caption on the work card
     role / when / stack: the facts row on the room page
     body: paragraphs   pts: bullet points   links: [["Label","https://..."]]
     Each room uses the scene with the same position in SCENES (section 0b). */
  var R=[
    {n:"Fiori monitor",l:"Health checks for 17 SAP systems",
     cap:"A Python monitor that checks 17 SAP Fiori systems and reports which are up or down.",
     role:"Software Engineer / DevOps, Capgemini Engineering (client: Volvo)",when:"Aug 2025 – Present",
     stack:"Python, REST APIs, SAP Fiori, Power Automate, Microsoft Teams, Linux",
     body:["A Python monitoring automation for 17 SAP Fiori systems (launchpads and designer pages), running on a Citrix VM."],
     pts:["HTTP health checks with timeouts, retries and TLS handling flag each system UP or DOWN without false alarms.",
          "Microsoft Teams alerts go out through a Power Automate webhook, as an Adaptive Card listing the systems that are down.",
          "Every run is logged to Excel, with a CSV fallback, which gives an availability history."],
     links:[]},
    {n:"Data pipelines",l:"Services on SAP Data Intelligence",
     cap:"Production Python data services and orchestration pipelines on SAP Data Intelligence.",
     role:"Software Engineer / DevOps, Capgemini Engineering (client: Volvo)",when:"Aug 2025 – Present",
     stack:"Python, REST APIs, SAP Data Intelligence, Linux",
     body:["I build and maintain production Python backend data services and REST API-driven orchestration pipelines on SAP Data Intelligence."],
     pts:["The services are kept highly available for enterprise clients, while cutting manual operational work.",
          "I diagnose pipeline execution failures and tune workflow performance, so issues are caught early and data stays fresh."],
     links:[]},
    {n:"Microservices",l:"Docker, Kubernetes, Jenkins, Terraform",
     cap:"Backend microservices containerised, deployed on Kubernetes and shipped through CI/CD.",
     role:"DevOps Engineer Intern, Capgemini Engineering",when:"Jan 2025 – Jul 2025",
     stack:"Docker, Kubernetes, Jenkins, Terraform, AWS, GitHub Actions, Linux, Shell",
     body:["During my internship I containerised and deployed backend microservices with Docker and Kubernetes (Deployments, Services, ConfigMaps, Secrets)."],
     pts:["End-to-end CI/CD pipelines with Jenkins, plus AWS infrastructure through Terraform, made deployments consistent, repeatable and fully automated.",
          "Routine Linux operations were automated with shell scripting.",
          "Infrastructure lived as version-controlled code on GitHub, worked on through pull requests and Agile workflows with the team."],
     links:[]},
    {n:"CloudCostBot",l:"Cloud cost intelligence dashboard",
     cap:"A personal project that watches AWS spending, flags spikes and sends Slack digests.",
     role:"Personal project",when:"2026",
     stack:"Python, AWS (Cost Explorer, Lambda, EventBridge), Pandas, Plotly, Streamlit, Terraform, GitHub Actions",
     body:["A Python backend service that pulls data from the AWS Cost Explorer APIs and uses Pandas-based anomaly detection to flag spending spikes and find ways to cut costs."],
     pts:["An event-driven AWS Lambda and EventBridge microservice sends automated Slack digest alerts.",
          "Plotly and Streamlit dashboards give real-time cost visibility.",
          "All the cloud infrastructure is set up with Terraform and a GitHub Actions CI/CD pipeline, and runs entirely within the AWS free tier."],
     links:[["Code ↗","https://github.com/MihirShrivaastav/CloudCostBot"],["Live ↗","https://cloud-cost-intelligence-xwekuc44vmyhfixgbegi4a.streamlit.app/"]]},
    {n:"Churn model",l:"Customer churn prediction",
     cap:"Machine-learning models that spot churn patterns in customer records.",
     role:"Personal project",when:"2024",
     stack:"Python, Scikit-learn, Pandas, Matplotlib",
     body:["Logistic Regression and Random Forest models trained on 10,000+ customer records to spot churn patterns and support better retention decisions."],
     pts:["I handled the exploratory analysis, feature engineering and model evaluation with Scikit-learn and Pandas.",
          "The results are visualised so stakeholders can follow them easily."],
     links:[["Code ↗","https://github.com/MihirShrivaastav/Churn-Prediction"]]}
  ];

  /* 0b. SCENES: the pictures seen through the letters, one per room, in the same order.
     Each function returns SVG drawn on a 1000 x 1000 square. To use your own picture
     instead, return '<image href="./assets/your-cover.jpg" width="1000" height="1000" preserveAspectRatio="xMidYMid slice"/>'. */
  var INK="#1c1c1e",PALE="#f6f1ea",seed=11;
  function rnd(){seed=seed*16807%2147483647;return seed/2147483647}
  function bg(c){return '<rect width="1000" height="1000" fill="'+c+'"/>'}
  /* the two soft paper shapes most scenes carry: a circle and a rounded card */
  function paper(cx,cy,rx,ry){return '<circle cx="'+cx+'" cy="'+cy+'" r="125" fill="'+PALE+'" opacity=".85"/>'+
    '<rect x="'+rx+'" y="'+ry+'" width="290" height="190" rx="22" fill="'+PALE+'" opacity=".85"/>'}
  var WORDS=["M","I","H","I","R"];
  var SCENES=[
    function(){ /* status board: mint tiles, two down */
      var s=bg("#5ecba8"),r,c,x,y,down;
      for(r=0;r<5;r++)for(c=0;c<5;c++){x=20+c*200;y=20+r*200;down=(r*5+c===6||r*5+c===17);
        s+='<rect x="'+x+'" y="'+y+'" width="160" height="160" rx="30" fill="'+(down?"#ef9a7d":"#fff")+'" opacity="'+(down?1:.28)+'"/>'+
           '<circle cx="'+(x+40)+'" cy="'+(y+42)+'" r="13" fill="'+INK+'" opacity=".75"/>'+
           '<rect x="'+(x+28)+'" y="'+(y+104)+'" width="'+(down?46:100)+'" height="14" rx="7" fill="'+INK+'" opacity=".4"/>';}
      return s+paper(800,200,70,700);},
    function(){ /* pipelines: lines and nodes */
      var s=bg("#7db4ee"),i,k,y,x;
      for(i=0;i<7;i++){y=80+i*140;x=160+(i*290)%780;
        s+='<path d="M0 '+y+'H1000M'+x+' '+y+'v140" stroke="#fff" stroke-width="16" opacity=".4" fill="none"/>';}
      s+=paper(190,230,640,640);
      for(i=0;i<7;i++)for(k=0;k<4;k++){y=80+i*140;x=(i%2?120:260)+k*280;
        s+='<circle cx="'+x+'" cy="'+y+'" r="30" fill="'+((i+k)%3?"#f0cd6a":PALE)+'" stroke="'+INK+'" stroke-width="7"/>';}
      return s;},
    function(){ /* wall of containers */
      var s=bg("#b3a2ee"),op=[.16,.34,.24,.5,.2],r,c,x,y,j;
      for(r=0;r<8;r++)for(c=0;c<5;c++){x=c*250-(r%2?125:0);y=r*125;
        s+='<rect x="'+(x+7)+'" y="'+(y+7)+'" width="236" height="111" rx="16" fill="#fff" opacity="'+op[(r*2+c)%5]+'"/>';
        for(j=1;j<5;j++)s+='<path d="M'+(x+j*50)+' '+(y+28)+'v69" stroke="'+INK+'" stroke-width="5" stroke-linecap="round" opacity=".22"/>';}
      return s+paper(810,790,60,90);},
    function(){ /* cost bars with two spikes */
      var s=bg("#f0cd6a"),i,h,x,spike;
      for(i=1;i<8;i++)s+='<path d="M0 '+i*125+'H1000" stroke="'+INK+'" stroke-width="3" opacity=".14"/>';
      s+='<circle cx="520" cy="170" r="125" fill="'+PALE+'" opacity=".85"/>';
      for(i=0;i<16;i++){spike=(i===3||i===13);h=spike?880:240+rnd()*400;x=8+i*62.5;
        s+='<rect x="'+x+'" y="'+(1000-h).toFixed(0)+'" width="46" height="'+h.toFixed(0)+'" rx="12" fill="'+INK+'" opacity="'+(spike?1:.3)+'"/>';
        if(spike)s+='<circle cx="'+(x+23)+'" cy="'+(1000-h).toFixed(0)+'" r="34" fill="#ef9a7d" stroke="'+INK+'" stroke-width="8"/>';}
      return s;},
    function(){ /* two groups of dots split by a line */
      var s=bg("#ef9a7d"),i,x,y,a;
      for(i=0;i<110;i++){x=rnd()*1000;y=rnd()*1000;a=(y>1010-x*.95)!==(rnd()<.08);
        s+='<circle cx="'+x.toFixed(0)+'" cy="'+y.toFixed(0)+'" r="20" fill="'+(a?INK:PALE)+'" opacity="'+(a?.8:.9)+'"/>';}
      return s+'<path d="M-20 1010C300 720 620 470 1020 40" fill="none" stroke="'+PALE+'" stroke-width="30"/>';}
  ];

  /* 0c. THE WORD: each letter is a list of outlines, each outline a list of corners
     [x, y, roundness] on a strip 880 tall. The second outline of the R is its hole.
     Letter k is a window onto scene k, so MIHIR shows all five rooms. */
  var LM=[[0,880,60],[0,0,95],[240,0,45],[440,320,30],[640,0,45],[880,0,95],[880,880,60],[660,880,60],[660,380,24],[485,660,36],[395,660,36],[220,380,24],[220,880,60]],
      LI=[[0,880,60],[0,0,60],[220,0,60],[220,880,60]],
      LH=[[0,880,60],[0,0,60],[220,0,60],[220,330,24],[520,330,24],[520,0,60],[740,0,60],[740,880,60],[520,880,60],[520,550,24],[220,550,24],[220,880,60]],
      LR=[[0,880,60],[0,0,95],[700,0,210],[700,530,210],[400,530,24],[700,880,50],[440,880,50],[220,623,16],[220,880,60]],
      LRhole=[[220,220,45],[480,220,45],[480,310,45],[220,310,45]];
  var WORD=[{o:[LM],w:880},{o:[LI],w:220},{o:[LH],w:740},{o:[LI],w:220},{o:[LR,LRhole],w:700}],GAP=70,WH=880;
  /* the spot inside the M that the page flies into (in the M's own coordinates) */
  var TX=110,TY=440;
  function outline(P,dx){
    return P.map(function(p,i){
      var n=P.length,a=P[(i+n-1)%n],b=P[(i+1)%n];
      function len(q){return Math.sqrt((q[0]-p[0])*(q[0]-p[0])+(q[1]-p[1])*(q[1]-p[1]))}
      var r=Math.min(p[2],len(a)/2,len(b)/2);
      function toward(q){var l=len(q);return (dx+p[0]+(q[0]-p[0])*r/l).toFixed(1)+" "+(p[1]+(q[1]-p[1])*r/l).toFixed(1)}
      return (i?"L":"M")+toward(a)+"Q"+(dx+p[0])+" "+p[1]+" "+toward(b);
    }).join("")+"Z";
  }
  var N=R.length,WW=0,word=$("word");
  $("scenes").innerHTML=R.map(function(_,i){return '<symbol id="s'+i+'" viewBox="0 0 1000 1000">'+SCENES[i%SCENES.length]()+'</symbol>'}).join("");
  word.innerHTML=WORD.map(function(L,k){
    var x=WW,d=L.o.map(function(P){return outline(P,x)}).join("");WW+=L.w+GAP;
    return '<clipPath id="c'+k+'"><path d="'+d+'" clip-rule="evenodd"/></clipPath>'+
      '<g clip-path="url(#c'+k+')"><use href="#s'+(k%N)+'" x="'+(x-60)+'" y="-60" width="1000" height="1000"/></g>'+
      '<path class="m-line" d="'+d+'"/>';
  }).join("");
  WW-=GAP;

  /* 0d. THE WAY IN: scrolling zooms the camera into the M, then the landing screen
     fades away and the portfolio underneath is what you are standing in. */
  var gate=$("top"),stage=$("stage"),win=$("win"),
      rmq=matchMedia("(prefers-reduced-motion: reduce)"),rm=rmq.matches,busy=false,
      v0,v1,vh0,cx0,cy0,asp;
  function clamp(v){return Math.max(0,Math.min(1,v))}
  function measure(){
    var w=stage.clientWidth,h=stage.clientHeight,small=w<700,at=small?.34:.4;
    asp=w/h;
    v0=Math.max(WW/(small?.86:.78),asp*WH/.4);vh0=v0/asp;        /* starting view: whole word */
    v1=Math.min(170,700*asp);                                      /* final view: inside the M's left leg */
    cx0=WW/2;cy0=WH/2+(.5-at)*vh0;
    /* tell the CSS where the word ends so the text can sit right under it */
    stage.style.setProperty("--wb",((WH-(cy0-vh0/2))/vh0*h).toFixed(0)+"px");
    render();
  }
  function render(){
    busy=false;
    var span=gate.offsetHeight-stage.offsetHeight,
        p=rm||span<=0?0:clamp(-gate.getBoundingClientRect().top/span),
        t=clamp((p-.03)/.82),s1=v1/v0,s=Math.pow(s1,t),k=(s-s1)/(1-s1),
        vw=v0*s,vh=vw/asp,cx=TX+(cx0-TX)*k,cy=TY+(cy0-TY)*k;
    word.setAttribute("viewBox",(cx-vw/2).toFixed(2)+" "+(cy-vh/2).toFixed(2)+" "+vw.toFixed(2)+" "+vh.toFixed(2));
    win.style.opacity=1-clamp(p*5);
    stage.style.opacity=1-clamp((p-.87)/.13);
    gate.classList.toggle("done",p>.87);
  }
  function mode(){rm=rmq.matches;document.documentElement.classList.toggle("rm",rm);measure()}
  addEventListener("scroll",function(){if(!busy){busy=true;requestAnimationFrame(render)}},{passive:true});
  addEventListener("resize",measure);
  if(rmq.addEventListener)rmq.addEventListener("change",mode);
  mode();

  /* 0e. WORK CARDS inside, one per room */
  $("projects").innerHTML=R.map(function(r,i){
    return '<article class="proj"><svg class="thumb" viewBox="0 250 1000 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><use href="#s'+i+'" width="1000" height="1000"/></svg>'+
      '<div class="pbody"><p class="label">'+WORDS[i%WORDS.length]+' · '+r.when+'</p><h3>'+r.n+'</h3><p class="muted">'+r.cap+'</p>'+
      '<ul class="pills">'+r.stack.split(/, (?![^(]*\))/).slice(0,4).map(function(t){return '<li>'+t+'</li>'}).join("")+'</ul>'+
      '<button class="btn small" type="button" data-room="'+i+'">Open case study <span aria-hidden="true">→</span></button></div></article>';
  }).join("");

  /* room page (the case study) */
  var room=$("room"),cur=0,back=null;
  function fill(i){
    cur=i;var r=R[i],nx=R[(i+1)%N];
    $("rScene").setAttribute("href","#s"+i);
    $("rMeta").textContent="Project "+(i+1)+" of "+N+" · "+r.l;
    $("rTitle").textContent=r.n;
    $("rFacts").innerHTML=[["Role",r.role],["When",r.when],["Stack",r.stack]].map(function(f){return '<div><dt>'+f[0]+'</dt><dd>'+f[1]+'</dd></div>'}).join("");
    $("rBody").innerHTML=r.body.map(function(p){return '<p>'+p+'</p>'}).join("")+'<ul>'+r.pts.map(function(p){return '<li>'+p+'</li>'}).join("")+'</ul>';
    $("rLinks").innerHTML=r.links.map(function(l){return '<a class="btn solid" href="'+l[1]+'" target="_blank" rel="noreferrer">'+l[0]+'</a>'}).join("");
    $("rNext").innerHTML="Next: "+nx.n+' <span aria-hidden="true">→</span>';
  }
  function closeRoom(){
    room.classList.remove("on");
    setTimeout(function(){room.close();if(back)back.focus({preventScroll:true})},rm?0:280);
  }
  $("projects").onclick=function(e){
    var b=e.target.closest("[data-room]");if(!b)return;
    back=b;fill(+b.dataset.room);room.showModal();room.scrollTop=0;
    requestAnimationFrame(function(){requestAnimationFrame(function(){room.classList.add("on")})});
  };
  $("rClose").onclick=closeRoom;
  $("rNext").onclick=function(){fill((cur+1)%N);room.scrollTop=0};
  room.addEventListener("cancel",function(e){e.preventDefault();closeRoom()});

  /* 1. TOOLS: name -> [icon, sticker color]
     The icon can be a Devicon file path, a full https:// link, a local
     path like ./assets/icons/x.svg, or an embedded data: URI. */
  var T={
    Python:["python/python-original.svg","#ffe873"],
    Docker:["docker/docker-original.svg","#9fd4ff"],
    Kubernetes:["kubernetes/kubernetes-plain.svg","#b8c4ff"],
    Terraform:["terraform/terraform-original.svg","#d3b8ff"],
    AWS:["./assets/aws.svg","#ffc58a"],
    Jenkins:["jenkins/jenkins-original.svg","#ffb3b3"],
    Git:["git/git-original.svg","#ffcfa8"],
    Linux:["linux/linux-original.svg","#fff0a0"]
  };

  /* 2. SERVICE CARDS: ["Title", "Description", ["Tool", "Tool"]] */
  var S=[
    ["Python automation","Scripts and backend code that remove manual work and move data reliably.",["Python","Git"]],
    ["CI/CD pipelines","Automated build, test and release flows so changes ship safely.",["Jenkins","Git"]],
    ["Infrastructure as code","Repeatable cloud environments defined in code and kept in version control.",["Terraform","AWS"]],
    ["Containers & orchestration","Packaged apps running on Kubernetes, on Linux hosts.",["Docker","Kubernetes","Linux"]]
  ];
  $("svc").innerHTML=S.map(function(s){
    return '<article><h3>'+s[0]+'</h3><p>'+s[1]+'</p><ul class="pills">'+
      s[2].map(function(t){return '<li>'+t+'</li>'}).join("")+'</ul></article>';
  }).join("");

  /* 3. PLAYGROUND: draggable stickers */
  var pg=$("pg"),stk=[],Z=10;
  Object.keys(T).forEach(function(n){
    var e=document.createElement("div");e.className="stk";e.style.background=T[n][1];
    e.innerHTML='<img src="'+(/^(data:|https?:|\.)/.test(T[n][0])?T[n][0]:D+T[n][0])+'" alt=""><span>'+n+'</span>';
    pg.appendChild(e);stk.push(e);makeDraggable(e);
  });
  function rot(){return "rotate("+(Math.random()*14-7)+"deg)"}
  /* neat grid with a little wobble (runs on load and on resize) */
  function layout(){
    var W=pg.clientWidth,w=118,h=112,cols=Math.max(2,Math.floor(W/(w+16))),gap=(W-cols*w)/(cols+1),rows=Math.ceil(stk.length/cols);
    pg.style.height=(rows*(h+18)+34)+"px";
    stk.forEach(function(e,i){
      e.style.left=(gap+(i%cols)*(w+gap)+Math.random()*12-6)+"px";
      e.style.top=(18+Math.floor(i/cols)*(h+18)+Math.random()*8-4)+"px";
      e.style.transform=rot();
    });
  }
  /* shuffle button throws them anywhere inside the box */
  $("shuffle").onclick=function(){
    stk.forEach(function(e){
      e.style.left=Math.random()*(pg.clientWidth-e.offsetWidth)+"px";
      e.style.top=Math.random()*(pg.clientHeight-e.offsetHeight)+"px";
      e.style.transform=rot();
    });
  };
  function makeDraggable(e){
    var sx,sy,ox,oy;
    e.addEventListener("pointerdown",function(ev){
      e.setPointerCapture(ev.pointerId);sx=ev.clientX;sy=ev.clientY;ox=e.offsetLeft;oy=e.offsetTop;
      e.classList.add("grab");e.style.zIndex=++Z;
    });
    e.addEventListener("pointermove",function(ev){
      if(!e.hasPointerCapture(ev.pointerId))return;
      e.style.left=Math.max(0,Math.min(pg.clientWidth-e.offsetWidth,ox+ev.clientX-sx))+"px";
      e.style.top=Math.max(0,Math.min(pg.clientHeight-e.offsetHeight,oy+ev.clientY-sy))+"px";
    });
    e.addEventListener("pointerup",function(){e.classList.remove("grab")});
  }
  layout();
  var lw=pg.clientWidth;
  addEventListener("resize",function(){if(pg.clientWidth!==lw){lw=pg.clientWidth;layout()}});

  /* 4. TOAST + COPY EMAIL */
  var toast=$("toast"),tt;
  function say(m){toast.textContent=m;toast.classList.add("show");clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove("show")},2400)}
  $("copy").onclick=function(){
    (navigator.clipboard?navigator.clipboard.writeText($("mail").textContent):Promise.reject()).then(function(){say("Email copied")},function(){say("Copy failed. Select the address manually.")});
  };

  /* 5. MESSAGE POPUP: any element with data-open opens it */
  var dlg=$("dlg");
  [].forEach.call(document.querySelectorAll("[data-open]"),function(a){a.onclick=function(e){e.preventDefault();dlg.showModal()}});
  $("close").onclick=function(){dlg.close()};
  dlg.onclick=function(e){if(e.target===dlg)dlg.close()};

  /* 6. CONTACT FORM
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