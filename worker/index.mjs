const zoneIds = ['1','2','3','4','5','6'];

function isAuthorizedAccount(request, env) {
  const email = request.headers.get('oai-authenticated-user-email')?.toLowerCase();
  const allowed = (env.ADMIN_EMAILS ?? '').toLowerCase().split(',').map(value => value.trim());
  return Boolean(request.headers.get('oai-authenticated-user-id') && email && allowed.includes(email));
}

const encoder = new TextEncoder();
const cookieName = '__Host-ruta-admin';
const sessionSeconds = 4 * 60 * 60;

const hex = bytes => Array.from(new Uint8Array(bytes), byte=>byte.toString(16).padStart(2,'0')).join('');

function equalDigest(received, expected) {
  if (received.length!==expected?.length) return false;
  let difference=0;
  for (let index=0; index<received.length; index++) difference |= received.charCodeAt(index)^expected.charCodeAt(index);
  return difference===0;
}

async function sessionKey(env) {
  return crypto.subtle.importKey('raw',encoder.encode(env.ADMIN_SESSION_KEY),{name:'HMAC',hash:'SHA-256'},false,['sign','verify']);
}

async function hasAdminSession(request, env) {
  if (!env.ADMIN_SESSION_KEY) return false;
  const cookie = request.headers.get('Cookie')?.match(/(?:^|;\s*)__Host-ruta-admin=(\d{10})\.([a-f0-9]{64})(?:;|$)/);
  if (!cookie || Number(cookie[1])<=Date.now()/1000) return false;
  const userId = request.headers.get('oai-authenticated-user-id');
  const signature = Uint8Array.from(cookie[2].match(/../g), pair=>parseInt(pair,16));
  return crypto.subtle.verify('HMAC',await sessionKey(env),signature,encoder.encode(userId+':'+cookie[1]));
}

const sessionCookie = (value,maxAge) => cookieName+'='+value+'; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age='+maxAge;

function redirect(path, status=303, cookie) {
  const headers = {'Location':path,'Cache-Control':'no-store'};
  if (cookie) headers['Set-Cookie']=cookie;
  return new Response(null,{status,headers});
}

