// Orbit uses a local nearest-neighbour classifier. Examples describe visitor
// questions. Answers and destinations are limited to published portfolio facts.
(() => {
  const chat = document.querySelector('#chat');
  const input = chat.querySelector('input');
  const send = chat.querySelector('[type=submit]');
  const clear = chat.querySelector('#clear-chat');
  const thread = chat.querySelector('.thread');
  const prompts = chat.querySelector('.prompts');
  const greeting = thread.firstElementChild;
  const project = name => document.querySelector('.project[href$="/' + name + '"]').href;
  const contact = selector => document.querySelector('#contact a[href*="' + selector + '"]').href;
  const topics = {
    about: {
      examples: 'who is tejas|about tejas|introduce yourself|tell me about him|summary|summarize|short bio|biography|overview|background|education|year|student|college|degree|university|full name|where does he study|ece|kaun hai|padhai|tgpcet',
      text: 'Tejas Rajesh Bargat is a second-year B.Tech student at TGPCET in Maharashtra, India. He studies Electronics and Communication Engineering with a minor in Computer Science.',
      links: [['About Tejas','#about']], next: ['skills','goals','projects']
    },
    projects: {
      examples: 'projects|what has he built|best work|show portfolio|builds|show me his work|featured projects|portfolio highlights|kya banaya|recent projects|showcase|project list',
      text: 'Tejas built a two-tank monitor and a campus complaint tracker. He’s also working on Nexus AI, an Android assistant. Which one would you like to explore?',
      links: [['All projects','#projects']], next: ['tank','campus','nexus']
    },
    tank: {
      examples: 'water|water tank|tank monitor|dual tank monitor|water level|pump|overflow|relay|ultrasonic|hc sr04|cutoff|paani|tanks|arduino project|arduino uno|buzzer|first project',
      text: 'The dual water tank monitor uses two ultrasonic sensors to read the water levels without touching the water. An Arduino Uno controls the lights and buzzer. Tejas also prototyped a relay to stop the pump before overflow.',
      detail: 'Each sensor measures the gap above the water. As the water rises, that gap shrinks. The controller uses those readings to trigger a warning for the corresponding tank.',
      stack: 'Arduino Uno, two HC-SR04 ultrasonic sensors, RGB indicators, a buzzer and C++ firmware.',
      links: [['Tank monitor code',project('water-tank-auto-controller')]], next: ['stack','details','lab']
    },
    nexus: {
      examples: 'nexus|nexus ai|nexus aios|android assistant|personal ai assistant|multi provider|api routing|termux assistant|aios|chatbot project|ai assistant project',
      text: 'Nexus AI is Tejas’s personal assistant project for Android. He runs it in Termux and is testing how to route questions to different AI providers and save conversations in SQLite.',
      detail: 'The experiment is about picking an AI provider for each request and keeping the history available on the phone. Orbit, the guide you’re chatting with here, runs separately in this page.',
      stack: 'Python, Termux, AI APIs and SQLite.',
      links: [['Nexus AI code',project('Nexus-AIOS')]], next: ['stack','details','campus']
    },
    campus: {
      examples: 'campuscare|campus care|campuscare ai|college complaints|complaint tracker|complaints|issue tracker|campus|flutter|fastapi project',
      text: 'CampusCare AI lets students report campus issues with photos. A keyword classifier sorts complaints so staff can assign each case, set its priority and track it through resolution.',
      detail: 'A student submits an issue. Staff review the classification, choose who should handle it and update the case as work progresses. Students can track their reports.',
      stack: 'Flutter for the interface, FastAPI for the backend and SQLite for storage.',
      links: [['CampusCare code',project('campuscareai_edition')]], next: ['stack','details','nexus']
    },
    lab: {
      examples: 'ece projects lab|circuits|servo|potentiometer|night light|ldr|simulations|benchTwin|wokwi|tinkercad|electronics lab|circuit design',
      text: 'In his ECE projects lab, Tejas simulates circuits like a light-sensitive night lamp and a servo controlled by a potentiometer. The repository includes build notes and wiring details.',
      stack: 'Arduino, Wokwi, BenchTwin and Tinkercad.',
      links: [['Browse the lab',project('ECE-Projects-Journey')]], next: ['tank','solar','iot']
    },
    skills: {
      examples: 'skills|technical skills|tech stack|tools|technologies|capabilities|coding skills|frameworks|expertise|strengths|know|kya aata hai|experience|what can he do|technologies used',
      text: 'Tejas works with microcontrollers and sensors, writes firmware in Embedded C, and builds software with Python, Flutter and FastAPI. He also uses Git, VS Code, Termux and circuit simulators.',
      links: [['See all skills','#skills']], next: ['hardware','languages','ai']
    },
    hardware: {
      examples: 'embedded|embedded systems|hardware|embedded projects|electronics projects|microcontrollers|firmware|sensors|boards|embedded c|8051|hardware projects',
      text: 'Tejas works with Arduino Uno, the 8051, ESP32 and ESP8266. His embedded projects include ultrasonic water monitoring, a light-seeking solar tracker design and wireless sensor experiments.',
      links: [['Embedded skills','#skills']], next: ['tank','solar','iot']
    },
    ai: {
      examples: 'ai|artificial intelligence|ml|machine learning|ai ml|ai projects|ai work|groq|gemini|openrouter|llm|ai skills',
      text: 'Tejas is exploring machine learning with Python and APIs from Groq, Gemini and OpenRouter. Nexus AI focuses on routing requests, while CampusCare uses keyword classification for complaints.',
      links: [['AI projects','#projects']], next: ['nexus','campus','goals']
    },
    languages: {
      examples: 'languages|coding|programming|python|java|javascript|c|cpp|c programming|coding logs|coding practice|programming languages|learning journey|leetcode',
      text: 'Tejas practises C, C++, Python, Java and JavaScript. He publishes coding logs for Python, Java, JavaScript and C on GitHub.',
      links: [...document.querySelectorAll('#journey a')].map(a => [a.textContent,a.href]), next: ['phone','skills','projects']
    },
    phone: {
      examples: 'mobile coding|android|phone coding|pydroid|termux|how does he code|development setup|mobile development',
      text: 'Tejas compiles Java in Termux, tests Python scripts with Pydroid and uses Git to sync changes between his phone and laptop.',
      links: [['Read about Tejas','#about']], next: ['nexus','languages']
    },
    iot: {
      examples: 'iot|internet of things|wifi|wireless|esp32|esp8266|sensor readings|iot projects|wireless sensor lab',
      text: 'Tejas is experimenting with ESP32 and ESP8266 boards to send readings over Wi-Fi. The goal is to check sensors remotely through a REST API.',
      links: [['Wireless sensor lab','#journey']], next: ['hardware','tank']
    },
    solar: {
      examples: 'solar|solar tracker|solar tracking|solar panel|stepper motor|light sensor|8051 solar tracker|sunlight',
      text: 'His solar tracker design compares two light sensors. An 8051 uses the difference to steer a stepper motor toward the brighter side. Testing the sensor circuit is the next step.',
      links: [['Solar tracker design','#journey']], next: ['lab','hardware']
    },
    goals: {
      examples: 'goals|plans|roadmap|future|next|aspirations|gate|gate 2028|interests|career|currently learning|studying now|2027|2028',
      text: 'Tejas plans to combine AI and embedded hardware in prototypes in 2027. He’s also studying electronics and computer science fundamentals for GATE 2028.',
      links: [['Learning journey','#journey']], next: ['ai','iot','languages']
    },
    location: {
      examples: 'where is he based|location|city|lives|live|which state|country|maharashtra|india|kahan',
      text: 'Tejas is based in Maharashtra, India, and studies at TGPCET.', next: ['about','contact']
    },
    hiring: {
      examples: 'internship|internships|available|availability|open to work|hire|hiring|job|opportunities|collaborate|collaboration|work together|recruit|freelance|join our team',
      text: 'Tejas is open to internships and collaborations in embedded systems, IoT and applied AI. Email him with the role or project, timeline and how to reach you.',
      links: [['Email Tejas',contact('mailto:')],['LinkedIn',contact('linkedin')]], next: ['skills','projects']
    },
    contact: {
      examples: 'contact|connect|reach|message|email|mail|email address|social media|linkedin|instagram|talk to tejas|get in touch|contact kaise kare',
      text: 'Email Tejas at tejasbargat16@gmail.com or connect on LinkedIn. For personal updates, he’s also on Instagram.',
      links: [['Email',contact('mailto:')],['LinkedIn',contact('linkedin')],['Instagram',contact('instagram')]], next: ['hiring','projects']
    },
    github: {
      examples: 'github|github profile|git hub|repositories|repos|open source|code|source code|git',
      text: 'Tejas publishes his code as tejasbargat16-ux on GitHub. His repositories cover electronics, AI tools and programming practice.',
      links: [['GitHub profile',contact('github')]], next: ['projects','languages']
    },
    orbit: {
      examples: 'hello|hi|hey|namaste|how are you|help|orbit|who are you|how does orbit work|how do you work|what can you do|chat|privacy|private|are you ai|assistant',
      text: 'I’m Orbit, Tejas’s portfolio guide. I match questions to facts and links on this site using a local text classifier. You can ask follow-ups, and your messages stay in this tab.',
      next: ['about','projects','skills']
    },
    thanks: {examples:'thank you|thanks|awesome|bye|goodbye|thankyou|dhanyavad',text:'You’re welcome! If you want to speak to Tejas directly, you can find his contact links here.',links:[['Contact Tejas','#contact']]},
    unavailable: {
      examples:'resume|cv|download resume|phone number|whatsapp|mobile number|address|salary|age|birthday|cgpa|grades|marks|certificates|awards',
      text:'That detail isn’t published here. You can request it from Tejas directly.',links:[['Contact Tejas','#contact']]
    }
  };

  const questions = {
    projects:'What has he built?', skills:'What are his skills?', hiring:'Open to internships?',
    about:'Who is Tejas?', tank:'Water tank monitor', campus:'CampusCare AI', nexus:'Nexus AI',
    lab:'ECE projects lab', hardware:'Embedded projects', ai:'AI projects', languages:'Coding logs',
    iot:'IoT experiments', solar:'Solar tracker', goals:'Future goals', phone:'Coding on Android',
    stack:'What tools did he use?', details:'How does it work?', contact:'How can I reach him?'
  };
  const defaults = ['projects','skills','hiring'];
  const stop = new Set("a an the of his he she him to can could would do does tell me please on from did with about your tejas bargat rajesh s has have and in is are for i my show was any some give more what how which hai ke ki ka mujhe batao baare mein".split(' '));
  function words(text) {
    return text.toLowerCase().replace(/c\+\+/g,'cpp').replace(/wi-fi/g,'wifi')
      .replace(/codebase/g,'code').match(/[a-z0-9]+/g)?.filter(w=>!stop.has(w)) || [];
  }

  // Weight exact terms above character trigrams, which also catch small typos.
  function features(tokens) {
    const result = new Set();
    for (const word of tokens) {
      result.add(word);
      if (word.length < 4) continue;
      const padded = '^' + word + '$';
      for (let i=0; i<padded.length-2; i++) result.add('~'+padded.slice(i,i+3));
    }
    return result;
  }
  const samples = [];
  const counts = new Map();
  for (const [id,topic] of Object.entries(topics)) {
    for (const phrase of [...topic.examples.split('|'),questions[id] || '']) {
      const terms = features(words(phrase));
      if (!terms.size) continue;
      for (const t of terms) counts.set(t,(counts.get(t)||0)+1);
      samples.push({id,terms});
    }
  }
  function vector(terms) {
    const v = new Map();
    let length = 0;
    for (const t of terms) {
      const idf = 1 + Math.log((1+samples.length)/(1+(counts.get(t)||0)));
      const weight = idf * (t.startsWith('~') ? .3 : counts.has(t) ? 1 : .28);
      length += weight*weight;
      v.set(t,weight);
    }
    for (const [t,w] of v) v.set(t,w/Math.sqrt(length));
    return v;
  }
  samples.forEach(s=>s.v=vector(s.terms));
  function classify(tokens) {
    const q = vector(features(tokens));
    const nearest = samples.map(({id,v})=>{
      let score = 0;
      for (const [t,w] of v) score += w*(q.get(t)||0);
      return {id,score};
    }).sort((a,b)=>b.score-a.score).slice(0,5);
    if (nearest[0].score < .38) return null;
    const votes = new Map();
    for (const {id,score} of nearest) votes.set(id,(votes.get(id)||0)+score**4);
    return [...votes].sort((a,b)=>b[1]-a[1])[0][0];
  }


  let previous;
  function answer(question, choice) {
    const raw = question.toLowerCase().trim();
    const tokens = words(raw);
    const topic = topics[previous];
    const specific = /\b(nexus|water|tank|campus|campuscare|solar|lab|iot)\b/.test(raw);
    const stack = /\b(tech stack|tools|technologies|stack|built with|components|hardware used|languages used)\b/.test(raw);
    const details = /\b(more|explain it|how (does|did) (this|that|it)|in detail|details|go on)\b/.test(raw);
    const source = /\b(github|repository|repo|source code|code link|its code)\b/.test(raw);
    const projectFollowUp = (text,skip) => ({...topic,text,next:topic.next.filter(id=>id!==skip)});
    if (topic?.stack && !specific && (!choice || ['stack','details'].includes(choice))) {
      if (choice === 'stack' || stack && !/\b(his|tejas|overall)\b/.test(raw)) {
        return projectFollowUp(topic.stack,'stack');
      }
      if (choice === 'details' || details && !tokens.some(t=>['skills','goals','projects','tejas','internship'].includes(t)) && !/about (tejas|him)/.test(raw)) {
        return projectFollowUp(topic.detail || topic.text,'details');
      }
      if (source && !/\b(profile|his|tejas|your|repos|repositories)\b/.test(raw)) return {...topic,text:'Here’s the project repository on GitHub.'};
    }
    let id = choice || classify(tokens);
    if (!choice && /^(hi |hello |hey )?(who (are you|is orbit)|what can you do|who am i)\b/.test(raw)) id='orbit';
    if (!choice && (/^((tell me (more )?about |who is )?(tejas( rajesh)?( bargat)?|yourself|him))[?!. ]*$/.test(raw) || /^who is he/.test(raw))) id='about';
    if (!choice && /\b(his|tejas|your)\b.*\bgithub\b/.test(raw)) id='github';
    if (!choice && specific) {
      const projectId=classify(tokens.filter(t=>!['project','projects','code','repository','github','tools','stack','tech','explain','work','built'].includes(t)));
      if (projectId && !['github','skills','projects','orbit'].includes(projectId)) id=projectId;
    }
    if (!id) {
      previous=undefined;
      return {text:'I couldn’t match that to Tejas’s portfolio. Try a project name, ask about a skill, or contact him directly.',links:[['Contact Tejas','#contact']]};
    }
    previous = id;
    const selected=topics[id];
    if (stack && selected.stack) return {...selected,text:selected.stack,next:selected.next.filter(id=>id!=='stack')};
    return selected;
  }

  function suggest(ids=defaults) {
    chat.classList.toggle('welcome',thread.childElementCount===1);
    prompts.replaceChildren();
    for (const id of ids) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = questions[id];
      button.onclick = () => submit(questions[id],id);
      prompts.append(button);
    }
  }
  function message(text, from, links=[]) {
    const line=document.createElement('div');
    line.className='message '+from;
    line.textContent=text;
    if (links.length) {
      const refs=document.createElement('div');
      refs.className='sources';
      for(const [label,url] of links) {
        const a=document.createElement('a');
        a.href=url;
        a.textContent=label;
        if (a.protocol==='https:') {
          a.target='_blank';
          a.rel='noopener noreferrer';
          a.textContent+=' ↗';
        }
        refs.append(a);
      }
      line.append(refs);
    }
    thread.append(line);
    return line;
  }
  function submit(value, choice) {
    const query=value.trim();
    if (!query) return;
    const reply=answer(query,choice);
    const question=message(query,'visitor');
    const response=message(reply.text,'guide',reply.links);
    while(thread.children.length>41) {
      thread.children[1].remove();
      thread.children[1].remove();
    }
    input.value='';
    send.disabled=true;
    clear.disabled=false;
    suggest(reply.next);
    if (!choice || matchMedia('(pointer:fine)').matches) input.focus({preventScroll:true});
    else thread.focus({preventScroll:true});
    thread.scrollTop = (response.offsetHeight+question.offsetHeight+20>thread.clientHeight
      ? response.offsetTop : question.offsetTop)-6;
    pulse();
  }
  input.addEventListener('input',()=>send.disabled=!input.value.trim());
  chat.querySelector('form').addEventListener('submit',event=>{
    event.preventDefault();
    submit(input.value);
  });
  clear.onclick=()=>{
    previous=undefined;
    input.value='';
    send.disabled=clear.disabled=true;
    thread.replaceChildren(greeting);
    suggest();
    input.focus({preventScroll:true});
    pulse();
  };
  suggest();
  chat.hidden=false;
  document.querySelectorAll('a[href="#chat"]').forEach(a=>a.hidden=false);
  if (location.hash==='#chat') chat.scrollIntoView({behavior:'instant'});
  window.dispatchEvent(new Event('resize'));

  // A projected sphere of waveforms wakes on entry and when Orbit replies.
  const canvas=chat.querySelector('canvas');
  const ctx=canvas.getContext('2d');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let frame;
  function draw(t=0) {
    if (!ctx) return;
    ctx.clearRect(0,0,840,570);
    ctx.save();
    ctx.translate(420,285);
    ctx.rotate(-.32);
    const crest=Math.sin(Math.PI*t)**2;
    ctx.globalCompositeOperation='lighter';
    for(let j=-36;j<=36;j++){
      const latitude=j*Math.PI/74;
      const radius=Math.cos(latitude)*201;
      const y=Math.sin(latitude)*201;
      ctx.beginPath();
      for(let i=0;i<=144;i++){
        const a=i*Math.PI/72;
        const ripple=(.6+crest)*Math.sin(3*a+latitude*5-t*2*Math.PI)*Math.cos(latitude);
        const x=radius*Math.cos(a);
        const z=radius*Math.sin(a);
        const scale=880/(915-z);
        ctx.lineTo(x*scale,(y+z*.18+24*ripple)*scale);
      }
      const energy=Math.abs(Math.sin(latitude*3.6-.4+crest*2));
      ctx.strokeStyle=j<9 ? 'rgba(223,255,41,'+(.17+energy*.5)+')' : 'rgba(242,245,224,'+(.16+energy*.42)+')';
      ctx.lineWidth=1.1+energy*.8;
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.ellipse(0,0,326,84,0,0,Math.PI*2);
    ctx.strokeStyle='#fcffe16b';
    ctx.lineWidth=1.8;
    ctx.stroke();
    ctx.shadowBlur=22;
    ctx.shadowColor='#e5ff24';
    ctx.fillStyle='#f5ffa6';
    ctx.beginPath();
    const phase=.48+t*Math.PI*2;
    ctx.arc(326*Math.cos(phase),84*Math.sin(phase),7,0,Math.PI*2);
    ctx.fill();
    ctx.restore();
  }
  function pulse(){
    cancelAnimationFrame(frame);
    if(reduced.matches) return draw();
    const start=performance.now();
    function step(now){
      const t=Math.min(1,(now-start)/1450);
      draw(t);
      if(t<1 && !reduced.matches) frame=requestAnimationFrame(step);
    }
    frame=requestAnimationFrame(step);
  }
  draw();
  if ('IntersectionObserver' in window) {
    const appear=new IntersectionObserver(entries=>{
      if(entries[0].isIntersecting){
        pulse();
        appear.disconnect();
      }
    },{threshold:.35});
    appear.observe(canvas);
  }
})();
