// Généré depuis la maquette : template, styles et logique
export default {
  template: "<div class=\"r\" data-ed=\"1\"><header><img src=\"/img/kubo-white.png\" alt=\"\" style=\"width:28px;height:28px\"><b>Docs</b><span class=\"dim\">/ {{file}}</span><button onClick=\"{{dg}}\">Guide</button><button onClick=\"{{du}}\">CGU</button><button onClick=\"{{dv}}\">CGV</button><span class=\"badge\">Rédacteur</span><span class=\"dim\" style=\"margin-left:auto\">{{warn}}</span><button onClick=\"{{pub}}\" style=\"background:#fff;color:#000;border:0\">{{publabel}}</button></header><div class=\"bar\"><sc-for list=\"{{tools}}\" as=\"t\" hint-placeholder-count=\"10\"><button onClick=\"{{t.go}}\">{{t.name}}</button></sc-for><label class=\"up\">+ Image<input type=\"file\" accept=\"image/*\" onChange=\"{{upload}}\"></label></div><sc-if value=\"{{hasImgs}}\" hint-placeholder-val=\"{{false}}\"><div class=\"imgs\"><sc-for list=\"{{imgs}}\" as=\"m\" hint-placeholder-count=\"1\"><div class=\"im\"><img src=\"{{m.url}}\" alt=\"\"><input aria-label=\"Slug de l’image\" value=\"{{m.slug}}\" onChange=\"{{m.ren}}\" class=\"m\"><button onClick=\"{{m.ins}}\">Insérer</button><button onClick=\"{{m.del}}\" aria-label=\"Supprimer\">✕</button></div></sc-for></div></sc-if><div class=\"split\" style=\"grid-template-columns:{{cols}}\"><section><div class=\"h\"><button class=\"eye\" onClick=\"{{tm}}\" aria-label=\"Afficher ou masquer ce panneau\"><span class=\"ms\" aria-hidden=\"true\">{{em}}</span></button><sc-if value=\"{{showM}}\" hint-placeholder-val=\"{{false}}\"><span>Markdown</span></sc-if></div><div class=\"sc\" style=\"display:{{dm}}\"><div class=\"code m\"><div aria-hidden=\"true\"><sc-for list=\"{{lines}}\" as=\"l\" hint-placeholder-count=\"8\"><div class=\"ln\"><sc-for list=\"{{l.seg}}\" as=\"g\" hint-placeholder-count=\"1\"><span style=\"{{g.s}}\">{{g.t}}</span></sc-for></div></sc-for></div><textarea class=\"m\" aria-label=\"Contenu Markdown\" spellcheck=\"false\" value=\"{{src}}\" onChange=\"{{edit}}\"></textarea></div></div></section><section><div class=\"h\"><button class=\"eye\" onClick=\"{{tp}}\" aria-label=\"Afficher ou masquer ce panneau\"><span class=\"ms\" aria-hidden=\"true\">{{ep}}</span></button><sc-if value=\"{{showP}}\" hint-placeholder-val=\"{{false}}\"><span>Aperçu</span></sc-if></div><div class=\"sc pv\" style=\"display:{{dp}}\"><div class=\"ttl\"><span class=\"{{iconCls}}\">{{icon}}</span><h1>{{title}}</h1></div><p class=\"dim\">{{desc}}</p><sc-for list=\"{{blocks}}\" as=\"b\" hint-placeholder-count=\"6\"><div><sc-if value=\"{{b.h1}}\" hint-placeholder-val=\"{{false}}\"><h1><sc-for list=\"{{b.seg}}\" as=\"g\" hint-placeholder-count=\"1\"><span style=\"{{g.p}}\">{{g.t}}</span></sc-for></h1></sc-if><sc-if value=\"{{b.h2}}\" hint-placeholder-val=\"{{false}}\"><h2><sc-for list=\"{{b.seg}}\" as=\"g\" hint-placeholder-count=\"1\"><span style=\"{{g.p}}\">{{g.t}}</span></sc-for></h2></sc-if><sc-if value=\"{{b.p}}\" hint-placeholder-val=\"{{false}}\"><p style=\"{{b.s}}\"><sc-for list=\"{{b.seg}}\" as=\"g\" hint-placeholder-count=\"1\"><span style=\"{{g.p}}\">{{g.t}}</span></sc-for></p></sc-if><sc-if value=\"{{b.pre}}\" hint-placeholder-val=\"{{false}}\"><div class=\"cbx\"><sc-if value=\"{{b.copyable}}\" hint-placeholder-val=\"{{false}}\"><div class=\"cbh\"><span>{{b.label}}</span><button onClick=\"{{b.copy}}\">{{b.btn}}</button></div></sc-if><pre class=\"m\">{{b.text}}</pre></div></sc-if><sc-if value=\"{{b.hint}}\" hint-placeholder-val=\"{{false}}\"><div class=\"hint\" style=\"border-color:{{b.c}};background:{{b.bg}}\"><span class=\"ms\" style=\"color:{{b.c}}\">{{b.ic}}</span><div><sc-for list=\"{{b.paras}}\" as=\"q\"><p><sc-for list=\"{{q.seg}}\" as=\"g\" hint-placeholder-count=\"1\"><span style=\"{{g.p}}\">{{g.t}}</span></sc-for></p></sc-for></div></div></sc-if><sc-if value=\"{{b.col}}\" hint-placeholder-val=\"{{false}}\"><details><summary>{{b.title}}</summary><sc-for list=\"{{b.paras}}\" as=\"q\"><p><sc-for list=\"{{q.seg}}\" as=\"g\" hint-placeholder-count=\"1\"><span style=\"{{g.p}}\">{{g.t}}</span></sc-for></p></sc-for></details></sc-if><sc-if value=\"{{b.step}}\" hint-placeholder-val=\"{{false}}\"><div class=\"step\"><i>{{b.n}}</i><div><b>{{b.title}}</b><p><sc-for list=\"{{b.seg}}\" as=\"g\" hint-placeholder-count=\"1\"><span style=\"{{g.p}}\">{{g.t}}</span></sc-for></p></div></div></sc-if><sc-if value=\"{{b.table}}\" hint-placeholder-val=\"{{false}}\"><table><tr><sc-for list=\"{{b.head}}\" as=\"c\"><th>{{c}}</th></sc-for></tr><sc-for list=\"{{b.rows}}\" as=\"r\"><tr><sc-for list=\"{{r.cells}}\" as=\"c\"><td>{{c}}</td></sc-for></tr></sc-for></table></sc-if><sc-if value=\"{{b.img}}\" hint-placeholder-val=\"{{false}}\"><img src=\"{{b.url}}\" alt=\"{{b.alt}}\" style=\"max-width:100%;border-radius:10px\"></sc-if><sc-if value=\"{{b.miss}}\" hint-placeholder-val=\"{{false}}\"><div class=\"miss\">Image introuvable : {{b.alt}}</div></sc-if></div></sc-for><div class=\"who\"><div class=\"av\" tabindex=\"0\">{{red.i}}<span class=\"tip\">{{red.n}}</span></div><sc-if value=\"{{hasCo}}\" hint-placeholder-val=\"{{false}}\"><div class=\"av plus\" tabindex=\"0\">+<span class=\"tip\"><sc-for list=\"{{co}}\" as=\"c\" hint-placeholder-count=\"2\"><span class=\"pl\"><i>{{c.i}}</i>{{c.n}}</span></sc-for></span></div></sc-if></div></div></section></div></div>",
  css: "body{margin:0}.r{height:100vh;background:#0a0a0a;color:#ededed;font:14px Inter,sans-serif}button{font:500 13px Inter,sans-serif;background:none;color:#ededed;border:1px solid #2e2e2e;border-radius:6px;min-height:44px;padding:0 14px;cursor:pointer}a{color:inherit;text-decoration:none}.m{font-family:\"JetBrains Mono\",monospace}.r{display:flex;flex-direction:column;overflow:hidden}header,.bar,.imgs{display:flex;align-items:center;gap:8px;padding:7px 14px;border-bottom:1px solid #222}.bar,.imgs{overflow-x:auto;flex:none}.bar button,.up{white-space:nowrap;padding:0 10px}.up{display:flex;align-items:center;min-height:44px;border:1px solid #2e2e2e;border-radius:6px;cursor:pointer}.up input{position:absolute;opacity:0;width:1px}.im{display:flex;gap:6px;align-items:center;flex:none}.im img{width:40px;height:40px;object-fit:cover;border-radius:6px}.im input{width:150px;height:42px;background:#111;color:#fff;border:1px solid #333;border-radius:6px;padding:0 8px}.dim{color:#888}.badge{border:1px solid #444;border-radius:99px;padding:2px 10px;font-size:12px}.split{flex:1;min-height:0;display:grid;grid-template-rows:minmax(0,1fr)}section{display:flex;flex-direction:column;min-height:0;min-width:0}section+section{border-left:1px solid #222}.h{display:flex;align-items:center;gap:6px;padding:0 4px;color:#888;border-bottom:1px solid #1c1c1c}.eye{border:0;padding:0;width:40px}.sc{flex:1;overflow:auto}.ms{font-family:\"Material Symbols Outlined\";font-size:20px;line-height:1;font-style:normal}.code{position:relative;min-height:100%;background:#0d1117}.ln,textarea{white-space:pre-wrap;overflow-wrap:anywhere;font:13px/22px \"JetBrains Mono\",monospace}.ln{min-height:22px;padding:0 16px}.code>div{padding:12px 0 40px}textarea{position:absolute;inset:0;width:100%;height:100%;box-sizing:border-box;padding:12px 16px 40px;margin:0;border:0;resize:none;overflow:hidden;background:transparent;color:transparent;caret-color:#fff}.pv{padding:20px 28px;line-height:1.6;color:#c9c9c9}.pv h1,.pv h2,.pv b,th,summary{color:#fff}.ttl{display:flex;align-items:center;gap:10px}.ttl .ms{font-size:30px}.emo{font-size:28px}.ttl h1{margin:0;font-size:28px}.pv h2{font-size:20px;border-bottom:1px solid #222;padding-bottom:6px}.pv p{margin:6px 0}pre{background:#141414;border:1px solid #262626;border-radius:8px;padding:12px;white-space:pre-wrap}.hint{display:flex;gap:10px;border:1px solid;border-radius:10px;padding:8px 14px;margin:12px 0}.hint .ms{margin-top:8px}details{border:1px solid #2a2a2a;border-radius:10px;padding:0 14px;margin:12px 0}summary{cursor:pointer;min-height:44px;line-height:44px}.step{display:flex;gap:14px;margin:12px 0}.step i{flex:none;width:30px;height:30px;background:#000;border:1px solid #666;color:#fff;display:grid;place-items:center;font-style:normal;font-weight:700}.step p{color:#999;margin:2px 0}table{width:100%;border-collapse:collapse;margin:12px 0}th,td{text-align:left;padding:8px;border-bottom:1px solid #262626}.miss{border:1px dashed #666;border-radius:8px;padding:16px}.who{display:flex;gap:8px;margin-top:36px;padding-top:16px;border-top:1px solid #222}.av{position:relative;width:40px;height:40px;border-radius:50%;background:#2a2a2a;color:#fff;display:grid;place-items:center;font-weight:600;cursor:default}.av.plus{background:none;border:1px dashed #666}.tip{display:none;position:absolute;bottom:48px;left:0;background:#fff;color:#000;border-radius:8px;padding:6px 12px;white-space:nowrap;font-size:13px}.av:hover .tip,.av:focus .tip{display:block}.pl{display:flex;gap:8px;align-items:center;padding:3px 0}.pl i{width:22px;height:22px;border-radius:50%;background:#222;color:#fff;display:grid;place-items:center;font-style:normal;font-size:11px}.cbx{background:#1c1c1c;border-radius:10px;margin:12px 0;overflow:hidden}.cbx pre{background:none;border:0;border-radius:0;margin:0}.cbh{display:flex;justify-content:space-between;align-items:center;padding:0 4px 0 12px;border-bottom:1px solid #333;color:#aaa}.cbh button{border:0}.step i{border-radius:8px}",
  fonts: ["https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;700&display=swap", "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined"],
  create(DCLogic) {
class Component extends DCLogic{renderVals(){const s=this.state||{},imgs=s.imgs||[],hide=s.hide||'';
const DOCS={guide:`---
title: Démarrer avec Kubo
description: Crée ton premier projet en quelques minutes.
redacteur: Roxxor
contributeurs: Léa, Sam
category: Installation
icon: i-material-symbols-rocket-launch
---

## Créer un projet

1. **Ouvre le sélecteur** En bas à gauche de l'écran.
2. **Choisis un nom** Le slug est généré automatiquement.

::hint{type="info"}
Tu peux avoir **autant de projets** que tu veux.
::

::hint{type="warn"}
L'offre gratuite est limitée à 3 teams.
::

::collapse{title="Et les invitations ?"}
Tu peux passer cette étape.
::

| Offre | Teams |
|---|---|
| Gratuit | 3 |
| Basic | 25 |

> Voir aussi les [offres](/offres).

\`\`\`
Fichier
\`\`\`

\`\`\`code {label="Exemple de code"}
input.text...
\`\`\``,cgu:`---
title: Conditions générales d’utilisation
description: Les règles d’usage de Kubo.
redacteur: Roxxor
category: Légal
icon: i-material-symbols-gavel
---

::hint{type="warn"}
Modèle à compléter et à faire relire avant publication.
::

## 1. Objet

[Décrire le service et son éditeur]

## 2. Compte

Connexion avec **Google** ou **Discord**. [Âge minimum, sécurité]

## 3. Contenus

[Propriété des fichiers et contenus interdits]

## 4. Données personnelles

[Finalités, durées de conservation, droits RGPD]`,cgv:`---
title: Conditions générales de vente
description: Les abonnements Basic, Ultra et Enterprise.
redacteur: Roxxor
category: Légal
icon: i-material-symbols-gavel
---

::hint{type="warn"}
Modèle à compléter et à faire relire avant publication.
::

## 1. Offres et prix

| Offre | Par mois | Par an |
|---|---|---|
| Basic | 3,73 € | 38,05 € |
| Ultra | 5,59 € | 53,67 € |

## 2. Paiement et renouvellement

[Moyens de paiement, reconduction]

## 3. Rétractation

[Délai, conditions et exceptions]

## 4. Résiliation

[Procédure en ligne et effets]

::collapse{title="Que deviennent les teams ?"}
Au-delà de 3, les plus récentes passent en lecture seule.
::`},doc=s.doc||'guide',src=(s.srcs||{})[doc]??DOCS[doc];
const RX=/(\*\*[^*]+\*\*|`[^`]+`|!?\[[^\]]*\]\([^)]+\))/;
const inline=t=>t.split(RX).filter(Boolean).map(x=>{if(/^\*\*.+\*\*$/.test(x))return{t:x.slice(2,-2),p:'font-weight:700;color:#fff'};if(/^`.+`$/.test(x))return{t:x.slice(1,-1),p:'font-family:monospace;background:#1c1c1c;border-radius:4px;padding:1px 5px'};const m=x.match(/^\[([^\]]*)\]\(([^)]+)\)$/);if(m)return{t:m[1],p:'text-decoration:underline;color:#fff'};return{t:x,p:''}});
const color=x=>/^\*\*/.test(x)?'color:#ffa657;font-weight:700':/^`/.test(x)?'color:#a5d6ff':/^!?\[/.test(x)?'color:#d2a8ff':'color:#e6edf3';
const L=src.split('\n'),meta={},blocks=[];let i=0;
if(L[0]==='---'){for(i=1;i<L.length&&L[i]!=='---';i++){const m=L[i].match(/^(\w+):\s*(.*)$/);if(m)meta[m[1]]=m[2]}i++}
const fm=i;let fence=false;
const lines=L.map((l,n)=>{if(n<fm){const m=l.match(/^(\w+:)(.*)$/);return{seg:m?[{t:m[1],s:'color:#7ee787'},{t:m[2],s:'color:#a5d6ff'}]:[{t:l,s:'color:#8b949e'}]}}
if(l.startsWith('```')){fence=!fence;return{seg:[{t:l,s:'color:#8b949e'}]}}if(fence)return{seg:[{t:l,s:'color:#a5d6ff'}]};
if(l.startsWith('::'))return{seg:[{t:l,s:'color:#ff7b72;font-weight:700'}]};if(/^#{1,3} /.test(l))return{seg:[{t:l,s:'color:#79c0ff;font-weight:700'}]};
const m=l.match(/^(- |\d+\. |> |\|)?(.*)$/);return{seg:[{t:m[1]||'',s:'color:#ff7b72'},...m[2].split(RX).filter(Boolean).map(x=>({t:x,s:color(x)}))]}});
const H={info:['#58a6ff','info'],warn:['#e3b341','warning'],accept:['#3fb950','check_circle'],danger:['#f85149','dangerous']};
const cells=l=>l.replace(/^\||\|\s*$/g,'').split('|').map(c=>c.trim());
while(i<L.length){const l=L[i];let m;
if(!l.trim()){i++;continue}
if(l.startsWith('```')){let info=l.slice(3).trim();const b=[];for(i++;i<L.length&&!L[i].startsWith('```');i++)b.push(L[i]);i++;
if(!info&&/^code\s*\{.*\}$/.test(b[0]||''))info=b.shift();
const copyable=/^code\b/.test(info),lab=info.match(/label="([^"]*)"/),id=blocks.length,text=b.join('\n');
blocks.push({pre:true,text,copyable,label:lab?lab[1]:'Code',btn:s.copied===id?'Copié':'Copier',copy:()=>{try{navigator.clipboard.writeText(text)}catch(e){}this.setState({copied:id})}})}
else if(m=l.match(/^::(hint|collapse)\{(?:type|title)="([^"]*)"\}/)){const b=[];for(i++;i<L.length&&L[i]!=='::';i++)if(L[i].trim())b.push({seg:inline(L[i])});i++;
if(m[1]==='hint'){const h=H[m[2]]||H.info;blocks.push({hint:true,c:h[0],bg:h[0]+'18',ic:h[1],paras:b})}else blocks.push({col:true,title:m[2],paras:b})}
else if(l.startsWith('|')){const t=[];while(i<L.length&&L[i].startsWith('|'))t.push(L[i++]);blocks.push({table:true,head:cells(t[0]),rows:t.slice(1).filter(r=>!/^[|\s:-]+$/.test(r)).map(r=>({cells:cells(r)}))})}
else if(m=l.match(/^(\d+)\. \*\*(.+?)\*\*\s*(.*)$/)){let d=m[3];for(i++;i<L.length&&/^\s+\S/.test(L[i]);i++)d+=' '+L[i].trim();blocks.push({step:true,n:m[1],title:m[2],seg:inline(d)})}
else if(m=l.match(/^!\[([^\]]*)\]\(([^)]+)\)$/)){const im=imgs.find(x=>x.slug===m[2]);blocks.push(im?{img:true,url:im.url,alt:m[1]}:{miss:true,alt:m[2]});i++}
else if(m=l.match(/^(#{1,3}) (.*)$/)){blocks.push({h1:m[1]==='#',h2:m[1]!=='#',seg:inline(m[2])});i++}
else{const q=l.startsWith('> '),u=l.startsWith('- ');blocks.push({p:true,s:q?'border-left:3px solid #fff;padding-left:14px;color:#aaa':u?'padding-left:18px':'',seg:inline(q?l.slice(2):u?'•  '+l.slice(2):l)});i++}}
const set=v=>{const{src:t,...r}=v;if(t!==undefined)r.srcs={...(this.state?.srcs||{}),[doc]:t};this.setState({...r,pub:false})};
const put=text=>e=>{const ta=e.currentTarget.closest('[data-ed]').querySelector('textarea'),a=ta.selectionStart,b=ta.selectionEnd;set({src:src.slice(0,a)+text.replace('$',src.slice(a,b))+src.slice(b)})};
const slug=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9.]+/g,'-').replace(/^-|-$/g,'');
const uniq=(n,skip)=>{let r=n,k=1;while(imgs.some(x=>x!==skip&&x.slug===r))r=n.replace(/(\.\w+)?$/,'-'+(k++)+'$1');return r};
const person=n=>({n,i:n[0].toUpperCase()});const co=(meta.contributeurs||'').split(',').map(x=>x.trim()).filter(Boolean).map(person);
const icon=meta.icon||'',tw=icon.startsWith('i-twemoji-');
const E={'waving-hand':'👋','video-game':'🎮','party-popper':'🎉','shield':'🛡️','hammer-and-wrench':'🛠️','busts-in-silhouette':'👥','rocket':'🚀'};
const OK=['Accueil des membres','Engagement','Jeux & événements','Communauté','Sécurité','Utilitaires','Accueil','Installation'];
const warn=!meta.title?'Titre manquant':tw&&!OK.includes(meta.category)?'Twemoji non autorisé ici : utilise un Material Symbol':(s.pub?'En ligne':'Brouillon');
return{dg:()=>this.setState({doc:'guide',pub:false}),du:()=>this.setState({doc:'cgu',pub:false}),dv:()=>this.setState({doc:'cgv',pub:false}),src,lines,blocks,title:meta.title||'Sans titre',desc:meta.description||'',file:slug(meta.title||'page')+'.md',warn,
icon:tw?(E[icon.slice(10)]||'❔'):(icon.replace('i-material-symbols-','').replace(/-/g,'_')||'article'),iconCls:tw?'emo':'ms',
red:person(meta.redacteur||'?'),co,hasCo:co.length>0,
cols:hide==='m'?'48px minmax(0,1fr)':hide==='p'?'minmax(0,1fr) 48px':'minmax(0,1fr) minmax(0,1fr)',
showM:hide!=='m',showP:hide!=='p',dm:hide==='m'?'none':'block',dp:hide==='p'?'none':'block',em:hide==='m'?'visibility_off':'visibility',ep:hide==='p'?'visibility_off':'visibility',
tm:()=>this.setState({hide:hide==='m'?'':'m'}),tp:()=>this.setState({hide:hide==='p'?'':'p'}),
edit:e=>set({src:e.target.value}),pub:()=>{if(meta.title&&!warn.startsWith('Twemoji'))this.setState({pub:true})},publabel:s.pub?'Publié':'Publier',
tools:[['Titre','\n## $'],['Gras','**$**'],['Lien','[$](url)'],['Citation','\n> $'],['Bloc','\n```\n$\n```\n'],['Code copiable','\n```code {label="Exemple de code"}\n$\n```\n'],['Tableau','\n| Colonne | Valeur |\n|---|---|\n| A | B |\n'],['Étapes','\n1. **Titre** Description\n2. **Titre** Description\n'],['Info','\n::hint{type="info"}\n$\n::\n'],['Warn','\n::hint{type="warn"}\n$\n::\n'],['Accept','\n::hint{type="accept"}\n$\n::\n'],['Danger','\n::hint{type="danger"}\n$\n::\n'],['Collapse','\n::collapse{title="Titre"}\n$\n::\n']].map(([name,t])=>({name,go:put(t)})),
upload:e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const n=uniq(slug(f.name));this.setState({imgs:[...(this.state?.imgs||[]),{id:Date.now(),slug:n,url:r.result}]})};r.readAsDataURL(f);e.target.value=''},
hasImgs:imgs.length>0,imgs:imgs.map(m=>({...m,ins:put(`\n![${m.slug}](${m.slug})\n`),
ren:e=>{const v=e.target.value.toLowerCase().replace(/[^a-z0-9.-]/g,'-');if(!v||imgs.some(x=>x!==m&&x.slug===v))return;set({imgs:imgs.map(x=>x===m?{...x,slug:v}:x),src:src.split('('+m.slug+')').join('('+v+')')})},
del:()=>set({imgs:imgs.filter(x=>x!==m)})}))}}}
return Component;
  },
};