function loginPage(error=false) {
  const [type,html] = assets['/admin/login'];
  return new Response(html.replace('{{error}}',error ? '<p role="alert">ID o contraseña incorrectos.</p>' : ''),{
    status:error ? 401 : 200,
    headers:{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Content-Security-Policy':"frame-ancestors 'none'; form-action 'self'"}
  });
}

async function login(request, env, url) {
  if (request.headers.get('Origin')!==url.origin ||
      !request.headers.get('Content-Type')?.startsWith('application/x-www-form-urlencoded')) {
    return new Response('Solicitud inválida.',{status:400});
  }
  if (!env.ADMIN_LOGIN_ID || !env.ADMIN_PASSWORD_HASH || !env.ADMIN_SESSION_KEY) {
    return new Response('El acceso administrativo todavía no está configurado.',{status:503});
  }
  const body=await request.text();
  if (body.length>1024) return new Response('Solicitud demasiado grande.',{status:413});
  const form = new URLSearchParams(body);
  const password = form.get('password') ?? '';
  const digest = hex(await crypto.subtle.digest('SHA-256',encoder.encode(password)));
  if (!equalDigest(digest,env.ADMIN_PASSWORD_HASH) || form.get('id')!==env.ADMIN_LOGIN_ID) return loginPage(true);
  const expiry = Math.floor(Date.now()/1000)+sessionSeconds;
  const userId = request.headers.get('oai-authenticated-user-id');
  const signature = hex(await crypto.subtle.sign('HMAC',await sessionKey(env),encoder.encode(userId+':'+expiry)));
  return redirect('/admin/',303,sessionCookie(expiry+'.'+signature,sessionSeconds));
}

const json = (data, status = 200) => Response.json(data, {
  status,
  headers: {'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}
});

function asset(path) {
  const entry = assets[path];
  if (!entry) return new Response('Página no encontrada.', {status:404});
  const [type, content] = entry;
  const body = type==='application/zip' ? Uint8Array.from(atob(content), char => char.charCodeAt(0)) : content;
  const headers = {'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
  if (type==='application/zip') headers['Content-Disposition']='attachment; filename="ruta-mayorista.zip"';
  return new Response(body,{headers});
}

function validate(value) {
  if (!value || !Array.isArray(value.items) || !Array.isArray(value.offer)) return false;
  const text = (entry, max) => typeof entry==='string' && entry.trim().length>0 && entry.length<=max;
  return value.items.length<=30 && value.items.every(item=>text(item,70))
    && value.offer.length===3 && value.offer.every(item=>text(item,80))
    && /^(?:-|−)(?:[1-9][0-9]?|100)%$/.test(value.offer[2]);
}

async function catalog(env) {
  const entries = await Promise.all(zoneIds.map(async id=>{
    const object = await env.BUCKET.get('pasillo-'+id+'.json');
    return [id, object ? await object.json() : null];
  }));
  return Object.fromEntries(entries.filter(([,value])=>value));
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    const authorizedAccount = isAuthorizedAccount(request,env);

    if (path==='/admin' || path.startsWith('/admin/') || path.startsWith('/codigo')) {
      if (!authorizedAccount) {
        if (request.headers.get('oai-authenticated-user-id')) return new Response('Acceso exclusivo para administradores.',{status:403});
        const next = path.startsWith('/codigo') ? path : '/admin/';
        return redirect('/signin-with-chatgpt?returnTo='+encodeURIComponent(next),302);
      }
      if (path.startsWith('/codigo') && request.method==='GET') return asset(path==='/codigo' ? '/codigo/' : path);
      if (path==='/admin/login' && request.method==='POST') return login(request,env,url);
      if (path==='/admin/logout' && request.method==='POST') {
        if (request.headers.get('Origin')!==url.origin) return new Response('Solicitud inválida.',{status:400});
        return redirect('/',303,sessionCookie('',0));
      }
      if (request.method!=='GET') return new Response('Método no permitido.',{status:405});
      if (!(await hasAdminSession(request,env))) return loginPage();
      if (path==='/admin' || path==='/admin/' || path==='/admin/login') return asset('/admin/');
      return new Response('Página no encontrada.',{status:404});
    }
    if (path==='/api/catalog' && request.method==='GET') {
      try { return json(await catalog(env)); }
      catch { return json({error:'No se pudo cargar el catálogo.'},503); }
    }
    if (path.startsWith('/api/catalog/') && request.method==='PUT') {
      if (!authorizedAccount || !(await hasAdminSession(request,env))) return json({error:'Acceso exclusivo para administradores.'},403);
      if (request.headers.get('Origin')!==url.origin || !request.headers.get('Content-Type')?.startsWith('application/json')) {
        return json({error:'Solicitud inválida.'},400);
      }
      const id=path.split('/').at(-1);
      if (!zoneIds.includes(id)) return json({error:'Pasillo desconocido.'},404);
      let value;
      try {
        const body=await request.text();
        if (body.length>8192) return json({error:'El contenido supera el límite permitido.'},413);
        value=JSON.parse(body);
      } catch { return json({error:'Formato inválido.'},400); }
      if (!validate(value)) return json({error:'Revisa los productos y el descuento (por ejemplo -15%).'},400);
      try {
        await env.BUCKET.put('pasillo-'+id+'.json',JSON.stringify({
          items:[...new Set(value.items.map(item=>item.trim()))],
          offer:value.offer.map(item=>item.trim())
        }));
        return json({saved:true});
      } catch { return json({error:'No se pudo guardar el pasillo.'},503); }
    }
    if (request.method!=='GET') return new Response('Método no permitido.',{status:405});
    if (path==='/admin.js' && (!authorizedAccount || !(await hasAdminSession(request,env)))) return new Response('Acceso denegado.',{status:403});
    return asset(path);
  }
};
