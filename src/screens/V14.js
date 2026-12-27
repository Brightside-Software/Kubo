// Généré depuis la maquette : template, styles et logique
export default {
  template: "<div class=\"r\"><div style=\"position:sticky;top:0;z-index:20;height:78px;background:#000;border-bottom:1px solid #1f1f1f\"><div style=\"display:flex;align-items:center;gap:10px;height:78px;padding:0 40px\"><img src=\"/img/kubo-white.png\" alt=\"\" style=\"width:38px;height:38px\"><b style=\"font:22px 'Archivo Black',sans-serif\">Kubo</b><div style=\"margin:0 auto;display:flex;gap:30px\"><button class=\"nb\" onClick=\"{{tp}}\" aria-expanded=\"{{p}}\">Produit ▾</button><button class=\"nb\" onClick=\"{{to}}\" aria-expanded=\"{{o}}\">Offres ▾</button><button class=\"nb\">Documentation</button><button class=\"nb\">Équipe</button><button class=\"nb\">Support</button></div><button style=\"min-height:44px;padding:0 24px;border-radius:12px;border:0;background:#fff;color:#000;font:600 15px Inter\">Ouvrir Kubo</button></div><sc-if value=\"{{p}}\" hint-placeholder-val=\"{{false}}\"><div style=\"position:absolute;left:0;right:0;top:78px;background:#000;border-bottom:1px solid #333;padding:26px 90px;display:grid;grid-template-columns:repeat(3,1fr);gap:12px\"><a class=\"mi\" href=\"#\"><i style=\"display:block;width:16px;height:16px;border:2px solid #fff;transform:rotate(0deg)\"></i><b>Drive</b><span>Fichiers, versions et partage</span></a><a class=\"mi\" href=\"#\"><i style=\"display:block;width:16px;height:16px;border:2px solid #fff;transform:rotate(15deg)\"></i><b>Assets</b><span>Bibliothèque 2D, 3D et audio</span></a><a class=\"mi\" href=\"#\"><i style=\"display:block;width:16px;height:16px;border:2px solid #fff;transform:rotate(30deg)\"></i><b>Docs</b><span>Pages imbriquées et commentaires</span></a><a class=\"mi\" href=\"#\"><i style=\"display:block;width:16px;height:16px;border:2px solid #fff;transform:rotate(45deg)\"></i><b>Projets</b><span>Kanban, tâches et échéances</span></a><a class=\"mi\" href=\"#\"><i style=\"display:block;width:16px;height:16px;border:2px solid #fff;transform:rotate(60deg)\"></i><b>Connect</b><span>Discussions et mentions</span></a><a class=\"mi\" href=\"#\"><i style=\"display:block;width:16px;height:16px;border:2px solid #fff;transform:rotate(75deg)\"></i><b>Webhooks</b><span>Évènements vers Discord</span></a></div></sc-if><sc-if value=\"{{o}}\" hint-placeholder-val=\"{{false}}\"><div style=\"position:absolute;left:0;right:0;top:78px;background:#000;border-bottom:1px solid #333;padding:26px 90px;display:grid;grid-template-columns:repeat(4,1fr);gap:12px\"><a class=\"mi\" href=\"#\"><i style=\"display:block;width:16px;height:16px;border:2px solid #fff;transform:rotate(0deg)\"></i><b>Gratuit · 0 €</b><span>3 teams, toutes les fonctionnalités</span></a><a class=\"mi\" href=\"#\"><i style=\"display:block;width:16px;height:16px;border:2px solid #fff;transform:rotate(15deg)\"></i><b>Basic · 3,73 €/mois</b><span>25 teams, personnalisation</span></a><a class=\"mi\" href=\"#\"><i style=\"display:block;width:16px;height:16px;border:2px solid #fff;transform:rotate(30deg)\"></i><b>Ultra · 5,59 €/mois</b><span>50 teams, 10 webhooks</span></a><a class=\"mi\" href=\"#\"><i style=\"display:block;width:16px;height:16px;border:2px solid #fff;transform:rotate(45deg)\"></i><b>Enterprise</b><span>Limites sur mesure</span></a></div></sc-if></div><div style=\"position:relative;z-index:1;background:#0a0a0a;min-height:calc(100vh - 78px);border-bottom:1px solid #222\"><div class=\"doc pv\"><div style=\"display:flex;gap:8px;margin-bottom:24px\"><button onClick=\"{{du}}\">CGU</button><button onClick=\"{{dv}}\">CGV</button></div><div class=\"ttl\"><span class=\"{{iconCls}}\">{{icon}}</span><h1>{{title}}</h1></div><p class=\"dim\">{{desc}}</p><sc-for list=\"{{blocks}}\" as=\"b\" hint-placeholder-count=\"6\"><div><sc-if value=\"{{b.h1}}\" hint-placeholder-val=\"{{false}}\"><h1><sc-for list=\"{{b.seg}}\" as=\"g\" hint-placeholder-count=\"1\"><span style=\"{{g.p}}\">{{g.t}}</span></sc-for></h1></sc-if><sc-if value=\"{{b.h2}}\" hint-placeholder-val=\"{{false}}\"><h2><sc-for list=\"{{b.seg}}\" as=\"g\" hint-placeholder-count=\"1\"><span style=\"{{g.p}}\">{{g.t}}</span></sc-for></h2></sc-if><sc-if value=\"{{b.p}}\" hint-placeholder-val=\"{{false}}\"><p style=\"{{b.s}}\"><sc-for list=\"{{b.seg}}\" as=\"g\" hint-placeholder-count=\"1\"><span style=\"{{g.p}}\">{{g.t}}</span></sc-for></p></sc-if><sc-if value=\"{{b.pre}}\" hint-placeholder-val=\"{{false}}\"><div class=\"cbx\"><sc-if value=\"{{b.copyable}}\" hint-placeholder-val=\"{{false}}\"><div class=\"cbh\"><span>{{b.label}}</span><button onClick=\"{{b.copy}}\">{{b.btn}}</button></div></sc-if><pre class=\"m\">{{b.text}}</pre></div></sc-if><sc-if value=\"{{b.hint}}\" hint-placeholder-val=\"{{false}}\"><div class=\"hint\" style=\"border-color:{{b.c}};background:{{b.bg}}\"><span class=\"ms\" style=\"color:{{b.c}}\">{{b.ic}}</span><div><sc-for list=\"{{b.paras}}\" as=\"q\"><p><sc-for list=\"{{q.seg}}\" as=\"g\" hint-placeholder-count=\"1\"><span style=\"{{g.p}}\">{{g.t}}</span></sc-for></p></sc-for></div></div></sc-if><sc-if value=\"{{b.col}}\" hint-placeholder-val=\"{{false}}\"><details><summary>{{b.title}}</summary><sc-for list=\"{{b.paras}}\" as=\"q\"><p><sc-for list=\"{{q.seg}}\" as=\"g\" hint-placeholder-count=\"1\"><span style=\"{{g.p}}\">{{g.t}}</span></sc-for></p></sc-for></details></sc-if><sc-if value=\"{{b.step}}\" hint-placeholder-val=\"{{false}}\"><div class=\"step\"><i>{{b.n}}</i><div><b>{{b.title}}</b><p><sc-for list=\"{{b.seg}}\" as=\"g\" hint-placeholder-count=\"1\"><span style=\"{{g.p}}\">{{g.t}}</span></sc-for></p></div></div></sc-if><sc-if value=\"{{b.table}}\" hint-placeholder-val=\"{{false}}\"><table><tr><sc-for list=\"{{b.head}}\" as=\"c\"><th>{{c}}</th></sc-for></tr><sc-for list=\"{{b.rows}}\" as=\"r\"><tr><sc-for list=\"{{r.cells}}\" as=\"c\"><td>{{c}}</td></sc-for></tr></sc-for></table></sc-if><sc-if value=\"{{b.img}}\" hint-placeholder-val=\"{{false}}\"><img src=\"{{b.url}}\" alt=\"{{b.alt}}\" style=\"max-width:100%;border-radius:10px\"></sc-if><sc-if value=\"{{b.miss}}\" hint-placeholder-val=\"{{false}}\"><div class=\"miss\">Image introuvable : {{b.alt}}</div></sc-if></div></sc-for><div class=\"who\"><div class=\"av\" tabindex=\"0\">{{red.i}}<span class=\"tip\">{{red.n}}</span></div><sc-if value=\"{{hasCo}}\" hint-placeholder-val=\"{{false}}\"><div class=\"av plus\" tabindex=\"0\">+<span class=\"tip\"><sc-for list=\"{{co}}\" as=\"c\" hint-placeholder-count=\"2\"><span class=\"pl\"><i>{{c.i}}</i>{{c.n}}</span></sc-for></span></div></sc-if></div></div></div><div style=\"position:sticky;bottom:0;z-index:0;font:14px Inter,sans-serif;background:#050505;padding:36px 70px 18px;border-top:1px solid #2a2a2a\"><div style=\"display:flex;gap:30px;padding-bottom:28px;border-bottom:1px solid #2a2a2a\"><div style=\"margin-right:auto;max-width:360px\"><div style=\"display:flex;align-items:center;gap:10px\"><img src=\"/img/kubo-white.png\" alt=\"\" style=\"width:44px;height:44px\"><b style=\"font:26px 'Archivo Black',sans-serif\">Kubo</b></div><div style=\"margin-top:14px;font-size:16px;line-height:1.6;color:#bbb\">Fichiers, assets, docs et projets de ton équipe au même endroit.</div><div style=\"margin-top:14px;font-family:monospace;color:#999\">[e-mail de support]</div><img src=\"/img/discord.webp\" alt=\"Discord\" style=\"width:22px;height:22px;margin-top:14px;filter:invert(.6)\"></div><div style=\"display:flex;flex-direction:column;gap:12px;width:170px\"><div style=\"color:#888\">Produit</div><div style=\"font-size:16px\">Fonctionnalités</div><div style=\"font-size:16px\">Offres</div><div style=\"font-size:16px\">Webhooks</div><div style=\"font-size:16px\">Nouveautés</div></div><div style=\"display:flex;flex-direction:column;gap:12px;width:170px\"><div style=\"color:#888\">Développeurs</div><div style=\"font-size:16px\">Documentation</div><div style=\"font-size:16px\">API</div><div style=\"font-size:16px\">Intégrations</div></div><div style=\"display:flex;flex-direction:column;gap:12px;width:170px\"><div style=\"color:#888\">Ressources</div><div style=\"font-size:16px\">Statut</div><div style=\"font-size:16px\">Support</div><div style=\"font-size:16px\">Contact</div><div style=\"font-size:16px\">Signaler un abus</div></div></div><div style=\"display:flex;flex-wrap:wrap;gap:24px;padding:18px 0;color:#999\"><span>Mentions légales</span><span>CGU</span><span>CGV</span><span>Confidentialité</span><span>Cookies</span><span>Accessibilité</span></div><div style=\"color:#999;margin-bottom:16px\">© 2026 Kubo.</div><svg viewBox=\"0 0 1094 250\" style=\"display:block;width:100%;height:250px;overflow:visible\" role=\"group\" aria-label=\"Kubo\" stroke=\"#000\" stroke-width=\"2\" stroke-linejoin=\"round\"><g class=\"cb\" onMouseEnter=\"{{hue}}\"><path class=\"t\" fill=\"#fff\" d=\"M2 172l18 -18h72l-18 18z\"/><path class=\"r\" fill=\"#555\" d=\"M74 172l18 -18v72l-18 18z\"/><path class=\"f\" fill=\"#bdbdbd\" d=\"M2 172h72v72h-72z\"/></g><g class=\"cb\" onMouseEnter=\"{{hue}}\"><path class=\"t\" fill=\"#fff\" d=\"M154 172l18 -18h72l-18 18z\"/><path class=\"r\" fill=\"#555\" d=\"M226 172l18 -18v72l-18 18z\"/><path class=\"f\" fill=\"#bdbdbd\" d=\"M154 172h72v72h-72z\"/></g><g class=\"cb\" onMouseEnter=\"{{hue}}\"><path class=\"t\" fill=\"#fff\" d=\"M2 96l18 -18h72l-18 18z\"/><path class=\"r\" fill=\"#555\" d=\"M74 96l18 -18v72l-18 18z\"/><path class=\"f\" fill=\"#bdbdbd\" d=\"M2 96h72v72h-72z\"/></g><g class=\"cb\" onMouseEnter=\"{{hue}}\"><path class=\"t\" fill=\"#fff\" d=\"M78 96l18 -18h72l-18 18z\"/><path class=\"r\" fill=\"#555\" d=\"M150 96l18 -18v72l-18 18z\"/><path class=\"f\" fill=\"#bdbdbd\" d=\"M78 96h72v72h-72z\"/></g><g class=\"cb\" onMouseEnter=\"{{hue}}\"><path class=\"t\" fill=\"#fff\" d=\"M2 20l18 -18h72l-18 18z\"/><path class=\"r\" fill=\"#555\" d=\"M74 20l18 -18v72l-18 18z\"/><path class=\"f\" fill=\"#bdbdbd\" d=\"M2 20h72v72h-72z\"/></g><g class=\"cb\" onMouseEnter=\"{{hue}}\"><path class=\"t\" fill=\"#fff\" d=\"M154 20l18 -18h72l-18 18z\"/><path class=\"r\" fill=\"#555\" d=\"M226 20l18 -18v72l-18 18z\"/><path class=\"f\" fill=\"#bdbdbd\" d=\"M154 20h72v72h-72z\"/></g><g class=\"cb\" onMouseEnter=\"{{hue}}\"><path class=\"t\" fill=\"#fff\" d=\"M283 172l18 -18h72l-18 18z\"/><path class=\"r\" fill=\"#555\" d=\"M355 172l18 -18v72l-18 18z\"/><path class=\"f\" fill=\"#bdbdbd\" d=\"M283 172h72v72h-72z\"/></g><g class=\"cb\" onMouseEnter=\"{{hue}}\"><path class=\"t\" fill=\"#fff\" d=\"M359 172l18 -18h72l-18 18z\"/><path class=\"r\" fill=\"#555\" d=\"M431 172l18 -18v72l-18 18z\"/><path class=\"f\" fill=\"#bdbdbd\" d=\"M359 172h72v72h-72z\"/></g><g class=\"cb\" onMouseEnter=\"{{hue}}\"><path class=\"t\" fill=\"#fff\" d=\"M435 172l18 -18h72l-18 18z\"/><path class=\"r\" fill=\"#555\" d=\"M507 172l18 -18v72l-18 18z\"/><path class=\"f\" fill=\"#bdbdbd\" d=\"M435 172h72v72h-72z\"/></g><g class=\"cb\" onMouseEnter=\"{{hue}}\"><path class=\"t\" fill=\"#fff\" d=\"M283 96l18 -18h72l-18 18z\"/><path class=\"r\" fill=\"#555\" d=\"M355 96l18 -18v72l-18 18z\"/><path class=\"f\" fill=\"#bdbdbd\" d=\"M283 96h72v72h-72z\"/></g><g class=\"cb\" onMouseEnter=\"{{hue}}\"><path class=\"t\" fill=\"#fff\" d=\"M435 96l18 -18h72l-18 18z\"/><path class=\"r\" fill=\"#555\" d=\"M507 96l18 -18v72l-18 18z\"/><path class=\"f\" fill=\"#bdbdbd\" d=\"M435 96h72v72h-72z\"/></g><g class=\"cb\" onMouseEnter=\"{{hue}}\"><path class=\"t\" fill=\"#fff\" d=\"M283 20l18 -18h72l-18 18z\"/><path class=\"r\" fill=\"#555\" d=\"M355 20l18 -18v72l-18 18z\"/><path class=\"f\" fill=\"#bdbdbd\" d=\"M283 20h72v72h-72z\"/></g><g class=\"cb\" onMouseEnter=\"{{hue}}\"><path class=\"t\" fill=\"#fff\" d=\"M435 20l18 -18h72l-18 18z\"/><path class=\"r\" fill=\"#555\" d=\"M507 20l18 -18v72l-18 18z\"/><path class=\"f\" fill=\"#bdbdbd\" d=\"M435 20h72v72h-72z\"/></g><g class=\"cb\" onMouseEnter=\"{{hue}}\"><path class=\"t\" fill=\"#fff\" d=\"M564 172l18 -18h72l-18 18z\"/><path class=\"r\" fill=\"#555\" d=\"M636 172l18 -18v72l-18 18z\"/><path class=\"f\" fill=\"#bdbdbd\" d=\"M564 172h72v72h-72z\"/></g><g class=\"cb\" onMouseEnter=\"{{hue}}\"><path class=\"t\" fill=\"#fff\" d=\"M640 172l18 -18h72l-18 18z\"/><path class=\"r\" fill=\"#555\" d=\"M712 172l18 -18v72l-18 18z\"/><path class=\"f\" fill=\"#bdbdbd\" d=\"M640 172h72v72h-72z\"/></g><g class=\"cb\" onMouseEnter=\"{{hue}}\"><path class=\"t\" fill=\"#fff\" d=\"M716 172l18 -18h72l-18 18z\"/><path class=\"r\" fill=\"#555\" d=\"M788 172l18 -18v72l-18 18z\"/><path class=\"f\" fill=\"#bdbdbd\" d=\"M716 172h72v72h-72z\"/></g><g class=\"cb\" onMouseEnter=\"{{hue}}\"><path class=\"t\" fill=\"#fff\" d=\"M564 96l18 -18h72l-18 18z\"/><path class=\"r\" fill=\"#555\" d=\"M636 96l18 -18v72l-18 18z\"/><path class=\"f\" fill=\"#bdbdbd\" d=\"M564 96h72v72h-72z\"/></g><g class=\"cb\" onMouseEnter=\"{{hue}}\"><path class=\"t\" fill=\"#fff\" d=\"M640 96l18 -18h72l-18 18z\"/><path class=\"r\" fill=\"#555\" d=\"M712 96l18 -18v72l-18 18z\"/><path class=\"f\" fill=\"#bdbdbd\" d=\"M640 96h72v72h-72z\"/></g><g class=\"cb\" onMouseEnter=\"{{hue}}\"><path class=\"t\" fill=\"#fff\" d=\"M716 96l18 -18h72l-18 18z\"/><path class=\"r\" fill=\"#555\" d=\"M788 96l18 -18v72l-18 18z\"/><path class=\"f\" fill=\"#bdbdbd\" d=\"M716 96h72v72h-72z\"/></g><g class=\"cb\" onMouseEnter=\"{{hue}}\"><path class=\"t\" fill=\"#fff\" d=\"M564 20l18 -18h72l-18 18z\"/><path class=\"r\" fill=\"#555\" d=\"M636 20l18 -18v72l-18 18z\"/><path class=\"f\" fill=\"#bdbdbd\" d=\"M564 20h72v72h-72z\"/></g><g class=\"cb\" onMouseEnter=\"{{hue}}\"><path class=\"t\" fill=\"#fff\" d=\"M846 172l18 -18h72l-18 18z\"/><path class=\"r\" fill=\"#555\" d=\"M918 172l18 -18v72l-18 18z\"/><path class=\"f\" fill=\"#bdbdbd\" d=\"M846 172h72v72h-72z\"/></g><g class=\"cb\" onMouseEnter=\"{{hue}}\"><path class=\"t\" fill=\"#fff\" d=\"M922 172l18 -18h72l-18 18z\"/><path class=\"r\" fill=\"#555\" d=\"M994 172l18 -18v72l-18 18z\"/><path class=\"f\" fill=\"#bdbdbd\" d=\"M922 172h72v72h-72z\"/></g><g class=\"cb\" onMouseEnter=\"{{hue}}\"><path class=\"t\" fill=\"#fff\" d=\"M998 172l18 -18h72l-18 18z\"/><path class=\"r\" fill=\"#555\" d=\"M1070 172l18 -18v72l-18 18z\"/><path class=\"f\" fill=\"#bdbdbd\" d=\"M998 172h72v72h-72z\"/></g><g class=\"cb\" onMouseEnter=\"{{hue}}\"><path class=\"t\" fill=\"#fff\" d=\"M846 96l18 -18h72l-18 18z\"/><path class=\"r\" fill=\"#555\" d=\"M918 96l18 -18v72l-18 18z\"/><path class=\"f\" fill=\"#bdbdbd\" d=\"M846 96h72v72h-72z\"/></g><g class=\"cb\" onMouseEnter=\"{{hue}}\"><path class=\"t\" fill=\"#fff\" d=\"M998 96l18 -18h72l-18 18z\"/><path class=\"r\" fill=\"#555\" d=\"M1070 96l18 -18v72l-18 18z\"/><path class=\"f\" fill=\"#bdbdbd\" d=\"M998 96h72v72h-72z\"/></g><g class=\"cb\" onMouseEnter=\"{{hue}}\"><path class=\"t\" fill=\"#fff\" d=\"M846 20l18 -18h72l-18 18z\"/><path class=\"r\" fill=\"#555\" d=\"M918 20l18 -18v72l-18 18z\"/><path class=\"f\" fill=\"#bdbdbd\" d=\"M846 20h72v72h-72z\"/></g><g class=\"cb\" onMouseEnter=\"{{hue}}\"><path class=\"t\" fill=\"#fff\" d=\"M922 20l18 -18h72l-18 18z\"/><path class=\"r\" fill=\"#555\" d=\"M994 20l18 -18v72l-18 18z\"/><path class=\"f\" fill=\"#bdbdbd\" d=\"M922 20h72v72h-72z\"/></g><g class=\"cb\" onMouseEnter=\"{{hue}}\"><path class=\"t\" fill=\"#fff\" d=\"M998 20l18 -18h72l-18 18z\"/><path class=\"r\" fill=\"#555\" d=\"M1070 20l18 -18v72l-18 18z\"/><path class=\"f\" fill=\"#bdbdbd\" d=\"M998 20h72v72h-72z\"/></g></svg></div></div>",
  css: "body{margin:0}.r{height:100vh;background:#0a0a0a;color:#ededed;font:14px Inter,sans-serif}button{font:500 13px Inter,sans-serif;background:none;color:#ededed;border:1px solid #2e2e2e;border-radius:6px;min-height:44px;padding:0 14px;cursor:pointer}a{color:inherit;text-decoration:none}.m{font-family:\"JetBrains Mono\",monospace}.r{display:flex;flex-direction:column;overflow:hidden}header,.bar,.imgs{display:flex;align-items:center;gap:8px;padding:7px 14px;border-bottom:1px solid #222}.bar,.imgs{overflow-x:auto;flex:none}.bar button,.up{white-space:nowrap;padding:0 10px}.up{display:flex;align-items:center;min-height:44px;border:1px solid #2e2e2e;border-radius:6px;cursor:pointer}.up input{position:absolute;opacity:0;width:1px}.im{display:flex;gap:6px;align-items:center;flex:none}.im img{width:40px;height:40px;object-fit:cover;border-radius:6px}.im input{width:150px;height:42px;background:#111;color:#fff;border:1px solid #333;border-radius:6px;padding:0 8px}.dim{color:#888}.badge{border:1px solid #444;border-radius:99px;padding:2px 10px;font-size:12px}.split{flex:1;min-height:0;display:grid;grid-template-rows:minmax(0,1fr)}section{display:flex;flex-direction:column;min-height:0;min-width:0}section+section{border-left:1px solid #222}.h{display:flex;align-items:center;gap:6px;padding:0 4px;color:#888;border-bottom:1px solid #1c1c1c}.eye{border:0;padding:0;width:40px}.sc{flex:1;overflow:auto}.ms{font-family:\"Material Symbols Outlined\";font-size:20px;line-height:1;font-style:normal}.code{position:relative;min-height:100%;background:#0d1117}.ln,textarea{white-space:pre-wrap;overflow-wrap:anywhere;font:13px/22px \"JetBrains Mono\",monospace}.ln{min-height:22px;padding:0 16px}.code>div{padding:12px 0 40px}textarea{position:absolute;inset:0;width:100%;height:100%;box-sizing:border-box;padding:12px 16px 40px;margin:0;border:0;resize:none;overflow:hidden;background:transparent;color:transparent;caret-color:#fff}.pv{padding:20px 28px;line-height:1.6;color:#c9c9c9}.pv h1,.pv h2,.pv b,th,summary{color:#fff}.ttl{display:flex;align-items:center;gap:10px}.ttl .ms{font-size:30px}.emo{font-size:28px}.ttl h1{margin:0;font-size:28px}.pv h2{font-size:20px;border-bottom:1px solid #222;padding-bottom:6px}.pv p{margin:6px 0}pre{background:#141414;border:1px solid #262626;border-radius:8px;padding:12px;white-space:pre-wrap}.hint{display:flex;gap:10px;border:1px solid;border-radius:10px;padding:8px 14px;margin:12px 0}.hint .ms{margin-top:8px}details{border:1px solid #2a2a2a;border-radius:10px;padding:0 14px;margin:12px 0}summary{cursor:pointer;min-height:44px;line-height:44px}.step{display:flex;gap:14px;margin:12px 0}.step i{flex:none;width:30px;height:30px;background:#000;border:1px solid #666;color:#fff;display:grid;place-items:center;font-style:normal;font-weight:700}.step p{color:#999;margin:2px 0}table{width:100%;border-collapse:collapse;margin:12px 0}th,td{text-align:left;padding:8px;border-bottom:1px solid #262626}.miss{border:1px dashed #666;border-radius:8px;padding:16px}.who{display:flex;gap:8px;margin-top:36px;padding-top:16px;border-top:1px solid #222}.av{position:relative;width:40px;height:40px;border-radius:50%;background:#2a2a2a;color:#fff;display:grid;place-items:center;font-weight:600;cursor:default}.av.plus{background:none;border:1px dashed #666}.tip{display:none;position:absolute;bottom:48px;left:0;background:#fff;color:#000;border-radius:8px;padding:6px 12px;white-space:nowrap;font-size:13px}.av:hover .tip,.av:focus .tip{display:block}.pl{display:flex;gap:8px;align-items:center;padding:3px 0}.pl i{width:22px;height:22px;border-radius:50%;background:#222;color:#fff;display:grid;place-items:center;font-style:normal;font-size:11px}.cbx{background:#1c1c1c;border-radius:10px;margin:12px 0;overflow:hidden}.cbx pre{background:none;border:0;border-radius:0;margin:0}.cbh{display:flex;justify-content:space-between;align-items:center;padding:0 4px 0 12px;border-bottom:1px solid #333;color:#aaa}.cbh button{border:0}.step i{border-radius:8px}.r{display:block;overflow-y:auto}.nav{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:8px;padding:10px 24px;background:#0a0a0a;border-bottom:1px solid #222}.doc{max-width:760px;margin:0 auto;padding:36px 24px 60px}.cb path{transition:fill .25s}.cb:hover .t{fill:hsl(var(--h,52),100%,95%)}.cb:hover .f{fill:hsl(var(--h,52),100%,89%)}.cb:hover .r{fill:hsl(var(--h,52),60%,76%)}@media(prefers-reduced-motion:reduce){.cb path{transition:none}}.nb{min-height:44px;background:none;border:0;color:#fff;font:600 15px Inter,sans-serif;cursor:pointer}.mi{display:block;border:1px solid #2a2a2a;background:#0d0d0d;border-radius:4px;padding:18px;color:#fff;text-decoration:none}.mi:hover,.mi:focus{border-color:#fff}.mi b{display:block;margin:10px 0 4px}.mi span{color:#999;font-size:13px}",
  fonts: ["https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;700&display=swap", "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined", "https://fonts.googleapis.com/css2?family=Archivo+Black&display=swap"],
  create(DCLogic) {
class Component extends DCLogic{renderVals(){const v=this.base?this.base():{},m=(this.state||{}).m;return Object.assign(v,{p:m==='p',o:m==='o',tp:()=>this.setState({m:m==='p'?'':'p'}),to:()=>this.setState({m:m==='o'?'':'o'})})}
base(){const s=this.state||{},imgs=s.imgs||[],hide=s.hide||'';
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
::`},doc=s.doc||'cgu',src=(s.srcs||{})[doc]??DOCS[doc];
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
return{hue:e=>{const H=[52,265,335,200,135,25];e.currentTarget.style.setProperty('--h',H[Math.floor(Math.random()*H.length)])},dg:()=>this.setState({doc:'guide',pub:false}),du:()=>this.setState({doc:'cgu',pub:false}),dv:()=>this.setState({doc:'cgv',pub:false}),src,lines,blocks,title:meta.title||'Sans titre',desc:meta.description||'',file:slug(meta.title||'page')+'.md',warn,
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
