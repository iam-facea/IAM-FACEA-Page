import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import { mkdir, mkdtemp, rm } from 'node:fs/promises';
import { createServer as netServer } from 'node:net';
import { once } from 'node:events';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const root = fileURLToPath(new URL('../', import.meta.url));
const chromeBin = process.env.CHROME_BIN;
assert.ok(chromeBin, 'Set CHROME_BIN to the Chrome executable');
process.chdir(root);
const scratch = await mkdtemp(join(tmpdir(), 'iam-facea-editor-test-'));
const key='fixture-public-key', ep='/functions/v1/editor-publications', cursor='opaque+/=';
const ids={editor:'11111111-1111-4111-8111-111111111111',noneditor:'22222222-2222-4222-8222-222222222222'};
const encode=x=>Buffer.from(JSON.stringify(x)).toString('base64url');const exp=Math.floor(Date.now()/1000)+3600;
const jwt=Object.fromEntries(Object.entries(ids).map(([k,sub])=>[k,`${encode({alg:'HS256',typ:'JWT'})}.${encode({sub,exp,aud:'authenticated'})}.Zml4dHVyZQ`]));
const item={id:ids.editor,title:'Fixture draft only',description:'Synthetic read-only',category:'Misión',publicationDate:'2026-01-01',status:'draft',createdAt:'2026-01-01T00:00:00Z',updatedAt:'2026-01-01T00:00:00Z',publishedAt:null,image:null};
const items=[item,{...item,id:ids.noneditor,title:'Fixture published',category:'Comunidad',status:'published',publishedAt:item.createdAt}];
function driver({width,flow}){
  let result={steps:[],uncaught:[],consoleErrors:[],geometry:[]};
  addEventListener('error',e=>{if(e instanceof ErrorEvent)result.uncaught.push(e.message)});
  addEventListener('unhandledrejection',e=>result.uncaught.push(String(e.reason)));
  const error=console.error.bind(console);console.error=(...args)=>{result.consoleErrors.push(args.map(String).join(' '));error(...args)};
  const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  const check=(condition,label)=>{if(!condition)throw new Error(label);result.steps.push(label)};
  const wait=async(fn,label)=>{for(let i=0;i<160;i++){if(fn())return;await sleep(50)}throw new Error(`Timed out: ${label}`)};
  const q=s=>document.querySelector(s), qa=s=>[...document.querySelectorAll(s)];
  const click=s=>{const e=typeof s==='string'?q(s):s;if(!e||!e.getClientRects().length||e.disabled)throw new Error(`Unavailable click: ${s}`);e.click()};
  const labelOf=e=>{const copy=e.cloneNode(true);copy.querySelectorAll('[aria-hidden="true"]').forEach(node=>node.remove());return copy.textContent.trim()};
  const button=s=>qa('button').find(e=>labelOf(e)===s);
  const glyph=(within,name)=>within?.querySelector(`[data-symbol="${name}"]`);
  const titles=()=>qa('main section article h2').map(e=>e.textContent);
  const stats=()=>fetch('/__request-log').then(r=>r.json());
  const protectedCalls=async()=>(await stats()).filter(r=>r.path==='/functions/v1/editor-publications');
  const measure=(kind,cols)=>{const nav=q('nav');const grid=q('main section.grid');const m={kind,inner:innerWidth,client:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,nav:nav&&getComputedStyle(nav).backgroundColor,cols:grid&&getComputedStyle(grid).gridTemplateColumns.split(' ').length};result.geometry.push(m);check((width===320?m.inner===320:m.inner>=1200)&&m.scroll<=m.client&&(!cols||m.cols===cols),`geometry ${kind}: ${JSON.stringify(m)}`)};
  const login=()=>location.pathname==='/login'&&q('form button:not([type="button"]):not(:disabled)');
  const alert=()=>q('main [role="alert"] p, main p[role="alert"]')?.textContent;
  const submit=(account,password='synthetic-password')=>{q('[name=email]').value=`${account}@example.test`;q('[name=password]').value=password;click('form button:not([type=button])')};
  const forbidden='Esta cuenta no tiene acceso a las publicaciones editoriales.';
  const captureSearch=()=>{
    const input=q('.publication-filter-search input');
    const style=getComputedStyle(input);
    const {width:inputWidth}=input.getBoundingClientRect();
    return {inputWidth, visual:[style.backgroundColor,style.borderColor,style.borderWidth,style.borderRadius,style.height,style.padding,style.fontSize]};
  };
  const badgeStyle=(date,category,screen)=>{
    const styles=[getComputedStyle(date),getComputedStyle(category)];
    const actual=styles.map(style=>[style.backgroundColor,style.borderTopColor,style.backdropFilter]);
    const expected=[['rgba(0, 0, 0, 0.55)','rgba(255, 255, 255, 0.15)','blur(12px)'],['rgba(255, 255, 255, 0.15)','rgba(255, 255, 255, 0.25)','blur(12px)']];
    check(JSON.stringify(actual)===JSON.stringify(expected),`${screen} date and category match the design's translucent backgrounds, borders and blur: ${JSON.stringify(actual)}`);
  };
  void (async()=>{
        const trigger=(prefix)=>qa('button[aria-haspopup="menu"]').find(el=>labelOf(el).startsWith(prefix));
        const menu=()=>q('[role="menu"]');
        const item=label=>qa('[role="menuitemradio"]').find(el=>labelOf(el)===label);
    try {
      if (flow === 'public') {
        await wait(()=>location.pathname==='/publicaciones'&&q('.publication-list-card'),'public list loaded');
        result.search=captureSearch();
        const publicDate=q('.publication-list-card time');badgeStyle(publicDate,publicDate.nextElementSibling,'public listing');
        check(glyph(trigger('Categoría:'),'category')&&glyph(trigger('Ordenar:'),'sort'),'original public category and sort glyphs');
        check(!q('.publication-list-filter select'),'public filters are popovers');
        const publicCalls=async()=>(await stats()).filter(r=>r.path==='/functions/v1/publications');
        const beforePublic=(await publicCalls()).length;
        click(trigger('Ordenar:'));await wait(()=>item('Más antiguos'),'public order choices open');
        check(glyph(item('Más antiguos'),'history')&&glyph(item('Más recientes'),'schedule')&&glyph(item('Más recientes'),'check'),'original public order glyphs and selected check');
        click(item('Más antiguos'));await wait(()=>q('.publication-list-featured h2')?.textContent==='Fixture old public','public oldest sort');
        click(trigger('Categoría:'));await wait(()=>item('Misión'),'public category choices');
        check(glyph(item('Misión'),'public'),'original public mission glyph');
        click(item('Misión'));await wait(()=>qa('.publication-list-card').length===1&&q('.publication-list-featured h2')?.textContent==='Fixture recent public','public category filter');
        check((await publicCalls()).length===beforePublic&&(await publicCalls()).every(r=>!r.apiKey&&!r.who),'public controls send no extra requests; list stays anonymous');
      } else {
        await wait(login,'anonymous direct route redirects');check((await protectedCalls()).length===0&&titles().length===0,'direct anonymous Login, no protected GET/cards');
        click('nav a[href="/"]');await wait(()=>q('#inicio h1'),'back to Landing');click('button[aria-controls=landing-menu]');await wait(()=>q('#landing-menu a[href="/login"]')?.getClientRects().length,'open Landing menu');const menuLink=q('#landing-menu a[href="/login"]');const r=menuLink.getBoundingClientRect();check(r.left>=0&&r.right<=innerWidth&&document.elementFromPoint((r.left+r.right)/2,(r.top+r.bottom)/2)?.closest('a')===menuLink,'visible, hit-testable Landing sign-in');click(menuLink);await wait(login,'Landing menu opens Login');measure('login');
        check(qa('main a').length===0,'Login has no registration/recovery links');
        check(glyph(q('form button[type="button"]'),'visibility')&&glyph(q('form button:not([type="button"])'),'arrow_forward')&&glyph(q('nav'),'arrow_back'),'Login uses the exact HTML action glyphs');
        click('form button[type=button]');await wait(()=>q('[name=password]').type==='text','password visibility on');result.steps.push('password visibility on');click('form button[type=button]');await wait(()=>q('[name=password]').type==='password','password visibility off');result.steps.push('password visibility off');
        click('form button:not([type=button])');check((await stats()).every(r=>!r.path.startsWith('/auth/')),'empty credential form did not post');
        submit('editor','invalid-synthetic-password');await wait(alert,'bad-password alert');check(alert()==='No pudimos iniciar sesión. Revisá tus datos e intentá nuevamente.'&&(await protectedCalls()).length===0,'bad password exact alert; no protected GET');
        submit('editor');await wait(()=>location.pathname==='/editor/publicaciones'&&titles().length===2,'authorized editorial listing');
        check(titles().join('|')==='Fixture draft only|Fixture published','editor received draft and published cards');
        result.search=captureSearch();
        const cards=()=>qa('main section article');
        check(glyph(q('nav'),'add')&&glyph(q('nav'),'account_circle'),'original editor header and profile glyphs');
        const header=q('nav');
        const create=Array.from(header.querySelectorAll('button:disabled')).find(el=>labelOf(el)==='Nueva publicación');
        const profile=header.querySelector('button[aria-label="Perfil"]');
        check(create&&profile?.disabled===true,'new and profile controls are visible but disabled');
        const brand=header.querySelector('img').getBoundingClientRect(), back=header.querySelector('a').getBoundingClientRect();
        const heading=header.querySelector(':scope > span').getBoundingClientRect(), nav=header.getBoundingClientRect();
        const createRect=create.getBoundingClientRect(), profileRect=profile.getBoundingClientRect();
        const center=rect=>(rect.left+rect.right)/2, centerY=rect=>(rect.top+rect.bottom)/2;
        const order=`brand=${brand.left}, back=${back.left}, title=${heading.left}, create=${createRect.left}, profile=${profileRect.left}`;
        check(brand.left>=nav.left&&brand.right<=back.left&&back.right<=createRect.left&&createRect.right<=profileRect.left&&profileRect.right<=nav.right,
          `editor header brand/back first and new/profile last without overlap: ${order}`);
        if(width===1280) check(back.right<=heading.left&&heading.right<=createRect.left&&Math.abs(center(heading)-center(nav))<2&&Math.abs(centerY(heading)-centerY(createRect))<3,
          `desktop editor header has the title centered on the same row: ${order}`);
        check(cards()[0].textContent.includes('Borrador')&&cards()[1].textContent.includes('Publicada'),'real card statuses');
        check(cards().every(card=>card.textContent.includes('Editada por')&&card.textContent.includes('--')),'cards expose unavailable editor attribution as --');
        const editorialDate=cards()[0].querySelector('time[datetime="2026-01-01"]');
        check(editorialDate?.textContent.trim()&&cards()[0].textContent.includes('Misión'),'date and category use backend data');
        badgeStyle(editorialDate,editorialDate.nextElementSibling,'editorial listing');
        const moreTrigger=cards()[0].querySelector('button[aria-label^="Acciones de"]');check(glyph(moreTrigger,'more_vert'),'card overflow uses the original HTML glyph');click(moreTrigger);
        await wait(()=>cards()[0].querySelectorAll('button:disabled').length===4,'four visible disabled card actions');
        const cardActions=[...cards()[0].querySelectorAll('button:disabled')];
        check(cardActions.map(labelOf).join('|')==='Editar publicación|Vista previa|Cambiar estado|Eliminar publicación','card menu matches design and cannot invoke unavailable actions');
        check(['edit','visibility','sync','delete'].every((name,index)=>glyph(cardActions[index],name)),'card actions use the exact original HTML glyphs');
        cards()[0].querySelector('button:disabled').click();check(location.pathname==='/editor/publicaciones'&&(await protectedCalls()).length===1,'disabled action does not navigate or request data');
        click(moreTrigger);await wait(()=>!cards()[0].querySelector('button:disabled'),'card menu closes on toggle');
        measure('editorial',width===1280?3:1);
        check([['Categoría:','category'], ['Estado:','tune'], ['Ordenar:','sort']].every(([prefix,name])=>glyph(trigger(prefix),name)), 'editorial dropdowns use the original HTML glyphs');
        click(trigger('Categoría:'));await wait(()=>item('Comunidad'),'category options open');
        check(item('Todas').getAttribute('aria-checked')==='true','category default is marked');
        click(trigger('Estado:'));await wait(()=>item('Borrador'),'status options open');check(!item('Comunidad')&&qa('[role="menu"]').length===1,'one menu open at a time');
        const rect=menu().getBoundingClientRect(), triggerRect=trigger('Estado:').getBoundingClientRect();
        check(rect.left>=-1&&rect.right<=document.documentElement.clientWidth+1&&rect.top>=triggerRect.bottom-1,'status menu fits viewport and opens below trigger');
        click(item('Borrador'));await wait(()=>titles().join('|')==='Fixture draft only'&&!menu(),'draft filter changed and closed menu');
        check(trigger('Estado:').textContent.includes('Borrador'),'selected value in the trigger');
        click(trigger('Estado:'));await wait(()=>item('Borrador')?.getAttribute('aria-checked')==='true','draft marked on reopening');
        menu().dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));await wait(()=>!menu()&&document.activeElement===trigger('Estado:'),'Escape closes and restores focus');
        click(trigger('Estado:'));await wait(()=>item('Todos'),'status reset choices');click(item('Todos'));await wait(()=>titles().length===2,'show all statuses');
        click(trigger('Categoría:'));await wait(()=>item('Comunidad'),'category options open again');click(item('Comunidad'));await wait(()=>titles().join('|')==='Fixture published','category still filters loaded items');
        click(trigger('Categoría:'));await wait(()=>item('Todas'),'category reset choices');click(item('Todas'));await wait(()=>titles().length===2,'show all categories');
        click(trigger('Ordenar:'));await wait(()=>item('Categoría'),'order choices');click(item('Categoría'));await wait(()=>titles().join('|')==='Fixture published|Fixture draft only','category sort uses loaded items');
        click(trigger('Ordenar:'));await wait(menu,'show order menu');q('main h1').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));await wait(()=>!menu(),'outside click closes menu');
        check((await protectedCalls()).length===1,'local filters and sorting sent no extra GET');
        click(button('Cargar más publicaciones'));await wait(alert,'editor pagination denial');check(alert()===forbidden&&titles().length===0,'editor pagination 403 purges displayed cards and exact alert');
        click(button('Reintentar'));await wait(()=>titles().length===2,'authorized retry restores cards');click(button('Cerrar sesión'));await wait(login,'signout');check(titles().length===0,'signout returns Login, no retained cards');
        if (width === 320) check(q('main [role="status"]')?.textContent.includes('No se pudo revocar'), 'public API revocation failure shown after local sign-out');
        check(!Object.values(localStorage).some(value=>value.includes('fixture-editor')), 'no editor refresh token remains after logout');
        const readsAfterSignOut=(await protectedCalls()).length;
        history.pushState(null,'','/editor/publicaciones');dispatchEvent(new PopStateEvent('popstate'));
        await wait(login,'revisiting editor after sign-out returns Login');
        check((await protectedCalls()).length===readsAfterSignOut,'revisiting editor cannot issue another protected GET');
        submit('noneditor');await wait(alert,'noneditor denial');check(alert()===forbidden&&titles().length===0&&!document.body.innerText.includes('Fixture draft only'),'noneditor forbidden alert, no protected cards');
        check(!Object.values(localStorage).some(v=>v.includes('Fixture draft only')),'no protected cards persisted in localStorage');
        click('nav a[href="/"]');await wait(()=>q('#inicio h1'),'editor header returns Landing');check(location.pathname==='/','editor header links to Landing');
        await wait(()=>q('[data-position="active"] time'),'Landing featured publication loaded');
        const landingDate=q('[data-position="active"] time').parentElement;
        badgeStyle(landingDate,landingDate.nextElementSibling,'Landing');
      }
    } catch(e){result.failure=String(e)}
    await fetch('/__result',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(result)});
  })();
}
async function run(mode, flow) {
 const width = mode === 'desktop' ? 1280 : 320;
 const profile = await mkdtemp(join(scratch, `${mode}-`));
 const reservation=netServer();reservation.listen(0,'127.0.0.1');await once(reservation,'listening');const port=reservation.address().port;await new Promise(res=>reservation.close(res));
 const origin = `http://127.0.0.1:${port}`;
 const entryRoute = flow === 'public' ? '/publicaciones' : '/editor/publicaciones';
 const requests=[];let result, hold, server, chrome;const stderr=[];
 function doneHold(){if(hold&&!hold.writableEnded){hold.statusCode=204;hold.end()}}
 try {
  server=await createServer({root,envDir:false,cacheDir:join(profile,'vite-cache'),server:{host:'127.0.0.1',port,strictPort:true,hmr:false},define:{'import.meta.env.VITE_SUPABASE_URL':JSON.stringify(origin),'import.meta.env.VITE_SUPABASE_ANON_KEY':JSON.stringify(key)},plugins:[{name:'fixture-dom',transformIndexHtml(){return [{tag:'script',children:`localStorage.setItem('i18nextLng','es');(${driver.toString()})(${JSON.stringify({width,flow})})`,injectTo:'head-prepend'},{tag:'img',attrs:{src:'/__hold',alt:'',hidden:true},injectTo:'body'}]},configureServer(vite){vite.middlewares.use(async(req,res,next)=>{
   const u=new URL(req.url,origin), path=u.pathname;
   res.setHeader('Content-Security-Policy',`default-src 'self' data: blob:; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; font-src 'self' data:; base-uri 'self'; form-action 'self'`);
   const respond=(status,body)=>{res.statusCode=status;res.setHeader('Content-Type','application/json');res.end(body===undefined?undefined:JSON.stringify(body))};
   if(path==='/__viewport'){res.setHeader('Content-Type','text/html');return res.end(`<!doctype html><iframe title="Mobile viewport" src="${entryRoute}" width="320" height="800"></iframe>`);}
   if(path==='/__hold'){hold=res;if(result)doneHold();return;}
   if(path==='/__request-log')return respond(200,requests);
   if(path==='/__result'){const parts=[];for await(const part of req)parts.push(part);result=JSON.parse(Buffer.concat(parts));respond(204);doneHold();return;}
   if(!path.startsWith('/auth/v1/')&&!path.startsWith('/functions/v1/'))return next();
   const who=Object.keys(jwt).find(k=>req.headers.authorization===`Bearer ${jwt[k]}`)??null;
   const entry={method:req.method,path,query:[...u.searchParams],who,apiKey:req.headers.apikey===key};requests.push(entry);
   const respondApi=(status,body)=>{entry.status=status;respond(status,body)};
   if(path==='/auth/v1/token'&&req.method==='POST'&&u.searchParams.get('grant_type')==='password'){
      const parts=[];for await(const part of req)parts.push(part);const {email,password}=JSON.parse(Buffer.concat(parts));const account=Object.keys(ids).find(k=>email===`${k}@example.test`);entry.account=account??null;
      if(!entry.apiKey||password!=='synthetic-password'||!account)return respondApi(400,{code:'invalid_credentials',msg:'Invalid login credentials'});
      return respondApi(200,{access_token:jwt[account],refresh_token:`fixture-${account}`,expires_in:3600,expires_at:exp,token_type:'bearer',user:{id:ids[account],email,aud:'authenticated',role:'authenticated'}});
   }
   if(path==='/auth/v1/logout'&&req.method==='POST'&&who)return mode==='mobile' ? respondApi(503,{message:'Synthetic revocation unavailable'}) : respondApi(204);
   if(path===ep&&req.method==='GET'){
      if(!entry.apiKey||!who)return respondApi(401,{error:'Authentication required'});
      if(who!=='editor'||u.searchParams.has('cursor'))return respondApi(403,{error:'Forbidden'});
      return respondApi(200,{items,nextCursor:cursor});
   }
    if(path==='/functions/v1/publications')return respondApi(200,{items:[
      {id:ids.editor,title:'Fixture recent public',description:'Recent',category:'Misión',publicationDate:'2026-01-01',imageUrl:'data:image/gif;base64,R0lGODlhAQABAAAAACw='},
      {id:ids.noneditor,title:'Fixture old public',description:'Older',category:'Comunidad',publicationDate:'2025-01-01',imageUrl:'data:image/gif;base64,R0lGODlhAQABAAAAACw='},
    ],nextCursor:null});
   return respondApi(404,{});
  })}}]});
  await server.listen();
  const local=join(profile,'LocalAppData'),roaming=join(profile,'RoamingAppData');await mkdir(local);await mkdir(roaming);
  chrome=spawn(chromeBin,['--headless=new','--no-first-run','--no-default-browser-check','--disable-background-networking','--disable-component-update','--disable-sync','--disable-default-apps','--proxy-server=http://127.0.0.1:1','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE localhost, EXCLUDE 127.0.0.1',`--user-data-dir=${profile}`,`--window-size=${width},900`,'--dump-dom','--timeout=17000',`${origin}${mode==='mobile'?'/__viewport':entryRoute}`],{stdio:['ignore','pipe','pipe'],env:{...process.env,LOCALAPPDATA:local,APPDATA:roaming}});
  chrome.stdout.resume();
  chrome.stderr.on('data', chunk => stderr.push(String(chunk).trim()));
  const [exit] = await once(chrome, 'close');
  assert.equal(exit, 0, stderr.join('\n'));
  assert.ok(result, `Chrome returned no page-driver evidence: ${JSON.stringify({mode,flow,requests,stderr})}`);
  assert.equal(result.failure, undefined);
  assert.deepEqual(result.uncaught, []);
  assert.deepEqual(requests.filter(r => r.path === ep).map(r => [r.method, r.who, r.apiKey, r.query, r.status]), flow === 'public' ? [] : [
    ['GET', 'editor', true, [], 200],
    ['GET', 'editor', true, [['cursor', cursor]], 403],
    ['GET', 'editor', true, [], 200],
    ['GET', 'noneditor', true, [], 403],
  ]);
  assert.deepEqual(requests.filter(r=>r.path==='/auth/v1/logout').map(r=>[r.query,r.status]),
    flow==='public' ? [] : [[[['scope','local']],mode==='mobile' ? 503 : 204]]);
  console.log(`${flow} ${mode}: ${result.steps.join('; ')}`);
  return result.search;
 } finally {
  doneHold();
  if (chrome?.pid && chrome.exitCode === null && chrome.signalCode === null) {
    const stopped = once(chrome, 'exit');
    chrome.kill();
    await stopped;
  }
  await server?.close();
 }
}

try {
  for (const mode of ['desktop', 'mobile']) {
    const editorialSearch = await run(mode, 'editorial');
    const publicSearch = await run(mode, 'public');
    assert.deepEqual(publicSearch.visual, editorialSearch.visual, `${mode}: the public search matches editorial styling`);
    if (mode === 'desktop') assert.ok(publicSearch.inputWidth > editorialSearch.inputWidth, 'desktop: public search uses the extra filter column space');
    console.log(`${mode}: matching search style (public ${publicSearch.inputWidth}px, editorial ${editorialSearch.inputWidth}px)`);
  }
} finally {
  await rm(scratch, { recursive: true, force: true, maxRetries: 3, retryDelay: 100 });
}
