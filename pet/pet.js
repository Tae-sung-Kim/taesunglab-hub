(()=>{var f=["tofu","potato","mug","booger","poop","sock"],R={tofu:"\uB450\uBD80",potato:"\uAC10\uC790",mug:"\uB77C\uB5BC",booger:"\uCF54\uB531\uC774",poop:"\uBFCC\uC9C1\uC774",sock:"\uD081\uD081\uC774"};var G=[],_=[],N=[],v=0,O=e=>parent.postMessage({source:"claude-pet",...e},"*"),ce={onState:e=>G.push(e),onCharacter:e=>_.push(e),onSettings:e=>N.push(e),dragStart(){},dragEnd(){},petScaleStep(){},showMenu(){v=(v+1)%f.length;let e=f[v]??"tofu";for(let t of _)t(e)},hide:()=>O({type:"hide"}),openChat(){}};window.petApi=ce;window.addEventListener("message",e=>{let t=e.data;if(!(!t||t.target!=="claude-pet")&&t.type==="state"){let s={state:t.state,message:t.message??"",reaction:t.reaction??"",ts:Date.now(),local:!0};for(let r of G)r(s)}});var $=N,H=O;var y=(e,t=Math.random)=>e[Math.floor(t()*e.length)],pe=['\uCEE4\uBC0B \uBA54\uC2DC\uC9C0\uC5D0 "fix"\uB9CC \uC4F0\uC9C0 \uB9C8\uC138\uC694\u2026',"console.log \uB2E4 \uC9C0\uC6B0\uC168\uC8E0?","\uBC84\uADF8 \uC544\uB2C8\uACE0 \uAE30\uB2A5\uC774\uC5D0\uC694. \uADF8\uB807\uB2E4\uACE0 \uD574\uC694","Ctrl+S \uB204\uB974\uC168\uC5B4\uC694?","\uC624\uB298\uC758 \uC6B4\uC138: \uBA38\uC9C0 \uCDA9\uB3CC \uC8FC\uC758","it works on my machine \u2728","git push --force \uB294 \uC0AC\uB791\uC774 \uC544\uB2C8\uC5D0\uC694","\uC138\uBBF8\uCF5C\uB860 \uD558\uB098\uC5D0 3\uC2DC\uAC04 \uC4F4 \uC801 \uC788\uC8E0?","1 + '1' = '11' \u2026 \uC790\uBC14\uC2A4\uD06C\uB9BD\uD2B8 \uB108\uB780 \uB140\uC11D","node_modules \uBB34\uAC8C = \uBE14\uB799\uD640","\uB9AC\uD329\uD1A0\uB9C1\uC740\u2026 \uB2E4\uC74C \uC0DD\uC5D0","TODO \uC8FC\uC11D\uC774 \uBC8C\uC368 \uBA87 \uAC1C\uC608\uC694","\uBCC0\uC218 \uC774\uB984 \uC9D3\uAE30\uAC00 \uC81C\uC77C \uC5B4\uB824\uC6CC\uC694","Stack Overflow \uC5EC\uC168\uC8E0? \uB2E4 \uBCF4\uC5EC\uC694","\uD0C0\uC785 \uC5D0\uB7EC\uB294 \uCE5C\uAD6C\uC608\uC694. \uCE5C\uAD6C\uC608\uC694\u2026","\uC9C0\uAE08 \uC544\uBB34\uAC83\uB3C4 \uC548 \uD558\uB294 \uC911\uC774\uC5D0\uC694. \uAC19\uC774 \uC274\uB798\uC694?","\uC800 \uBC29\uAE08 \uBE48\uB465\uAC70\uB9AC\uAE30 \uB808\uBCA8\uC5C5 \uD588\uC5B4\uC694","CSS \uAC00\uC6B4\uB370 \uC815\uB82C \uC131\uACF5\uD558\uBA74 \uC18C\uC6D0 \uBE44\uC138\uC694","\uD14C\uC2A4\uD2B8 \uCF54\uB4DC\uB294 \uC9DC\uC168\uC5B4\uC694? \u2026\uC800\uB3C4 \uC548 \uC9F0\uC5B4\uC694","\uC5B4\uC81C\uC758 \uB0B4\uAC00 \uC9E0 \uCF54\uB4DC\uAC00 \uC81C\uC77C \uBB34\uC11C\uC6CC\uC694","\uBC30\uD3EC \uBC84\uD2BC\uC740 \uBB34\uAC81\uAC8C \uB20C\uB7EC\uC694","\uC624\uB298\uB3C4 \uBB34\uC0AC\uD788 \uD1F4\uADFC \uAE30\uC6D0"],Z=["\uC74C\uB0D0\u2026 \uBC84\uADF8 \uC7A1\uC558\uC5B4\uC694\u2026","zzZ\u2026 \uBC30\uD3EC\u2026 \uC131\uACF5\u2026","\uB4DC\uB974\uB801\u2026 \uC138\uBBF8\uCF5C\uB860\u2026","\u20265\uBD84\uB9CC\u2026"],Q=["\uD5E4\uD5E4, \uAC04\uC9C0\uB7EC\uC6CC\uC694!","\uCF54\uB529 \uD654\uC774\uD305!","\uCEE4\uBC0B\uC740 \uD558\uC168\uC5B4\uC694?","\uBB3C \uD55C \uC794 \uB9C8\uC154\uC694","\uC624\uB298\uB3C4 \uC218\uACE0\uD558\uC168\uC5B4\uC694","\uC2A4\uD2B8\uB808\uCE6D \uD55C \uBC88!","\uCC0C\uB974\uC9C0 \uB9C8\uC138\uC694\u2026 \uBC84\uADF8 \uB098\uC640\uC694","\uC800 \uC9C0\uAE08 \uC26C\uB294 \uC911\uC778\uB370\uC694?","\uD55C \uBC88\uB9CC \uB354 \uB204\uB974\uBA74 \uCEE4\uBC0B\uD560 \uAC70\uC608\uC694","\uAE84\uB974\uB974","\uC624\uB298 \uCF54\uB4DC \uC608\uC058\uB124\uC694","\uC5B4\uAE68 \uD3B4\uC138\uC694!"],j=["\uC557, \uAE7C\uC5B4\uC694!","5\uBD84\uB9CC \uB354\u2026","\uAFC8\uC5D0\uC11C \uBC84\uADF8 \uC7A1\uACE0 \uC788\uC5C8\uB294\uB370\uC694!","\uC800 \uC548 \uC7A4\uC5B4\uC694. \uB208\uB9CC \uAC10\uC558\uC5B4\uC694"],de={tofu:["\uC800\uB294 \uB450\uBD80. \uBA58\uD0C8\uB3C4 \uB450\uBD80\uC608\uC694","\uC138\uAC8C \uB204\uB974\uBA74 \uBD80\uC11C\uC838\uC694\u2026","\uAC04\uC7A5 \uD55C \uBC29\uC6B8\uC774 \uC81C \uC790\uC874\uC2EC","\uB9D0\uB791\uB9D0\uB791\uD55C \uCF54\uB4DC\uAC00 \uC88B\uC544\uC694"],potato:["\uAC10\uC790\uB294 \uC624\uB298\uB3C4 \uAD74\uB7EC\uAC00\uC694","\uC800 \uC6D0\uB798 \uACE0\uAD6C\uB9C8 \uC544\uB2C8\uC5D0\uC694","\uD280\uACA8\uC9C0\uAE30 \uC2EB\uC5B4\uC694\u2026","\uAC10\uC790\uCE69 \uB420 \uBC14\uC5D4 \uAC1C\uBC1C\uC790 \uD560\uB798\uC694"],mug:["\uCE74\uD398\uC778 \uCDA9\uC804 100%","\uC800 \uC2DD\uAE30 \uC804\uC5D0 \uC77C \uB05D\uB0B4\uC138\uC694","\uB9AC\uD544\uC740 \uC140\uD504","\uC624\uB298 \uBA87 \uC794\uC9F8\uC608\uC694?"],booger:["\uBC29\uAE08 \uCF67\uAD6C\uBA4D\uC5D0\uC11C \uD0C8\uCD9C\uD588\uC5B4\uC694","\uC190\uAC00\uB77D \uC870\uC2EC\uD558\uC138\uC694. \uC800 \uB048\uC801\uD574\uC694","\uC800 \uB048\uC801\uD574\uC11C \uBC84\uADF8\uB3C4 \uBD99\uC7A1\uC544\uC694","\uD734\uC9C0 \uB9D0\uACE0 \uC800\uB97C \uBD10 \uC8FC\uC138\uC694","\uCC45\uC0C1 \uBC11\uC5D0 \uBD99\uC774\uC9C0 \uB9C8\uC138\uC694\u2026","\uCF54 \uD30C\uB2E4\uAC00 \uCF54\uB529\uD558\uBA74 \uC548 \uB3FC\uC694","\uC800\uB294 \uC790\uC5F0\uC0B0\uC774\uC5D0\uC694","\uC5D0\uCDE8! \u2026\uC544 \uC8C4\uC1A1\uD574\uC694"],poop:["\uBFCC\uC9C1!","\uCF54\uB4DC\uAC00 \uB625\uC774\uB77C\uACE0\uC694? \uC800\uD55C\uD150 \uCE6D\uCC2C\uC774\uC5D0\uC694","\uBB3C \uB0B4\uB9AC\uC9C0 \uB9C8\uC138\uC694\u2026","\uB0C4\uC0C8\uB294 \uAE30\uBD84 \uD0D3\uC774\uC5D0\uC694","\uB808\uAC70\uC2DC \uCF54\uB4DC\u2026 \uC800\uB791 \uCE5C\uCC99\uC774\uB798\uC694","\uD30C\uB9AC\uC57C \uADF8\uB9CC \uB530\uB77C\uC640","\uB625\uC190\uC774\uB77C\uACE0\uC694? \uC800 \uC190 \uC5C6\uB294\uB370\uC694","\uC624\uB298 \uCF8C\uBCC0\uD558\uC168\uB098\uC694?"],sock:["\uC138\uD0C1\uAE30 \uAC00\uAE30 \uC2EB\uC5B4\uC694","\uC9DD \uC783\uC740 \uC591\uB9D0\u2026 \uADF8\uAC8C \uC800\uC608\uC694","\uD081\uD081\u2026 \uC81C \uB0C4\uC0C8 \uC544\uB2C8\uC5D0\uC694","\uBE68\uB798\uD1B5 \uD0C8\uCD9C 3\uC77C\uCC28","\uBC1C\uAC00\uB77D \uC090\uC838\uB098\uC628 \uAC70 \uBAA8\uB978 \uCC99\uD574 \uC8FC\uC138\uC694","\uB0C4\uC0C8\uB3C4 \uC2E4\uB825\uC774\uC5D0\uC694","\uAC74\uC870\uAE30\uB294 \uBB34\uC11C\uC6CC\uC694","\uC5B4\uC81C \uC2E0\uC5C8\uB358 \uAC70 \uC544\uB2C8\uC5D0\uC694\u2026 \uADF8\uC81C\uC608\uC694"]};function fe(e){let t=e.getHours(),s=e.getDay(),r=[];return t>=8&&t<10&&r.push("\uCEE4\uD53C \uC218\uD608 \uC2DC\uAC04","\uC544\uCE68\uBD80\uD130 \uCF54\uB529? \uBA4B\uC788\uC5B4\uC694"),t===11&&r.push("\uC810\uC2EC \uBA54\uB274 \uACE0\uBBFC \uC911\u2026 \uBB50 \uB4DC\uC2E4 \uAC70\uC608\uC694?"),t===12&&r.push("\uC810\uC2EC\uC2DC\uAC04! \uCF54\uB4DC\uB294 \uB3C4\uB9DD \uC548 \uAC00\uC694","\uBC25\uC740 \uB4DC\uC2DC\uACE0 \uD574\uC694"),t>=14&&t<16&&r.push("3\uC2DC\uC758 \uC878\uC74C\u2026 \uBC84\uD168\uC694!","\uB2F9 \uB5A8\uC5B4\uC838\uC694\u2026 \uAC04\uC2DD \uC5B4\uB54C\uC694?"),t>=17&&t<19&&r.push("\uD1F4\uADFC\uAC01 \uC7AC\uB294 \uC911\uC774\uC138\uC694?","\uC800\uB141 \uBB50 \uB4DC\uC138\uC694?"),(t>=21||t<2)&&r.push("\uBC24 \uCF54\uB529 \uAC10\uC131 \uC778\uC815","\uC774 \uC2DC\uAC04\uC5D0 \uC9E0 \uCF54\uB4DC\uB294 \uB0B4\uC77C \uB2E4\uC2DC \uBD10\uC694"),t>=2&&t<6&&r.push("\uC9C0\uAE08 \uBA87 \uC2DC\uC778\uC9C0 \uC544\uC138\uC694\u2026?","\uC0C8\uBCBD \uCF54\uB529\uC740 \uBC84\uADF8\uB97C \uBD80\uB978\uB300\uC694","\uC774\uC81C \uC790\uC694\u2026 \uC9C4\uC9DC\uB85C\u2026"),s===1&&t<12&&r.push("\uC6D4\uC694\uC77C\u2026 \uD654\uC774\uD305\u2026"),s===5&&r.push("\uBD88\uAE08\uC774\uC5D0\uC694! \uBC30\uD3EC\uB294 \uD558\uC9C0 \uB9C8\uC694","\uAE08\uC694\uC77C \uBC30\uD3EC = \uC8FC\uB9D0 \uCD9C\uADFC"),(s===0||s===6)&&r.push("\uC8FC\uB9D0\uC5D0\uB3C4 \uCF54\uB529? \uC9C4\uC9DC \uBA4B\uC788\uC5B4\uC694","\uC8FC\uB9D0\uC778\uB370\u2026 \uC26C\uC154\uB3C4 \uB3FC\uC694"),r}function ge(e,t){let s=fe(t);return[...pe,...de[e],...s,...s]}var S=(e,t,s=Math.random)=>y(ge(e,t),s);var W=["thinking","working"],he=["thinking","working","waiting","error"];function z(e,t,s){if(!t.session||t.local)return t;let r=e.get(t.session)??{project:"",last:s,start:null};r.project=t.project??"",r.last=s,(t.event==="UserPromptSubmit"||r.start===null&&W.includes(t.state))&&(r.start=s);let c=0;return t.event==="Stop"&&r.start!==null&&(c=s-r.start,r.start=null),t.event==="SessionEnd"&&(r.start=null),e.set(t.session,r),c>=6e4?{...t,message:`${t.message} (${Math.floor(c/6e4)}\uBD84 \uAC78\uB9BC)`}:t}function b(e,t,s){let r=e.session?t.get(e.session):void 0,c=e.message;if(r?.start!=null&&he.includes(e.state)){let d=Math.floor((s-r.start)/6e4);d>=1&&(c+=` \xB7 ${d}\uBD84\uC9F8`)}let x=0;for(let d of t.values())s-d.last<6e5&&x++;return e.project&&x>1?`[${e.project}] ${c}`:c}var V=(e,t)=>t-e.ts>6e5&&(W.includes(e.state)||e.state==="waiting");function Y(e){let t=e.getMonth()+1,s=e.getDate();return t===12?"santa":t===1&&s<=15?"party":t===10&&s>=20?"witch":null}var K=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 175">
  <defs>
    <radialGradient id="boogerGrad" cx="36%" cy="30%" r="80%">
      <stop offset="0%" stop-color="#D3E77A" />
      <stop offset="55%" stop-color="#A9C84A" />
      <stop offset="100%" stop-color="#7E9F32" />
    </radialGradient>
  </defs>
  <g class="skin skin-booger">
    <g class="feet">
      <ellipse cx="58" cy="155" rx="12" ry="6" fill="#7E9F32" />
      <ellipse cx="100" cy="155" rx="12" ry="6" fill="#7E9F32" />
    </g>
    <g class="arm arm-l"><ellipse cx="24" cy="110" rx="9" ry="13" fill="#9BBE40" /></g>
    <g class="arm arm-r"><ellipse cx="136" cy="108" rx="9" ry="13" fill="#9BBE40" /></g>
    <path
      class="body jelly"
      fill="url(#boogerGrad)"
      d="M70 48 C88 38 104 50 116 56 C138 66 146 92 140 114 C136 134 124 154 92 156 C70 158 60 150 44 150 C24 148 16 128 20 106 C22 86 30 76 40 66 C48 58 58 54 70 48 Z"
    />
    <ellipse cx="54" cy="66" rx="13" ry="7" fill="#fff" opacity="0.5" transform="rotate(-28 54 66)" />
    <circle cx="120" cy="72" r="3" fill="#fff" opacity="0.55" />
    <g class="drip">
      <path
        d="M116 146 C118 156 117 164 119 172"
        stroke="#A9C84A"
        stroke-width="4"
        fill="none"
        stroke-linecap="round"
        opacity="0.9"
      />
      <ellipse cx="119" cy="174" rx="4.5" ry="5.5" fill="#B7D45A" />
    </g>
    <g class="sprout">
      <path d="M74 48 C70 38 74 30 70 22" stroke="#4E5A2A" stroke-width="2" fill="none" stroke-linecap="round" />
      <path d="M84 46 C86 38 82 32 86 26" stroke="#4E5A2A" stroke-width="2" fill="none" stroke-linecap="round" />
    </g>
  </g>
</svg>
`;var X=`<!-- Shared by every skin: face, per-state props, season hats, reaction props, sweat, sparkles. -->
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 175">
  <g class="face">
    <ellipse class="cheek" cx="47" cy="104" rx="9" ry="5.5" fill="#FF8A80" opacity="0.55" />
    <ellipse class="cheek" cx="113" cy="104" rx="9" ry="5.5" fill="#FF8A80" opacity="0.55" />

    <g class="eyes eyes-open">
      <g class="eye"><ellipse cx="62" cy="90" rx="7.5" ry="10" fill="#2B2118" /><circle cx="64.8" cy="86" r="2.8" fill="#fff" /></g>
      <g class="eye"><ellipse cx="98" cy="90" rx="7.5" ry="10" fill="#2B2118" /><circle cx="100.8" cy="86" r="2.8" fill="#fff" /></g>
    </g>
    <g class="eyes eyes-happy" stroke="#2B2118" stroke-width="3.5" fill="none" stroke-linecap="round">
      <path d="M54 93 Q62 82 70 93" />
      <path d="M90 93 Q98 82 106 93" />
    </g>
    <g class="eyes eyes-closed" stroke="#2B2118" stroke-width="3.5" fill="none" stroke-linecap="round">
      <path d="M54 89 Q62 96 70 89" />
      <path d="M90 89 Q98 96 106 89" />
    </g>
    <g class="eyes eyes-x" stroke="#2B2118" stroke-width="3.5" stroke-linecap="round">
      <path d="M56 84 L68 96 M68 84 L56 96" />
      <path d="M92 84 L104 96 M104 84 L92 96" />
    </g>

    <path class="mouth m-smile" d="M72 106 Q80 114 88 106" stroke="#2B2118" stroke-width="3" fill="none" stroke-linecap="round" />
    <path class="mouth m-open" d="M71 105 Q80 106 89 105 Q88 118 80 118 Q72 118 71 105 Z" fill="#7A2E1E" />
    <ellipse class="mouth m-o" cx="80" cy="110" rx="4.5" ry="5.5" fill="#7A2E1E" />
    <path class="mouth m-flat" d="M74 109 L86 109" stroke="#2B2118" stroke-width="3" stroke-linecap="round" />
    <path
      class="mouth m-wavy"
      d="M70 110 Q74 106 78 110 Q82 114 86 110 Q88 108 90 110"
      stroke="#2B2118"
      stroke-width="3"
      fill="none"
      stroke-linecap="round"
    />
  </g>

  <!-- funny props (one per state) -->
  <g class="fx fx-headband">
    <g class="tails">
      <path d="M130 63 L152 54 L147 66 Z" fill="#E53935" />
      <path d="M130 68 L153 76 L144 80 Z" fill="#C62828" />
    </g>
    <rect x="24" y="59" width="112" height="12" rx="6" fill="#E53935" />
    <text x="80" y="68.5" font-size="8.5" font-weight="900" text-anchor="middle" fill="#fff" font-family="sans-serif">\uC57C\uADFC \uBAA8\uB4DC</text>
  </g>
  <g class="fx fx-shades">
    <path d="M44 86 L116 86" stroke="#111" stroke-width="3" stroke-linecap="round" />
    <rect x="49" y="82" width="26" height="15" rx="6" fill="#111" />
    <rect x="85" y="82" width="26" height="15" rx="6" fill="#111" />
    <path d="M54 86 L60 86 M90 86 L96 86" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity="0.8" />
  </g>
  <g class="fx fx-snot">
    <circle cx="90" cy="104" r="7" fill="#C9ECFF" stroke="#8FD0FF" stroke-width="1.5" opacity="0.9" />
    <circle cx="88" cy="101" r="2" fill="#fff" />
  </g>
  <g class="fx fx-gear">
    <circle cx="132" cy="38" r="10" fill="none" stroke="#9AA3B2" stroke-width="5" stroke-dasharray="4 3.85" />
    <circle cx="132" cy="38" r="7" fill="#9AA3B2" />
    <circle cx="132" cy="38" r="2.6" fill="#fff" />
  </g>

  <!-- season costumes (one at a time, by date) -->
  <g class="season-hat hat-santa" transform="rotate(-8 80 52)">
    <path d="M50 50 C56 24 90 8 116 22 C125 27 128 35 123 42 C113 36 105 41 108 50 Z" fill="#E53935" />
    <path d="M58 44 C66 26 88 18 104 22" stroke="#fff" stroke-width="3" opacity="0.25" fill="none" stroke-linecap="round" />
    <rect x="42" y="44" width="76" height="13" rx="6.5" fill="#FAFAFA" />
    <circle cx="125" cy="42" r="7.5" fill="#FAFAFA" />
  </g>
  <g class="season-hat hat-party" transform="rotate(10 80 52)">
    <path d="M62 52 L82 12 L100 52 Z" fill="#6C8CFF" />
    <path d="M68 40 L94 40 M73 30 L90 30 M77 21 L86 21" stroke="#FFD54F" stroke-width="4" />
    <circle cx="82" cy="11" r="5.5" fill="#FF6F91" />
    <ellipse cx="81" cy="52" rx="22" ry="4" fill="#4A63D6" />
  </g>
  <g class="season-hat hat-witch" transform="rotate(-10 80 52)">
    <ellipse cx="80" cy="50" rx="42" ry="8" fill="#3B2A55" />
    <path d="M60 48 C66 30 76 18 92 8 C90 20 96 34 102 48 Z" fill="#4E3A70" />
    <rect x="62" y="40" width="38" height="7" fill="#FF9800" />
  </g>

  <!-- reaction props -->
  <g class="rx rx-rain">
    <ellipse cx="80" cy="26" rx="26" ry="11" fill="#9AA3B2" />
    <ellipse cx="66" cy="28" rx="14" ry="9" fill="#9AA3B2" />
    <ellipse cx="96" cy="28" rx="14" ry="9" fill="#9AA3B2" />
    <path class="drop" d="M66 40 l-2 6 M80 42 l-2 6 M94 40 l-2 6" stroke="#7FD3FF" stroke-width="2.5" stroke-linecap="round" />
  </g>
  <g class="rx rx-scream" stroke="#E53935" stroke-width="3" stroke-linecap="round">
    <path d="M20 60 L8 52 M18 74 L4 74 M140 60 L152 52 M142 74 L156 74" />
  </g>

  <!-- extras -->
  <path class="sweat" d="M128 70 C124 78 122 82 126 85 C130 88 134 83 131 78 Z" fill="#7FD3FF" />
  <g class="sparkles" fill="#FFE066">
    <path class="sp sp1" d="M18 40 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z" />
    <path class="sp sp2" d="M140 32 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5 6 -2.5z" />
    <path class="sp sp3" d="M146 80 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" />
  </g>
</svg>
`;var q=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 175">
  <defs>
    <linearGradient id="mugGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#E9E3DC" />
      <stop offset="35%" stop-color="#FFFFFF" />
      <stop offset="100%" stop-color="#E2DBD2" />
    </linearGradient>
  </defs>
  <g class="skin skin-mug">
    <g class="feet">
      <ellipse cx="60" cy="156" rx="12" ry="5.5" fill="#D6CCC1" />
      <ellipse cx="100" cy="156" rx="12" ry="5.5" fill="#D6CCC1" />
    </g>
    <path d="M134 78 C162 78 164 124 134 126" stroke="#EEE8E1" stroke-width="12" fill="none" stroke-linecap="round" />
    <g class="arm arm-l"><ellipse cx="22" cy="112" rx="8" ry="12" fill="#EEE8E1" /></g>
    <g class="arm arm-r"><ellipse cx="146" cy="138" rx="7" ry="10" fill="#EEE8E1" /></g>
    <path
      class="body"
      fill="url(#mugGrad)"
      stroke="#DED6CC"
      stroke-width="2"
      d="M24 54 H136 V128 C136 146 120 156 102 156 H58 C40 156 24 146 24 128 Z"
    />
    <ellipse cx="80" cy="54" rx="56" ry="9" fill="#6E4326" />
    <ellipse cx="80" cy="53" rx="50" ry="6" fill="#C99A68" />
    <path d="M80 57 C72 51 74 46 78 48 C79 49 80 50 80 51 C80 50 81 49 82 48 C86 46 88 51 80 57 Z" fill="#FFF6EA" />
    <rect x="24" y="132" width="112" height="6" fill="#F0B27A" opacity="0.8" />
    <g class="sprout acc-steam" stroke="#B9B2AA" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.8">
      <path d="M62 40 C56 32 68 28 62 18" />
      <path d="M80 38 C74 28 86 24 80 12" />
      <path d="M98 40 C92 32 104 28 98 18" />
    </g>
  </g>
</svg>
`;var U=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 175">
  <defs>
    <linearGradient id="poopGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#C08A52" />
      <stop offset="100%" stop-color="#8E5C2C" />
    </linearGradient>
  </defs>
  <g class="skin skin-poop">
    <g class="arm arm-l"><ellipse cx="18" cy="128" rx="9" ry="12" fill="#A8743E" /></g>
    <g class="arm arm-r"><ellipse cx="142" cy="128" rx="9" ry="12" fill="#A8743E" /></g>
    <g class="body" fill="url(#poopGrad)">
      <ellipse cx="80" cy="138" rx="62" ry="20" />
      <ellipse cx="80" cy="112" rx="48" ry="19" />
      <ellipse cx="80" cy="88" rx="34" ry="17" />
      <path d="M68 76 C66 58 82 56 86 46 C92 54 94 66 86 74 Z" />
    </g>
    <g fill="#fff" opacity="0.35">
      <ellipse cx="50" cy="132" rx="10" ry="4" transform="rotate(-10 50 132)" />
      <ellipse cx="60" cy="106" rx="8" ry="3.5" transform="rotate(-12 60 106)" />
      <ellipse cx="68" cy="82" rx="6" ry="3" transform="rotate(-15 68 82)" />
    </g>
    <circle cx="62" cy="90" r="12" fill="#fff" />
    <circle cx="98" cy="90" r="12" fill="#fff" />
    <g class="sprout fly">
      <ellipse cx="136" cy="44" rx="3.5" ry="3" fill="#333" />
      <ellipse cx="133" cy="40" rx="3" ry="2" fill="#dfeffa" opacity="0.9" />
      <ellipse cx="139" cy="40" rx="3" ry="2" fill="#dfeffa" opacity="0.9" />
      <path d="M118 52 Q126 46 131 46" stroke="#999" stroke-width="1" fill="none" stroke-dasharray="2 2" />
    </g>
  </g>
</svg>
`;var J=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 175">
  <defs>
    <radialGradient id="potatoGrad" cx="38%" cy="30%" r="80%">
      <stop offset="0%" stop-color="#E2B57E" />
      <stop offset="65%" stop-color="#C9975B" />
      <stop offset="100%" stop-color="#AE7C43" />
    </radialGradient>
  </defs>
  <g class="skin skin-potato">
    <g class="feet">
      <ellipse cx="60" cy="155" rx="12" ry="6.5" fill="#9C6B37" />
      <ellipse cx="100" cy="155" rx="12" ry="6.5" fill="#9C6B37" />
    </g>
    <g class="arm arm-l"><ellipse cx="24" cy="108" rx="9" ry="13" fill="#BE8A50" /></g>
    <g class="arm arm-r"><ellipse cx="136" cy="110" rx="9" ry="13" fill="#BE8A50" /></g>
    <path
      class="body"
      fill="url(#potatoGrad)"
      d="M76 46 C112 40 141 66 142 100 C144 136 118 158 82 156 C44 154 16 138 18 104 C20 72 44 50 76 46 Z"
    />
    <g fill="#A06E3A" opacity="0.55">
      <ellipse cx="40" cy="78" rx="3.2" ry="2.4" />
      <ellipse cx="124" cy="122" rx="2.8" ry="2" />
      <ellipse cx="50" cy="138" rx="2.4" ry="1.8" />
      <ellipse cx="118" cy="70" rx="2.2" ry="1.7" />
      <ellipse cx="30" cy="112" rx="2" ry="1.5" />
    </g>
    <ellipse cx="56" cy="62" rx="12" ry="6" fill="#fff" opacity="0.25" transform="rotate(-25 56 62)" />
    <g class="sprout">
      <path d="M84 47 C84 40 86 35 90 31" stroke="#86BE4C" stroke-width="3" fill="none" stroke-linecap="round" />
      <ellipse cx="94" cy="29" rx="7" ry="3.8" fill="#A0D468" transform="rotate(-20 94 29)" />
    </g>
  </g>
</svg>
`;var ee=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 175">
  <defs>
    <linearGradient id="sockGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F7F4EC" />
      <stop offset="100%" stop-color="#DCD5C3" />
    </linearGradient>
  </defs>
  <g class="skin skin-sock">
    <g class="arm arm-l"><ellipse cx="24" cy="100" rx="8" ry="12" fill="#ECE6D8" /></g>
    <g class="arm arm-r"><ellipse cx="136" cy="86" rx="8" ry="12" fill="#ECE6D8" /></g>
    <path
      class="body"
      fill="url(#sockGrad)"
      stroke="#D2C9B4"
      stroke-width="2"
      d="M34 34 H126 V110 C140 112 154 120 155 136 C156 154 138 159 120 159 H54 C40 159 34 148 34 136 Z"
    />
    <rect x="34" y="34" width="92" height="20" fill="#E0E0E0" />
    <rect x="34" y="38" width="92" height="4" fill="#E35D5B" />
    <rect x="34" y="46" width="92" height="4" fill="#4F86C6" />
    <path
      d="M34 136 C34 148 40 159 54 159 H66 C62 150 60 140 62 128 C52 126 40 128 34 132 Z"
      fill="#C9BFA8"
      opacity="0.6"
    />
    <circle cx="141" cy="142" r="8" fill="#B8AE98" />
    <ellipse cx="143" cy="143" rx="6" ry="5.5" fill="#F7C9B6" />
    <path d="M140 140 Q143 138 146 140" stroke="#E7A68F" stroke-width="1.5" fill="none" />
    <g class="sprout stink" stroke="#9CC56A" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.85">
      <path d="M52 28 C46 20 58 16 52 6" />
      <path d="M80 26 C74 16 86 12 80 2" />
      <path d="M108 28 C102 20 114 16 108 6" />
    </g>
  </g>
</svg>
`;var te=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 175">
  <defs>
    <linearGradient id="tofuGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFFFB" />
      <stop offset="100%" stop-color="#EFE8D4" />
    </linearGradient>
  </defs>
  <g class="skin skin-tofu">
    <g class="feet">
      <ellipse cx="58" cy="156" rx="11" ry="5.5" fill="#E2D7BC" />
      <ellipse cx="102" cy="156" rx="11" ry="5.5" fill="#E2D7BC" />
    </g>
    <g class="arm arm-l"><rect x="12" y="98" width="15" height="24" rx="7.5" fill="#F4EFE0" /></g>
    <g class="arm arm-r"><rect x="133" y="98" width="15" height="24" rx="7.5" fill="#F4EFE0" /></g>
    <rect class="body" x="22" y="50" width="116" height="106" rx="20" fill="url(#tofuGrad)" stroke="#E6DDC6" stroke-width="2" />
    <path d="M34 60 Q80 52 126 60" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.9" />
    <g class="sprout">
      <circle cx="62" cy="48" r="6" fill="none" stroke="#7CC47F" stroke-width="3" />
      <circle cx="76" cy="45" r="5" fill="none" stroke="#9AD49B" stroke-width="3" />
      <path d="M112 30 C106 40 104 46 112 48 C120 46 118 40 112 30 Z" fill="#5B3A1E" />
      <circle cx="110" cy="42" r="1.6" fill="#fff" opacity="0.8" />
    </g>
  </g>
</svg>
`;var p=window.petApi,h=e=>document.getElementById(e),o=h("stage"),L=h("bubble"),T=h("bubble-text"),l=h("pet"),ve=e=>e.replace(/^[\s\S]*?<svg[^>]*>|<\/svg>\s*$/g,"");h("squash").innerHTML=[te,J,q,K,U,ee,X].map(ve).join("");var se=["idle","thinking","working","done","waiting","error","sleep"],Se=8e3,be=4e3,Me=5*6e4,Ae={confetti:2600,cheer:2600,rocket:1800,despair:3200,scream:1800,faint:2700},i="idle",C="tofu",u,M=Date.now(),w={fun:!0,chatter:!0,reactions:!0,season:!0},I=e=>{T.textContent=e,L.classList.remove("hidden")},m=()=>L.classList.add("hidden"),ie=()=>L.classList.contains("hidden");function n(e,t){i=se.includes(e)?e:"idle";for(let s of se)o.classList.remove(`state-${s}`);o.classList.add(`state-${i}`),t?I(t):m(),clearTimeout(u),i==="done"?u=setTimeout(()=>n("idle",""),Se):i==="error"?u=setTimeout(()=>n("working","\uC774\uC5B4\uC11C \uC9C4\uD589 \uC911"),be):i==="idle"?u=setTimeout(()=>n("sleep","\uCFE8\uCFE8..."),Me):i==="sleep"&&(u=setTimeout(m,4e3))}var A=new Map,F=null;p.onState(e=>{if(!e?.state)return;let t=Date.now();if(M=e.ts||t,V({...e,ts:M},t)){n("idle","");return}let s=z(A,e,t);F=s,n(s.state,b(s,A,t)),s.reaction&&w.reactions&&Le(s.reaction)});setInterval(()=>{!F||!["thinking","working"].includes(i)||ie()||(T.textContent=b(F,A,Date.now()))},15e3);setInterval(()=>{["working","thinking"].includes(i)&&Date.now()-M>6e5&&n("idle","")},3e4);var k=!1,g=!1,ae=0,ne=0;l.addEventListener("pointerdown",e=>{if(e.button===0){k=!0,g=!1,ae=e.screenX,ne=e.screenY;try{l.setPointerCapture(e.pointerId)}catch{}}});l.addEventListener("pointermove",e=>{!k||g||Math.abs(e.screenX-ae)+Math.abs(e.screenY-ne)>3&&(g=!0,o.classList.add("dragging"),p.dragStart())});function E(e){if(k){if(k=!1,e instanceof PointerEvent)try{l.releasePointerCapture(e.pointerId)}catch{}g?(g=!1,o.classList.remove("dragging"),p.dragEnd()):e?.type==="pointerup"&&Fe()}}l.addEventListener("pointerup",E);l.addEventListener("pointercancel",E);window.addEventListener("mouseup",E);window.addEventListener("blur",()=>{g&&E()});l.addEventListener("contextmenu",e=>{e.preventDefault(),p.showMenu()});l.addEventListener("dblclick",e=>{e.preventDefault(),p.openChat()});var re=0;l.addEventListener("wheel",e=>{if(e.preventDefault(),!e.ctrlKey&&!e.metaKey)return;let t=Date.now();t-re<60||(re=t,p.petScaleStep(e.deltaY<0?1:-1))},{passive:!1});h("hide-btn").addEventListener("click",e=>{e.stopPropagation(),p.hide()});function Fe(){if(o.classList.remove("petted"),o.offsetWidth,o.classList.add("petted"),setTimeout(()=>o.classList.remove("petted"),600),i==="sleep")n("idle",y(j));else if(i==="idle"||i==="done"){let e=Math.random()<.5?y(Q):S(C,new Date);I(e),setTimeout(()=>{i==="idle"&&m()},2500),i==="idle"&&n("idle",e)}}p.onCharacter(e=>{let t=f.includes(e)?e:"tofu";for(let r of f)o.classList.remove(`char-${r}`);o.classList.add(`char-${t}`);let s=t!==C;C=t,s&&n(i==="sleep"?"idle":i,`\uC548\uB155\uD558\uC138\uC694! \uC800\uB294 ${R[t]}\uC608\uC694`)});function le(){setTimeout(()=>{if(w.chatter&&ie()&&(i==="idle"||i==="sleep")){let e=i==="sleep"?y(Z):S(C,new Date);I(e),setTimeout(()=>{T.textContent===e&&m()},5e3)}le()},(60+Math.random()*120)*1e3)}var oe;function Le(e){let t=Ae[e];if(t){clearTimeout(oe);for(let s of[...o.classList])s.startsWith("react-")&&o.classList.remove(s);o.offsetWidth,o.classList.add("reacting",`react-${e}`),(e==="confetti"||e==="cheer")&&Te(e==="confetti"?34:18),oe=setTimeout(()=>o.classList.remove("reacting",`react-${e}`),t)}}function Te(e){let t=["#FF6F91","#FFD54F","#6C8CFF","#66BB6A","#FF8A65","#BA68C8"],s=l.getBoundingClientRect(),r=o.getBoundingClientRect(),c=s.left-r.left+s.width/2,x=s.top-r.top+s.height*.35;for(let d=0;d<e;d++){let a=document.createElement("div");a.className="confetti-piece";let B=Math.random()*Math.PI*2,P=50+Math.random()*70;a.style.left=`${c}px`,a.style.top=`${x}px`,a.style.background=t[d%t.length]??"#FFD54F",a.style.setProperty("--dx",`${Math.cos(B)*P}px`),a.style.setProperty("--dy",`${Math.sin(B)*P*.6+60}px`),a.style.setProperty("--rot",`${Math.random()*720-360}deg`),a.style.animationDelay=`${Math.random()*.15}s`,o.appendChild(a),setTimeout(()=>a.remove(),2200)}}function D(){for(let t of["season-santa","season-party","season-witch","season-on"])o.classList.remove(t);let e=w.season?Y(new Date):null;e&&o.classList.add(`season-${e}`,"season-on")}p.onSettings(e=>{w=e,o.classList.toggle("fun",e.fun),D()});n("idle","\uC548\uB155\uD558\uC138\uC694!");setTimeout(()=>{i==="idle"&&m()},3e3);le();D();setInterval(D,60*6e4);var Ie={fun:!0,chatter:!0,reactions:!0,season:!0};for(let e of $)e(Ie);H({type:"ready"});})();
