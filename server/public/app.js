/**
 * PORTAL DE GARANTIAS BORGWARNER DO BRASIL — CLIENTE SPA UNIFICADO
 * Alinhado 100% com o protótipo caio-oliveira-portal-garantias.html
 * 
 * Organizado em 3 Módulos Corporativos:
 * 1. Módulo Distribuidor / Fornecedor
 * 2. Módulo Qualidade BorgWarner (Planta Itatiba/SP)
 * 3. Módulo Transportadora (Logística Reversa)
 * 
 * Regras Invioláveis:
 * - Zero Emojis (catálogo vetorial SVG limpo)
 * - Diretrizes Fiscais (CFOP 5949 SP / 6949 Interestadual, 1 item por NF)
 * - SLA de 30 dias iniciado no recebimento físico de Itatiba
 * - Laudo Técnico Oficial de Garantia
 */

// =========================================================
// 1. CATÁLOGO DE ÍCONES VETORIAIS SVG (PADRÃO CORPORATIVO BORGWARNER)
// =========================================================
const ICONS = {
  check: '<svg class="svg-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>',
  alert: '<svg class="svg-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>',
  info: '<svg class="svg-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>',
  x: '<svg class="svg-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>',
  truck: '<svg class="svg-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>',
  package: '<svg class="svg-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>',
  calendar: '<svg class="svg-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>',
  file: '<svg class="svg-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>',
  search: '<svg class="svg-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>',
  flask: '<svg class="svg-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v7.31L4.69 19.3A2 2 0 0 0 6.34 22h11.32a2 2 0 0 0 1.65-2.7L14 9.31V2"></path><line x1="8.5" y1="2" x2="15.5" y2="2"></line></svg>',
  chart: '<svg class="svg-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="20" x2="12" y2="10"></line><line x1="18" y1="20" x2="18" y2="4"></line><line x1="6" y1="20" x2="6" y2="16"></line></svg>',
  bell: '<svg class="svg-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>',
  logout: '<svg class="svg-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>',
  camera: '<svg class="svg-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></svg>',
  building: '<svg class="svg-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect><line x1="9" y1="22" x2="9" y2="22.01"></line><line x1="15" y1="22" x2="15" y2="22.01"></line></svg>',
  compass: '<svg class="svg-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon></svg>',
  clock: '<svg class="svg-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>',
  image: '<svg class="svg-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>',
  scale: '<svg class="svg-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"></path><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"></path><path d="M7 21h10"></path><path d="M12 3v18"></path><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"></path></svg>',
  plus: '<svg class="svg-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>',
  arrowRight: '<svg class="svg-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>',
  arrowLeft: '<svg class="svg-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>',
  grid: '<svg class="svg-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>',
  list: '<svg class="svg-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>',
  upload: '<svg class="svg-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>',
  trash: '<svg class="svg-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>',
  print: '<svg class="svg-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>',
  user: '<svg class="svg-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>',
  edit: '<svg class="svg-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>',
  video: '<svg class="svg-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"></polygon><rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect></svg>',
  lock: '<svg class="svg-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>',
  chevronLeft: '<svg class="svg-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>',
  chevronRight: '<svg class="svg-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>'
};

function getIcon(name, size = 16) {
  const raw = ICONS[name] || ICONS.info;
  return raw.replace(/width="\d+" height="\d+"/, `width="${size}" height="${size}"`);
}
window.getIcon = getIcon;

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
window.escapeHtml = escapeHtml;

function formatCurrency(val) {
  const n = Number(val) || 0;
  return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function formatDate(isoStr) {
  if (!isoStr) return '—';
  try {
    if (/^\d{4}-\d{2}-\d{2}$/.test(String(isoStr))) {
      const [year, month, day] = String(isoStr).split('-');
      return `${day}/${month}/${year}`;
    }
    const d = new Date(isoStr);
    if (Number.isNaN(d.getTime())) return isoStr;
    return d.toLocaleDateString('pt-BR');
  } catch (e) {
    return isoStr;
  }
}

function getPhotoUrl(w, num) {
  if (!w) return null;
  if (w[`photo_${num}_url`] && typeof w[`photo_${num}_url`] === 'string' && w[`photo_${num}_url`].trim()) {
    return w[`photo_${num}_url`].trim();
  }
  if (w.photos && w.photos[num - 1]) {
    const p = w.photos[num - 1];
    const url = typeof p === 'string' ? p : (p && p.url);
    if (url && typeof url === 'string' && url.trim()) return url.trim();
  }
  return null;
}
window.getPhotoUrl = getPhotoUrl;

function isVideoUrl(url) {
  if (!url || typeof url !== 'string') return false;
  const clean = url.split('?')[0].toLowerCase();
  return clean.endsWith('.mp4') || clean.endsWith('.webm') || clean.endsWith('.mov') || clean.endsWith('.m4v') || clean.endsWith('.avi');
}
window.isVideoUrl = isVideoUrl;

function captureVideoThumbnail(file) {
  return new Promise((resolve) => {
    if (!file) return resolve(null);
    try {
      const video = document.createElement('video');
      video.preload = 'metadata';
      video.muted = true;
      video.playsInline = true;
      const objectUrl = URL.createObjectURL(file);
      video.src = objectUrl;

      let isCleanedUp = false;
      const cleanup = () => {
        if (isCleanedUp) return;
        isCleanedUp = true;
        try {
          URL.revokeObjectURL(objectUrl);
        } catch (_) {}
        video.src = '';
        video.load();
      };

      const timeoutId = setTimeout(() => {
        cleanup();
        resolve(null);
      }, 7000);

      video.onloadedmetadata = () => {
        let seekTime = 1.0;
        if (video.duration && !isNaN(video.duration) && video.duration > 0) {
          seekTime = video.duration > 1.5 ? 1.0 : (video.duration * 0.25);
        }
        video.currentTime = seekTime;
      };

      video.onseeked = () => {
        try {
          const width = video.videoWidth || 640;
          const height = video.videoHeight || 360;
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            clearTimeout(timeoutId);
            cleanup();
            resolve(null);
            return;
          }
          ctx.drawImage(video, 0, 0, width, height);

          canvas.toBlob((blob) => {
            clearTimeout(timeoutId);
            cleanup();
            if (!blob) {
              resolve(null);
              return;
            }
            const thumbName = `thumb_${Date.now()}.jpg`;
            const thumbFile = new File([blob], thumbName, { type: 'image/jpeg' });
            resolve(thumbFile);
          }, 'image/jpeg', 0.85);
        } catch (err) {
          clearTimeout(timeoutId);
          cleanup();
          resolve(null);
        }
      };

      video.onerror = () => {
        clearTimeout(timeoutId);
        cleanup();
        resolve(null);
      };
    } catch (e) {
      resolve(null);
    }
  });
}
window.captureVideoThumbnail = captureVideoThumbnail;

async function uploadFileUnified(file) {
  try {
    const presignRes = await fetch('/api/upload/presign', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${STATE.token || ''}`,
        'X-CSRF-Guard': '1'
      },
      body: JSON.stringify({ filename: file.name, mimeType: file.type || 'application/octet-stream' })
    });
    if (presignRes.ok) {
      const { uploadUrl, publicUrl, filename } = await presignRes.json();
      const putRes = await fetch(uploadUrl, {
        method: 'PUT',
        headers: { 'Content-Type': file.type || 'application/octet-stream' },
        body: file
      });
      if (putRes.ok) {
        return { url: publicUrl, filename: filename, originalname: file.name, size: file.size, mimetype: file.type };
      }
    }
  } catch (e) {
    console.warn('[UPLOAD] Fallback para rota multipart tradicional:', e.message);
  }

  // Fallback tradicional
  const formData = new FormData();
  formData.append('file', file);
  const res = await fetch('/api/upload', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${STATE.token || ''}`, 'X-CSRF-Guard': '1' },
    body: formData
  });
  if (!res.ok) {
    const txt = await res.text().catch(() => '');
    throw new Error(`Falha no upload (${res.status}): ${txt}`);
  }
  const data = await res.json();
  return data.url ? data : (data.files && data.files[0] ? data.files[0] : data);
}
window.uploadFileUnified = uploadFileUnified;

window.selectBenchPhotoSlot = function(slot) {
  STATE.currentBenchSlot = slot;
  const input = document.getElementById('bench-photo-input');
  if (input) input.click();
};

function getAttachedPhotos(w) {
  if (!w) return [];
  const list = [];
  if (Array.isArray(w.photos)) {
    for (const p of w.photos) {
      const url = typeof p === 'string' ? p : (p && p.url);
      if (url && typeof url === 'string' && url.trim()) {
        if (!list.includes(url)) list.push(url);
      }
    }
  }
  for (let i = 1; i <= 20; i++) {
    const url = w[`photo_${i}_url`];
    if (url && typeof url === 'string' && url.trim()) {
      if (!list.includes(url)) list.push(url);
    }
  }
  if (w.video_thumbnail_url && !list.includes(w.video_thumbnail_url) && !list.includes(w.video_url)) {
    list.push(w.video_thumbnail_url);
  } else if (w.video_url && !list.includes(w.video_url) && !list.includes(w.video_thumbnail_url)) {
    list.push(w.video_url);
  }
  return list;
}
window.getAttachedPhotos = getAttachedPhotos;

function openPhotoViewer(url, title = 'Inspeção de Imagem Técnica') {
  if (!url) return;
  const existing = document.getElementById('photo-zoom-overlay');
  if (existing) existing.remove();

  const isVid = isVideoUrl(url);

  const overlay = document.createElement('div');
  overlay.id = 'photo-zoom-overlay';
  overlay.style.cssText = 'position:fixed; inset:0; width:100vw; height:100vh; background:rgba(10,15,30,0.95); backdrop-filter:blur(4px); z-index:99999; display:flex; flex-direction:column; box-sizing:border-box; padding:16px 24px; user-select:none;';

  const header = document.createElement('div');
  header.style.cssText = 'display:flex; justify-content:space-between; align-items:center; width:100%; margin-bottom:12px; color:#fff; flex-shrink:0;';

  const titleEl = document.createElement('div');
  titleEl.style.cssText = 'font-family:"Montserrat", "Inter", sans-serif; font-size:14.5px; font-weight:600; color:#E2E8F0; display:flex; align-items:center; gap:8px;';
  titleEl.innerHTML = `<span>${getIcon(isVid ? 'video' : 'camera', 16)}</span> <span>${escapeHtml(title)}</span>`;

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.style.cssText = 'background:rgba(255,255,255,0.12); border:1px solid rgba(255,255,255,0.25); color:#fff; padding:6px 14px; border-radius:6px; font-size:12.5px; font-weight:600; cursor:pointer; display:flex; align-items:center; gap:6px;';
  closeBtn.innerHTML = `${getIcon('x', 14)} Fechar [ESC]`;
  closeBtn.onmouseenter = () => { closeBtn.style.background = 'rgba(239, 68, 68, 0.7)'; };
  closeBtn.onmouseleave = () => { closeBtn.style.background = 'rgba(255, 255, 255, 0.12)'; };

  header.appendChild(titleEl);
  header.appendChild(closeBtn);

  const mediaContainer = document.createElement('div');
  mediaContainer.style.cssText = 'flex:1; display:flex; align-items:center; justify-content:center; overflow:hidden; position:relative; cursor:zoom-out;';

  if (isVid) {
    const video = document.createElement('video');
    video.src = url;
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    video.style.cssText = 'max-width:90vw; max-height:calc(100vh - 100px); border-radius:6px; box-shadow:0 20px 50px rgba(0,0,0,0.8); background:#000; outline:none;';
    video.onclick = (e) => e.stopPropagation();
    mediaContainer.appendChild(video);
  } else {
    const img = document.createElement('img');
    img.src = url;
    img.alt = title;
    img.style.cssText = 'max-width:95vw; max-height:calc(100vh - 80px); width:auto; height:auto; border-radius:6px; box-shadow:0 20px 50px rgba(0,0,0,0.8); object-fit:contain; background:#000;';
    img.onclick = (e) => e.stopPropagation();
    mediaContainer.appendChild(img);
  }

  overlay.appendChild(header);
  overlay.appendChild(mediaContainer);

  function cleanup() {
    window.removeEventListener('keydown', handleKeyDown);
    if (document.body.contains(overlay)) {
      document.body.removeChild(overlay);
    }
  }

  function handleKeyDown(e) {
    if (e.key === 'Escape' || e.keyCode === 27) cleanup();
  }

  closeBtn.onclick = (e) => { e.stopPropagation(); cleanup(); };
  mediaContainer.onclick = (e) => { if (e.target === mediaContainer) cleanup(); };
  overlay.onclick = (e) => { if (e.target === overlay) cleanup(); };

  window.addEventListener('keydown', handleKeyDown);
  document.body.appendChild(overlay);
}
window.openPhotoViewer = openPhotoViewer;

// =========================================================
// 2. CLIENTE HTTP REST DA API
// =========================================================
const api = {
  async request(endpoint, options = {}) {
    const basePath = window.location.pathname.startsWith('/garantiabw') ? '/garantiabw' : '';
    const targetUrl = (basePath && endpoint.startsWith('/api')) ? (basePath + endpoint) : endpoint;
    const headers = { 'Content-Type': 'application/json', 'X-CSRF-Guard': '1', ...(options.headers || {}) };
    if (STATE.token && !headers['Authorization']) headers['Authorization'] = `Bearer ${STATE.token}`;
    const res = await fetch(targetUrl, { credentials: 'same-origin', ...options, headers });
    let data;
    try { data = await res.json(); } catch (e) { data = null; }
    if (!res.ok) {
      throw new Error((data && (data.error || data.message)) || `HTTP ${res.status}`);
    }
    return data;
  },
  get(endpoint) { return this.request(endpoint, { method: 'GET' }); },
  post(endpoint, body) { return this.request(endpoint, { method: 'POST', body: JSON.stringify(body) }); },
  put(endpoint, body) { return this.request(endpoint, { method: 'PUT', body: JSON.stringify(body) }); },
  delete(endpoint) { return this.request(endpoint, { method: 'DELETE' }); }
};

function appBasePath() {
  return window.location.pathname.startsWith('/garantiabw') ? '/garantiabw' : '';
}

function resolveAppPath(endpoint) {
  return appBasePath() && endpoint.startsWith('/api') ? appBasePath() + endpoint : endpoint;
}

async function createDocumentSession(warrantyId) {
  const res = await fetch(resolveAppPath('/api/auth/document-session'), {
    method: 'POST',
    credentials: 'same-origin',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${STATE.token || ''}`,
      'X-CSRF-Guard': '1'
    },
    body: JSON.stringify({ warranty_id: warrantyId })
  });
  if (!res.ok) throw new Error('Não foi possível autorizar a visualização do documento. Faça login novamente.');
}

window.openAuthenticatedDocument = async function(endpoint) {
  const tab = window.open('about:blank', '_blank');
  if (!tab) {
    alert('Permita a abertura de uma nova guia para visualizar o documento.');
    return;
  }
  tab.opener = null;
  try {
    const match = endpoint.match(/\/api\/warranties\/([^/?]+)\/laudo(?:[?]|$)/);
    if (!match) throw new Error('O acesso temporário requer um laudo específico.');
    await createDocumentSession(decodeURIComponent(match[1]));
    tab.location.replace(resolveAppPath(endpoint));
  } catch (err) {
    tab.close();
    alert(err.message || 'Falha ao abrir o documento.');
  }
};

// =========================================================
// 3. ESTADO GLOBAL DA APLICAÇÃO
// =========================================================
const STEPS = [
  "Solicitação aberta",
  "Triagem",
  "Análise visual",
  "Validação NF",
  "Coleta",
  "Recebimento",
  "Análise física",
  "Conclusão"
];

const INITIAL_MODULE = window.INITIAL_MODULE || 'qualidade';

const STATE = {
  screen: INITIAL_MODULE === 'transportadora' ? 'carrier-dashboard' : 'dashboard',
  activeModule: INITIAL_MODULE, // 'fornecedor', 'qualidade', 'transportadora'
  currentProtocol: null,
  selectedWarrantyId: null,
  wizardStep: 1,
  wizardData: {
    client: '',
    cnpj: '',
    contact: '',
    email: '',
    product_line: 'TURBOS',
    product_type: 'TURBO_NOVO',
    part_number: '',
    description: '',
    quantity: 1,
    serial_number: '',
    purchase_date: '',
    purchase_invoice_number: '',
    workshop_name: '',
    sales_invoice_number: '',
    sales_invoice_date: '',
    installation_date: '',
    removal_date: '',
    initial_km: '',
    final_km: '',
    vehicle_brand: '',
    vehicle_model: '',
    vehicle_engine: '',
    vehicle_year: '',
    vehicle_application: '',
    total_km: '',
    claimed_defect_code: '',
    claimed_defect_description: '',
    claimed_notes: '',
    evidences: [],
    photos: [],
    video_url: null,
    video_thumbnail_url: null
  },
  notifOpen: false,
  modal: null,
  modalData: null,
  va: { condicao: null, tipo: null, obs: '' },
  currentBenchSlot: 1,
  warranties: [],
  shipments: [],
  defectCodes: [],
  vehicleApplications: [],
  carriers: [],
  kpis: null,
  notifications: [],
  token: null,
  user: null,
  filters: { status: '', search: '', reason: '', sla: '' },
  tableSort: { column: 'date', direction: 'desc' },
  users: [],
  suppliers: [],
  userFilters: { search: '', role: 'TODOS', status: 'TODOS', logistics: 'TODOS' },
  editingUser: null,
  editingSupplier: null,
  editingCarrier: null
};

function syncWizardWithUserProfile(force = false) {
  if (STATE.user && STATE.user.supplier) {
    const s = STATE.user.supplier;
    STATE.wizardData.client = s.company_name || s.trade_name || '';
    STATE.wizardData.cnpj = s.cnpj || '';
    STATE.wizardData.email = s.contact_email || STATE.user.email || '';
    if (force || !STATE.wizardData.contact) {
      STATE.wizardData.contact = s.contact_name || STATE.user.name || '';
    }
  } else if (STATE.user) {
    STATE.wizardData.client = '';
    STATE.wizardData.cnpj = '';
    STATE.wizardData.email = STATE.user.email || '';
    if (force || !STATE.wizardData.contact) {
      STATE.wizardData.contact = STATE.user.name || '';
    }
  }
}

// =========================================================
// 4. CARREGAMENTO DE DADOS DAS APIS REAIS
// =========================================================
async function loadData() {
  try {
    try {
      const notifRes = await api.get('/api/warranties/notifications').catch(() => ({ notifications: [] }));
      STATE.notifications = notifRes.notifications || [];
    } catch (e) {
      STATE.notifications = [];
    }

    if (STATE.activeModule === 'admin') {
      try {
        const [uRes, sRes] = await Promise.all([api.get('/api/users'), api.get('/api/suppliers')]);
        STATE.users = uRes.users || [];
        STATE.suppliers = sRes.suppliers || [];
        STATE.carriers = (await api.get('/api/carriers').catch(() => ({ carriers: [] }))).carriers || [];
      } catch (e) {
        STATE.users = [];
        STATE.suppliers = [];
        STATE.carriers = [];
      }
    } else if (STATE.activeModule === 'fornecedor') {
      const [res, dc, vApps] = await Promise.all([
        api.get('/api/fornecedor/warranties'),
        api.get('/api/fornecedor/defect-codes'),
        api.get('/api/fornecedor/vehicle-applications').catch(() => ({ applications: [] }))
      ]);
      STATE.warranties = res.warranties || [];
      STATE.defectCodes = dc.codes || [];
      STATE.vehicleApplications = vApps.applications || [];
    } else if (STATE.activeModule === 'docas') {
      const response = await api.get('/api/qualidade/docas-queue');
      STATE.warranties = response.warranties || [];
      STATE.users = [];
    } else if (STATE.activeModule === 'qualidade') {
      const [wars, kpis, dc, carr] = await Promise.all([
        api.get('/api/qualidade/warranties'),
        api.get('/api/qualidade/kpis'),
        api.get('/api/qualidade/defect-codes'),
        api.get('/api/qualidade/carriers')
      ]);
      STATE.warranties = wars.warranties || [];
      STATE.kpis = kpis;
      STATE.defectCodes = dc.codes || [];
      STATE.carriers = carr.carriers || [];
      STATE.users = [];
    } else if (STATE.activeModule === 'transportadora') {
      const res = await api.get('/api/transportadora/shipments');
      STATE.shipments = res.shipments || [];
      STATE.warranties = STATE.shipments;
    }
  } catch (err) {
    console.error('Erro ao sincronizar dados da API:', err);
  }
}

function getSelectedWarranty() {
  if (STATE.selectedWarrantyId) {
    const found = STATE.warranties.find(w => w.id === STATE.selectedWarrantyId || w.protocol === STATE.selectedWarrantyId);
    if (found) return found;
  }
  if (STATE.currentProtocol) {
    const found = STATE.warranties.find(w => w.protocol === STATE.currentProtocol || w.id === STATE.currentProtocol);
    if (found) return found;
  }
  if (STATE.screen === 'visual-analysis') {
    const pendingTriagem = STATE.warranties.find(w => w.status === 'AGUARDANDO_TRIAGEM');
    if (pendingTriagem) return pendingTriagem;
  }
  if (STATE.screen === 'nf-validation') {
    const pendingNf = STATE.warranties.find(w => ['PREVIA_NF_PENDENTE', 'PREVIA_NF_APROVADA', 'PREVIA_NF_REPROVADA', 'NF_PENDENTE'].includes(w.status) || (w.warranty_invoice_number && !w.fiscal_validated_at));
    if (pendingNf) return pendingNf;
  }
  if (STATE.screen === 'receiving') {
    const pendingRec = STATE.warranties.find(w => w.status === 'ENTREGUE_ITATIBA');
    if (pendingRec) return pendingRec;
  }
  if (STATE.screen === 'physical-analysis') {
    const pendingBench = STATE.warranties.find(w => ['RECEBIDO_FISICAMENTE', 'EM_ANALISE_TECNICA'].includes(w.status));
    if (pendingBench) return pendingBench;
  }
  return STATE.warranties[0] || null;
}

function getStepIndex(status) {
  switch (status) {
    case 'AGUARDANDO_TRIAGEM': return 1;
    case 'TRIAGEM_APROVADA':
    case 'AGUARDANDO_NF': return 2;
    case 'PREVIA_NF_PENDENTE':
    case 'PREVIA_NF_REPROVADA':
    case 'PREVIA_NF_APROVADA':
    case 'NF_PENDENTE':
    case 'NF_REPROVADA':
    case 'NF_APROVADA': return 3;
    case 'COLETA_AGENDADA':
    case 'COLETA_COM_OCORRENCIA':
    case 'COLETADO':
    case 'EM_TRANSITO': return 4;
    case 'ENTREGUE_ITATIBA':
    case 'RECEBIDO_FISICAMENTE': return 5;
    case 'EM_ANALISE_TECNICA': return 6;
    case 'LAUDO_EMITIDO_PROCEDENTE':
    case 'LAUDO_EMITIDO_IMPROCEDENTE':
    case 'CREDITO_GERADO': return 7;
    default: return 0;
  }
}

function getStatusBadge(status) {
  switch (status) {
    case 'AGUARDANDO_TRIAGEM': return { label: 'Aguardando Triagem', tone: 'blue' };
    case 'AGUARDANDO_NF': return { label: 'Aguardando NF', tone: 'amber' };
    case 'TRIAGEM_REPROVADA': return { label: 'Triagem Reprovada', tone: 'red' };
    case 'TRIAGEM_APROVADA': return { label: 'Triagem Aprovada', tone: 'green' };
    case 'PREVIA_NF_PENDENTE': return { label: 'Prévia NF em Validação SAP', tone: 'amber' };
    case 'PREVIA_NF_REPROVADA': return { label: 'Prévia NF Reprovada (Ajustar Impostos)', tone: 'red' };
    case 'PREVIA_NF_APROVADA': return { label: 'Prévia Aprovada (Emitir NF Oficial)', tone: 'green' };
    case 'NF_PENDENTE': return { label: 'Aguardando Validação NF', tone: 'amber' };
    case 'NF_REPROVADA': return { label: 'NF Reprovada (Ajuste Solicitado)', tone: 'red' };
    case 'NF_APROVADA': return { label: STATE.activeModule === 'fornecedor' ? 'Pronta p/ Envio' : 'NF Validada', tone: 'green' };
    case 'COLETA_AGENDADA': return { label: 'Coleta Agendada', tone: 'blue' };
    case 'COLETA_COM_OCORRENCIA': return { label: 'Ocorrência na Coleta', tone: 'red' };
    case 'COLETADO': return { label: 'Coletado', tone: 'blue' };
    case 'EM_TRANSITO': return { label: 'Em Trânsito', tone: 'amber' };
    case 'ENTREGUE_ITATIBA': return { label: 'Entregue Itatiba', tone: 'blue' };
    case 'RECEBIDO_FISICAMENTE': return { label: 'SLA 30d', tone: 'amber' };
    case 'EM_ANALISE_TECNICA': return { label: 'Bancada Técnica', tone: 'amber' };
    case 'LAUDO_EMITIDO_PROCEDENTE': return { label: 'Procedente', tone: 'green' };
    case 'LAUDO_EMITIDO_IMPROCEDENTE': return { label: 'Improcedente', tone: 'red' };
    case 'CREDITO_GERADO': return { label: 'Troca Autorizada', tone: 'green' };
    case 'TROCA_AUTORIZADA': return { label: 'Troca Autorizada', tone: 'green' };
    case 'TROCA_ENTREGUE': return { label: 'Troca Concluída', tone: 'green' };
    default: return { label: status || 'Novo', tone: 'gray' };
  }
}

// =========================================================
// 5. NAVEGAÇÃO ENTRE TELAS E MÓDULOS (ROTEADOR COM RBAC)
// =========================================================
const MODULE_PERMISSIONS = {
  admin: [
    'users-management'
  ],
  fornecedor: [
    'dashboard',
    'warranties-list',
    'warranty-detail',
    'warranty-new',
    'collections-list',
    'collection-detail',
    'notifications-full',
    'danfe-view',
    'history'
  ],
  qualidade: [
    'dashboard',
    'warranties-list',
    'warranty-detail',
    'visual-analysis',
    'nf-validation',
    'receiving',
    'physical-analysis',
    'conclusion-ok',
    'conclusion-bad',
    'reports',
    'notifications-full',
    'danfe-view',
    'history'
  ],
  docas: ['docas-queue', 'receiving', 'notifications-full'],
  transportadora: [
    'carrier-dashboard',
    'collections-list',
    'collection-detail',
    'warranty-detail',
    'notifications-full'
  ]
};

function getDefaultScreen(mod) {
  if (mod === 'admin') return 'users-management';
  if (mod === 'docas') return 'docas-queue';
  return mod === 'transportadora' ? 'carrier-dashboard' : 'dashboard';
}

async function go(screen, params) {
  const allowed = MODULE_PERMISSIONS[STATE.activeModule] || [];
  if (!allowed.includes(screen)) {
    alert('Acesso restrito: Esta funcionalidade pertence a outro módulo e não está disponível para o seu perfil.');
    return;
  }

  STATE.screen = screen;
  if (params && params.protocol) STATE.currentProtocol = params.protocol;
  if (screen === 'warranty-new') {
    STATE.wizardStep = 1;
    STATE.wizardSubmissionKey = null;
    STATE.wizardData = Object.fromEntries(Object.keys(STATE.wizardData).map(key => [key, Array.isArray(STATE.wizardData[key]) ? [] : '']));
    STATE.wizardData.product_line = 'TURBOS';
    STATE.wizardData.product_type = 'TURBO_NOVO';
    STATE.wizardData.quantity = 1;
    STATE.wizardData.video_url = null;
    STATE.wizardData.video_thumbnail_url = null;
    STATE.wizardData.disassembly_acknowledged = false;
    syncWizardWithUserProfile(true);
  }
  render();
  window.scrollTo(0, 0);
}

// =========================================================
// 6. RENDERIZAÇÃO PRINCIPAL DO SHELL
// =========================================================

// =========================================================
// 5.5 TELA DE LOGIN CORPORATIVO BORGWARNER
// =========================================================
function renderLogin() {
  return `
  <div class="login-wrap">
    <div class="login-left">
      <div class="login-brand">
        <img src="/logo-borgwarner-white.png" alt="BorgWarner" style="height:24px; width:auto; object-fit:contain; display:block;" />
      </div>
      <div class="login-mid">
        <div class="eyebrow" style="font-size:12px; text-transform:uppercase; letter-spacing:0.14em; color:#7FD4D8; font-weight:600; margin-bottom:18px;">Portal de Garantias</div>
        <h1 style="font-family:'Montserrat'; font-weight:800; color:#fff; line-height:1.2; margin-bottom:16px;">Da abertura à conclusão, cada garantia rastreável em um só lugar.</h1>
        <p style="color:#CBE7E8; font-size:14.5px; line-height:1.6; max-width:500px;">Gestão inteligente de garantias, devoluções e logística reversa — conectando fabricante, distribuidor e transportadora em um único fluxo.</p>
      </div>
      <div>
        <div class="login-flow" style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
          ${['Abertura', 'Triagem', 'Análise', 'Coleta', 'Conclusão'].map((s, i, arr) => `<span class="flow-chip">${s}</span>${i < arr.length - 1 ? '<span class="flow-arrow">→</span>' : ''}`).join('')}
        </div>
        <div class="login-foot" style="margin-top:28px; font-size:12px; color:#8AB4B8;">© 2026 BorgWarner · Portal de Garantias</div>
      </div>
    </div>
    <div class="login-right">
      <div class="login-box">
        <h2 style="font-family:'Montserrat'; font-size:22px; font-weight:700; margin-bottom:6px;">Acessar o portal</h2>
        <div style="font-size:13.5px; color:var(--gray-600); margin-bottom:24px;">Entre com suas credenciais corporativas.</div>
        <form id="spa-login-form">
          <div class="form-row" style="margin-bottom:14px;">
            <label>Login</label>
            <input type="text" id="spa-login-email" placeholder="Digite seu login" required autocomplete="username" />
          </div>
          <div class="form-row" style="margin-bottom:16px;">
            <label>Senha</label>
            <input type="password" id="spa-login-password" placeholder="••••••••" required autocomplete="current-password" />
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:18px; font-size:12.5px;">
            <label style="display:flex; align-items:center; gap:6px; cursor:pointer; color:var(--gray-700);"><input type="checkbox" id="spa-login-rem" checked /> Lembrar acesso</label>
            <span style="color:var(--blue-600); font-weight:600; cursor:pointer;" onclick="alert('Solicite a recuperação de acesso à TI pelo canal corporativo oficial.');">Esqueci minha senha</span>
          </div>
          <button type="submit" class="btn btn-primary btn-block" id="spa-btn-login-submit" style="width:100%; justify-content:center; padding:10px;">Entrar</button>
        </form>
        <div id="spa-login-error" style="display:none; margin-top:14px; padding:8px 12px; background:var(--red-50); border:1px solid var(--red-200); color:var(--red-700); font-size:12.5px; border-radius:4px;"></div>
      </div>
    </div>
  </div>`;
}

function attachLogin() {
  const form = document.getElementById('spa-login-form');
  if (!form) return;
  form.onsubmit = async (e) => {
    e.preventDefault();
    const email = document.getElementById('spa-login-email')?.value.trim();
    const password = document.getElementById('spa-login-password')?.value;
    const errEl = document.getElementById('spa-login-error');
    const submitBtn = document.getElementById('spa-btn-login-submit');
    if (errEl) errEl.style.display = 'none';
    if (submitBtn) { submitBtn.disabled = true; submitBtn.innerText = 'Autenticando...'; }
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Falha ao autenticar.');
      localStorage.removeItem('bw_token');
      localStorage.removeItem('bw_user');
      STATE.token = null;
      STATE.user = data.user;
      const role = data.user.role;
      if (role === 'ADMIN') {
        STATE.activeModule = 'admin';
        STATE.screen = 'users-management';
      } else if (role === 'FORNECEDOR') {
        STATE.activeModule = 'fornecedor';
        STATE.screen = getDefaultScreen(STATE.activeModule);
      } else if (role === 'TRANSPORTADORA') {
        STATE.activeModule = 'transportadora';
        STATE.screen = getDefaultScreen(STATE.activeModule);
      } else if (role === 'RECEBIMENTO_DOCAS') {
        STATE.activeModule = 'docas';
        STATE.screen = getDefaultScreen(STATE.activeModule);
      } else {
        STATE.activeModule = 'qualidade';
        STATE.screen = getDefaultScreen(STATE.activeModule);
      }
      STATE.screen = getDefaultScreen(STATE.activeModule);
      syncWizardWithUserProfile(true);
      await loadData();
      render();
    } catch (err) {
      if (errEl) { errEl.textContent = err.message; errEl.style.display = 'block'; }
    } finally {
      if (submitBtn) { submitBtn.disabled = false; submitBtn.innerText = 'Acessar Sistema'; }
    }
  };
}

function render() {
  const app = document.getElementById('app');
  if (!app) return;
  if (STATE.screen === 'login') {
    document.body.classList.add('is-login-screen');
    app.innerHTML = renderLogin();
    attachLogin();
    return;
  }
  document.body.classList.remove('is-login-screen');
  app.innerHTML = renderShell();
  attachEvents();
}

function renderShell() {
  return `
  <div class="shell">
    ${renderSidebar()}
    <div class="main">
      ${renderTopbar()}
      <div class="content">${renderScreen()}</div>
    </div>
  </div>
  ${STATE.notifOpen ? renderNotifPanel() : ''}
  ${STATE.modal ? renderModal() : ''}
  `;
}

function renderSidebar() {
  const mod = STATE.activeModule;
  let navItems = [];

  if (mod === 'admin') {
    navItems = [
      { sec: 'Administração' },
      { id: 'users-management', label: 'Gestão de Usuários', ic: getIcon('user') }
    ];
  } else if (mod === 'fornecedor') {
    navItems = [
      { sec: 'Visão Geral' },
      { id: 'dashboard', label: 'Dashboard', ic: getIcon('grid') },
      { sec: 'Garantias' },
      { id: 'warranties-list', label: 'Minhas Garantias', ic: getIcon('list') },
      { id: 'warranty-new', label: 'Nova Garantia', ic: getIcon('plus') },
      { sec: 'Logística & Envio' },
      { id: 'collections-list', label: 'Envio de Peças', ic: getIcon('truck') },
      { sec: 'Operação' },
      { id: 'notifications-full', label: 'Notificações', ic: getIcon('bell') }
    ];
  } else if (mod === 'qualidade') {
    navItems = [
      { sec: 'Visão Geral' },
      { id: 'dashboard', label: 'Página Principal', ic: getIcon('grid') },
      { sec: 'Garantias' },
      { id: 'warranties-list', label: 'Todas as Garantias', ic: getIcon('list') },
      { sec: 'Fila Técnica' },
      { id: 'visual-analysis', label: 'Análise Visual (Triagem)', ic: getIcon('search') },
      { id: 'nf-validation', label: 'Validação Fiscal NF', ic: getIcon('file') },
      { id: 'receiving', label: 'Recebimento Portaria', ic: getIcon('package') },
      { id: 'physical-analysis', label: 'Análise Física (Bancada)', ic: getIcon('flask') },
      { sec: 'Relatórios & Notificações' },
      { id: 'reports', label: 'Relatórios', ic: getIcon('chart') },
      { id: 'notifications-full', label: 'Notificações', ic: getIcon('bell') }
    ];
  } else if (mod === 'docas') {
    navItems = [
      { sec: 'Recebimento' },
      { id: 'docas-queue', label: 'NFs aguardando chegada', ic: getIcon('package') },
      { sec: 'Comunicação' },
      { id: 'notifications-full', label: 'Notificações', ic: getIcon('bell') }
    ];
  } else if (mod === 'transportadora') {
    navItems = [
      { sec: 'Logística Reversa' },
      { id: 'carrier-dashboard', label: 'Painel da Transportadora', ic: getIcon('truck') },
      { id: 'collections-list', label: 'Coletas Atribuídas', ic: getIcon('list') },
      { sec: 'Comunicação' },
      { id: 'notifications-full', label: 'Notificações', ic: getIcon('bell') }
    ];
  }

  let html = `
  <aside class="sidebar">
    <div class="sidebar-brand" style="padding:22px 20px 18px;">
      <img src="/logo-borgwarner-white.png" alt="BorgWarner" style="height:19px; max-width:175px; width:auto; object-fit:contain; display:block;" />
    </div>
    <div class="sidebar-nav">`;

  navItems.forEach(item => {
    if (item.sec) {
      html += `<div class="nav-section">${item.sec}</div>`;
      return;
    }
    const isWarrantiesGroup = ['warranty-detail'].includes(STATE.screen) && item.id === 'warranties-list';
    const isCollectionsGroup = ['collection-detail'].includes(STATE.screen) && item.id === 'collections-list';
    const active = STATE.screen === item.id || isWarrantiesGroup || isCollectionsGroup;
    html += `<div class="nav-item ${active ? 'active' : ''}" data-go="${item.id}"><span class="ic">${item.ic}</span>${item.label}</div>`;
  });

  html += `</div>
    <div class="sidebar-foot">Portal de Garantias BorgWarner</div>
  </aside>`;
  return html;
}

function renderTopbar() {
  const user = STATE.user || {};
  const ini = user.name ? user.name.slice(0, 2).toUpperCase() : 'BW';

  return `
  <header class="topbar">
    ${STATE.user?.role === 'ADMIN' ? `
    <div style="display:flex; align-items:center; gap:8px; margin-left:auto;">
      <span style="font-size:11.5px; font-weight:700; color:var(--gray-600); text-transform:uppercase; letter-spacing:0.04em;">Módulo Ativo:</span>
      <span class="badge" style="background:var(--blue-50); color:var(--blue-700); border:1px solid var(--blue-200); font-weight:600; padding:4px 10px; border-radius:4px; font-size:12px;">Módulo Administrador (Gestão de Usuários)</span>
    </div>
    ` : ''}

    <div class="topbar-right" style="margin-left:14px;">
      <div class="icon-btn" id="btn-notif" title="Notificações" style="cursor:pointer;">
        ${getIcon('bell', 16)}<span class="badge-dot"></span>
      </div>
      <div class="user-chip" id="user-profile-btn" style="cursor:pointer;" title="Meu Perfil & Assinatura Digital">
        <div class="avatar" style="background:var(--blue-600); color:#fff;">${ini}</div>
        <div>
          <div class="uname">${escapeHtml(user.name)}</div>
          <div class="urole">${escapeHtml(user.title || user.role || '')}</div>
        </div>
      </div>
      <button class="btn btn-secondary btn-sm" id="btn-logout" title="Encerrar sessão" style="padding:6px 10px; font-size:12px; margin-left:10px;">
        ${getIcon('logout', 14)} Sair
      </button>
    </div>
  </header>`;
}

function renderNotifPanel() {
  const notifs = STATE.notifications && STATE.notifications.length > 0
    ? STATE.notifications.slice(0, 8)
    : [];

  return `
  <div style="position:fixed; top:62px; right:28px; width:400px; max-height:540px; overflow-y:auto; background:#fff; border:1px solid var(--gray-200); border-radius:var(--radius-lg); box-shadow:var(--shadow-lg); z-index:100;">
    <div style="padding:16px 18px; border-bottom:1px solid var(--gray-200); display:flex; justify-content:space-between; align-items:center;">
      <strong style="font-size:14px;">Central de Notificações (${STATE.notifications?.length || 0})</strong>
      <div style="display:flex; gap:12px; align-items:center;">
        <span style="font-size:12px; color:var(--blue-600); font-weight:600; cursor:pointer;" data-go="notifications-full">Ver todas</span>
        <span style="font-size:12px; color:var(--gray-500); font-weight:600; cursor:pointer;" id="notif-close">Fechar</span>
      </div>
    </div>
    ${notifs.length === 0 ? `
      <div style="padding:24px; text-align:center; color:var(--gray-500); font-size:13px;">
        Nenhuma notificação registrada no momento.
      </div>
    ` : notifs.map(n => `
      <div class="notif-item" style="cursor:pointer;" data-go="warranty-detail" data-protocol="${escapeHtml(n.protocol)}">
        <div class="notif-ic" style="background:var(--${n.tone}-50); color:var(--${n.tone}-600);">${getIcon(n.icon || 'bell', 15)}</div>
        <div style="flex:1;">
          <div class="notif-text">${escapeHtml(n.text)}</div>
          <div class="notif-time" style="display:flex; justify-content:space-between; align-items:center; margin-top:2px;">
            <span class="mono" style="font-weight:600; color:var(--blue-600);">${escapeHtml(n.protocol)}</span>
            <span>${formatDate(n.date)}</span>
          </div>
        </div>
      </div>`).join('')}
  </div>`;
}

function renderModal() {
  if (STATE.modal === 'nf-correction') {
    return `
    <div class="modal-overlay" id="modal-overlay">
      <div class="modal-box">
        <h3>Solicitar correção da NF</h3>
        <p>Descreva o ajuste necessário nas diretrizes fiscais para que o distribuidor reenvie o documento.</p>
        <div class="form-row">
          <textarea id="nf-correction-notes" placeholder="Ex.: Remessa interestadual exige CFOP 6949 e estritamente 1 peça por NF. Favor reenviar corrigido."></textarea>
        </div>
        <div class="modal-actions">
          <button class="btn btn-secondary btn-sm" id="modal-cancel">Cancelar</button>
          <button class="btn btn-primary btn-sm" id="modal-send-nf-corr">Enviar solicitação</button>
        </div>
      </div>
    </div>`;
  }
  if (STATE.modal === 'occurrence') {
    return `
    <div class="modal-overlay" id="modal-overlay">
      <div class="modal-box">
        <h3>Registrar ocorrência operacional</h3>
        <p>Informe o que aconteceu durante a coleta ou transporte do componente.</p>
        <div class="form-row" style="margin-bottom:14px;">
          <select id="occ-type">
            <option value="ENDERECO_NAO_LOCALIZADO">Endereço não localizado</option>
            <option value="ESTABELECIMENTO_FECHADO">Estabelecimento fechado</option>
            <option value="AUSENCIA_EMBALAGEM">Mercadoria sem embalagem adequada</option>
            <option value="RECUSA_CLIENTE">Recusa do distribuidor</option>
            <option value="OUTRO">Outro motivo operacional</option>
          </select>
        </div>
        <div class="form-row">
          <textarea id="occ-notes" placeholder="Descreva o ocorrido e informe a nova data prevista acordada..."></textarea>
        </div>
        <div class="modal-actions">
          <button class="btn btn-secondary btn-sm" id="modal-cancel">Cancelar</button>
          <button class="btn btn-danger btn-sm" id="modal-send-occ">Registrar</button>
        </div>
      </div>
    </div>`;
  }
  if (STATE.modal === 'laudo-view') {
    const w = getSelectedWarranty();
    const wid = w ? w.id : '';
    const basePath = appBasePath();
    const isProc = w && (w.warranty_result === 'PROCEDENTE' || ['LAUDO_EMITIDO_PROCEDENTE', 'TROCA_AUTORIZADA', 'CREDITO_GERADO'].includes(w.status));
    const viewParam = (STATE.activeModule === 'fornecedor' && isProc) ? '&view=customer' : '';
    const modalTitle = (STATE.activeModule === 'fornecedor' && isProc)
      ? 'Comunicado Oficial de Garantia Procedente — Autorização de Substituição'
      : 'Laudo Técnico Pericial de Garantia';
    return `
    <div class="modal-overlay" id="modal-overlay" style="padding:20px;">
      <div class="modal-box" style="width:95vw; max-width:1150px; height:90vh; max-height:90vh; display:flex; flex-direction:column; padding:0; overflow:hidden;">
        <div style="background:var(--navy-900); color:#fff; padding:12px 20px; display:flex; justify-content:space-between; align-items:center; flex-shrink:0;">
          <div style="display:flex; align-items:center; gap:14px;">
            <img src="/logo-borgwarner-white.png" alt="BorgWarner" style="height:17px; width:auto; object-fit:contain; display:block;" />
            <div>
              <div style="font-family:'Montserrat'; font-weight:700; font-size:13.5px;">${modalTitle}</div>
              <div style="font-size:11px; color:#7FD4D8;">BorgWarner do Brasil Ltda. · Fábrica de Itatiba/SP</div>
            </div>
          </div>
          <div style="display:flex; align-items:center; gap:10px;">
            <button class="btn btn-primary btn-sm" onclick="window.openAuthenticatedDocument('/api/warranties/${encodeURIComponent(wid)}/laudo${viewParam}')">
              ${getIcon('print', 14)} Abrir em Nova Guia / Imprimir
            </button>
            <button class="modal-close-btn" id="modal-cancel" style="background:none; border:none; color:#fff; cursor:pointer;">${getIcon('x', 18)}</button>
          </div>
        </div>
        <iframe src="${basePath}/api/warranties/${encodeURIComponent(wid)}/laudo${viewParam}" style="width:100%; height:100%; border:none; background:#fff;" title="Laudo Técnico Oficial"></iframe>
      </div>
    </div>`;
  }

  if (STATE.modal === 'bench-crop') {
    const slot = STATE.currentBenchSlot || 1;
    return `
    <div class="modal-overlay" id="modal-overlay">
      <div class="modal-box" style="max-width:660px; max-height:90vh; display:flex; flex-direction:column; overflow:hidden;">
        <div class="modal-header" style="flex-shrink:0; display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--gray-200); padding:14px 20px;">
          <h3 style="margin:0; font-size:15.5px; color:var(--gray-900); display:flex; align-items:center; gap:8px;">
            ${getIcon('camera', 18)} Recorte e Zoom da Evidência Técnica — Foto 6.${slot}
          </h3>
          <button class="btn btn-secondary btn-sm" id="modal-cancel" style="padding:4px 8px;">${getIcon('x', 14)}</button>
        </div>
        <div class="modal-body" style="overflow-y:auto; flex:1; padding:18px 20px;">
          <p style="font-size:12.5px; color:var(--gray-600); margin-top:0; margin-bottom:12px;">
            Ajuste o nível de zoom e arraste a imagem no quadro abaixo para destacar o detalhe técnico (trinca, plaqueta, mancal ou contaminação) antes de anexar ao laudo Form PIG.
          </p>
          <div style="background:#0f172a; border:1px solid var(--gray-300); border-radius:6px; display:flex; align-items:center; justify-content:center; padding:8px; overflow:hidden;">
            <canvas id="bench-crop-canvas" width="520" height="390" style="max-width:100%; height:auto; cursor:grab; background:#000; border-radius:4px;"></canvas>
          </div>
          <div style="display:flex; align-items:center; gap:12px; margin-top:14px; background:var(--gray-50); padding:10px 14px; border-radius:6px; border:1px solid var(--gray-200);">
            <label style="font-size:12.5px; font-weight:600; color:var(--gray-700); white-space:nowrap; margin:0;">Nível de Zoom:</label>
            <input type="range" id="bench-crop-zoom" min="1" max="3" step="0.05" value="1" style="flex:1;" />
            <span id="bench-crop-zoom-val" class="mono" style="font-size:12.5px; font-weight:700; color:var(--blue-700); min-width:44px; text-align:right;">1.00x</span>
          </div>
        </div>
        <div class="modal-actions" style="flex-shrink:0; border-top:1px solid var(--gray-200); padding:14px 20px; display:flex; justify-content:flex-end; gap:10px; flex-wrap:wrap;">
          <button type="button" class="btn btn-secondary btn-sm" id="btn-skip-crop-upload">
            Anexar Foto Original Sem Recorte
          </button>
          <button type="button" class="btn btn-primary btn-sm" id="btn-apply-crop-upload">
            ${getIcon('check', 14)} Aplicar Recorte/Zoom e Anexar Foto
          </button>
        </div>
      </div>
    </div>`;
  }

  if (STATE.modal === 'carrier-form') {
    const c = STATE.editingCarrier || {};
    const field = (id, label, value = '', type = 'text') => `<div class="form-row" style="margin-bottom:12px"><label for="carrier-${id}">${label} *</label><input id="carrier-${id}" type="${type}" class="form-input" style="width:100%" value="${escapeHtml(value)}" required /></div>`;
    return `<div class="modal-overlay" id="modal-overlay"><div class="modal-box" style="max-width:580px;max-height:90vh;display:flex;flex-direction:column;overflow:hidden">
      <div style="display:flex;justify-content:space-between;align-items:center;padding:16px 20px;flex-shrink:0"><h3>${c.id ? 'Editar transportadora' : 'Cadastrar transportadora'}</h3><button class="btn btn-secondary btn-sm" id="modal-cancel">Fechar</button></div>
      <div class="modal-body" style="overflow-y:auto;flex:1;padding:0 20px">${field('cnpj','CNPJ',c.cnpj)}${field('company_name','Razão social',c.company_name)}${field('trade_name','Nome fantasia',c.trade_name)}${field('contact_email','E-mail de contato',c.contact_email,'email')}${field('contact_phone','Telefone',c.contact_phone)}</div>
      <div style="display:flex;justify-content:flex-end;gap:8px;padding:14px 20px;flex-shrink:0"><button class="btn btn-secondary" id="modal-cancel">Cancelar</button><button class="btn btn-primary" id="btn-save-carrier">Salvar transportadora</button></div>
    </div></div>`;
  }

  if (STATE.modal === 'supplier-form') {
    const s = STATE.editingSupplier || {};
    const field = (id, label, value = '', type = 'text') => `<div class="form-row" style="margin-bottom:12px"><label for="supplier-${id}">${label} *</label><input id="supplier-${id}" type="${type}" class="form-input" style="width:100%" value="${escapeHtml(value)}" required /></div>`;
    return `<div class="modal-overlay" id="modal-overlay"><div class="modal-box" style="max-width:580px;max-height:90vh;display:flex;flex-direction:column;overflow:hidden">
      <div style="display:flex;justify-content:space-between;align-items:center;padding:16px 20px;flex-shrink:0"><h3>${s.id ? 'Editar filial' : 'Cadastrar distribuidor / filial'}</h3><button class="btn btn-secondary btn-sm" id="modal-cancel">Fechar</button></div>
      <div class="modal-body" style="overflow-y:auto;flex:1;padding:0 20px">
      <p class="page-sub">Cadastre cada filial pelo seu CNPJ. A razão social identifica o distribuidor e o nome fantasia identifica a filial.</p>
      ${field('cnpj','CNPJ',s.cnpj)}${field('company_name','Razão social',s.company_name)}${field('trade_name','Nome fantasia / filial',s.trade_name)}
      <div class="form-grid" style="grid-template-columns:100px 1fr;gap:12px">${field('state','UF',s.state)}${field('city','Cidade',s.city)}</div>
      ${field('address','Endereço',s.address)}${field('contact_name','Nome do contato',s.contact_name)}${field('contact_email','E-mail do contato',s.contact_email,'email')}${field('contact_phone','Telefone do contato')}
      <div class="form-row"><label for="supplier-default-carrier">Transportadora padrão para coleta reversa (se aplicável)</label><select id="supplier-default-carrier" class="select-mini" style="width:100%;height:38px"><option value="">Sem transportadora padrão</option>${(STATE.carriers || []).map(c => `<option value="${escapeHtml(c.id)}" ${s.default_carrier_id === c.id ? 'selected' : ''}>${escapeHtml(c.trade_name || c.company_name)}</option>`).join('')}</select></div></div>
      <div style="display:flex;justify-content:flex-end;gap:8px;padding:14px 20px;flex-shrink:0"><button class="btn btn-secondary" id="modal-cancel">Cancelar</button><button class="btn btn-primary" id="btn-save-supplier">Salvar filial</button></div>
    </div></div>`;
  }

  if (STATE.modal === 'user-form') {
    const u = STATE.editingUser;
    const isEdit = !!(u && u.id);
    return `
    <div class="modal-overlay" id="modal-overlay">
      <div class="modal-box" style="max-width:580px; max-height:90vh; display:flex; flex-direction:column; overflow:hidden;">
        <div class="modal-header" style="flex-shrink:0; display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--gray-200); padding:16px 20px;">
          <h3 style="margin:0; font-size:16px; color:var(--gray-900); display:flex; align-items:center; gap:8px;">
            ${getIcon('user', 18)} ${isEdit ? 'Editar Dados do Usuário' : 'Novo Usuário Corporativo'}
          </h3>
          <button class="btn btn-secondary btn-sm" id="modal-cancel" style="padding:4px 8px;">${getIcon('x', 14)}</button>
        </div>
        <div class="modal-body" style="overflow-y:auto; flex:1; padding:20px;">
          <form id="user-mgmt-form">
            <div class="form-row" style="margin-bottom:12px;">
              <label>Nome Completo *</label>
              <input type="text" id="user-name" required value="${escapeHtml(u ? u.name : '')}" placeholder="Ex.: Carlos Mendes" class="form-input" style="width:100%;" />
            </div>
            <div class="form-row" style="margin-bottom:12px;">
              <label>E-mail Corporativo *</label>
              <input type="email" id="user-email" required value="${escapeHtml(u ? u.email : '')}" placeholder="carlos.mendes@borgwarner.com" class="form-input" style="width:100%;" />
            </div>
            <div class="form-grid" style="grid-template-columns:1fr 1fr; gap:12px; margin-bottom:12px;">
              <div class="form-row">
                <label>Perfil de Acesso *</label>
                <select id="user-role" class="select-mini" style="width:100%; height:38px;">
                  <option value="ANALISTA_QUALIDADE" ${(u && u.role === 'ANALISTA_QUALIDADE') ? 'selected' : ''}>Analista de Qualidade</option>
                  <option value="RECEBIMENTO_DOCAS" ${(u && u.role === 'RECEBIMENTO_DOCAS') ? 'selected' : ''}>Recebimento / Portaria (Docas Itatiba)</option>
                  <option value="FORNECEDOR" ${(u && u.role === 'FORNECEDOR') ? 'selected' : ''}>Distribuidor / Fornecedor</option>
                  <option value="TRANSPORTADORA" ${(u && u.role === 'TRANSPORTADORA') ? 'selected' : ''}>Transportadora</option>
                  <option value="ADMIN" ${(u && u.role === 'ADMIN') ? 'selected' : ''}>Administrador do Sistema</option>
                </select>
              </div>
              <div class="form-row">
                <label>Cargo / Função</label>
                <input type="text" id="user-title" value="${escapeHtml(u ? (u.title || '') : '')}" placeholder="Ex.: Analista de Qualidade" class="form-input" style="width:100%;" />
              </div>
            </div>

            <!-- MENU DROPDOWN DE LOGÍSTICA REVERSA -->
            <div class="form-row" id="user-supplier-row" style="margin-bottom:12px;${u?.role === 'FORNECEDOR' ? '' : 'display:none;'}">
              <label>Distribuidor / filial (obrigatório para o perfil Distribuidor)</label>
              <select id="user-supplier-id" class="select-mini" style="width:100%;height:38px">
                <option value="">Selecione uma filial</option>
                ${(STATE.suppliers || []).map(s => `<option value="${escapeHtml(s.id)}" ${u && u.supplier_id === s.id ? 'selected' : ''}>${escapeHtml(s.trade_name)} — ${escapeHtml(s.cnpj)}</option>`).join('')}
              </select>
            </div>
            <div class="form-row" id="user-carrier-row" style="margin-bottom:12px;${u?.role === 'TRANSPORTADORA' ? '' : 'display:none;'}">
              <label>Transportadora (obrigatória para o perfil Transportadora)</label>
              <select id="user-carrier-id" class="select-mini" style="width:100%;height:38px">
                <option value="">Selecione uma transportadora</option>
                ${(STATE.carriers || []).map(c => `<option value="${escapeHtml(c.id)}" ${u && u.carrier_id === c.id ? 'selected' : ''}>${escapeHtml(c.trade_name)} — ${escapeHtml(c.cnpj)}</option>`).join('')}
              </select>
            </div>
            <div class="form-row" id="user-logistics-row" style="margin-bottom:12px;${u?.role === 'FORNECEDOR' ? '' : 'display:none;'}">
              <label>Tipo de Logística Reversa</label>
              <select id="user-reverse-logistics-type" class="select-mini" style="width:100%; height:38px;">
                <option value="DISTRIBUIDOR_ENVIA" ${(u && u.reverse_logistics_type === 'DISTRIBUIDOR_ENVIA') || !u ? 'selected' : ''}>Envio Feito pelo Distribuidor (Padrão)</option>
                <option value="TRANSPORTADORA_RETIRA" ${(u && u.reverse_logistics_type === 'TRANSPORTADORA_RETIRA') ? 'selected' : ''}>Retirada por Transportadora Parceira</option>
              </select>
              <div style="font-size:11.5px; color:var(--gray-500); margin-top:4px;">
                Determina se o envio é informado pelo distribuidor ou se a retirada é agendada por transportadora parceira.
              </div>
            </div>

            <!-- CAMPO DE ASSINATURA DIGITAL -->
            <div class="form-row" style="margin-bottom:12px;">
              <label>Assinatura Digital Oficial</label>
              ${(u && u.signature && (u.signature.startsWith('data:image/') || u.signature.startsWith('http://') || u.signature.startsWith('https://') || u.signature.startsWith('/'))) ? `
                <div style="margin-bottom:6px; background:#fafbfc; border:1px solid var(--gray-300); border-radius:6px; padding:6px 10px; display:inline-block;">
                  <img src="${u.signature}" alt="Assinatura Digital" style="max-height:36px; max-width:200px; object-fit:contain; display:block;" />
                </div>
              ` : ''}
              <input type="text" id="user-signature" value="${escapeHtml(u ? (u.signature || '') : '')}" placeholder="Ex.: Rafael Nunes — Analista de Qualidade BorgWarner" class="form-input" style="width:100%; font-family:monospace;" />
              <div style="font-size:11.5px; color:var(--gray-500); margin-top:4px;">
                Chancela formal aplicada aos laudos Form PIG 10.02.05-02-01 emitidos pelo analista.
              </div>
            </div>

            <div class="form-row" style="margin-bottom:12px;">
              <label>${isEdit ? 'Redefinir Senha (opcional)' : 'Senha de Acesso *'}</label>
              <input type="password" id="user-password" placeholder="${isEdit ? 'Deixe em branco para manter a atual' : 'Mínimo 12 caracteres'}" class="form-input" style="width:100%;" />
            </div>

            <div class="form-row" style="display:flex; align-items:center; gap:8px; margin-top:8px;">
              <input type="checkbox" id="user-active" ${(u && u.active === false) ? '' : 'checked'} style="width:16px; height:16px; accent-color:var(--blue-600);" />
              <label for="user-active" style="margin:0; font-size:13px; font-weight:600; cursor:pointer;">Conta de usuário ativa no sistema</label>
            </div>
          </form>
        </div>
        <div class="modal-actions" style="flex-shrink:0; border-top:1px solid var(--gray-200); padding:14px 20px; display:flex; justify-content:flex-end; gap:10px;">
          <button class="btn btn-secondary btn-sm" id="modal-cancel">Cancelar</button>
          <button class="btn btn-primary btn-sm" id="btn-save-user">
            ${getIcon('check', 14)} ${isEdit ? 'Salvar Alterações' : 'Cadastrar Usuário'}
          </button>
        </div>
      </div>
    </div>`;
  }

  if (STATE.modal === 'my-profile') {
    const user = STATE.user || {};
    return `
    <div class="modal-overlay" id="modal-overlay">
      <div class="modal-box" style="max-width:540px; max-height:90vh; display:flex; flex-direction:column; overflow:hidden;">
        <div class="modal-header" style="flex-shrink:0; display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--gray-200); padding:16px 20px;">
          <h3 style="margin:0; font-size:16px; color:var(--gray-900); display:flex; align-items:center; gap:8px;">
            ${getIcon('user', 18)} Meu Perfil & Assinatura Digital
          </h3>
          <button class="btn btn-secondary btn-sm" id="modal-cancel" style="padding:4px 8px;">${getIcon('x', 14)}</button>
        </div>
        <div class="modal-body" style="overflow-y:auto; flex:1; padding:20px;">
          <form id="my-profile-form">
            <div class="form-row" style="margin-bottom:12px;">
              <label>Nome Completo</label>
              <input type="text" id="my-name" value="${escapeHtml(user.name || '')}" class="form-input" style="width:100%;" />
            </div>
            <div class="form-row" style="margin-bottom:12px;">
              <label>E-mail Corporativo</label>
              <input type="email" disabled value="${escapeHtml(user.email || '')}" class="form-input" style="width:100%; background:var(--gray-100); color:var(--gray-600);" />
            </div>
            <div class="form-row" style="margin-bottom:12px;">
              <label>Cargo / Função</label>
              <input type="text" id="my-title" value="${escapeHtml(user.title || '')}" placeholder="Ex.: Analista de Qualidade" class="form-input" style="width:100%;" />
            </div>
            <div class="form-row" style="margin-bottom:12px;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                <label style="margin:0; font-weight:600; font-size:13px; color:var(--gray-700);">
                  Assinatura Digital Oficial (Desenhe com o mouse ou toque)
                </label>
                <button type="button" class="btn btn-secondary btn-sm" id="btn-clear-my-signature" style="padding:2px 8px; font-size:11px; height:24px;">
                  Limpar Assinatura
                </button>
              </div>
              <div style="border: 1.5px dashed var(--gray-300); border-radius: 6px; background: #fafbfc; position: relative; overflow: hidden;">
                <canvas id="my-signature-canvas" style="width: 100%; height: 140px; display: block; touch-action: none; cursor: crosshair;"></canvas>
              </div>
              <div style="font-size:11.5px; color:var(--gray-500); margin-top:4px;">
                Sua assinatura manual será impressa nos Laudos Técnicos Oficiais Form PIG 10.02.05-02-01 emitidos pelo analista.
              </div>
            </div>
          </form>
        </div>
        <div class="modal-actions" style="flex-shrink:0; border-top:1px solid var(--gray-200); padding:14px 20px; display:flex; justify-content:flex-end; gap:10px;">
          <button class="btn btn-secondary btn-sm" id="modal-cancel">Cancelar</button>
          <button class="btn btn-primary btn-sm" id="btn-save-my-profile">
            ${getIcon('check', 14)} Atualizar Meu Perfil
          </button>
        </div>
      </div>
    </div>`;
  }
  return '';
}

// =========================================================
// 7. ROTEADOR DE TELAS (EXATO DO PROTÓTIPO)
// =========================================================
function renderScreen() {
  const allowed = MODULE_PERMISSIONS[STATE.activeModule] || [];
  if (!allowed.includes(STATE.screen)) {
    STATE.screen = getDefaultScreen(STATE.activeModule);
  }

  if (STATE.activeModule === 'admin') {
    return screenUsersManagement();
  }

  switch (STATE.screen) {
    case 'dashboard': return screenDashboard();
    case 'warranties-list': return screenWarrantiesList();
    case 'warranty-new': return screenWarrantyNew();
    case 'warranty-detail': return screenWarrantyDetail();
    case 'visual-analysis': return screenVisualAnalysis();
    case 'nf-validation': return screenNFValidation();
    case 'collections-list': return screenCollectionsList();
    case 'collection-detail': return screenCollectionDetail();
    case 'carrier-dashboard': return screenCarrierDashboard();
    case 'docas-queue': return screenDocasQueue();
    case 'receiving': return screenReceiving();
    case 'physical-analysis': return screenPhysicalAnalysis();
    case 'conclusion-ok': return screenConclusion(true);
    case 'conclusion-bad': return screenConclusion(false);
    case 'history': return screenHistory();
    case 'reports': return screenReports();
    case 'users-management': return screenUsersManagement();
    case 'notifications-full': return screenNotificationsFull();
    default: return getDefaultScreen(STATE.activeModule) === 'carrier-dashboard' ? screenCarrierDashboard() : screenDashboard();
  }
}

function getWarrantySlaRemaining(w) {
  if (!w) return null;
  if (w.sla && w.sla.daysRemaining !== undefined && w.sla.daysRemaining !== null) {
    return Number(w.sla.daysRemaining);
  }
  if (w.sla_days_remaining !== undefined && w.sla_days_remaining !== null) {
    return Number(w.sla_days_remaining);
  }
  if (w.physical_receipt_date) {
    try {
      const start = new Date(w.physical_receipt_date).getTime();
      const end = w.laudo_date ? new Date(w.laudo_date).getTime() : Date.now();
      const elapsedDays = Math.floor((end - start) / (1000 * 60 * 60 * 24));
      return Math.max(0, 30 - elapsedDays);
    } catch (e) {
      return 30;
    }
  }
  return null;
}

function getWarrantySlaInfo(w) {
  const rem = getWarrantySlaRemaining(w);
  if (rem === null) {
    return { text: 'Aguardando Chegada', tone: 'amber', days: null };
  }
  const status = (w.sla && w.sla.status) || (rem <= 0 ? 'ESTOURADO' : (rem < 5 ? 'CRITICO' : (rem <= 12 ? 'ALERTA' : 'OK')));
  let tone = 'green';
  if (status === 'ESTOURADO' || status === 'CRITICO' || rem < 5) tone = 'red';
  else if (status === 'ALERTA' || rem <= 12) tone = 'amber';
  return {
    text: `${rem}d restantes`,
    tone: tone,
    days: rem,
    status: status
  };
}

function showToast(title, message, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <div class="toast-icon">${type === 'success' ? getIcon('check', 16) : getIcon('alert', 16)}</div>
    <div>
      <div class="toast-title">${escapeHtml(title)}</div>
      ${message ? `<div class="toast-msg">${escapeHtml(message)}</div>` : ''}
    </div>
  `;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}
window.showToast = showToast;

function renderQueueNavigator(stageKey, currentWarranty) {
  let queue = [];
  if (stageKey === 'visual-analysis') {
    queue = (STATE.warranties || []).filter(w => w.status === 'AGUARDANDO_TRIAGEM');
  } else if (stageKey === 'nf-validation') {
    queue = (STATE.warranties || []).filter(w => 
      !w.fiscal_validated_at &&
      ['PREVIA_NF_PENDENTE', 'PREVIA_NF_REPROVADA', 'PREVIA_NF_APROVADA', 'NF_PENDENTE', 'TRIAGEM_APROVADA', 'AGUARDANDO_NF', 'NF_REPROVADA'].includes(w.status)
    );
  } else if (stageKey === 'receiving') {
    queue = (STATE.warranties || []).filter(w => 
      !w.physical_receipt_date &&
      ['EM_TRANSITO', 'COLETADO', 'TRIAGEM_APROVADA', 'AGUARDANDO_RECEBIMENTO', 'AGUARDANDO_COLETA', 'COLETA_AGENDADA', 'ENTREGUE_ITATIBA', 'NF_APROVADA'].includes(w.status)
    );
  } else if (stageKey === 'physical-analysis') {
    queue = (STATE.warranties || []).filter(w => 
      !w.laudo_date &&
      !['LAUDO_EMITIDO_PROCEDENTE', 'LAUDO_EMITIDO_IMPROCEDENTE', 'TROCA_AUTORIZADA', 'CREDITO_GERADO'].includes(w.status) &&
      ['RECEBIDO_DOCAS_ITATIBA', 'EM_ANALISE_TECNICA', 'BANCADA_ANALISE', 'RECEBIDO_FISICAMENTE'].includes(w.status)
    );
  } else if (stageKey === 'conclusion-ok' || stageKey === 'conclusion-bad') {
    queue = (STATE.warranties || []).filter(w => 
      ['BANCADA_CONCLUIDA', 'EM_ANALISE_TECNICA', 'RECEBIDO_DOCAS_ITATIBA', 'RECEBIDO_FISICAMENTE', 'LAUDO_EMITIDO_PROCEDENTE', 'LAUDO_EMITIDO_IMPROCEDENTE'].includes(w.status)
    );
  }

  // Ordenação por urgência de SLA (menor tempo restante primeiro)
  queue.sort((a, b) => {
    const remA = getWarrantySlaRemaining(a);
    const remB = getWarrantySlaRemaining(b);
    if (remA !== null && remB !== null) return remA - remB;
    if (remA !== null) return -1;
    if (remB !== null) return 1;
    return new Date(a.created_at || 0) - new Date(b.created_at || 0);
  });

  let cur = currentWarranty || getSelectedWarranty();
  if ((!cur || !queue.some(item => item.id === cur.id || item.protocol === cur.protocol)) && queue.length > 0) {
    cur = queue[0];
    STATE.selectedWarrantyId = cur.id;
    STATE.currentProtocol = cur.protocol;
  }

  const curIndex = cur ? queue.findIndex(item => item.id === cur.id || item.protocol === cur.protocol) : -1;
  const prevItem = curIndex > 0 ? queue[curIndex - 1] : null;
  const nextItem = (curIndex >= 0 && curIndex < queue.length - 1) ? queue[curIndex + 1] : null;

  return `
  <div class="queue-navigator queue-nav-bar">
    <div class="queue-nav-header">
      <div class="queue-nav-info">
        <span class="queue-nav-icon">${getIcon('list', 16)}</span>
        <span class="queue-nav-title">Fila Técnica: <strong>${queue.length} processo${queue.length === 1 ? '' : 's'} aguardando</strong></span>
      </div>
      <div class="queue-nav-controls">
        <select class="queue-selector" id="queue-selector" ${queue.length === 0 ? 'disabled' : ''} style="flex:1; max-width:480px;">
          ${queue.length === 0 ? '<option value="">Nenhum processo pendente nesta etapa</option>' : queue.map((item, idx) => {
            const isSel = cur && (item.id === cur.id || item.protocol === cur.protocol);
            const slaInfo = getWarrantySlaInfo(item);
            const slaText = slaInfo.days !== null ? `${slaInfo.days}d SLA` : 'SLA Pend.';
            const nfText = item.warranty_invoice_number ? ` · NF ${item.warranty_invoice_number}` : '';
            const clientText = item.customer_name ? ` · ${item.customer_name}` : '';
            const label = `#${idx + 1} [${item.protocol}] ${item.part_number || 'S/P'}${clientText}${nfText} (${slaText})`;
            return `<option value="${escapeHtml(item.id)}" data-protocol="${escapeHtml(item.protocol)}" ${isSel ? 'selected' : ''}>${escapeHtml(label)}</option>`;
          }).join('')}
        </select>
        <div class="queue-nav-buttons">
          <button type="button" class="btn btn-secondary btn-sm btn-queue-prev" id="btn-queue-prev" ${!prevItem ? 'disabled' : ''} data-id="${prevItem ? prevItem.id : ''}" data-protocol="${prevItem ? prevItem.protocol : ''}" title="Processo anterior na fila">
            ${getIcon('chevronLeft', 13)} Anterior
          </button>
          <button type="button" class="btn btn-secondary btn-sm btn-queue-next" id="btn-queue-next" ${!nextItem ? 'disabled' : ''} data-id="${nextItem ? nextItem.id : ''}" data-protocol="${nextItem ? nextItem.protocol : ''}" title="Próximo processo na fila">
            Próximo ${getIcon('chevronRight', 13)}
          </button>
        </div>
      </div>
    </div>
  </div>`;
}

function renderInternalNotesCard(w) {
  if (!w) return '';
  const userRole = STATE.user?.role;
  if (userRole !== 'ANALISTA_QUALIDADE' && userRole !== 'ADMIN') {
    return '';
  }
  const notes = Array.isArray(w.internal_notes) ? w.internal_notes : [];
  const sortedNotes = [...notes].sort((a, b) => new Date(a.created_at || 0) - new Date(b.created_at || 0));

  return `
  <div class="card internal-notes-box">
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; border-bottom:1px solid var(--gray-200); padding-bottom:10px;">
      <div style="display:flex; align-items:center; gap:8px;">
        <span style="color:var(--navy-700);">${getIcon('file', 18)}</span>
        <h3 style="margin:0; font-size:15px; color:var(--navy-900);">Observações Técnicas Internas</h3>
      </div>
      <span class="badge b-gray" style="font-size:10.5px; letter-spacing:0.4px; text-transform:uppercase; font-weight:700; color:var(--navy-700); background:var(--blue-50); border:1px solid var(--blue-100); display:flex; align-items:center; gap:4px;">
        ${getIcon('lock', 12)} Uso Interno Restrito
      </span>
    </div>
    <p style="font-size:12px; color:var(--gray-500); margin-bottom:14px;">
      Registro pericial restrito à equipe técnica da BorgWarner. Não visível para fornecedores ou distribuidores.
    </p>

    <div class="internal-notes-list" style="margin-bottom:16px;">
      ${sortedNotes.length === 0 ? `
        <div style="font-size:12.5px; color:var(--gray-400); font-style:italic; padding:8px 0;">
          Nenhuma anotação técnica registrada para este processo até o momento.
        </div>
      ` : sortedNotes.map(n => `
        <div class="note-item">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px; font-size:11.5px;">
            <div style="display:flex; align-items:center; gap:8px;">
              <strong style="color:var(--gray-900); font-size:12px;">${escapeHtml(n.author_name || 'Analista de Qualidade')}</strong>
              <span class="badge b-blue" style="font-size:10px; padding:2px 6px;">${escapeHtml(n.stage || 'ANALISE_TECNICA')}</span>
            </div>
            <span style="color:var(--gray-400); font-family:monospace; font-size:11px;">${formatDate(n.created_at)}</span>
          </div>
          <div style="font-size:13px; color:var(--gray-800); line-height:1.5; white-space:pre-wrap;">${escapeHtml(n.note)}</div>
        </div>
      `).join('')}
    </div>

    <div class="internal-notes-form" style="border-top:1px dashed var(--gray-200); padding-top:14px;">
      <div class="form-row" style="margin-bottom:10px;">
        <label style="font-size:12px; font-weight:600; color:var(--gray-700);">Nova Anotação Técnica (Uso Interno)</label>
        <textarea id="internal-note-input" placeholder="Descreva apontamentos técnicos, medições de folga, ensaios de trinca ou instruções de engenharia..." style="min-height:80px; font-size:13px;"></textarea>
      </div>
      <div style="display:flex; justify-content:flex-end; gap:10px;">
        <button class="btn btn-primary btn-sm" id="btn-save-internal-note" data-warranty-id="${w.id}">
          ${getIcon('plus', 13)} Salvar Anotação Interna
        </button>
      </div>
    </div>
  </div>`;
}

function getSortValue() {
  const s = STATE.tableSort || { column: 'sla', direction: 'asc' };
  if (s.column === 'sla' && s.direction === 'asc') return 'sla_asc';
  if (s.column === 'sla' && s.direction === 'desc') return 'sla_desc';
  if (s.column === 'date' && s.direction === 'desc') return 'date_desc';
  if (s.column === 'date' && s.direction === 'asc') return 'date_asc';
  if (s.column === 'protocol' && s.direction === 'asc') return 'protocol_asc';
  if (s.column === 'distributor' && s.direction === 'asc') return 'distributor_asc';
  return `${s.column}_${s.direction}`;
}

function sortAndFilterWarranties(list) {
  let res = [...(list || [])];

  const sort = STATE.tableSort || { column: 'sla', direction: 'asc' };
  res.sort((a, b) => {
    if (sort.column === 'sla') {
      const aRem = getWarrantySlaRemaining(a);
      const bRem = getWarrantySlaRemaining(b);
      if (aRem === null && bRem === null) return 0;
      if (aRem === null) return 1;
      if (bRem === null) return -1;
      return sort.direction === 'asc' ? (aRem - bRem) : (bRem - aRem);
    }

    let diff = 0;
    if (sort.column === 'date') {
      const da = new Date(a.created_at || 0).getTime();
      const db = new Date(b.created_at || 0).getTime();
      diff = da - db;
    } else if (sort.column === 'protocol') {
      diff = (a.protocol || '').localeCompare(b.protocol || '', undefined, { numeric: true });
    } else if (sort.column === 'distributor') {
      const na = String(a.customer_name || a.client || a.applicant_name || '');
      const nb = String(b.customer_name || b.client || b.applicant_name || '');
      diff = na.localeCompare(nb);
    } else if (sort.column === 'stage') {
      const stepA = getStepIndex(a.status);
      const stepB = getStepIndex(b.status);
      diff = stepA - stepB;
    } else if (sort.column === 'part_number') {
      diff = String(a.part_number || '').localeCompare(String(b.part_number || ''));
    } else if (sort.column === 'status') {
      diff = String(a.status || '').localeCompare(String(b.status || ''));
    }

    return sort.direction === 'desc' ? -diff : diff;
  });

  return res;
}

function renderSortIcon(column) {
  const sort = STATE.tableSort || { column: 'sla', direction: 'asc' };
  if (sort.column !== column) {
    return `<span class="sort-arrow" style="opacity:0.25; margin-left:3px; display:inline-flex; align-items:center; flex-shrink:0;">
      <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="7 15 12 9 17 15"/></svg>
    </span>`;
  }
  if (sort.direction === 'asc') {
    return `<span class="sort-arrow active" style="color:var(--blue-600); margin-left:3px; display:inline-flex; align-items:center; flex-shrink:0;" title="Ordenação crescente">
      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="18 15 12 9 6 15"/></svg>
    </span>`;
  }
  return `<span class="sort-arrow active" style="color:var(--blue-600); margin-left:3px; display:inline-flex; align-items:center; flex-shrink:0;" title="Ordenação decrescente">
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="6 9 12 15 18 9"/></svg>
  </span>`;
}

function donutChartClients() {
  const total = STATE.warranties.length;
  if (total === 0) {
    return `
    <div style="display:flex; align-items:center; justify-content:center; height:180px; color:var(--gray-400); font-size:13px; text-align:center;">
      Nenhuma garantia aberta para exibição no gráfico.
    </div>`;
  }

  const counts = {};
  STATE.warranties.forEach(w => {
    const name = (w.customer_name || w.client || w.applicant_name || 'Distribuidor').trim();
    counts[name] = (counts[name] || 0) + 1;
  });

  const palette = [
    'var(--blue-600)',
    'var(--amber-600)',
    'var(--green-600)',
    '#6B8E94',
    '#1e40af',
    '#d97706',
    '#059669',
    '#475569'
  ];

  const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const data = entries.map(([name, count], idx) => ({
    l: name,
    v: count,
    c: palette[idx % palette.length]
  }));

  const R = 52, C = 2 * Math.PI * R;
  let acc = 0;
  const segs = data.map(d => {
    const frac = d.v / total;
    const len = frac * C;
    const dash = `${len} ${C - len}`;
    const off = -acc * C;
    acc += frac;
    return `<circle r="${R}" cx="70" cy="70" fill="none" stroke="${d.c}" stroke-width="18" stroke-dasharray="${dash}" stroke-dashoffset="${off}" transform="rotate(-90 70 70)"/>`;
  }).join('');

  return `
  <div style="display:flex; align-items:center; gap:18px;">
    <svg width="140" height="140" viewBox="0 0 140 140">${segs}
      <text x="70" y="66" text-anchor="middle" font-family="Montserrat, sans-serif" font-size="20" font-weight="700" fill="var(--gray-900)">${total}</text>
      <text x="70" y="84" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" fill="var(--gray-400)">total</text>
    </svg>
    <div class="chart-legend" style="flex-direction:column; gap:8px; max-height:160px; overflow-y:auto;">
      ${data.map(d => `<div class="legend-item"><span class="legend-sw" style="background:${d.c};"></span>${escapeHtml(d.l)} · <strong>${d.v}</strong></div>`).join('')}
    </div>
  </div>`;
}

// =========================================================
// 8. TELA: DASHBOARD (ADAPTADA AO MÓDULO ATIVO)
// =========================================================
function screenDashboard() {
  if (STATE.activeModule === 'transportadora') {
    return screenCarrierDashboard();
  }
  if (STATE.activeModule === 'fornecedor') {
    return screenDashboardFornecedor();
  }
  return screenDashboardQualidade();
}

function screenDashboardFornecedor() {
  const total = STATE.warranties.length;
  const aguardandoNF = STATE.warranties.filter(w => ['TRIAGEM_APROVADA', 'PREVIA_NF_REPROVADA', 'PREVIA_NF_APROVADA', 'NF_REPROVADA', 'AGUARDANDO_NF'].includes(w.status)).length;
  const emColetaTransito = STATE.warranties.filter(w => ['NF_APROVADA', 'COLETA_AGENDADA', 'COLETADO', 'EM_TRANSITO'].includes(w.status)).length;
  const emAnaliseFabrica = STATE.warranties.filter(w => ['RECEBIDO_FISICAMENTE', 'EM_ANALISE_TECNICA'].includes(w.status)).length;

  const procedentes = STATE.warranties.filter(w => ['LAUDO_EMITIDO_PROCEDENTE', 'CREDITO_GERADO', 'TROCA_AUTORIZADA'].includes(w.status) || w.warranty_result === 'PROCEDENTE');
  const improcedentes = STATE.warranties.filter(w => ['LAUDO_EMITIDO_IMPROCEDENTE', 'TRIAGEM_REPROVADA'].includes(w.status) || w.warranty_result === 'IMPROCEDENTE');
  const concluidas = STATE.warranties.filter(w => ['LAUDO_EMITIDO_PROCEDENTE', 'LAUDO_EMITIDO_IMPROCEDENTE', 'CREDITO_GERADO', 'TROCA_AUTORIZADA', 'TRIAGEM_REPROVADA'].includes(w.status) || Boolean(w.warranty_result)).length;
  const taxaProc = concluidas > 0 ? Math.round((procedentes.length / concluidas) * 100) : 0;
  const recusadasCount = improcedentes.length;

  return `
  <div class="page-head">
    <div>
      <h1>Painel de Garantias do Distribuidor</h1>
      <div class="page-sub">Acompanhamento operacional, logístico e financeiro das suas solicitações</div>
    </div>
    <button class="btn btn-primary" data-go="warranty-new">${getIcon('plus', 14)} Nova garantia</button>
  </div>

  ${aguardandoNF > 0 ? `
  <div style="background:var(--amber-50); border:1px solid var(--amber-300); border-left:4px solid var(--amber-500); padding:14px 18px; border-radius:6px; margin-bottom:20px; display:flex; align-items:center; justify-content:space-between; gap:16px;">
    <div style="display:flex; align-items:center; gap:12px;">
      <span style="color:var(--amber-600);">${getIcon('alert', 24)}</span>
      <div>
        <div style="font-weight:700; color:var(--amber-900); font-size:13.5px;">Atenção: Você possui ${aguardandoNF} solicitação(ões) com documentação fiscal pendente.</div>
        <div style="color:var(--amber-800); font-size:12.5px; margin-top:2px;">Envie primeiro a prévia para aprovação no SAP. Após a aprovação, emita e anexe a NF oficial com XML e PDF/DANFE.</div>
      </div>
    </div>
    <button class="btn btn-primary btn-sm" data-go="warranties-list" style="flex-shrink:0;">
      ${getIcon('file', 14)} Ver pendências fiscais
    </button>
  </div>` : ''}

  <div class="grid grid-4">
    ${statCard('Minhas Solicitações', total, 'blue', getIcon('file'), total > 0 ? `${total} registradas` : 'Sem registros', 'flat')}
    ${statCard('Documentação Fiscal Pendente', aguardandoNF, 'amber', getIcon('upload'), aguardandoNF > 0 ? `${aguardandoNF} solicitação(ões) pendente(s)` : 'Tudo em dia', 'flat')}
    ${statCard('Em Coleta / Trânsito', emColetaTransito, 'blue', getIcon('truck'), emColetaTransito > 0 ? `${emColetaTransito} em trânsito` : 'Vazio', 'flat')}
    ${statCard('Em Análise na Fábrica', emAnaliseFabrica, 'amber', getIcon('flask'), emAnaliseFabrica > 0 ? `${emAnaliseFabrica} em análise` : 'Vazio', 'flat')}
  </div>

  <div class="grid grid-4" style="margin-top:16px;">
    ${statCard('Solicitações de Garantias Aprovadas', procedentes.length, 'green', getIcon('check'), procedentes.length > 0 ? `${procedentes.length} garantia(s) deferida(s)` : 'Sem aprovações', 'flat')}
    ${statCard('Laudos Concluídos', concluidas, 'blue', getIcon('file'), concluidas > 0 ? `${concluidas} laudos emitidos` : 'Nenhum laudo', 'flat')}
    ${statCard('Taxa de Procedência', `${taxaProc}%`, 'green', getIcon('check'), `${procedentes.length} aprovadas`, 'flat')}
    ${statCard('Peças Recusadas', recusadasCount, 'red', getIcon('x'), recusadasCount > 0 ? `${recusadasCount} improcedentes devolvidas` : '0 recusas', 'flat')}
  </div>

  <div class="grid grid-3" style="margin-top:32px; align-items:stretch;">
    <div class="card">
      <h3>Status das minhas garantias</h3>
      ${donutChart()}
    </div>
    <div class="card" style="grid-column:span 2;">
      <h3>Evolução das minhas solicitações nos últimos 6 meses</h3>
      ${lineChart()}
    </div>
  </div>

  <div class="card" style="margin-top:16px;">
    <h3>Meus motivos reclamados</h3>
    ${barChart()}
  </div>

  <div class="section-title">
    <h3>Minhas Solicitações Recentes</h3>
    <span class="link" data-go="warranties-list">Ver todas (${total})</span>
  </div>
  <div class="table-card">
    ${renderWarrantiesTableHtml(sortAndFilterWarranties(STATE.warranties).slice(0, 5))}
  </div>
  `;
}

window.exportPowerBiCsv = async function() {
  try {
    const res = await fetch('/api/qualidade/warranties/export', {
      method: 'GET',
      headers: { 'Authorization': `Bearer ${STATE.token || ''}` }
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `base_garantias_borgwarner_powerbi_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('Base Power BI Exportada', 'Arquivo CSV/Excel com todos os dados brutos e códigos SAP gerado com sucesso!', 'success');
  } catch (err) {
    alert('Erro ao exportar base Power BI: ' + err.message);
  }
};

function screenDashboardQualidade() {
  const total = STATE.warranties.length;
  const filaTriagem = STATE.warranties.filter(w => w.status === 'AGUARDANDO_TRIAGEM').length;
  const filaFiscal = STATE.warranties.filter(w => ['PREVIA_NF_PENDENTE', 'PREVIA_NF_APROVADA', 'NF_PENDENTE', 'TRIAGEM_APROVADA'].includes(w.status)).length;
  const criticosSLA = STATE.warranties.filter(w => w.sla_status === 'CRITICO' || w.sla_status === 'ESTOURADO' || (w.sla_days_remaining !== undefined && w.sla_days_remaining <= 5)).length;

  const emBancada = STATE.warranties.filter(w => ['RECEBIDO_FISICAMENTE', 'EM_ANALISE_TECNICA'].includes(w.status)).length;
  const concluidas = STATE.warranties.filter(w => ['LAUDO_EMITIDO_PROCEDENTE', 'LAUDO_EMITIDO_IMPROCEDENTE', 'CREDITO_GERADO'].includes(w.status)).length;
  const procedentes = STATE.warranties.filter(w => ['LAUDO_EMITIDO_PROCEDENTE', 'CREDITO_GERADO'].includes(w.status)).length;
  const taxaProc = concluidas > 0 ? Math.round((procedentes / concluidas) * 100) : 0;
  const taxaImproc = concluidas > 0 ? (100 - taxaProc) : 0;
  const resolutionDays = STATE.warranties
    .filter(w => w.physical_receipt_date && w.laudo_date)
    .map(w => (new Date(w.laudo_date) - new Date(w.physical_receipt_date)) / 86400000)
    .filter(days => Number.isFinite(days) && days >= 0);
  const averageResolution = resolutionDays.length
    ? `${(resolutionDays.reduce((sum, days) => sum + days, 0) / resolutionDays.length).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} dias`
    : '—';

  return `
  <div class="page-head">
    <div>
      <h1>Cockpit de Controle de Qualidade & SLA</h1>
      <div class="page-sub">Planta Itatiba/SP · Gestão Corporativa de Qualidade e SLA</div>
    </div>
    <button type="button" class="btn btn-secondary btn-sm" id="btn-export-powerbi-dash" onclick="window.exportPowerBiCsv()">
      ${getIcon('file', 14)} Exportar Base Power BI (CSV/Excel)
    </button>
  </div>

  <div class="grid grid-4">
    ${statCard('Total no Cockpit', total, 'blue', getIcon('grid'), total > 0 ? `${total} no fluxo` : 'Fila limpa', 'flat')}
    ${statCard('Fila de Triagem Visual', filaTriagem, 'amber', getIcon('search'), filaTriagem > 0 ? `${filaTriagem} aguardando` : 'Triagem zerada', 'flat')}
    ${statCard('Fila de Validação Fiscal', filaFiscal, 'amber', getIcon('file'), filaFiscal > 0 ? `${filaFiscal} aguardando NF` : 'Fiscal regularizado', 'flat')}
    ${statCard('Críticos no SLA (< 5 dias nas docas)', criticosSLA, 'red', getIcon('clock'), criticosSLA > 0 ? 'Atenção imediata' : '0 no risco', 'flat')}
  </div>

  <div class="grid grid-4" style="margin-top:16px;">
    ${statCard('Em Bancada Técnica', emBancada, 'amber', getIcon('flask'), emBancada > 0 ? `${emBancada} em perícia física` : 'Bancada livre', 'flat')}
    ${statCard('Taxa de Procedência', `${taxaProc}%`, 'green', getIcon('check'), `${procedentes} aprovadas`, 'flat')}
    ${statCard('Taxa de Improcedência', `${taxaImproc}%`, 'red', getIcon('x'), `${concluidas - procedentes} recusadas`, 'flat')}
    ${statCard('SLA Médio de Resolução', averageResolution, 'gray', getIcon('clock'), 'Meta: 30 dias', 'flat')}
  </div>

  <div class="grid grid-3" style="margin-top:32px; align-items:stretch;">
    <div class="card">
      <h3>Garantias por status</h3>
      ${donutChart()}
    </div>
    <div class="card" style="grid-column:span 2;">
      <h3>Evolução Fabril nos últimos 6 meses</h3>
      ${lineChart()}
    </div>
  </div>

  <div class="grid grid-2" style="margin-top:16px; align-items:stretch;">
    <div class="card">
      <h3>Principais Falhas Reclamadas</h3>
      ${barChart()}
    </div>
    <div class="card">
      <h3>Garantias por Cliente Distribuidor</h3>
      ${donutChartClients()}
    </div>
  </div>

  <div class="section-title">
    <h3>Garantias no Sistema</h3>
    <span class="link" data-go="warranties-list">Ver todas (${total})</span>
  </div>
  <div class="table-card">
    ${renderWarrantiesTableHtml(sortAndFilterWarranties(STATE.warranties).slice(0, 5))}
  </div>
  `;
}

function statCard(label, value, tone, ic, trend, dir) {
  return `
  <div class="card stat-card">
    <div class="stat-top">
      <span class="stat-label">${label}</span>
      <span class="stat-icon" style="background:var(--${tone}-50); color:var(--${tone}-600);">${ic}</span>
    </div>
    <span class="stat-value">${value}</span>
    <span class="stat-trend trend-flat">${trend}</span>
  </div>`;
}

function donutChart() {
  const total = STATE.warranties.length;
  if (total === 0) {
    return `
    <div style="display:flex; align-items:center; justify-content:center; height:180px; color:var(--gray-400); font-size:13px; text-align:center;">
      Nenhuma garantia aberta para exibição no gráfico.
    </div>`;
  }
  const emAnalise = STATE.warranties.filter(w => ['AGUARDANDO_TRIAGEM', 'TRIAGEM_APROVADA', 'RECEBIDO_FISICAMENTE', 'EM_ANALISE_TECNICA'].includes(w.status)).length;
  const transp = STATE.warranties.filter(w => ['COLETA_AGENDADA', 'COLETADO', 'EM_TRANSITO'].includes(w.status)).length;
  const concl = STATE.warranties.filter(w => ['LAUDO_EMITIDO_PROCEDENTE', 'LAUDO_EMITIDO_IMPROCEDENTE', 'CREDITO_GERADO'].includes(w.status)).length;

  const data = [
    { l: 'Em análise', v: emAnalise, c: 'var(--amber-600)' },
    { l: 'Em transporte', v: transp, c: '#6B8E94' },
    { l: 'Concluídas', v: concl, c: 'var(--green-600)' }
  ].filter(d => d.v > 0);

  if (data.length === 0) {
    return `
    <div style="display:flex; align-items:center; justify-content:center; height:180px; color:var(--gray-400); font-size:13px; text-align:center;">
      Nenhuma garantia com status ativo para exibição.
    </div>`;
  }

  const R = 52, C = 2 * Math.PI * R;
  let acc = 0;
  const segs = data.map(d => {
    const frac = d.v / total;
    const len = frac * C;
    const dash = `${len} ${C - len}`;
    const off = -acc * C;
    acc += frac;
    return `<circle r="${R}" cx="70" cy="70" fill="none" stroke="${d.c}" stroke-width="18" stroke-dasharray="${dash}" stroke-dashoffset="${off}" transform="rotate(-90 70 70)"/>`;
  }).join('');

  return `
  <div style="display:flex; align-items:center; gap:18px;">
    <svg width="140" height="140" viewBox="0 0 140 140">${segs}
      <text x="70" y="66" text-anchor="middle" font-family="Montserrat, sans-serif" font-size="20" font-weight="700" fill="var(--gray-900)">${total}</text>
      <text x="70" y="84" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" fill="var(--gray-400)">total</text>
    </svg>
    <div class="chart-legend" style="flex-direction:column; gap:8px;">
      ${data.map(d => `<div class="legend-item"><span class="legend-sw" style="background:${d.c};"></span>${d.l} · <strong>${d.v}</strong></div>`).join('')}
    </div>
  </div>`;
}

function lineChart() {
  const total = STATE.warranties.length;
  if (total === 0) {
    return `
    <div style="display:flex; align-items:center; justify-content:center; height:180px; color:var(--gray-400); font-size:13px; text-align:center;">
      Nenhuma garantia aberta para exibição no gráfico histórico.
    </div>`;
  }

  const monthNames = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
  const now = new Date();
  const last6Months = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    last6Months.push({
      year: d.getFullYear(),
      month: d.getMonth(),
      label: monthNames[d.getMonth()]
    });
  }

  const vals = last6Months.map(m => {
    return STATE.warranties.filter(w => {
      const wd = new Date(w.created_at || Date.now());
      return wd.getFullYear() === m.year && wd.getMonth() === m.month;
    }).length;
  });

  const max = Math.max(...vals, 1);
  const W = 560, H = 180, pad = 30;
  const pts = vals.map((v, i) => {
    const x = pad + i * ((W - 2 * pad) / (vals.length - 1));
    const y = H - pad - (v / max) * (H - 2 * pad);
    return [x, y];
  });
  const path = pts.map((p, i) => (i === 0 ? 'M' : 'L') + p[0] + ',' + p[1]).join(' ');
  const area = path + ` L${pts[pts.length - 1][0]},${H - pad} L${pts[0][0]},${H - pad} Z`;

  return `
  <svg width="100%" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">
    <defs><linearGradient id="lg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0E8086" stop-opacity="0.25"/><stop offset="100%" stop-color="#0E8086" stop-opacity="0"/></linearGradient></defs>
    ${[0, 1, 2, 3].map(i => `<line x1="${pad}" y1="${pad + i * (H - 2 * pad) / 3}" x2="${W - pad}" y2="${pad + i * (H - 2 * pad) / 3}" stroke="var(--gray-200)" stroke-width="1"/>`).join('')}
    <path d="${area}" fill="url(#lg1)"/>
    <path d="${path}" fill="none" stroke="var(--blue-600)" stroke-width="2.5"/>
    ${pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#fff" stroke="var(--blue-600)" stroke-width="2.5"/><text x="${p[0]}" y="${H - 6}" text-anchor="middle" font-size="11" fill="var(--gray-400)">${last6Months[i].label}</text>`).join('')}
  </svg>`;
}

function barChart() {
  const total = STATE.warranties.length;
  if (total === 0) {
    return `
    <div style="display:flex; align-items:center; justify-content:center; height:180px; color:var(--gray-400); font-size:13px; text-align:center;">
      Nenhuma garantia registrada no sistema para cálculo dos motivos reclamados.
    </div>`;
  }

  const defectMap = {};
  STATE.warranties.forEach(w => {
    const code = w.claimed_defect_code || 'OUTROS';
    const desc = w.claimed_defect_description || 'Defeito reclamado';
    const key = `${desc} (${code})`;
    defectMap[key] = (defectMap[key] || 0) + 1;
  });

  const data = Object.entries(defectMap)
    .map(([label, count]) => ({
      l: label,
      count: count,
      pct: Math.round((count / total) * 100)
    }))
    .sort((a, b) => b.count - a.count);

  return `
  <div style="display:flex; flex-direction:column; gap:12px;">
    ${data.map(d => `
      <div>
        <div style="display:flex; justify-content:space-between; font-size:12px; color:var(--gray-600); margin-bottom:5px;">
          <span>${escapeHtml(d.l)}</span>
          <strong style="color:var(--gray-900);">${d.count} un. (${d.pct}%)</strong>
        </div>
        <div style="background:var(--gray-100); border-radius:6px; height:9px; overflow:hidden;">
          <div style="width:${d.pct}%; height:100%; background:var(--blue-600); border-radius:6px;"></div>
        </div>
      </div>`).join('')}
  </div>`;
}

// =========================================================
// 9. TELA: LISTA DE GARANTIAS (WARRANTIES LIST)
// =========================================================
function screenWarrantiesList() {
  const isQualidade = STATE.activeModule === 'qualidade';
  let filtered = STATE.warranties || [];

  if (STATE.filters.status && STATE.filters.status !== 'TODOS' && STATE.filters.status !== '') {
    const sel = STATE.filters.status;
    filtered = filtered.filter(w => {
      if (!w) return false;
      if (w.status === sel) return true;
      if (sel === 'AGUARDANDO_TRIAGEM' && ['AGUARDANDO_TRIAGEM', 'FOTOS_RECUSADAS', 'FOTOS_REENVIADAS'].includes(w.status)) return true;
      if (sel === 'AGUARDANDO_NF' && ['TRIAGEM_APROVADA', 'AGUARDANDO_NF', 'PREVIA_NF_PENDENTE', 'PREVIA_NF_REPROVADA', 'PREVIA_NF_APROVADA', 'NF_PENDENTE', 'NF_APROVADA'].includes(w.status)) return true;
      if (sel === 'NF_PENDENTE' && ['PREVIA_NF_PENDENTE', 'PREVIA_NF_APROVADA', 'NF_PENDENTE', 'TRIAGEM_APROVADA'].includes(w.status)) return true;
      if (sel === 'EM_TRANSITO' && ['NF_APROVADA', 'COLETA_AGENDADA', 'COLETADO', 'EM_TRANSITO', 'ENTREGUE_ITATIBA', 'CARGA_DESPACHADA'].includes(w.status)) return true;
      if (sel === 'RECEBIDO_FISICAMENTE' && ['RECEBIDO_FISICAMENTE', 'EM_ANALISE_TECNICA'].includes(w.status)) return true;
      if (sel === 'LAUDO_EMITIDO_PROCEDENTE' && ['LAUDO_EMITIDO_PROCEDENTE', 'CREDITO_GERADO', 'TROCA_AUTORIZADA', 'TROCA_ENTREGUE'].includes(w.status)) return true;
      if (sel === 'LAUDO_EMITIDO_IMPROCEDENTE' && ['LAUDO_EMITIDO_IMPROCEDENTE', 'TRIAGEM_REPROVADA'].includes(w.status)) return true;
      return false;
    });
  }

  if (STATE.filters.search) {
    const q = STATE.filters.search.toLowerCase().trim();
    filtered = filtered.filter(w => {
      if (!w) return false;
      return Boolean(
        (w.protocol && w.protocol.toLowerCase().includes(q)) ||
        (w.part_number && w.part_number.toLowerCase().includes(q)) ||
        (w.customer_name && w.customer_name.toLowerCase().includes(q)) ||
        (w.applicant_name && w.applicant_name.toLowerCase().includes(q)) ||
        (w.serial_number && w.serial_number.toLowerCase().includes(q))
      );
    });
  }

  const total = (STATE.warranties || []).length;
  const count = filtered.length;

  return `
  <div class="page-head">
    <div>
      <h1>${isQualidade ? 'Todas as Garantias' : 'Minhas Garantias'}</h1>
      <div class="page-sub">${total} garantias registradas no portal</div>
    </div>
    ${!isQualidade
      ? `<button class="btn btn-primary" data-go="warranty-new">${getIcon('plus', 14)} Nova garantia</button>`
      : `<button type="button" class="btn btn-secondary btn-sm" id="btn-export-powerbi-list" onclick="window.exportPowerBiCsv()">${getIcon('file', 14)} Exportar Base Power BI (CSV/Excel)</button>`}
  </div>

  <div class="table-card">
    <div class="table-toolbar">
      <select class="select-mini" id="filter-status">
        <option value="" ${(!STATE.filters.status || STATE.filters.status === 'TODOS') ? 'selected' : ''}>Todos os status</option>
        <option value="AGUARDANDO_TRIAGEM" ${STATE.filters.status === 'AGUARDANDO_TRIAGEM' ? 'selected' : ''}>Aguardando Triagem</option>
        <option value="AGUARDANDO_NF" ${STATE.filters.status === 'AGUARDANDO_NF' ? 'selected' : ''}>Aguardando / Emissão de NF</option>
        <option value="NF_PENDENTE" ${STATE.filters.status === 'NF_PENDENTE' ? 'selected' : ''}>NF em Auditoria Fiscal</option>
        <option value="EM_TRANSITO" ${STATE.filters.status === 'EM_TRANSITO' ? 'selected' : ''}>Em Coleta / Trânsito</option>
        <option value="RECEBIDO_FISICAMENTE" ${STATE.filters.status === 'RECEBIDO_FISICAMENTE' ? 'selected' : ''}>Recebido em Itatiba / Análise Técnica</option>
        <option value="LAUDO_EMITIDO_PROCEDENTE" ${STATE.filters.status === 'LAUDO_EMITIDO_PROCEDENTE' ? 'selected' : ''}>Procedente (Troca Autorizada)</option>
        <option value="LAUDO_EMITIDO_IMPROCEDENTE" ${STATE.filters.status === 'LAUDO_EMITIDO_IMPROCEDENTE' ? 'selected' : ''}>Improcedente (Devolução)</option>
      </select>
      <span style="margin-left:auto; font-size:12.5px; color:var(--gray-400);">Exibindo ${sortAndFilterWarranties(filtered).length} de ${total}</span>
    </div>
    ${renderWarrantiesTableHtml(sortAndFilterWarranties(filtered))}
  </div>`;
}

function renderWarrantiesTableHtml(list) {
  if (!list || list.length === 0) {
    const isFornecedor = STATE.activeModule === 'fornecedor';
    return `
    <div class="empty-state">
      <div style="color:var(--gray-400); margin-bottom:12px;">${getIcon('package', 36)}</div>
      <h3 style="font-size:16px; margin-bottom:6px;">${isFornecedor ? 'Nenhuma solicitação de garantia registrada' : 'Nenhuma garantia encontrada no sistema'}</h3>
      <p style="color:var(--gray-600); font-size:13px; max-width:400px; margin:0 auto 16px;">
        ${isFornecedor ? 'Nenhuma solicitação de garantia registrada até o momento. Clique abaixo para abrir uma nova solicitação.' : 'Nenhuma garantia encontrada no sistema.'}
      </p>
      ${isFornecedor ? `<button class="btn btn-primary btn-sm" data-go="warranty-new">${getIcon('plus', 14)} Criar Nova Garantia</button>` : ''}
    </div>`;
  }

  return `
  <table>
    <thead>
      <tr>
        <th class="th-sortable" data-sort="protocol" title="Clique para ordenar por Protocolo"><span class="th-label-wrap">Protocolo ${renderSortIcon('protocol')}</span></th>
        <th class="th-sortable th-customer" data-sort="distributor" title="Clique para ordenar por Distribuidor"><span class="th-label-wrap">Distribuidor ${renderSortIcon('distributor')}</span></th>
        <th class="th-sortable" data-sort="part_number" title="Clique para ordenar por Produto"><span class="th-label-wrap">Produto (P/N) ${renderSortIcon('part_number')}</span></th>
        <th><span class="th-label-wrap">NF Compra</span></th>
        <th class="th-sortable" data-sort="date" title="Clique para ordenar por Data de Abertura"><span class="th-label-wrap">Data Abertura ${renderSortIcon('date')}</span></th>
        <th class="th-sortable" data-sort="stage" title="Clique para ordenar por Etapa Atual"><span class="th-label-wrap">Etapa Atual ${renderSortIcon('stage')}</span></th>
        <th class="th-sortable" data-sort="sla" title="Clique para ordenar por Prazo SLA"><span class="th-label-wrap">Prazo SLA ${renderSortIcon('sla')}</span></th>
        <th class="th-sortable" data-sort="status" title="Clique para ordenar por Status"><span class="th-label-wrap">Status ${renderSortIcon('status')}</span></th>
        <th class="th-action">Ação</th>
      </tr>
    </thead>
    <tbody>
      ${list.map(w => {
        const badge = getStatusBadge(w.status);
  const isProcedente = (w.warranty_result === 'PROCEDENTE' || ['LAUDO_EMITIDO_PROCEDENTE', 'TROCA_AUTORIZADA', 'TROCA_ENTREGUE'].includes(w.status));
        const slaInfo = getWarrantySlaInfo(w);
        const needsNf = ['AGUARDANDO_NF', 'TRIAGEM_APROVADA', 'NF_PENDENTE'].includes(w.status);
        return `
        <tr class="clickable" data-go="warranty-detail" data-protocol="${w.protocol}">
          <td class="cell-strong mono">${w.protocol}</td>
          <td class="cell-customer" title="${escapeHtml(w.customer_name || w.applicant_name || 'Distribuidor')}">${escapeHtml(w.customer_name || w.applicant_name || 'Distribuidor')}</td>
          <td>${escapeHtml(w.part_number)}</td>
          <td class="mono">${escapeHtml(w.purchase_invoice_number || '—')}</td>
          <td>${formatDate(w.created_at)}</td>
          <td>${STEPS[getStepIndex(w.status)] || 'Triagem'}</td>
          <td><span class="badge b-${slaInfo.tone}">${slaInfo.text}</span></td>
          <td>
            <span class="badge b-${badge.tone}"><span class="dot"></span>${badge.label}</span>
            ${(w.warranty_result === 'PROCEDENTE' || ['LAUDO_EMITIDO_PROCEDENTE', 'TROCA_AUTORIZADA'].includes(w.status)) ? `
              <div style="margin-top:4px;">
                <span class="badge ${w.delivery_stage === 'ENTREGUE' ? 'b-green' : (w.delivery_stage === 'ENVIO' ? 'b-blue' : 'b-amber')}" style="font-size:10.5px; padding:2px 6px;">
                  Entrega: ${(() => {
                    const dl = { 'AUTORIZADO': 'Autorizado', 'SEPARACAO': 'Separação', 'EMBALAGEM': 'Embalado', 'ENVIO': 'Enviado', 'ENTREGUE': 'Entregue' };
                    return dl[w.delivery_stage] || 'Aguardando';
                  })()}
                </span>
              </div>
            ` : ''}
          </td>
          <td class="td-action">
            ${(() => {
              if (STATE.activeModule === 'qualidade') {
                if (w.status === 'AGUARDANDO_TRIAGEM') {
                  return `<button class="btn btn-primary btn-sm" style="padding:4px 10px; font-size:11.5px; font-weight:700;" onclick="event.stopPropagation(); go('visual-analysis', { protocol: '${w.protocol}' });">${getIcon('search', 13)} Analisar Triagem</button>`;
                }
                if (['PREVIA_NF_PENDENTE', 'PREVIA_NF_APROVADA', 'PREVIA_NF_REPROVADA', 'NF_PENDENTE'].includes(w.status) || (w.warranty_invoice_number && !w.fiscal_validated_at)) {
                  return `<button class="btn btn-primary btn-sm" style="padding:4px 10px; font-size:11.5px; font-weight:700;" onclick="event.stopPropagation(); go('nf-validation', { protocol: '${w.protocol}' });">${getIcon('file', 13)} Validar NF</button>`;
                }
                if (w.status === 'ENTREGUE_ITATIBA') {
                  return `<button class="btn btn-primary btn-sm" style="padding:4px 10px; font-size:11.5px; font-weight:700;" onclick="event.stopPropagation(); go('receiving', { protocol: '${w.protocol}' });">${getIcon('package', 13)} Receber Docas</button>`;
                }
                if (['RECEBIDO_FISICAMENTE', 'EM_ANALISE_TECNICA'].includes(w.status)) {
                  return `<button class="btn btn-primary btn-sm" style="padding:4px 10px; font-size:11.5px; font-weight:700;" onclick="event.stopPropagation(); go('physical-analysis', { protocol: '${w.protocol}' });">${getIcon('flask', 13)} Bancada Técnica</button>`;
                }
                return `<button class="btn btn-secondary btn-sm" style="padding:4px 10px; font-size:11.5px;" onclick="event.stopPropagation(); window.openAuthenticatedDocument('/api/warranties/${encodeURIComponent(w.id)}/laudo');">${getIcon('file', 13)} Ver Relatório</button>`;
              }
              if (w.status === 'NF_APROVADA') {
                return `<button class="btn btn-primary btn-sm" style="padding:4px 10px; font-size:11.5px; font-weight:700;" onclick="event.stopPropagation(); go('collection-detail', { protocol: '${w.protocol}' });">${getIcon('truck', 13)} Enviar Peça</button>`;
              }
              if (['AGUARDANDO_NF', 'TRIAGEM_APROVADA', 'PREVIA_NF_PENDENTE', 'PREVIA_NF_REPROVADA', 'PREVIA_NF_APROVADA', 'NF_REPROVADA'].includes(w.status)) {
                return `<button class="btn btn-primary btn-sm" style="padding:4px 10px; font-size:11.5px; font-weight:700;" onclick="event.stopPropagation(); go('warranty-detail', { protocol: '${w.protocol}' }); setTimeout(() => { const el = document.getElementById('card-nf-submission'); if (el) { el.scrollIntoView({ behavior: 'smooth' }); document.getElementById('nf-input-num')?.focus(); } }, 150);">${getIcon('file', 13)} Anexar NF</button>`;
              }
              if (w.status === 'NF_PENDENTE') {
                return `<span class="badge b-amber">Aguardando Validação</span>`;
              }
              if (w.status !== 'AGUARDANDO_TRIAGEM') {
                const viewUrl = isProcedente ? `/api/warranties/${w.id}/laudo?view=customer` : `/api/warranties/${w.id}/laudo`;
                const btnLbl = isProcedente ? 'Ver Comunicado' : 'Ver Relatório';
                return `<button class="btn btn-secondary btn-sm" style="padding:4px 10px; font-size:11.5px;" onclick="event.stopPropagation(); window.openAuthenticatedDocument('${viewUrl}');">${getIcon('file', 13)} ${btnLbl}</button>`;
              }
              return `<span style="font-size:12px; color:var(--gray-500);">Visualizar</span>`;
            })()}
          </td>
        </tr>`;
      }).join('')}
    </tbody>
  </table>`;
}

// =========================================================
// 10. TELA: NOVA GARANTIA (WIZARD 4 ETAPAS + SUCESSO)
// =========================================================
const WIZARD_NAMES = ['Dados do Distribuidor', 'Produto', 'Motivo da Falha', 'Evidências'];


function renderWizardEvidenceThumbs() {
  const photos = (STATE.wizardData && STATE.wizardData.photos) || [];
  if (photos.length === 0) {
    return `
      <div style="color:var(--gray-500); font-size:12.5px; padding:10px 0;">
        Nenhum arquivo anexado. Arraste fotos e vídeos para a área acima ou clique para selecionar.
      </div>`;
  }
  return photos.map((p, idx) => {
    const isVid = isVideoUrl(p) || (STATE.wizardData && STATE.wizardData.video_url && (p === STATE.wizardData.video_thumbnail_url || p === STATE.wizardData.video_url));
    const targetUrl = (STATE.wizardData && STATE.wizardData.video_url && (p === STATE.wizardData.video_thumbnail_url || p === STATE.wizardData.video_url))
      ? STATE.wizardData.video_url
      : p;
    const mediaTag = isVid
      ? (isVideoUrl(p)
          ? `<video src="${escapeHtml(p)}" style="width:100%; height:100%; object-fit:cover;" muted playsinline></video>`
          : `<img src="${escapeHtml(p)}" style="width:100%; height:100%; object-fit:cover;" alt="Vídeo ${idx + 1}" />`)
      : `<img src="${escapeHtml(p)}" style="width:100%; height:100%; object-fit:cover;" alt="Foto ${idx + 1}" />`;
    const videoBadge = isVid
      ? `<span style="position:absolute; top:2px; left:4px; font-size:9.5px; background:rgba(14,128,134,0.95); color:#fff; padding:1px 5px; border-radius:3px; font-weight:700;">VIDEO</span>`
      : '';
    const clickTitle = isVid ? `Vídeo de Evidência #${idx + 1}` : `Foto de Evidência #${idx + 1}`;

    return `
      <div class="thumb" style="width:105px; height:105px; border-radius:6px; overflow:hidden; border:1px solid var(--blue-500); position:relative; box-shadow:var(--shadow-sm); cursor:pointer;" onclick="window.openPhotoViewer('${escapeHtml(targetUrl)}', '${escapeHtml(clickTitle)}')">
        ${mediaTag}
        ${videoBadge}
        <span style="position:absolute; bottom:2px; left:4px; font-size:10px; background:rgba(0,0,0,0.65); color:#fff; padding:1px 4px; border-radius:3px;">#${idx + 1}</span>
        <button type="button" class="btn-del-photo" data-photo-idx="${idx}" style="position:absolute; top:2px; right:2px; background:rgba(220,38,38,0.85); color:#fff; border:none; border-radius:50%; width:20px; height:20px; display:flex; align-items:center; justify-content:center; cursor:pointer;" title="Remover mídia">
          ${getIcon('x', 12)}
        </button>
      </div>
    `;
  }).join('');
}

function selectBenchPhotoSlot(slot) {
  STATE.currentBenchSlot = slot;
  document.getElementById('bench-photo-input')?.click();
}
window.selectBenchPhotoSlot = selectBenchPhotoSlot;

function screenWarrantyNew() {
  if (STATE.wizardStep === 5) return screenWarrantySuccess();

  return `
  <div class="page-head">
    <div>
      <h1>Nova Solicitação de Garantia</h1>
      <div class="page-sub">Preencha as informações para registrar a solicitação de garantia do componente.</div>
    </div>
  </div>

  <div class="card" style="max-width:820px; margin:0 auto;">
    <div class="wizard-steps">
      ${WIZARD_NAMES.map((n, i) => {
        const step = i + 1;
        const cls = step < STATE.wizardStep ? 'complete' : step === STATE.wizardStep ? 'active' : '';
        const icon = step < STATE.wizardStep ? getIcon('check', 12) : step;
        return `
        <div class="wstep ${cls}">
          <div class="num">${icon}</div>
          <div class="wname">${n}</div>
        </div>
        ${i < 3 ? '<div class="wsep"></div>' : ''}`;
      }).join('')}
    </div>

    ${renderWizardBody()}

    <div class="wizard-actions">
      <button class="btn btn-secondary" id="wiz-back" ${STATE.wizardStep === 1 ? 'style="visibility:hidden;"' : ''}>
        ${getIcon('arrowLeft', 14)} Voltar
      </button>
      <button class="btn btn-primary" id="wiz-next">
        ${STATE.wizardStep === 4 ? 'Registrar Garantia Oficial' : 'Avançar ' + getIcon('arrowRight', 14)}
      </button>
    </div>
  </div>`;
}

function productTypeOptions(line, selected) {
  const options = line === 'THERMAL'
    ? [['EMBREAGEM_VISCOSA', 'Embreagem viscosa'], ['VENTILADOR', 'Ventilador']]
    : [['TURBO_NOVO', 'Turbo novo'], ['TURBO_REMAN', 'Turbo remanufaturado'], ['CONJUNTO_CENTRAL', 'Conjunto central']];
  return options.map(([value, label]) => `<option value="${value}" ${selected === value ? 'selected' : ''}>${label}</option>`).join('');
}

function renderWizardBody() {
  const d = STATE.wizardData;
  if (STATE.wizardStep === 1) {
    syncWizardWithUserProfile(false);
    return `
    <div class="form-grid">
      <div class="form-row">
        <label>Razão Social do Distribuidor <span class="badge b-gray" style="font-size:10px; margin-left:6px;">Cadastro Oficial</span></label>
        <input id="wiz-client" value="${escapeHtml(d.client)}" readonly disabled style="background:var(--gray-100); color:var(--gray-700); cursor:not-allowed; border-color:var(--gray-300);" />
      </div>
      <div class="form-row">
        <label>CNPJ do Distribuidor <span class="badge b-gray" style="font-size:10px; margin-left:6px;">Cadastro Oficial</span></label>
        <input id="wiz-cnpj" value="${escapeHtml(d.cnpj)}" readonly disabled style="background:var(--gray-100); color:var(--gray-700); cursor:not-allowed; border-color:var(--gray-300);" />
      </div>
      <div class="form-row">
        <label>Nome do Responsável / Solicitante</label>
        <input id="wiz-contact" value="${escapeHtml(d.contact)}" placeholder="Nome do responsável ou mecânico" />
      </div>
      <div class="form-row">
        <label>Nome da Oficina Mecânica / Reparadora</label>
        <input id="wiz-workshop" value="${escapeHtml(d.workshop_name || '')}" placeholder="Ex: Auto Mecânica Diesel Central / Oficina Especializada" />
      </div>
      <div class="form-row">
        <label>E-mail de Contato <span class="badge b-gray" style="font-size:10px; margin-left:6px;">Cadastro Oficial</span></label>
        <input id="wiz-email" value="${escapeHtml(d.email)}" readonly disabled style="background:var(--gray-100); color:var(--gray-700); cursor:not-allowed; border-color:var(--gray-300);" />
      </div>
    </div>`;
  }
  if (STATE.wizardStep === 2) {
    const isThermalLine = (d.product_line || 'TURBOS') === 'THERMAL';
    const snVal = isThermalLine ? 'N/A' : (d.serial_number === 'N/A' ? '' : (d.serial_number || ''));
    return `
    <div class="form-grid">
      <div class="form-row">
        <label>Linha de Produto</label>
        <select id="wiz-line">
          <option value="TURBOS" ${d.product_line === 'TURBOS' ? 'selected' : ''}>TURBOS (BorgWarner / Schwitzer)</option>
          <option value="THERMAL" ${d.product_line === 'THERMAL' ? 'selected' : ''}>THERMAL (Sistemas Térmicos / Ventiladores)</option>
        </select>
      </div>
      <div class="form-row">
        <label>Tipo do Componente</label>
        <select id="wiz-product-type">${productTypeOptions(d.product_line, d.product_type)}</select>
      </div>
      <div class="form-row">
        <label>Código Part Number BorgWarner (P/N)</label>
        <input id="wiz-pn" value="${escapeHtml(d.part_number)}" placeholder="Ex: 14879880000" />
      </div>
      <div class="form-row">
        <label>Número de Série da Plaqueta (S/N) <span id="wiz-sn-thermal-badge" class="badge b-gray" style="font-size:10px; margin-left:6px; display:${isThermalLine ? 'inline-flex' : 'none'};">Não se aplica (Thermal)</span></label>
        <input id="wiz-sn" value="${escapeHtml(snVal)}" placeholder="Ex: 2603 A 133581 022" ${isThermalLine ? 'readonly disabled style="background:var(--gray-100); color:var(--gray-600); cursor:not-allowed;"' : ''} />
      </div>
      <div class="form-row">
        <label>Descrição do Componente</label>
        <input id="wiz-desc" value="${escapeHtml(d.description)}" placeholder="Ex: Turboalimentador S200G" />
      </div>
      <div class="form-row">
        <label>Data da Compra pela Distribuidora</label>
        <input type="date" id="wiz-date" value="${d.purchase_date}" />
      </div>
      <div class="form-row">
        <label>Número da NF de Compra da Distribuidora</label>
        <input id="wiz-nf" value="${escapeHtml(d.purchase_invoice_number)}" placeholder="Ex: 45678" />
      </div>
      <div class="form-row">
        <label>Data da NF de Venda ao Consumidor Final</label>
        <input type="date" id="wiz-sales-date" value="${d.sales_invoice_date || ''}" />
      </div>
      <div class="form-row">
        <label>Número da NF de Venda ao Consumidor Final</label>
        <input id="wiz-sales-nf" value="${escapeHtml(d.sales_invoice_number || '')}" placeholder="Ex: 000045890" />
      </div>
      <div class="form-row"><label>Data de Instalação da Peça</label><input type="date" id="wiz-installation-date" value="${escapeHtml(d.installation_date || '')}" /></div>
      <div class="form-row"><label>Quilometragem na Instalação</label><input type="number" min="0" id="wiz-initial-km" value="${escapeHtml(d.initial_km || '')}" /></div>
      <div class="form-row"><label>Data de Remoção da Peça</label><input type="date" id="wiz-removal-date" value="${escapeHtml(d.removal_date || '')}" /></div>
      <div class="form-row"><label>Quilometragem na Remoção</label><input type="number" min="0" id="wiz-final-km" value="${escapeHtml(d.final_km || '')}" /></div>
    </div>
    <div class="card" style="margin-top:18px; padding:16px; background:var(--blue-50); border:1px solid var(--blue-200); border-radius:6px;">
      <div style="font-weight:700; color:var(--blue-900); font-size:13.5px; margin-bottom:12px; display:flex; align-items:center; gap:8px;">
        ${getIcon('truck', 16)} Dados do Veículo e Quilometragem de Operação (Obrigatório)
      </div>
      <div class="form-grid">
        <div class="form-row">
          <label>Marca do Veículo</label>
          <input id="wiz-vehicle-brand" value="${escapeHtml(d.vehicle_brand || '')}" placeholder="Ex: Scania, Volvo, Mercedes-Benz, Ford, VW" />
        </div>
        <div class="form-row">
          <label>Modelo do Veículo</label>
          <input id="wiz-vehicle-model" value="${escapeHtml(d.vehicle_model || '')}" placeholder="Ex: R 450, FH 540, Actros, Constellation" />
        </div>
        <div class="form-row">
          <label>Motorização / Motor</label>
          <input id="wiz-vehicle-engine" value="${escapeHtml(d.vehicle_engine || '')}" placeholder="Ex: DC13, D13K, OM 460, Cummins 6.7" />
        </div>
        <div class="form-row">
          <label>Ano do Veículo</label>
          <input type="number" id="wiz-vehicle-year" value="${d.vehicle_year || ''}" placeholder="Ex: 2024" />
        </div>
        <div class="form-row">
          <label>Quilometragem Rodada (Km)</label>
          <input type="number" id="wiz-total-km" value="${d.initial_km !== '' && d.final_km !== '' ? Number(d.final_km) - Number(d.initial_km) : ''}" readonly />
        </div>
        <div class="form-row">
          <label>Aplicação do Veículo</label>
          <select id="wiz-vehicle-app">
            <option value="">Selecione a aplicação do veículo...</option>
            ${(STATE.vehicleApplications || []).filter(app => !app.toLowerCase().startsWith('outro')).map(app => `<option value="${escapeHtml(app)}" ${d.vehicle_application === app ? 'selected' : ''}>${escapeHtml(app)}</option>`).join('')}
          </select>
        </div>
      </div>
    </div>`;
  }
  if (STATE.wizardStep === 3) {
    const curLine = STATE.wizardData.product_line || 'TURBOS';
    const lineCodes = (STATE.defectCodes || []).filter(c => !c.product_line || c.product_line === curLine || c.product_line === 'AMBOS');
    let options = lineCodes.length > 0
      ? lineCodes.map(c => `<option value="${c.code}" ${d.claimed_defect_code === c.code ? 'selected' : ''}>[${c.code}] ${c.description}</option>`).join('')
      : `<option value="">Nenhum código cadastrado para esta linha</option>`;

    if (!lineCodes.some(c => c.code === 'OU') && !lineCodes.some(c => c.code === 'OUTRO')) {
      options += `<option value="OUTRO" ${d.claimed_defect_code === 'OUTRO' ? 'selected' : ''}>[OUTRO] Outro defeito não codificado</option>`;
    }
    const isOutro = d.claimed_defect_code === 'OUTRO';

    return `
    <div class="form-row" style="margin-bottom:18px;">
      <label>Código do Defeito Reclamado (${curLine === 'TURBOS' ? 'Turboalimentadores' : 'Sistemas Térmicos Thermal'})</label>
      <select id="wiz-defect"><option value="" ${!d.claimed_defect_code ? 'selected' : ''}>Selecione o código do defeito</option>${options}</select>
    </div>
    <div class="form-row" id="row-other-defect" style="margin-bottom:14px; display:${isOutro ? 'block' : 'none'};">
      <label>Especifique o outro defeito</label>
      <input id="wiz-other-defect" placeholder="Informe o defeito constatado..." value="${escapeHtml(d.other_defect || '')}" />
    </div>
    <div class="form-row">
      <label>Descrição Detalhada do Problema / Sintomas</label>
      <textarea id="wiz-notes" placeholder="Descreva as condições de operação do veículo e sintomas observados...">${escapeHtml(d.claimed_notes)}</textarea>
    </div>`;
  }
  return `
  <div class="card" style="margin-bottom:16px; background:var(--blue-50); border:1px solid var(--blue-200); padding:14px 18px; border-radius:8px;">
    <div style="display:flex; align-items:flex-start; gap:12px;">
      <span style="color:var(--blue-700); margin-top:2px;">${getIcon('video', 20)}</span>
      <div>
        <strong style="color:var(--blue-900); font-size:13px; display:block; margin-bottom:4px;">
          Dica Técnica BorgWarner: Envio de Vídeo e Evidências Fotográficas (Até 100MB)
        </strong>
        <p style="font-size:12.5px; color:var(--gray-700); margin:0; line-height:1.5;">
          Dica Técnica BorgWarner: Além do vídeo, solicitamos fotos nítidas mostrando a plaqueta/etiqueta identificadora com Part Number e Serial Number legíveis. Durante a gravação do vídeo (10 a 60 segundos), sugerimos que você explique falando o defeito observado. Isso acelera a análise da garantia e evita solicitações de reenvio.
        </p>
      </div>
    </div>
  </div>

  <div class="dropzone" id="wiz-dropzone" style="cursor:pointer;" onclick="document.getElementById('wiz-file-input')?.click();">
    <div class="dz-icon" style="color:var(--blue-600);">${getIcon('upload', 32)}</div>
    <strong>Clique aqui para anexar fotos e vídeos reais do componente (Limite 100MB)</strong><br/>
    <span style="font-size:11.5px; color:var(--gray-500);">Fotos da plaqueta (P/N e S/N nítidos), montagem no veículo e vídeo explicativo (MP4, WebM, MOV)</span>
    <input type="file" id="wiz-file-input" multiple accept="image/*,video/*" style="display:none;" />
  </div>
  <div id="wiz-upload-msg" style="display:none; margin-top:8px; font-size:12.5px; color:var(--blue-600);"></div>
  <div class="thumb-row" id="wiz-thumbs" style="margin-top:14px; display:flex; gap:12px; flex-wrap:wrap;">
    ${renderWizardEvidenceThumbs()}
  </div>

  <!-- ALT-03: TERMO E ASSINATURA VIRTUAL DE CIÊNCIA DE DESMONTAGEM PERICIAL -->
  <div class="card" style="margin-top:18px; padding:16px 18px; background:var(--amber-50); border:1px solid var(--amber-300); border-left:4px solid var(--amber-600); border-radius:8px;">
    <div style="font-weight:700; color:var(--amber-900); font-size:13.5px; margin-bottom:10px; display:flex; align-items:center; gap:8px;">
      ${getIcon('info', 16)} Termo de Ciência de Desmontagem Pericial do Componente
    </div>
    <label style="display:flex; align-items:flex-start; gap:10px; cursor:pointer; font-size:12.5px; color:var(--gray-800); line-height:1.5; margin-bottom:12px;">
      <input type="checkbox" id="wiz-disassembly-ack" ${d.disassembly_acknowledged === true ? 'checked' : ''} style="margin-top:3px; width:16px; height:16px; accent-color:var(--blue-600); flex-shrink:0;" />
      <span><strong>Declaro estar ciente</strong> de que o componente enviado para garantia será integralmente desmontado na bancada técnica da BorgWarner em Itatiba/SP para análise pericial de engenharia e que, em caso de laudo <strong>IMPROCEDENTE</strong>, a peça será devolvida desmontada para preservação das evidências técnicas constatadas.</span>
    </label>
    <div class="form-row" style="margin:0;">
      <label style="font-size:12px; font-weight:600; color:var(--gray-700);">Assinatura Virtual / Nome do Responsável Ciente *</label>
      <input type="text" id="wiz-disassembly-signer" value="${escapeHtml(d.disassembly_acknowledged_by || d.contact || STATE.user?.name || '')}" placeholder="Informe o nome completo do responsável pela ciência de desmontagem" style="background:#fff;" />
    </div>
  </div>`;
}

function screenWarrantySuccess() {
  return `
  <div class="card success-wrap" style="max-width:580px; margin:30px auto; text-align:center;">
    <div class="success-icon" style="background:var(--green-50); color:var(--green-600); width:64px; height:64px; border-radius:50%; display:flex; align-items:center; justify-content:center; margin:0 auto 18px;">
      ${getIcon('check', 32)}
    </div>
    <h2 style="font-size:22px; margin-bottom:8px;">Garantia Registrada com Sucesso</h2>
    <p style="color:var(--gray-600); font-size:13.5px; max-width:440px; margin:0 auto 20px;">
      Sua solicitação foi gravada na base oficial da BorgWarner e encaminhada para a fila de triagem visual preliminar de Itatiba.
    </p>
    <div class="proto-pill mono" style="display:inline-block; margin-bottom:20px;">
      ${escapeHtml(STATE.currentProtocol || '')}
    </div>
    <div style="margin-bottom:26px;">
      <span class="badge b-amber"><span class="dot"></span>Aguardando Análise Visual do Fabricante</span>
    </div>
    <div style="display:flex; justify-content:center; gap:12px;">
      <button class="btn btn-secondary" data-go="warranties-list">Ver Minhas Garantias</button>
      <button class="btn btn-primary" data-go="warranty-detail" data-protocol="${STATE.currentProtocol}">
        Acompanhar Esta Garantia ${getIcon('arrowRight', 14)}
      </button>
    </div>
  </div>`;
}

// =========================================================
// 11. TELA: DETALHES DA GARANTIA (RÉGUA DE 8 ETAPAS)
// =========================================================
function renderWarrantyActionsBlock(w) {
  const mod = STATE.activeModule;
  const isProc = w && (w.warranty_result === 'PROCEDENTE' || ['LAUDO_EMITIDO_PROCEDENTE', 'TROCA_AUTORIZADA', 'CREDITO_GERADO'].includes(w.status));
  if (mod === 'fornecedor') {
    const isNfPending = ['TRIAGEM_APROVADA', 'PREVIA_NF_PENDENTE', 'PREVIA_NF_REPROVADA', 'PREVIA_NF_APROVADA', 'NF_PENDENTE', 'AGUARDANDO_NF', 'NF_REPROVADA'].includes(w.status);
    return `
      <div class="card">
        <h3>Ações da Solicitação</h3>
        <div class="action-list">
          ${isNfPending ? `
            <button class="btn btn-primary" onclick="document.getElementById('card-nf-submission')?.scrollIntoView({ behavior: 'smooth' }); document.getElementById('nf-input-num')?.focus();">
              ${getIcon('upload', 14)} Anexar Prévia / Enviar Nota Fiscal de Remessa
            </button>
          ` : ''}
          ${(w.status === 'NF_APROVADA') ? `
            <button class="btn btn-primary" data-go="collection-detail" data-protocol="${w.protocol}">
              ${getIcon('truck', 14)} Enviar Peça
            </button>
          ` : ''}
          ${(w.status !== 'AGUARDANDO_TRIAGEM' || w.laudo_date) ? `
            <button class="btn btn-primary" id="btn-open-laudo-modal">
              ${getIcon('file', 14)} ${isProc ? 'Visualizar Comunicado Oficial de Garantia Procedente' : 'Visualizar Relatório / Laudo Técnico'}
            </button>
          ` : ''}
          <button class="btn btn-secondary" data-go="warranty-new">
            ${getIcon('plus', 14)} Nova Solicitação de Garantia
          </button>
          <button class="btn btn-secondary" data-go="warranties-list">
            ${getIcon('arrowLeft', 14)} Voltar às Minhas Garantias
          </button>
          <button class="btn btn-secondary" data-go="history" data-protocol="${w.protocol}">
            ${getIcon('clock', 14)} Histórico da Solicitação
          </button>
        </div>
      </div>
    `;
  }
  if (mod === 'transportadora') {
    return `
      <div class="card">
        <h3>Ações da Transportadora</h3>
        <div class="action-list">
          <button class="btn btn-primary" data-go="collection-detail" data-protocol="${w.protocol}">
            ${getIcon('truck', 14)} Gerenciar Coleta
          </button>
          <button class="btn btn-secondary" data-go="collections-list">
            ${getIcon('arrowLeft', 14)} Voltar às Coletas
          </button>
          ${w.status !== 'AGUARDANDO_TRIAGEM' ? `
            <button class="btn btn-secondary" id="btn-open-laudo-modal">
              ${getIcon('file', 14)} Visualizar Relatório Técnico
            </button>
          ` : ''}
        </div>
      </div>
    `;
  }
  return `
    <div class="card">
      <h3>Ações de Qualidade e Engenharia</h3>
      <div class="action-list">
        ${w.status === 'AGUARDANDO_TRIAGEM' ? `
          <button class="btn btn-primary" data-go="visual-analysis" data-protocol="${w.protocol}">
            ${getIcon('search', 14)} Ir para Análise Visual (Triagem)
          </button>
        ` : ''}
        ${(['PREVIA_NF_PENDENTE', 'PREVIA_NF_REPROVADA', 'PREVIA_NF_APROVADA', 'NF_PENDENTE', 'NF_REPROVADA'].includes(w.status) || (w.warranty_invoice_number && !w.fiscal_validated_at)) ? `
          <button class="btn btn-primary" data-go="nf-validation" data-protocol="${w.protocol}">
            ${getIcon('file', 14)} Validar Prévia / Nota Fiscal de Remessa
          </button>
        ` : ''}
        ${w.status === 'AGUARDANDO_NF' && !w.warranty_invoice_number ? `
          <div style="padding:10px; background:var(--amber-50); border:1px solid var(--amber-300); border-radius:4px; font-size:12px; color:var(--amber-900);">
            Aguardando o distribuidor enviar a NF de remessa
          </div>
          <button class="btn btn-secondary" data-go="visual-analysis" data-protocol="${w.protocol}">
            ${getIcon('search', 14)} Ver Análise Visual
          </button>
        ` : ''}
        ${['NF_APROVADA', 'COLETA_AGENDADA', 'COLETA_COM_OCORRENCIA', 'COLETADO', 'EM_TRANSITO'].includes(w.status) ? `
          <button class="btn btn-secondary" data-go="receiving" data-protocol="${w.protocol}">
            ${getIcon('package', 14)} Confirmar Recebimento nas Docas
          </button>
        ` : ''}
        ${w.status === 'ENTREGUE_ITATIBA' ? `
          <button class="btn btn-primary" data-go="receiving" data-protocol="${w.protocol}">
            ${getIcon('package', 14)} Confirmar Recebimento Físico (Iniciar SLA 30d)
          </button>
        ` : ''}
        ${['RECEBIDO_FISICAMENTE', 'EM_ANALISE_TECNICA'].includes(w.status) ? `
          <button class="btn btn-primary" data-go="physical-analysis" data-protocol="${w.protocol}">
            ${getIcon('flask', 14)} Bancada Técnica & Emissão de Laudo
          </button>
        ` : ''}
        ${w.status === 'LAUDO_EMITIDO_PROCEDENTE' ? `
          <button class="btn btn-success" data-go="conclusion-ok" data-protocol="${w.protocol}">
            ${getIcon('scale', 14)} Gerar Crédito Financeiro
          </button>
        ` : ''}
        ${(w.status !== 'AGUARDANDO_TRIAGEM' || w.laudo_date) ? `
          <button class="btn btn-secondary" id="btn-open-laudo-modal">
            ${getIcon('file', 14)} Visualizar Relatório / Laudo Técnico
          </button>
        ` : ''}
        <button class="btn btn-danger btn-sm" id="btn-delete-warranty" data-protocol="${w.protocol}" style="margin-top:10px;">
          ${getIcon('trash', 14)} Excluir Garantia
        </button>
      </div>
    </div>
  `;
}

function renderDeliveryFlowCard(w) {
  const isProcedente = (w.warranty_result === 'PROCEDENTE' || ['LAUDO_EMITIDO_PROCEDENTE', 'TROCA_AUTORIZADA', 'TROCA_ENTREGUE'].includes(w.status));
  if (!isProcedente) return '';
  return `
  <div class="card" id="card-delivery-flow" style="margin-bottom:16px; border-left:4px solid var(--green-600); background:#fff;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <h3 style="margin:0; display:flex; align-items:center; gap:8px; color:var(--green-900);">
            ${getIcon('truck', 18)} Fluxo de Entrega da Peça de Reposição (Garantia Procedente)
          </h3>
          <span class="badge ${w.delivery_stage === 'ENTREGUE' ? 'b-green' : (w.delivery_stage === 'ENVIO' ? 'b-blue' : 'b-amber')}">
            ${(() => {
              const labels = {
                'AUTORIZADO': 'Troca Autorizada',
                'SEPARACAO': 'Em Separação',
                'EMBALAGEM': 'Embalado',
                'ENVIO': 'Enviado / Em Trânsito',
                'ENTREGUE': 'Entregue no Distribuidor'
              };
              return labels[w.delivery_stage] || 'Troca Autorizada';
            })()}
          </span>
        </div>
        <p style="font-size:13px; color:var(--gray-700); margin-bottom:16px; line-height:1.5;">
          Conforme diretriz oficial da BorgWarner, a garantia procedente garante a substituição por um componente novo. Acompanhe abaixo o status físico de separação, embalagem e envio pela fábrica de Itatiba/SP.
        </p>

        <!-- RÉGUA DE 5 ETAPAS DO FLUXO DE ENTREGA -->
        ${(() => {
          const stages = [
            { key: 'AUTORIZADO', label: '1. Autorizado' },
            { key: 'SEPARACAO', label: '2. Separação' },
            { key: 'EMBALAGEM', label: '3. Embalagem' },
            { key: 'ENVIO', label: '4. Enviado' },
            { key: 'ENTREGUE', label: '5. Entregue' }
          ];
          const stageOrder = ['AUTORIZADO', 'SEPARACAO', 'EMBALAGEM', 'ENVIO', 'ENTREGUE'];
          const curIdx = stageOrder.indexOf(w.delivery_stage || 'AUTORIZADO');
          return `
          <div class="proc-timeline" style="margin-bottom:20px;">
            ${stages.map((st, idx) => {
              const cls = idx < curIdx ? 'done' : idx === curIdx ? 'current' : '';
              const mark = idx < curIdx ? getIcon('check', 13) : (idx === curIdx ? '●' : (idx + 1));
              return `
              <div class="proc-step ${cls}">
                <div class="line"></div>
                <div class="proc-node">${mark}</div>
                <div class="lbl">${st.label}</div>
              </div>`;
            }).join('')}
          </div>`;
        })()}

        <!-- DADOS OPERACIONAIS DA EXPEDIÇÃO -->
        <div style="background:var(--gray-50); border:1px solid var(--gray-200); border-radius:6px; padding:14px 18px; margin-bottom:16px;">
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:12px;">
            <div>
              <div style="font-size:11px; color:var(--gray-500); text-transform:uppercase; font-weight:700;">Transportadora</div>
              <div style="font-size:13.5px; font-weight:600; color:var(--gray-900); margin-top:2px;">
                ${escapeHtml(w.delivery_carrier_name || 'Aguardando definição')}
              </div>
            </div>
            <div>
              <div style="font-size:11px; color:var(--gray-500); text-transform:uppercase; font-weight:700;">Código de Rastreamento</div>
              <div style="font-size:13.5px; font-weight:700; color:var(--blue-700); margin-top:2px; display:flex; align-items:center; gap:6px;">
                <span class="mono">${escapeHtml(w.delivery_tracking_code || '—')}</span>
                ${w.delivery_tracking_code ? `
                  <button class="btn btn-secondary btn-sm" id="btn-copy-delivery-tracking" data-tracking="${escapeHtml(w.delivery_tracking_code)}" style="padding:2px 8px; font-size:11px;">
                    Copiar
                  </button>
                ` : ''}
              </div>
            </div>
            <div>
              <div style="font-size:11px; color:var(--gray-500); text-transform:uppercase; font-weight:700;">NF de Troca / Envio</div>
              <div style="font-size:13.5px; font-weight:600; color:var(--gray-900); margin-top:2px;" class="mono">
                ${escapeHtml(w.replacement_invoice_number || w.delivery_invoice_number || 'Aguardando emissão')}
              </div>
            </div>
            <div>
              <div style="font-size:11px; color:var(--gray-500); text-transform:uppercase; font-weight:700;">Data de Despacho</div>
              <div style="font-size:13.5px; font-weight:600; color:var(--gray-900); margin-top:2px;">
                ${formatDate(w.delivery_dispatched_at)}
              </div>
            </div>
            ${w.delivery_estimated_date ? `
            <div>
              <div style="font-size:11px; color:var(--gray-500); text-transform:uppercase; font-weight:700;">Previsão de Entrega</div>
              <div style="font-size:13.5px; font-weight:600; color:var(--green-700); margin-top:2px;">
                ${formatDate(w.delivery_estimated_date)}
              </div>
            </div>` : ''}
            ${w.delivery_delivered_at ? `
            <div>
              <div style="font-size:11px; color:var(--gray-500); text-transform:uppercase; font-weight:700;">Data de Entrega</div>
              <div style="font-size:13.5px; font-weight:600; color:var(--green-800); margin-top:2px;">
                ${formatDate(w.delivery_delivered_at)}
              </div>
            </div>` : ''}
          </div>
          ${w.replacement_availability === 'AGUARDANDO_PRODUCAO' ? `
          <div style="margin-top:12px; padding:10px 14px; background:var(--amber-50); border:1px solid var(--amber-300); border-radius:4px; font-size:12.5px; color:var(--amber-900);">
            <strong>Fabricação em Andamento:</strong> Este item está aguardando ordem de fabricação na fábrica BorgWarner de Itatiba/SP (prazo de até 60 dias). ${w.production_order_number ? 'Ordem de Produção: ' + escapeHtml(w.production_order_number) + '.' : ''} ${w.production_forecast_date ? 'Previsão de Produção: ' + formatDate(w.production_forecast_date) + '.' : ''}
          </div>` : ''}
          ${w.delivery_notes ? `
          <div style="margin-top:12px; padding-top:10px; border-top:1px dashed var(--gray-300); font-size:12.5px; color:var(--gray-700);">
            <strong>Observações de Logística:</strong> ${escapeHtml(w.delivery_notes)}
          </div>` : ''}
        </div>

                <!-- COCKPIT DE GESTÃO INTERNA DO FLUXO DE REPOSIÇÃO (QUALIDADE E ADMIN) -->
        ${(STATE.activeModule === 'qualidade' || STATE.activeModule === 'admin') ? (() => {
          const stageOrderMap = { 'AUTORIZADO': 0, 'SEPARACAO': 1, 'EMBALAGEM': 2, 'ENVIO': 3, 'ENTREGUE': 4 };
          const curStageWeight = stageOrderMap[w.delivery_stage] || 0;

          const badgeStep1 = curStageWeight >= 1
            ? { tone: 'b-green', label: 'Concluída' }
            : { tone: 'b-amber', label: 'Em andamento' };

          const badgeStep2 = curStageWeight >= 2
            ? { tone: 'b-green', label: 'Concluída' }
            : (curStageWeight === 1 ? { tone: 'b-amber', label: 'Em andamento' } : { tone: 'b-gray', label: 'Pendente' });

          const badgeStep3 = curStageWeight >= 2
            ? { tone: 'b-green', label: 'Concluída' }
            : (curStageWeight === 1 ? { tone: 'b-amber', label: 'Em andamento' } : { tone: 'b-gray', label: 'Pendente' });

          const badgeStep4 = curStageWeight >= 3
            ? { tone: 'b-green', label: 'Concluída' }
            : (curStageWeight === 2 ? { tone: 'b-amber', label: 'Em andamento' } : { tone: 'b-gray', label: 'Pendente' });

          const badgeStep5 = curStageWeight >= 4
            ? { tone: 'b-green', label: 'Entregue / Concluída' }
            : (curStageWeight === 3 ? { tone: 'b-blue', label: 'Em Trânsito' } : { tone: 'b-gray', label: 'Pendente' });

          return `
        <div style="border:1px solid #002d62; border-radius:8px; overflow:hidden; margin-top:20px; box-shadow:0 2px 8px rgba(0,0,0,0.06); background:#fff;">
          <div style="background:linear-gradient(135deg, #002d62 0%, #0d47a1 100%); color:#fff; padding:16px 20px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
            <div>
              <div style="font-size:15px; font-weight:700; letter-spacing:0.3px; display:flex; align-items:center; gap:8px;">
                ${getIcon('settings', 18)} Gestão Interna do Fluxo de Reposição
              </div>
              <div style="font-size:12px; opacity:0.85; margin-top:2px;">
                Controle operacional das etapas de atendimento, faturamento e logística de entrega
              </div>
            </div>
            <div style="display:flex; align-items:center; gap:8px;">
              <span class="badge b-blue" style="background:rgba(255,255,255,0.2); color:#fff; border:1px solid rgba(255,255,255,0.4);">
                Etapa: ${(() => {
                  const labels = {
                    'AUTORIZADO': 'Troca Autorizada',
                    'SEPARACAO': 'Separação de Peça',
                    'EMBALAGEM': 'Embalagem Concluída',
                    'ENVIO': 'Enviado / Em Trânsito',
                    'ENTREGUE': 'Entregue no Distribuidor'
                  };
                  return labels[w.delivery_stage] || 'Troca Autorizada';
                })()}
              </span>
            </div>
          </div>

          <div style="padding:20px; display:flex; flex-direction:column; gap:20px; background:#fafbfc;">
            
            <!-- ETAPA 1 -->
            <div class="card" style="margin:0; border:1px solid var(--gray-200); box-shadow:none; background:#fff; padding:16px 18px;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; border-bottom:1px solid var(--gray-100); padding-bottom:8px; flex-wrap:wrap; gap:8px;">
                <div>
                  <strong style="color:#002d62; font-size:13.5px;">1. Disponibilidade e Tratativa da Peça</strong>
                  <div style="font-size:11.5px; color:var(--gray-500);">Verificação de estoque físico ou programação de fabricação</div>
                </div>
                <div style="display:flex; align-items:center; gap:8px;">
                  <span class="badge ${badgeStep1.tone}" style="font-size:11px;">${badgeStep1.label}</span>
                  <span class="badge b-blue" style="font-size:11px;">Área: Logística / Suprimentos</span>
                </div>
              </div>
              <div class="form-grid">
                <div class="form-row">
                  <label>Disponibilidade da Peça de Reposição</label>
                  <select id="deliv-item13-avail" onchange="const a = document.getElementById('item13-leadtime-alert'); if(a) a.style.display = (this.value === 'AGUARDANDO_PRODUCAO' ? 'block' : 'none');">
                    <option value="EM_ESTOQUE" ${(w.replacement_availability === 'EM_ESTOQUE' || !w.replacement_availability) ? 'selected' : ''}>Disponível em Estoque</option>
                    <option value="AGUARDANDO_PRODUCAO" ${w.replacement_availability === 'AGUARDANDO_PRODUCAO' ? 'selected' : ''}>Aguardando Fabricação (Até 60 dias)</option>
                    <option value="CREDITO_INDISPONIBILIDADE" ${w.replacement_availability === 'CREDITO_INDISPONIBILIDADE' ? 'selected' : ''}>Indisponível / Crédito Financeiro</option>
                  </select>
                </div>
                <div class="form-row">
                  <label>Código Part Number Solicitado ao Almoxarifado (P/N)</label>
                  <input id="deliv-item13-op" placeholder="Ex: 14879880000" value="${escapeHtml(w.production_order_number || w.part_number || '')}" />
                </div>
                <div class="form-row">
                  <label>Previsão de Fabricação</label>
                  <input type="date" id="deliv-item13-forecast" value="${w.production_forecast_date ? String(w.production_forecast_date).slice(0, 10) : ''}" />
                </div>
                <div class="form-row">
                  <label>Nome do Responsável pela Etapa</label>
                  <input id="deliv-item13-resp" placeholder="Nome do profissional responsável" value="${escapeHtml(w.stage1_responsible || '')}" />
                </div>
              </div>
              <div id="item13-leadtime-alert" style="display:${w.replacement_availability === 'AGUARDANDO_PRODUCAO' ? 'block' : 'none'}; margin-top:12px; padding:10px 14px; background:var(--amber-50); border:1px solid var(--amber-300); border-radius:4px; font-size:12.5px; color:var(--amber-900);">
                <strong>Alerta Visual Destacado de Lead Time:</strong> Peça não disponível em estoque imediato. A fabricação interna de reposição na fábrica de Itatiba/SP pode levar até 60 dias corridos conforme cronograma de produção.
              </div>
              <div style="display:flex; justify-content:flex-end; margin-top:14px; padding-top:10px; border-top:1px dashed var(--gray-200);">
                <button type="button" class="btn btn-secondary btn-sm btn-stage-concluir" data-stage="SEPARACAO" data-step="1" style="font-weight:600; display:flex; align-items:center; gap:6px;">
                  ${getIcon('check', 14)} Concluir Etapa 1 (Atualizar p/ Separação)
                </button>
              </div>
            </div>

            <!-- ETAPA 2 -->
            <div class="card" style="margin:0; border:1px solid var(--gray-200); box-shadow:none; background:#fff; padding:16px 18px;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; border-bottom:1px solid var(--gray-100); padding-bottom:8px; flex-wrap:wrap; gap:8px;">
                <div>
                  <strong style="color:#002d62; font-size:13.5px;">2. Registro e Pedido no Sistema</strong>
                  <div style="font-size:11.5px; color:var(--gray-500);">Lançamento de ordem de reposição e remessa no sistema corporativo (ERP/SAP)</div>
                </div>
                <div style="display:flex; align-items:center; gap:8px;">
                  <span class="badge ${badgeStep2.tone}" style="font-size:11px;">${badgeStep2.label}</span>
                  <span class="badge b-blue" style="font-size:11px;">Área: Atendimento / Planejamento</span>
                </div>
              </div>
              <div class="form-grid">
                <div class="form-row">
                  <label>Nº Pedido SAP</label>
                  <input id="deliv-item14-sap-order" class="mono" placeholder="Ex: 4500982231" value="${escapeHtml(w.sap_order_number || '')}" />
                </div>
                <div class="form-row">
                  <label>Nº Delivery SAP</label>
                  <input id="deliv-item14-sap-delivery" class="mono" placeholder="Ex: 800192834" value="${escapeHtml(w.sap_delivery_number || '')}" />
                </div>
                <div class="form-row">
                  <label>Data do Lançamento SAP</label>
                  <input type="date" id="deliv-item14-sap-date" value="${w.sap_created_at ? String(w.sap_created_at).slice(0, 10) : ''}" />
                </div>
                <div class="form-row">
                  <label>Nome do Responsável pela Etapa</label>
                  <input id="deliv-item14-resp" placeholder="Nome do profissional responsável" value="${escapeHtml(w.stage2_responsible || '')}" />
                </div>
              </div>
              <div style="display:flex; justify-content:flex-end; margin-top:14px; padding-top:10px; border-top:1px dashed var(--gray-200);">
                <button type="button" class="btn btn-secondary btn-sm btn-stage-concluir" data-stage="SEPARACAO" data-step="2" style="font-weight:600; display:flex; align-items:center; gap:6px;">
                  ${getIcon('check', 14)} Concluir Etapa 2 (Salvar Registro SAP)
                </button>
              </div>
            </div>

            <!-- ETAPA 3 -->
            <div class="card" style="margin:0; border:1px solid var(--gray-200); box-shadow:none; background:#fff; padding:16px 18px;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; border-bottom:1px solid var(--gray-100); padding-bottom:8px; flex-wrap:wrap; gap:8px;">
                <div>
                  <strong style="color:#002d62; font-size:13.5px;">3. Faturamento e Emissão Fiscal</strong>
                  <div style="font-size:11.5px; color:var(--gray-500);">Emissão da Nota Fiscal de saída para acobertar o transporte</div>
                </div>
                <div style="display:flex; align-items:center; gap:8px;">
                  <span class="badge ${badgeStep3.tone}" style="font-size:11px;">${badgeStep3.label}</span>
                  <span class="badge b-amber" style="font-size:11px;">Área: Faturamento / Fiscal</span>
                </div>
              </div>
              <div class="form-grid">
                <div class="form-row">
                  <label>Nº NF de Reposição/Saída</label>
                  <input id="deliv-item15-inv-num" class="mono" placeholder="Ex: 00008412" value="${escapeHtml(w.replacement_invoice_number || w.delivery_invoice_number || '')}" />
                </div>
                <div class="form-row">
                  <label>Série da NF</label>
                  <input id="deliv-item15-inv-series" class="mono" placeholder="Ex: 1" value="${escapeHtml(w.replacement_invoice_series || '1')}" />
                </div>
                <div class="form-row">
                  <label>Data da NF de Reposição</label>
                  <input type="date" id="deliv-item15-inv-date" value="${w.replacement_invoice_date ? String(w.replacement_invoice_date).slice(0, 10) : ''}" />
                </div>
                <div class="form-row">
                  <label>Transportadora que levará a peça</label>
                  <select id="deliv-item15-carrier" onchange="const c17 = document.getElementById('deliv-item17-carrier'); if(c17 && this.value) c17.value = this.value;">
                    <option value="">Selecione a transportadora...</option>
                    ${(STATE.carriers || []).map(c => `
                      <option value="${c.id}" ${(w.delivery_carrier_id === c.id || (!w.delivery_carrier_id && w.carrier_id === c.id)) ? 'selected' : ''}>
                        ${escapeHtml(c.trade_name || c.company_name || c.name || c.id)}
                      </option>
                    `).join('')}
                  </select>
                </div>
                <div class="form-row">
                  <label>Nome do Responsável pela Etapa</label>
                  <input id="deliv-item15-resp" placeholder="Nome do profissional responsável" value="${escapeHtml(w.stage3_responsible || '')}" />
                </div>
                <div class="form-row">
                  <label>Chave de Acesso NF-e de Reposição (44 dígitos)</label>
                  <input id="deliv-item15-inv-key" class="mono" placeholder="44 dígitos numéricos da chave da NF-e" maxlength="44" value="${escapeHtml(w.replacement_invoice_key || '')}" />
                </div>
              </div>
              <div style="display:flex; justify-content:flex-end; margin-top:14px; padding-top:10px; border-top:1px dashed var(--gray-200);">
                <button type="button" class="btn btn-secondary btn-sm btn-stage-concluir" data-stage="SEPARACAO" data-step="3" style="font-weight:600; display:flex; align-items:center; gap:6px;">
                  ${getIcon('check', 14)} Concluir Etapa 3 (Salvar Faturamento)
                </button>
              </div>
            </div>

            <!-- ETAPA 4 -->
            <div class="card" style="margin:0; border:1px solid var(--gray-200); box-shadow:none; background:#fff; padding:16px 18px;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; border-bottom:1px solid var(--gray-100); padding-bottom:8px; flex-wrap:wrap; gap:8px;">
                <div>
                  <strong style="color:#002d62; font-size:13.5px;">4. Preparação e Embalagem</strong>
                  <div style="font-size:11.5px; color:var(--gray-500);">Conferência física, acondicionamento seguro e documentação técnica anexa</div>
                </div>
                <div style="display:flex; align-items:center; gap:8px;">
                  <span class="badge ${badgeStep4.tone}" style="font-size:11px;">${badgeStep4.label}</span>
                  <span class="badge b-green" style="font-size:11px;">Área: Qualidade / Almoxarifado</span>
                </div>
              </div>
              <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:12px; background:var(--gray-50); border:1px solid var(--gray-200); border-radius:6px; padding:14px 16px;">
                <label style="display:flex; align-items:center; gap:8px; cursor:pointer; font-size:13px; font-weight:600; color:var(--gray-800);">
                  <input type="checkbox" id="deliv-item16-minuta" ${w.sap_minuta_generated ? 'checked' : ''} />
                  <span>Minuta gerada no SAP</span>
                </label>
                <label style="display:flex; align-items:center; gap:8px; cursor:pointer; font-size:13px; font-weight:600; color:var(--gray-800);">
                  <input type="checkbox" id="deliv-item16-labels" ${w.labels_printed ? 'checked' : ''} />
                  <span>Etiquetas impressas e fixadas</span>
                </label>
                <label style="display:flex; align-items:center; gap:8px; cursor:pointer; font-size:13px; font-weight:600; color:var(--gray-800);">
                  <input type="checkbox" id="deliv-item16-packed" ${w.material_packed ? 'checked' : ''} />
                  <span>Peça nova embalada e protegida</span>
                </label>
                <label style="display:flex; align-items:center; gap:8px; cursor:pointer; font-size:13px; font-weight:600; color:var(--gray-800);">
                  <input type="checkbox" id="deliv-item16-laudo" ${w.laudo_printed_attached ? 'checked' : ''} />
                  <span>Laudo técnico oficial Form PIG impresso e anexado na caixa</span>
                </label>
              </div>
              <div class="form-row" style="margin-top:12px;">
                <label>Nome do Responsável pela Etapa</label>
                <input id="deliv-item16-resp" placeholder="Nome do profissional responsável" value="${escapeHtml(w.stage4_responsible || '')}" />
              </div>
              <div style="display:flex; justify-content:flex-end; margin-top:14px; padding-top:10px; border-top:1px dashed var(--gray-200);">
                <button type="button" class="btn btn-secondary btn-sm btn-stage-concluir" data-stage="EMBALAGEM" data-step="4" style="font-weight:600; display:flex; align-items:center; gap:6px;">
                  ${getIcon('check', 14)} Concluir Etapa 4 (Confirmar Embalado)
                </button>
              </div>
            </div>

            <!-- ETAPA 5 -->
            <div class="card" style="margin:0; border:1px solid var(--gray-200); box-shadow:none; background:#fff; padding:16px 18px;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; border-bottom:1px solid var(--gray-100); padding-bottom:8px; flex-wrap:wrap; gap:8px;">
                <div>
                  <strong style="color:#002d62; font-size:13.5px;">5. Expedição e Logística de Transporte</strong>
                  <div style="font-size:11.5px; color:var(--gray-500);">Despacho logístico com transportadora homologada e monitoramento de entrega</div>
                </div>
                <div style="display:flex; align-items:center; gap:8px;">
                  <span class="badge ${badgeStep5.tone}" style="font-size:11px;">${badgeStep5.label}</span>
                  <span class="badge b-blue" style="font-size:11px;">Área: Expedição / Logística</span>
                </div>
              </div>
              <div class="form-grid" style="align-items:end;">
                <div class="form-row">
                  <label style="min-height:28px; display:flex; align-items:flex-end;">Transportadora Homologada</label>
                  <select id="deliv-item17-carrier">
                    <option value="">Selecione a transportadora parceira...</option>
                    ${(STATE.carriers || []).map(c => `
                      <option value="${c.id}" ${(w.delivery_carrier_id === c.id || (!w.delivery_carrier_id && w.carrier_id === c.id)) ? 'selected' : ''}>
                        ${escapeHtml(c.trade_name || c.company_name || c.name || c.id)}
                      </option>
                    `).join('')}
                  </select>
                </div>
                <div class="form-row">
                  <label style="min-height:28px; display:flex; align-items:flex-end;">Código de Rastreamento</label>
                  <input id="deliv-item17-tracking" class="mono" placeholder="Ex: BR-LOG-99881" value="${escapeHtml(w.delivery_tracking_code || '')}" />
                </div>
                <div class="form-row">
                  <label style="min-height:28px; display:flex; align-items:flex-end;">Previsão de Entrega no Distribuidor</label>
                  <input type="date" id="deliv-item17-est-date" value="${w.delivery_estimated_date ? String(w.delivery_estimated_date).slice(0, 10) : ''}" />
                </div>
                <div class="form-row">
                  <label style="min-height:28px; display:flex; align-items:flex-end;">Nome do Responsável pela Etapa</label>
                  <input id="deliv-item17-resp" placeholder="Nome do profissional responsável" value="${escapeHtml(w.stage5_responsible || '')}" />
                </div>
                <div class="form-row">
                  <label style="min-height:28px; display:flex; align-items:flex-end;">Data / Hora do Despacho / Coleta</label>
                  <input type="datetime-local" id="deliv-item17-dispatched" value="${w.delivery_dispatched_at ? String(w.delivery_dispatched_at).slice(0, 16) : ''}" />
                </div>
                <div class="form-row">
                  <label style="min-height:28px; display:flex; align-items:flex-end;">Data / Hora da Confirmação de Entrega</label>
                  <input type="datetime-local" id="deliv-item17-delivered" value="${w.delivery_delivered_at ? String(w.delivery_delivered_at).slice(0, 16) : ''}" />
                </div>
                <div class="form-row" style="grid-column:span 2; display:flex; align-items:center; gap:8px; padding-top:4px;">
                  <label style="display:flex; align-items:center; gap:8px; cursor:pointer; font-size:13px; font-weight:600; color:var(--gray-800);">
                    <input type="checkbox" id="deliv-item17-consolidated" ${w.is_consolidated_collection ? 'checked' : ''} />
                    <span>Coleta consolidada com pedidos de vendas regulares BorgWarner</span>
                  </label>
                </div>
                <div class="form-row" style="grid-column:span 2;">
                  <label>Observações Operacionais da Expedição</label>
                  <textarea id="deliv-item17-notes" style="min-height:60px;" placeholder="Ex: Coleta realizada na doca 3 às 14h, carga faturada junto com pedidos regulares de reposição...">${escapeHtml(w.delivery_notes || '')}</textarea>
                </div>
              </div>
              <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:14px; padding-top:10px; border-top:1px dashed var(--gray-200); flex-wrap:wrap;">
                <button type="button" class="btn btn-secondary btn-sm btn-stage-concluir" data-stage="ENVIO" data-step="5" style="font-weight:600; display:flex; align-items:center; gap:6px;">
                  ${getIcon('truck', 14)} Concluir Despacho (Marcar Enviado)
                </button>
                <button type="button" class="btn btn-success btn-sm btn-stage-concluir" data-stage="ENTREGUE" data-step="5-entregue" style="font-weight:600; display:flex; align-items:center; gap:6px;">
                  ${getIcon('check', 14)} Confirmar Entrega no Distribuidor
                </button>
              </div>
            </div>

            <!-- BOTÃO PRINCIPAL DE SALVAR -->
            <div style="display:flex; justify-content:flex-end; padding-top:8px;">
              <button class="btn btn-primary" id="btn-update-delivery-flow" data-protocol="${w.protocol}" style="padding:11px 24px; font-size:13.5px; font-weight:700; display:flex; align-items:center; gap:8px;">
                ${getIcon('check', 16)} Salvar Processos Internos e Atualizar Entrega
              </button>
            </div>

          </div>
        </div>
        `;
        })() : ''}

        <!-- HISTÓRICO OPERACIONAL DAS ETAPAS INTERNAS -->
        ${(['ADMIN', 'ANALISTA_QUALIDADE'].includes(STATE.user?.role) && w.delivery_history && w.delivery_history.length > 0) ? `
        <div style="margin-top:20px; border-top:1px solid var(--gray-200); padding-top:16px;">
          <div style="font-weight:700; font-size:13.5px; color:#002d62; margin-bottom:12px; display:flex; align-items:center; gap:6px;">
            ${getIcon('clock', 16)} Histórico Operacional das Etapas Internas
          </div>
          <div class="vtimeline">
            ${[...w.delivery_history].reverse().map(dh => {
              const details = [];
              if (dh.replacement_availability) {
                const availMap = {
                  'EM_ESTOQUE': 'Disponível em Estoque',
                  'AGUARDANDO_PRODUCAO': 'Aguardando Fabricação (Lead time 60d)',
                  'CREDITO_INDISPONIBILIDADE': 'Indisponível / Crédito'
                };
                details.push(availMap[dh.replacement_availability] || dh.replacement_availability);
              }
              if (dh.production_order_number) details.push(`OP: ${dh.production_order_number}`);
              if (dh.sap_order_number) details.push(`SAP Pedido: ${dh.sap_order_number}`);
              if (dh.sap_delivery_number) details.push(`SAP Delivery: ${dh.sap_delivery_number}`);
              if (dh.replacement_invoice_number) details.push(`NF Reposição: ${dh.replacement_invoice_number}`);
              if (dh.carrier_name) details.push(`Transportadora: ${dh.carrier_name}`);
              if (dh.tracking_code) details.push(`Rastreio: ${dh.tracking_code}`);
              if (dh.is_consolidated_collection) details.push(`Coleta consolidada c/ vendas`);
              if (dh.sap_minuta_generated && dh.labels_printed && dh.material_packed && dh.laudo_printed_attached) {
                details.push(`Checklist Expedição 100% Concluído`);
              }
              const resps = [dh.stage1_responsible, dh.stage2_responsible, dh.stage3_responsible, dh.stage4_responsible, dh.stage5_responsible].filter(Boolean);
              if (resps.length > 0) {
                const uniqueResps = Array.from(new Set(resps));
                details.push('Responsável: ' + uniqueResps.join(', '));
              }
              const detailsStr = details.length > 0 ? details.join(' · ') : '';

              return `
              <div class="vitem">
                <div class="vtime">${formatDate(dh.created_at || dh.timestamp)}</div>
                <div class="vtext">
                  <span class="badge ${dh.stage === 'ENTREGUE' ? 'b-green' : (dh.stage === 'ENVIO' ? 'b-blue' : 'b-amber')}" style="margin-right:6px; font-size:10.5px;">
                    ${escapeHtml(dh.stage_label || dh.stage)}
                  </span>
                  ${detailsStr ? `<strong>${escapeHtml(detailsStr)}</strong>` : ''}
                  ${dh.notes ? `<div style="font-size:12px; color:var(--gray-700); margin-top:3px;">${escapeHtml(dh.notes)}</div>` : ''}
                </div>
                <div class="vwho">
                  Registrado por: ${escapeHtml(dh.updated_by_name || 'Qualidade BorgWarner')}
                </div>
              </div>`;
            }).join('')}
          </div>
        </div>
        ` : ''}
      </div>
  `;
}

function screenWarrantyDetail() {
  const w = getSelectedWarranty();
  if (!w) {
    return `<div class="empty-state"><h3>Garantia não encontrada</h3><button class="btn btn-primary btn-sm" data-go="warranties-list">Voltar</button></div>`;
  }

  const stepIdx = getStepIndex(w.status);
  const badge = getStatusBadge(w.status);
  const isProcedente = Boolean(w && (w.warranty_result === 'PROCEDENTE' || ['LAUDO_EMITIDO_PROCEDENTE', 'TROCA_AUTORIZADA', 'TROCA_ENTREGUE'].includes(w.status)));

  return `
  <div class="breadcrumb">
    <a data-go="warranties-list">Garantias</a> / <span class="mono">${w.protocol}</span>
  </div>

  <div class="page-head">
    <div>
      <h1 class="mono">${w.protocol}</h1>
      <div class="page-sub">${escapeHtml(w.part_number)} · ${escapeHtml(w.customer_name || 'Distribuidor')}</div>
    </div>
    <span class="badge b-${badge.tone}" style="font-size:13px; padding:7px 14px;"><span class="dot"></span>${badge.label}</span>
  </div>

  <!-- RÉGUA HORIZONTAL DE 8 ETAPAS (ASSINATURA VISUAL DO PROTÓTIPO) -->
  <div class="card" style="margin-bottom:20px; padding:18px 24px;">
    <div class="proc-timeline">
      ${STEPS.map((s, i) => {
        const cls = i < stepIdx ? 'done' : i === stepIdx ? 'current' : '';
        const mark = i < stepIdx ? getIcon('check', 13) : (i === stepIdx ? '●' : (i + 1));
        return `
        <div class="proc-step ${cls}">
          <div class="line"></div>
          <div class="proc-node">${mark}</div>
          <div class="lbl">${s}</div>
        </div>`;
      }).join('')}
    </div>
  </div>

  <div class="detail-grid">
    <div>
      <!-- FLUXO DE REPOSIÇÃO (GARANTIA PROCEDENTE NO LUGAR DE DADOS DA GARANTIA) -->
      ${isProcedente ? renderDeliveryFlowCard(w) : ''}

      <!-- DADOS DA GARANTIA -->
      <div class="card" style="margin-bottom:16px;">
        <h3>${getIcon('file', 16)} Dados da garantia</h3>
        <div class="info-row"><span class="k">Distribuidor</span><span class="v">${escapeHtml(w.customer_name || 'Distribuidor Autorizado')}</span></div>
        <div class="info-row"><span class="k">CNPJ Distribuidor</span><span class="v mono">${escapeHtml(w.customer_cnpj || '—')}</span></div>
        <div class="info-row"><span class="k">Oficina Mecânica</span><span class="v">${escapeHtml(w.workshop_name || 'Não informada')}</span></div>
        <div class="info-row"><span class="k">Part Number BorgWarner</span><span class="v mono">${escapeHtml(w.part_number)}</span></div>
        <div class="info-row"><span class="k">Número de Série (S/N)</span><span class="v mono">${escapeHtml(w.serial_number || '—')}</span></div>
        <div class="info-row"><span class="k">Quantidade</span><span class="v">1 peça (Unitário)</span></div>
        <div class="info-row"><span class="k">NF de Venda</span><span class="v mono">${escapeHtml(w.sales_invoice_number || '—')} ${w.sales_invoice_date ? '(' + formatDate(w.sales_invoice_date) + ')' : ''}</span></div>
        <div class="info-row"><span class="k">NF de Compra</span><span class="v mono">${escapeHtml(w.purchase_invoice_number || '—')} ${w.purchase_invoice_date ? '(' + formatDate(w.purchase_invoice_date) + ')' : ''}</span></div>
      </div>

      <!-- DADOS DO VEÍCULO E QUILOMETRAGEM -->
      <div class="card" style="margin-bottom:16px;">
        <h3>${getIcon('truck', 16)} Veículo e Quilometragem</h3>
        <div class="info-row"><span class="k">Veículo / Modelo</span><span class="v">${escapeHtml([w.vehicle_brand, w.vehicle_model].filter(Boolean).join(' ') || w.vehicle_model || w.vehicle_brand || w.vehicle || 'Não informado')}</span></div>
        <div class="info-row"><span class="k">Motorização</span><span class="v">${escapeHtml(w.vehicle_engine || w.motor || 'Não informado')}</span></div>
        <div class="info-row"><span class="k">Ano</span><span class="v">${w.vehicle_year ? escapeHtml(String(w.vehicle_year)) : 'Não informado'}</span></div>
        <div class="info-row"><span class="k">Quilometragem Rodada</span><span class="v mono">${w.total_km ? Number(w.total_km).toLocaleString('pt-BR') + ' km' : (w.final_km ? Number(w.final_km).toLocaleString('pt-BR') + ' km' : 'Não informado')}</span></div>
        <div class="info-row"><span class="k">Aplicação</span><span class="v">${escapeHtml(w.vehicle_application || 'Não informado')}</span></div>
      </div>

      <!-- MOTIVO INFORMADO -->
      <div class="card" style="margin-bottom:16px;">
        <h3>${getIcon('info', 16)} Motivo informado pelo distribuidor</h3>
        <span class="badge b-blue" style="margin-bottom:10px;">${escapeHtml((() => {
          let desc = w.claimed_defect_description;
          if (!desc && w.claimed_defect_code) {
            const found = (STATE.defectCodes || []).find(c => c.code === w.claimed_defect_code);
            if (found) desc = found.description;
          }
          const code = w.claimed_defect_code || '';
          if (code && desc) {
            return desc.includes(code) ? desc : `[${code}] ${desc}`;
          }
          return desc || (code ? `[${code}] Defeito reclamado` : 'Defeito sob análise');
        })())}</span>
        <p style="font-size:13.5px; color:var(--gray-700); line-height:1.6;">${escapeHtml(w.claimed_notes || w.claimed_defect_description || 'Sem observações adicionais.')}</p>
      </div>

      <!-- EVIDÊNCIAS TÉCNICAS -->
      <div class="card" style="margin-bottom:16px;">
        <h3>${getIcon('camera', 16)} Evidências fotográficas</h3>
        ${(() => {
          const attached = getAttachedPhotos(w);
          if (attached.length === 0) {
            return `<div style="font-size:13px; color:var(--gray-500); padding:10px 0;">Nenhuma foto anexada a esta solicitação.</div>`;
          }
          const cols = Math.min(Math.max(attached.length, 1), 4);
          return `
          <div class="evidence-grid" style="display:grid; grid-template-columns:repeat(${cols}, 1fr); gap:10px;">
            ${attached.map((url, idx) => {
              const isVid = isVideoUrl(url) || (w.video_url && (url === w.video_url || url === w.video_thumbnail_url));
              const targetUrl = (w.video_url && (url === w.video_thumbnail_url || url === w.video_url)) ? w.video_url : url;
              const mediaContent = isVid
                ? (isVideoUrl(url)
                    ? `<video src="${escapeHtml(url)}" style="width:100%; height:100%; object-fit:cover;" muted playsinline></video>
                       <span style="position:absolute; top:2px; left:4px; font-size:9.5px; background:rgba(14,128,134,0.95); color:#fff; padding:1px 5px; border-radius:3px; font-weight:700;">VIDEO</span>`
                    : `<img src="${escapeHtml(url)}" style="width:100%; height:100%; object-fit:cover;" alt="Vídeo ${idx + 1}" />
                       <span style="position:absolute; top:2px; left:4px; font-size:9.5px; background:rgba(14,128,134,0.95); color:#fff; padding:1px 5px; border-radius:3px; font-weight:700;">VIDEO</span>`)
                : `<img src="${escapeHtml(url)}" style="width:100%; height:100%; object-fit:cover;" alt="Evidência ${idx + 1}" />`;
              const label = isVid ? `Vídeo de Evidência #${idx + 1}` : `Evidência #${idx + 1}`;
              return `
              <div class="ev-thumb" style="aspect-ratio:1; border-radius:6px; overflow:hidden; border:1px solid var(--gray-200); position:relative; cursor:zoom-in;" onclick="window.openPhotoViewer('${escapeHtml(targetUrl)}', '${escapeHtml(label)} - Protocolo ${escapeHtml(w.protocol)} - P/N ${escapeHtml(w.part_number)}')">
                ${mediaContent}
              </div>`;
            }).join('')}
          </div>`;
        })()}
      </div>

      <!-- BLOCO DE ENVIO DE NF SE ESTIVER PENDENTE (AGUARDANDO PRÉVIA OU NF OFICIAL — ALT-06) -->
      ${(['TRIAGEM_APROVADA', 'AGUARDANDO_NF', 'PREVIA_NF_PENDENTE', 'PREVIA_NF_REPROVADA', 'PREVIA_NF_APROVADA', 'NF_REPROVADA'].includes(w.status) && !w.fiscal_validated_at) || STATE.editingNf === w.protocol ? `
      <div class="card" id="card-nf-submission" style="margin-bottom:16px; border:2px solid ${['NF_REPROVADA', 'PREVIA_NF_REPROVADA'].includes(w.status) ? 'var(--red-500)' : 'var(--amber-500)'}; background:${['NF_REPROVADA', 'PREVIA_NF_REPROVADA'].includes(w.status) ? 'var(--red-50)' : 'var(--amber-50)'}; padding:20px 24px;">
        ${w.status === 'NF_REPROVADA' ? `
          <div style="padding:10px 14px; background:var(--red-100); border:1px solid var(--red-300); border-radius:4px; margin-bottom:14px; color:var(--red-900); font-size:12.5px;">
            <strong>Ajuste Fiscal Solicitado pela Qualidade:</strong> ${escapeHtml(w.fiscal_notes || 'Verifique CFOP e dados da NF e reenvie corrigido.')}
          </div>
        ` : ''}
        ${w.status === 'PREVIA_NF_REPROVADA' ? `
          <div style="padding:10px 14px; background:var(--red-100); border:1px solid var(--red-300); border-radius:4px; margin-bottom:14px; color:var(--red-900); font-size:12.5px;">
            <strong>Ajuste na Prévia da NF Solicitado:</strong> ${escapeHtml(w.invoice_preview_notes || 'Verifique o cálculo de impostos (IPI / ICMS) e reenvie a prévia corrigida.')}
          </div>
        ` : ''}

        <!-- 1ª ETAPA FISCAL: ENVIO DA PRÉVIA DA NOTA FISCAL PARA VALIDAÇÃO SAP -->
        <div style="background:#fff; border:1px solid var(--gray-200); border-left:4px solid var(--blue-600); border-radius:6px; padding:16px 18px; margin-bottom:18px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; flex-wrap:wrap; gap:8px;">
            <strong style="color:var(--navy-900); font-size:14px; display:flex; align-items:center; gap:8px;">
              ${getIcon('file', 16)} 1ª Etapa: Envio da Prévia da Nota Fiscal (Simulação de Impostos SAP)
            </strong>
            <span class="badge ${w.invoice_preview_status === 'APROVADA' ? 'b-green' : (w.invoice_preview_status === 'REPROVADA' ? 'b-red' : (w.invoice_preview_status === 'PENDENTE' ? 'b-amber' : 'b-blue'))}">
              ${w.invoice_preview_status === 'APROVADA' ? 'Prévia Aprovada no SAP' : (w.invoice_preview_status === 'REPROVADA' ? 'Prévia Reprovada' : (w.invoice_preview_status === 'PENDENTE' ? 'Prévia em Análise SAP' : '1º Passo Recomendado'))}
            </span>
          </div>
          <p style="font-size:12.5px; color:var(--gray-600); margin:0 0 12px 0; line-height:1.45;">
            Antes de emitir a Nota Fiscal Oficial no SEFAZ, envie o espelho/prévia da nota (PDF ou Print) e os valores de impostos para que a BorgWarner valide os cálculos no SAP e evite cancelamentos ou cartas de correção.
          </p>
          <div class="form-grid" style="margin-bottom:12px;">
            <div class="form-row">
              <label>Valor Total da Nota (R$)</label>
              <input type="number" step="0.01" id="previa-total-val" placeholder="Ex: 4680.00" value="${w.invoice_preview_total_value || ''}" />
            </div>
            <div class="form-row">
              <label>Valor Total dos Impostos (R$)</label>
              <input type="number" step="0.01" id="previa-taxes-val" placeholder="Ex: 842.40" value="${w.invoice_preview_total_taxes || ''}" />
            </div>
            <div class="form-row">
              <label>Valor de IPI (R$)</label>
              <input type="number" step="0.01" id="previa-ipi-val" placeholder="Ex: 234.00" value="${w.invoice_preview_ipi_value || ''}" />
            </div>
            <div class="form-row">
              <label>Valor de ICMS (R$ — Sem ICMS-ST)</label>
              <input type="number" step="0.01" id="previa-icms-val" placeholder="Ex: 608.40" value="${w.invoice_preview_icms_value || ''}" />
            </div>
          </div>
          <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px;">
            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
              <label class="btn btn-secondary btn-sm" style="cursor:pointer; margin:0;">
                ${getIcon('upload', 14)} Anexar PDF / Print da Prévia
                <input type="file" id="previa-file-input" accept=".pdf,image/*" style="display:none;" />
              </label>
              <span id="previa-file-status" style="font-size:12px; color:var(--gray-600);">
                ${w.invoice_preview_url ? `Arquivo anexado: <a href="${escapeHtml(w.invoice_preview_url)}" target="_blank" style="color:var(--blue-600); font-weight:600;">Visualizar Prévia</a>` : 'Nenhum arquivo de prévia selecionado'}
              </span>
            </div>
            <button type="button" class="btn btn-primary btn-sm" id="btn-submit-previa-nf" data-protocol="${w.protocol}">
              ${getIcon('check', 14)} Enviar Prévia da NF para Validação SAP
            </button>
          </div>
        </div>

        <!-- 2ª ETAPA FISCAL: EMISSÃO E VÍNCULO DA NOTA FISCAL OFICIAL (SEFAZ) -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
          <h3 style="color:${w.status === 'NF_REPROVADA' ? 'var(--red-800)' : 'var(--amber-800)'}; margin:0; display:flex; align-items:center; gap:8px;">
            ${getIcon('file', 18)} 2ª Etapa: Emissão e Vínculo de NF de Remessa Oficial (SEFAZ)
          </h3>
          <div style="display:flex; gap:8px;">
            <label class="btn btn-secondary btn-sm" style="cursor:pointer; margin:0; font-size:12px;">
              ${getIcon('upload', 14)} Importar XML da NF-e
              <input type="file" id="nf-xml-input" accept=".xml,text/xml,application/xml" style="display:none;" ${w.fiscal_flow_version === 2 && w.invoice_preview_status !== 'APROVADA' ? 'disabled' : ''} />
            </label>
          </div>
        </div>
        ${w.invoice_preview_status === 'APROVADA' ? `
          <div style="padding:8px 12px; background:var(--green-100); border:1px solid var(--green-300); border-radius:4px; margin-bottom:12px; color:var(--green-900); font-size:12.5px; font-weight:600;">
            Prévia da Nota Fiscal aprovada no SAP pela BorgWarner! Emita e vincule agora a Nota Fiscal Oficial abaixo.
          </div>
        ` : ''}
        <p style="font-size:13px; color:var(--gray-700); margin-bottom:12px; line-height:1.5;">
          Emita a NF de remessa em garantia destinada à <strong>BorgWarner Itatiba/SP (CNPJ 61.881.058/0001-86)</strong> com CFOP 5949 (SP) ou 6949 (Interestadual) e exatamente 1 peça.
        </p>
        <div class="form-row" style="margin-bottom:12px;">
          <label>Resolução em Caso de Procedência</label>
          <div style="background:var(--green-50); border:1px solid var(--green-300); padding:10px 14px; border-radius:6px; display:flex; align-items:center; gap:8px;">
            <span style="color:var(--green-700);">${getIcon('check', 16)}</span>
            <div>
              <strong style="color:var(--green-900); font-size:13px;">Resolução: Troca de Peça (Substituição por Produto Novo)</strong>
              <div style="font-size:11.5px; color:var(--green-800);">Conforme política oficial da fábrica, peças com laudo procedente são substituídas por um componente novo.</div>
            </div>
          </div>
          <input type="hidden" id="nf-compensation-pref" value="TROCA" />
        </div>
        <div class="form-grid" style="margin-bottom:12px;">
          <div class="form-row"><label>Número da NF</label><input id="nf-input-num" placeholder="Ex: 5544" value="${escapeHtml(w.warranty_invoice_number || '')}" /></div>
          <div class="form-row"><label>Data de Emissão da NF</label><input type="date" id="nf-input-date" value="${escapeHtml(w.warranty_invoice_date || '')}" /></div>
          <div class="form-row"><label>CFOP de Remessa</label><input id="nf-input-cfop" placeholder="5949 ou 6949" value="${escapeHtml(w.warranty_invoice_cfop || (STATE.user?.supplier?.state === 'SP' ? '5949' : STATE.user?.supplier?.state ? '6949' : ''))}" /></div>
          <div class="form-row"><label>Valor Unitário (R$)</label><input id="nf-input-val" placeholder="Ex: 4200.00" value="${w.warranty_invoice_unit_price || ''}" /></div>
          <div class="form-row"><label>Chave de Acesso (44 dígitos)</label><input id="nf-input-key" placeholder="44 dígitos da NF-e" value="${escapeHtml(w.warranty_invoice_key || '')}" /></div>
        </div>
        <div class="form-row" style="margin-bottom:12px;">
          <label for="nf-pdf-input">PDF/DANFE da NF oficial *</label>
          <input type="file" id="nf-pdf-input" accept=".pdf,application/pdf" ${w.fiscal_flow_version === 2 && w.invoice_preview_status !== 'APROVADA' ? 'disabled' : ''} />
          <small id="nf-pdf-status">${w.warranty_invoice_url ? 'PDF/DANFE anexado' : 'Nenhum PDF/DANFE anexado'}</small>
          <small id="nf-xml-status">${w.warranty_invoice_xml_url ? 'XML anexado' : 'Nenhum XML anexado'}</small>
        </div>
        ${w.fiscal_flow_version === 2 && w.invoice_preview_status !== 'APROVADA' ? '<p role="status">Aguarde a aprovação da prévia para enviar a NF oficial.</p>' : ''}
        <div style="display:flex; gap:10px; align-items:center;">
          <button class="btn btn-primary" id="btn-submit-nf" data-protocol="${w.protocol}" ${w.fiscal_flow_version === 2 && w.invoice_preview_status !== 'APROVADA' ? 'disabled' : ''}>
            ${getIcon('upload', 14)} ${w.status === 'NF_REPROVADA' ? 'Reenviar NF Corrigida' : 'Vincular & Enviar NF de Remessa'}
          </button>
          ${STATE.editingNf === w.protocol ? `<button class="btn btn-secondary" id="btn-cancel-edit-nf">Cancelar Edição</button>` : ''}
        </div>
      </div>` : ''}

      <!-- BLOCO DE CONFIRMAÇÃO DE NF VINCULADA (AGUARDANDO AUDITORIA FISCAL) -->
      ${w.status === 'NF_PENDENTE' && STATE.editingNf !== w.protocol ? `
      <div class="card" id="card-nf-linked" style="margin-bottom:16px; border:2px solid var(--blue-500); background:var(--blue-50); padding:20px 24px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <h3 style="color:var(--blue-900); margin:0; display:flex; align-items:center; gap:8px;">
            ${getIcon('check', 18)} Nota Fiscal de Remessa Vinculada — Em Validação Fiscal
          </h3>
          <span class="badge b-amber">Aguardando Auditoria Fiscal</span>
        </div>
        <p style="font-size:13px; color:var(--gray-700); margin-bottom:14px; line-height:1.5;">
          A Nota Fiscal de Remessa em Garantia foi enviada pelo distribuidor e está pronta para conferência fiscal conforme o Boletim Técnico BCA0924.
        </p>
        <div style="display:grid; grid-template-columns:repeat(4, 1fr); gap:12px; background:#fff; border:1px solid var(--blue-200); border-radius:6px; padding:12px 16px; margin-bottom:16px;">
          <div><div style="font-size:11px; color:var(--gray-500); text-transform:uppercase; font-weight:700;">Número da NF</div><div class="mono" style="font-size:14px; font-weight:700; color:var(--gray-900); margin-top:2px;">${escapeHtml(w.warranty_invoice_number || '—')}</div></div>
          <div><div style="font-size:11px; color:var(--gray-500); text-transform:uppercase; font-weight:700;">CFOP de Remessa</div><div class="mono" style="font-size:14px; font-weight:700; color:var(--blue-700); margin-top:2px;">${escapeHtml(w.warranty_invoice_cfop || '—')}</div></div>
          <div><div style="font-size:11px; color:var(--gray-500); text-transform:uppercase; font-weight:700;">Valor Unitário</div><div class="mono" style="font-size:14px; font-weight:700; color:var(--green-700); margin-top:2px;">${formatCurrency(w.warranty_invoice_unit_price || 0)}</div></div>
          <div><div style="font-size:11px; color:var(--gray-500); text-transform:uppercase; font-weight:700;">Ressarcimento</div><div style="font-size:13px; font-weight:600; color:var(--gray-800); margin-top:2px;">${escapeHtml(w.compensation_preference || 'CREDITO')}</div></div>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center;">
          ${STATE.activeModule === 'qualidade' ? `
            <button class="btn btn-success" id="btn-approve-nf-inline" data-protocol="${w.protocol}">
              ${getIcon('check', 14)} Aprovar NF e Liberar Envio Agora
            </button>
            <button class="btn btn-primary" data-go="nf-validation" data-protocol="${w.protocol}">
              ${getIcon('file', 14)} Abrir Tela de Validação Fiscal
            </button>
            <button class="btn btn-danger" id="btn-nf-correction-inline">
              ${getIcon('x', 14)} Solicitar Correção da NF
            </button>
          ` : `
            <button class="btn btn-secondary btn-sm" id="btn-edit-nf" data-protocol="${w.protocol}">
              Editar / Reenviar Dados da NF
            </button>
          `}
        </div>
      </div>` : ''}

      <!-- BLOCO DE NF VALIDADA (PROCESSO LIBERADO PARA LOGÍSTICA / BANCADA) -->
      ${w.fiscal_validated_at && w.status !== 'NF_REPROVADA' ? `
      <div class="card" id="card-nf-approved" style="margin-bottom:16px; border:1px solid var(--green-300); background:var(--green-50); padding:16px 20px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div style="display:flex; align-items:center; gap:10px;">
            <span style="color:var(--green-700);">${getIcon('check', 18)}</span>
            <div>
              <strong style="color:var(--green-900); font-size:13.5px;">Nota Fiscal Nº ${escapeHtml(w.warranty_invoice_number || '—')} Validada (CFOP ${escapeHtml(w.warranty_invoice_cfop || '—')} · ${formatCurrency(w.warranty_invoice_unit_price || 0)})</strong>
              <div style="font-size:12px; color:var(--green-800);">Conformidade fiscal BCA0924 aprovada em ${formatDate(w.fiscal_validated_at)}</div>
            </div>
          </div>
          <span class="badge b-green">Fiscal Aprovado</span>
        </div>
        ${w.status === 'NF_APROVADA' ? `
          <div style="margin-top:12px;">
            <button class="btn btn-primary btn-sm" data-go="collection-detail" data-protocol="${w.protocol}">
              ${getIcon('truck', 14)} Enviar Peça
            </button>
          </div>
        ` : ''}
      </div>` : ''}

      
      <!-- FLUXO DE REPOSIÇÃO RENDERIZADO NO TOPO DA COLUNA PRINCIPAL QUANDO PROCEDENTE -->

      <!-- BLOCO DE LOGÍSTICA REVERSA DE DEVOLUÇÃO (PEÇAS IMPROCEDENTES — ALT-10 COM CÓDIGOS SAP) -->
      ${['LAUDO_EMITIDO_IMPROCEDENTE', 'DEVOLUCAO_EM_TRANSITO', 'DEVOLVIDO_AO_DISTRIBUIDOR'].includes(w.status) ? `
      <div class="card" style="margin-bottom:16px; border-left:4px solid ${w.status === 'DEVOLVIDO_AO_DISTRIBUIDOR' ? 'var(--green-600)' : 'var(--amber-600)'};">
        <h3>${getIcon('truck', 16)} Logística Reversa de Retorno (Peça Desmontada — Fluxo SAP)</h3>
        <p style="font-size:13px; color:var(--gray-700); margin-bottom:12px;">
          Conforme diretrizes oficiais, peças periciadas com laudo Improcedente são fisicamente devolvidas ao distribuidor acompanhadas do laudo técnico pericial e Nota Fiscal de Retorno faturada no SAP.
        </p>

        ${w.status === 'LAUDO_EMITIDO_IMPROCEDENTE' ? (STATE.activeModule === 'qualidade' ? `
          <div class="form-grid" style="margin-bottom:12px;">
            <div class="form-row">
              <label>Nº Pedido SAP (Retorno)</label>
              <input id="ret-sap-order" class="mono" placeholder="Ex: 4500989912" value="${escapeHtml(w.sap_order_number || '')}" />
            </div>
            <div class="form-row">
              <label>Nº Delivery SAP (Retorno)</label>
              <input id="ret-sap-delivery" class="mono" placeholder="Ex: 800199412" value="${escapeHtml(w.sap_delivery_number || '')}" />
            </div>
            <div class="form-row">
              <label>Nº Nota Fiscal de Retorno</label>
              <input id="ret-invoice-num" class="mono" placeholder="Ex: 00009841" value="${escapeHtml(w.return_invoice_number || w.replacement_invoice_number || '')}" />
            </div>
            <div class="form-row">
              <label>Data de Emissão da NF de Retorno</label>
              <input type="date" id="ret-invoice-date" value="${escapeHtml((w.return_invoice_date || w.replacement_invoice_date || '').slice(0, 10))}" />
            </div>
            <div class="form-row">
              <label>Transportadora Responsável</label>
              <select id="ret-carrier-id">
                <option value="">Selecione uma transportadora cadastrada</option>
                ${(STATE.carriers || []).map(c => `<option value="${escapeHtml(c.id)}" ${w.return_carrier_id === c.id ? 'selected' : ''}>${escapeHtml(c.trade_name || c.company_name)}</option>`).join('')}
              </select>
            </div>
            <div class="form-row">
              <label>Código de Rastreamento de Retorno</label>
              <input id="ret-tracking" placeholder="Informe o rastreamento real" value="${escapeHtml(w.return_tracking_code || '')}" />
            </div>
          </div>
          <button class="btn btn-primary btn-sm" id="btn-dispatch-return" data-protocol="${w.protocol}">
            ${getIcon('truck', 14)} Registrar Retorno SAP e Despachar Devolução Física
          </button>
        ` : `
          <span class="badge b-amber">Aguardando Faturamento SAP e Despacho de Devolução pela Fábrica</span>
        `) : ''}

        ${w.status === 'DEVOLUCAO_EM_TRANSITO' ? `
          ${w.sap_order_number ? `<div class="info-row"><span class="k">Nº Pedido SAP (Retorno)</span><span class="v mono">${escapeHtml(w.sap_order_number)}</span></div>` : ''}
          ${w.sap_delivery_number ? `<div class="info-row"><span class="k">Nº Delivery SAP (Retorno)</span><span class="v mono">${escapeHtml(w.sap_delivery_number)}</span></div>` : ''}
          ${(w.return_invoice_number || w.replacement_invoice_number) ? `<div class="info-row"><span class="k">NF de Retorno</span><span class="v mono">${escapeHtml(w.return_invoice_number || w.replacement_invoice_number)} ${(w.return_invoice_date || w.replacement_invoice_date) ? '(' + formatDate(w.return_invoice_date || w.replacement_invoice_date) + ')' : ''}</span></div>` : ''}
          ${(w.return_carrier_name || w.delivery_carrier_name) ? `<div class="info-row"><span class="k">Transportadora</span><span class="v">${escapeHtml(w.return_carrier_name || w.delivery_carrier_name)}</span></div>` : ''}
          <div class="info-row"><span class="k">Código de Rastreamento</span><span class="v mono">${escapeHtml(w.return_tracking_code || '—')}</span></div>
          <div class="info-row"><span class="k">Data de Despacho</span><span class="v">${formatDate(w.return_dispatched_at)}</span></div>
          ${STATE.activeModule === 'transportadora' ? `
            <button class="btn btn-success btn-sm" id="btn-confirm-return-delivery" data-protocol="${w.protocol}" style="margin-top:12px;">
              ${getIcon('check', 14)} Confirmar Entrega Física no Distribuidor
            </button>
          ` : `
            <span class="badge b-blue" style="margin-top:8px;">Carga em Trânsito de Retorno ao Cliente</span>
          `}
        ` : ''}

        ${w.status === 'DEVOLVIDO_AO_DISTRIBUIDOR' ? `
          ${w.sap_order_number ? `<div class="info-row"><span class="k">Nº Pedido SAP (Retorno)</span><span class="v mono">${escapeHtml(w.sap_order_number)}</span></div>` : ''}
          ${(w.return_invoice_number || w.replacement_invoice_number) ? `<div class="info-row"><span class="k">NF de Retorno</span><span class="v mono">${escapeHtml(w.return_invoice_number || w.replacement_invoice_number)}</span></div>` : ''}
          <div class="info-row"><span class="k">Protocolo de Entrega</span><span class="v mono">${escapeHtml(w.return_receipt_protocol || 'BW-DEV-REC')}</span></div>
          <div class="info-row"><span class="k">Data de Entrega</span><span class="v">${formatDate(w.return_delivered_at)}</span></div>
          <span class="badge b-green" style="margin-top:8px;">Peça Entregue ao Distribuidor</span>
        ` : ''}
      </div>` : ''}

      <!-- HISTÓRICO VERTICAL -->
      <div class="card">
        <h3>${getIcon('clock', 16)} Histórico de auditoria</h3>
        <div class="vtimeline">
          <div class="vitem"><div class="vtime">${formatDate(w.created_at)}</div><div class="vtext">Garantia registrada no portal</div><div class="vwho">Distribuidor Autorizado</div></div>
          ${w.fiscal_validated_at ? `<div class="vitem"><div class="vtime">${formatDate(w.fiscal_validated_at)}</div><div class="vtext">NF de remessa aprovada na auditoria fiscal</div><div class="vwho">Auditoria Fiscal Itatiba</div></div>` : ''}
          ${w.physical_receipt_date ? `<div class="vitem"><div class="vtime">${formatDate(w.physical_receipt_date)}</div><div class="vtext">Recebimento físico nas docas de Itatiba — Contagem de SLA 30d ativada</div><div class="vwho">Portaria Fábrica</div></div>` : ''}
          ${w.laudo_date ? `<div class="vitem"><div class="vtime">${formatDate(w.laudo_date)}</div><div class="vtext">Laudo Técnico Oficial emitido (${w.warranty_result})</div><div class="vwho">Engenharia de Qualidade</div></div>` : ''}
        </div>
      </div>

      ${renderInternalNotesCard(w)}
    </div>

    <!-- COLUNA LATERAL DE AÇÕES -->
    <div>
      <div class="card" style="margin-bottom:16px;">
        <h3>Responsável</h3>
        <div style="display:flex; align-items:center; gap:10px;">
          <div class="avatar" style="background:var(--blue-600); color:#fff;">BW</div>
          <div>
            <div style="font-weight:600; font-size:13.5px;">Engenharia de Garantias</div>
            <div style="font-size:12px; color:var(--gray-400);">Planta BorgWarner Itatiba/SP</div>
          </div>
        </div>
      </div>

      ${renderWarrantyActionsBlock(w)}
    </div>
  </div>`;
}

// =========================================================
// 12. TELA: ANÁLISE VISUAL (TRIAGEM)
// =========================================================
function screenVisualAnalysis() {
  const w = getSelectedWarranty();
  if (!w) {
    return `<div class="empty-state"><h3>Nenhuma garantia selecionada para análise</h3><button class="btn btn-primary btn-sm" data-go="warranties-list">Voltar</button></div>`;
  }

  const queueNav = renderQueueNavigator('visual-analysis', w);
  const isTriagemDecidida = w.status !== 'AGUARDANDO_TRIAGEM';

  let defectInfo = 'Não informado';
  if (w.claimed_defect_description && w.claimed_defect_description.trim()) {
    defectInfo = w.claimed_defect_description.trim();
  } else if (w.claimed_defect_code) {
    const codeObj = STATE.defectCodes.find(c => c.code === w.claimed_defect_code);
    if (codeObj && codeObj.description) {
      defectInfo = codeObj.description;
    } else if (w.claimed_notes && w.claimed_notes.trim()) {
      defectInfo = w.claimed_notes.trim();
    } else {
      defectInfo = w.claimed_defect_code;
    }
  } else if (w.claimed_notes && w.claimed_notes.trim()) {
    defectInfo = w.claimed_notes.trim();
  }

  return `
  <div class="breadcrumb">
    <a data-go="warranty-detail" data-protocol="${w.protocol}">${w.protocol}</a> / <span>Análise visual</span>
  </div>
  <div class="page-head">
    <div>
      <h1>Análise Visual Preliminar</h1>
      <div class="page-sub">${escapeHtml(w.part_number)} · ${escapeHtml(w.customer_name || 'Distribuidor')}</div>
    </div>
  </div>

  ${queueNav}

  <div class="two-col">
    <div class="card">
      <h3>Galeria de fotos técnicas</h3>
      ${(() => {
        const attached = getAttachedPhotos(w);
        if (attached.length === 0) {
          return `<div style="font-size:13px; color:var(--gray-500); padding:16px 0;">Nenhuma foto técnica anexada pelo distribuidor.</div>`;
        }
        const cols = Math.min(Math.max(attached.length, 1), 3);
        return `
        <div class="evidence-grid" style="display:grid; grid-template-columns:repeat(${cols}, 1fr); gap:10px;">
          ${attached.map((url, idx) => {
            const isVid = isVideoUrl(url) || (w.video_url && (url === w.video_url || url === w.video_thumbnail_url));
            const targetUrl = (w.video_url && (url === w.video_thumbnail_url || url === w.video_url)) ? w.video_url : url;
            const mediaContent = isVid
              ? (isVideoUrl(url)
                  ? `<video src="${escapeHtml(url)}" style="width:100%; height:100%; object-fit:cover;" muted playsinline></video>
                     <span style="position:absolute; top:2px; left:4px; font-size:9.5px; background:rgba(14,128,134,0.95); color:#fff; padding:1px 5px; border-radius:3px; font-weight:700;">VIDEO</span>`
                  : `<img src="${escapeHtml(url)}" style="width:100%; height:100%; object-fit:cover;" alt="Vídeo Técnico ${idx + 1}" />
                     <span style="position:absolute; top:2px; left:4px; font-size:9.5px; background:rgba(14,128,134,0.95); color:#fff; padding:1px 5px; border-radius:3px; font-weight:700;">VIDEO</span>`)
              : `<img src="${escapeHtml(url)}" style="width:100%; height:100%; object-fit:cover;" alt="Foto Técnica ${idx + 1}" />`;
            const label = isVid ? `Vídeo Técnico #${idx + 1}` : `Foto Técnica #${idx + 1}`;
            return `
            <div class="ev-thumb" style="aspect-ratio:1; border-radius:6px; overflow:hidden; border:1px solid var(--gray-200); position:relative; cursor:zoom-in;" onclick="window.openPhotoViewer('${escapeHtml(targetUrl)}', '${escapeHtml(label)} - Protocolo ${escapeHtml(w.protocol)} - P/N ${escapeHtml(w.part_number)}')">
              ${mediaContent}
            </div>`;
          }).join('')}
        </div>`;
      })()}
    </div>

    <div class="card">
      <h3>Informações do componente</h3>
      <div class="info-row"><span class="k">Part Number</span><span class="v mono">${escapeHtml(w.part_number)}</span></div>
      <div class="info-row"><span class="k">Número de Série</span><span class="v mono">${escapeHtml(w.serial_number || '—')}</span></div>
      <div class="info-row"><span class="k">Linha</span><span class="v">${escapeHtml(w.product_line || 'TURBOS')}</span></div>
      <div class="info-row"><span class="k">Quantidade</span><span class="v">1 unidade</span></div>
      <div class="info-row"><span class="k">Veículo / Motor</span><span class="v">${escapeHtml(([w.vehicle_brand, w.vehicle_model].filter(Boolean).join(' ') + (w.vehicle_engine ? ` - Motor ${w.vehicle_engine}` : '')).trim() || 'Não informado')}</span></div>
      <div class="info-row"><span class="k">Quilometragem</span><span class="v mono">${w.total_km ? Number(w.total_km).toLocaleString('pt-BR') + ' km' : (w.final_km ? Number(w.final_km).toLocaleString('pt-BR') + ' km' : 'Não informado')}</span></div>
      <div class="info-row"><span class="k">Defeito Informado</span><span class="v">${escapeHtml(defectInfo)}</span></div>
    </div>
  </div>

  <div class="card" style="margin-top:20px;">
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
      <h3 style="margin:0;">Avaliação visual preliminar</h3>
      ${isTriagemDecidida ? `
        <span class="badge b-gray" style="display:flex; align-items:center; gap:4px; font-size:11px;">
          ${getIcon('lock', 12)} Decisão Registrada (Leitura)
        </span>
      ` : ''}
    </div>

    <div class="form-row" style="margin-bottom:16px;">
      <label>Condição da peça</label>
      <div class="tag-radio" ${isTriagemDecidida ? 'style="pointer-events:none; opacity:0.85;"' : ''}>
        ${['Normal', 'Danificada', 'Com defeito aparente'].map(o => `
          <div class="tag-opt ${STATE.va.condicao === o ? 'sel' : ''}" data-va-condicao="${o}" ${isTriagemDecidida ? `style="${STATE.va.condicao === o ? 'background:var(--blue-50); border-color:var(--blue-600); color:var(--navy-900); font-weight:700;' : 'background:var(--gray-100); color:var(--gray-500); cursor:not-allowed;'}"` : ''}>${o}</div>
        `).join('')}
      </div>
      <input type="text" id="va-condicao-custom" placeholder="Complemento / Condição específica da peça (opcional)..." value="${escapeHtml(w.triagem_piece_condition || STATE.va.condicaoCustom || '')}" ${isTriagemDecidida ? 'readonly disabled style="margin-top:8px; background:var(--gray-50); color:var(--gray-600);"' : 'style="margin-top:8px;"'} />
    </div>
    <div class="form-row" style="margin-bottom:16px;">
      <label>Tipo de problema preliminar</label>
      <div class="tag-radio" ${isTriagemDecidida ? 'style="pointer-events:none; opacity:0.85;"' : ''}>
        ${['Fabricação', 'Transporte', 'Instalação', 'Indeterminado'].map(o => `
          <div class="tag-opt ${STATE.va.tipo === o ? 'sel' : ''}" data-va-tipo="${o}" ${isTriagemDecidida ? `style="${STATE.va.tipo === o ? 'background:var(--blue-50); border-color:var(--blue-600); color:var(--navy-900); font-weight:700;' : 'background:var(--gray-100); color:var(--gray-500); cursor:not-allowed;'}"` : ''}>${o}</div>
        `).join('')}
      </div>
      <input type="text" id="va-tipo-custom" placeholder="Complemento / Detalhe do problema preliminar (opcional)..." value="${escapeHtml(w.triagem_problem_type || STATE.va.tipoCustom || '')}" ${isTriagemDecidida ? 'readonly disabled style="margin-top:8px; background:var(--gray-50); color:var(--gray-600);"' : 'style="margin-top:8px;"'} />
    </div>
    <div class="form-row">
      <label>Observações técnicas</label>
      <textarea id="va-obs" ${isTriagemDecidida ? 'readonly style="background:var(--gray-50); color:var(--gray-700); cursor:not-allowed;"' : ''} placeholder="Descreva o que foi observado nas imagens...">${escapeHtml(w.triagem_notes || '')}</textarea>
    </div>
    ${isTriagemDecidida ? `
    <div style="margin-top:18px; padding:16px; background:${w.status === 'TRIAGEM_REPROVADA' ? 'var(--red-50)' : 'var(--green-50)'}; border-left:4px solid ${w.status === 'TRIAGEM_REPROVADA' ? 'var(--red-600)' : 'var(--green-600)'}; border-radius:4px;">
      <div style="font-weight:700; color:${w.status === 'TRIAGEM_REPROVADA' ? 'var(--red-900)' : 'var(--green-900)'}; font-size:13.5px;">
        ${w.status === 'TRIAGEM_REPROVADA' ? 'Triagem Concluída: Garantia Improcedente na Triagem Preliminar. Esta decisão é definitiva.' : `Triagem Visual Preliminar Aprovada — Etapa Atual: ${escapeHtml(getStatusBadge(w.status).label)}`}
      </div>
      <p style="font-size:12.5px; color:var(--gray-700); margin:6px 0 10px 0;">
        ${w.status === 'TRIAGEM_REPROVADA' ? (w.rejection_reason || 'Componente reprovado na inspeção visual inicial.') : 'A avaliação visual preliminar deste componente foi aprovada e registrada no sistema.'}
      </p>
      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <button class="btn btn-secondary btn-sm" data-go="warranties-list">Voltar à Lista</button>
        <button class="btn btn-secondary btn-sm" onclick="window.openAuthenticatedDocument('/api/warranties/${encodeURIComponent(w.id)}/laudo')">${getIcon('file', 14)} Visualizar Relatório Técnico</button>
        ${(['NF_PENDENTE', 'TRIAGEM_APROVADA', 'AGUARDANDO_NF', 'NF_REPROVADA'].includes(w.status) && w.warranty_invoice_number) ? `<button class="btn btn-primary btn-sm" data-go="nf-validation" data-protocol="${w.protocol}">${getIcon('file', 14)} Ir para Validação da NF</button>` : ''}
        ${['EM_TRANSITO', 'COLETADO', 'ENTREGUE_ITATIBA', 'RECEBIDO_FISICAMENTE'].includes(w.status) ? `<button class="btn btn-primary btn-sm" data-go="receiving" data-protocol="${w.protocol}">${getIcon('package', 14)} Ir para Recebimento nas Docas</button>` : ''}
      </div>
    </div>
    ` : `
    <div class="wizard-actions" style="justify-content:flex-start; gap:12px;">
      <button class="btn btn-success" id="btn-triagem-ok" data-protocol="${w.protocol}">Aprovar Triagem & Solicitar NF</button>
      <button class="btn btn-danger" id="btn-triagem-bad" data-protocol="${w.protocol}">Garantia improcedente</button>
    </div>
    `}
  </div>

  ${renderInternalNotesCard(w)}`;
}

// =========================================================
// 13. TELA: VALIDAÇÃO DA NOTA FISCAL
// =========================================================
function screenNFValidation() {
  const w = getSelectedWarranty();
  if (!w) {
    return `<div class="empty-state"><h3>Nenhuma garantia selecionada para validação fiscal</h3><button class="btn btn-primary btn-sm" data-go="warranties-list">Voltar</button></div>`;
  }

  const queueNav = renderQueueNavigator('nf-validation', w);

  if (!w.warranty_invoice_number && !w.invoice_preview_status) {
    return `
    <div class="breadcrumb">
      <a data-go="warranties-list">Garantias</a> / <span class="mono">${w.protocol}</span>
    </div>
    <div class="page-head">
      <div>
        <h1>Validação da Nota Fiscal de Remessa</h1>
        <div class="page-sub">${escapeHtml(w.customer_name || 'Distribuidor')} · Aguardando envio da Prévia / NF</div>
      </div>
    </div>

    ${queueNav}

    <div class="card" style="margin-top:20px; padding:28px; text-align:center;">
      <div style="color:var(--amber-600); margin-bottom:12px;">${getIcon('clock', 32)}</div>
      <h2 style="font-size:18px; color:var(--gray-900); margin-bottom:8px;">Aguardando envio da Prévia ou Nota Fiscal pelo Distribuidor</h2>
      <p style="color:var(--gray-600); font-size:13px; max-width:540px; margin:0 auto 18px auto; line-height:1.6;">
        A triagem técnica preliminar desta garantia foi aprovada. O distribuidor <strong>${escapeHtml(w.customer_name || 'autorizado')}</strong> foi notificado para enviar a Prévia da NF (validação de impostos SAP) e a Nota Fiscal Oficial de remessa em garantia.
      </p>
      <button class="btn btn-secondary btn-sm" data-go="warranties-list">Voltar para a Lista de Garantias</button>
    </div>

    ${renderInternalNotesCard(w)}`;
  }

  const cfop = w.warranty_invoice_cfop || '';
  const nfNum = w.warranty_invoice_number || '';
  const valor = w.warranty_invoice_unit_price ?? null;
  const expectedCfop = w.supplier?.state === 'SP' ? '5949' : w.supplier?.state ? '6949' : '';
  const cfopMatches = Boolean(cfop && expectedCfop && cfop === expectedCfop);
  const isFiscalAprovada = Boolean(w.fiscal_validated_at || ['NF_APROVADA', 'EM_TRANSITO', 'COLETADO', 'ENTREGUE_ITATIBA', 'RECEBIDO_FISICAMENTE', 'EM_ANALISE_TECNICA', 'BANCADA_ANALISE', 'LAUDO_EMITIDO_PROCEDENTE', 'LAUDO_EMITIDO_IMPROCEDENTE', 'TROCA_AUTORIZADA', 'CREDITO_GERADO'].includes(w.status));
  const hasOfficialNf = Boolean(nfNum && w.warranty_invoice_xml_url && w.warranty_invoice_url);

  return `
  <div class="breadcrumb">
    <a data-go="warranty-detail" data-protocol="${w.protocol}">${w.protocol}</a> / <span>Validação da Nota Fiscal</span>
  </div>
  <div class="page-head">
    <div>
      <h1>Validação Fiscal & Controle SAP de Entrada</h1>
      <div class="page-sub">${escapeHtml(w.customer_name || 'Distribuidor')} · NF ${escapeHtml(nfNum)}</div>
    </div>
  </div>

  ${queueNav}

  <div class="grid grid-4" style="margin-bottom:20px;">
    <div class="card" style="padding:14px 18px;"><div class="stat-label">Distribuidor</div><div style="font-weight:600; font-size:13.5px; margin-top:4px;">${escapeHtml(w.customer_name || 'Distribuidor')}</div></div>
    <div class="card" style="padding:14px 18px;"><div class="stat-label">Produto</div><div style="font-weight:600; font-size:13.5px; margin-top:4px;">${escapeHtml(w.part_number)}</div></div>
    <div class="card" style="padding:14px 18px;"><div class="stat-label">Quantidade</div><div style="font-weight:600; font-size:13.5px; margin-top:4px;">1 unidade (Volume Unitário)</div></div>
    <div class="card" style="padding:14px 18px;"><div class="stat-label">Protocolo</div><div style="font-weight:600; font-size:13.5px; margin-top:4px;" class="mono">${w.protocol}</div></div>
  </div>

  <!-- 1ª ETAPA FISCAL: VALIDAÇÃO DA PRÉVIA DA NF (SIMULAÇÃO SAP) -->
  <div class="card" style="margin-bottom:20px; border-left:4px solid var(--blue-600);">
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:8px;">
      <div>
        <h3 style="margin:0; display:flex; align-items:center; gap:8px;">
          ${getIcon('file', 17)} 1ª Etapa Fiscal — Validação da Prévia da Nota Fiscal (Simulação de Impostos SAP)
        </h3>
        <div style="font-size:12px; color:var(--gray-500); margin-top:2px;">
          Conferência prévia de Valor Total, Total de Impostos, IPI e ICMS antes da emissão oficial no SEFAZ
        </div>
      </div>
      <span class="badge ${w.invoice_preview_status === 'APROVADA' ? 'b-green' : (w.invoice_preview_status === 'REPROVADA' ? 'b-red' : (w.invoice_preview_status === 'PENDENTE' ? 'b-amber' : 'b-gray'))}">
        ${w.invoice_preview_status === 'APROVADA' ? 'Prévia Aprovada no SAP' : (w.invoice_preview_status === 'REPROVADA' ? 'Prévia Reprovada' : (w.invoice_preview_status === 'PENDENTE' ? 'Aguardando Validação SAP' : 'Prévia Não Enviada'))}
      </span>
    </div>
    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(170px, 1fr)); gap:12px; background:var(--gray-50); border:1px solid var(--gray-200); border-radius:6px; padding:12px 16px; margin-bottom:14px;">
      <div>
        <div style="font-size:11px; color:var(--gray-500); text-transform:uppercase; font-weight:700;">Valor Total da Prévia</div>
        <div class="mono" style="font-size:14px; font-weight:700; color:var(--gray-900); margin-top:2px;">${formatCurrency(w.invoice_preview_total_value || w.warranty_invoice_unit_price || 0)}</div>
      </div>
      <div>
        <div style="font-size:11px; color:var(--gray-500); text-transform:uppercase; font-weight:700;">Total de Impostos</div>
        <div class="mono" style="font-size:14px; font-weight:700; color:var(--blue-700); margin-top:2px;">${formatCurrency(w.invoice_preview_total_taxes || 0)}</div>
      </div>
      <div>
        <div style="font-size:11px; color:var(--gray-500); text-transform:uppercase; font-weight:700;">Valor de IPI</div>
        <div class="mono" style="font-size:14px; font-weight:700; color:var(--gray-900); margin-top:2px;">${formatCurrency(w.invoice_preview_ipi_value || 0)}</div>
      </div>
      <div>
        <div style="font-size:11px; color:var(--gray-500); text-transform:uppercase; font-weight:700;">Valor de ICMS (Sem ST)</div>
        <div class="mono" style="font-size:14px; font-weight:700; color:var(--gray-900); margin-top:2px;">${formatCurrency(w.invoice_preview_icms_value || 0)}</div>
      </div>
      <div>
        <div style="font-size:11px; color:var(--gray-500); text-transform:uppercase; font-weight:700;">Espelho / Anexo da Prévia</div>
        <div style="font-size:12.5px; margin-top:3px;">
          ${w.invoice_preview_url ? `<a href="${escapeHtml(w.invoice_preview_url)}" target="_blank" style="color:var(--blue-600); font-weight:600;">Abrir Arquivo da Prévia</a>` : '<span style="color:var(--gray-400);">Sem arquivo anexado</span>'}
        </div>
      </div>
    </div>
    ${w.invoice_preview_status === 'PENDENTE' ? `<div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center;">
      <button type="button" class="btn btn-success btn-sm" id="btn-approve-previa-nf" data-protocol="${w.protocol}">
        ${getIcon('check', 14)} Aprovar Prévia & Liberar Emissão da NF Oficial
      </button>
      <button type="button" class="btn btn-danger btn-sm" id="btn-reject-previa-nf" data-protocol="${w.protocol}">
        ${getIcon('x', 14)} Solicitar Correção da Prévia (Impostos)
      </button>
    </div>` : ''}
  </div>

  ${hasOfficialNf ? `
  <div class="two-col">
    <!-- PRÉVIA DANFE -->
    <div class="card">
      <h3>Dados da NF enviada pelo Distribuidor</h3>
      <div class="doc-preview">
        <div style="display:flex; justify-content:space-between; margin-bottom:20px;">
          <div>
            <strong style="font-family:'Montserrat'; font-size:15px;">NOTA FISCAL ELETRÔNICA</strong>
            <div style="font-size:11px; color:var(--gray-400);">Nº ${escapeHtml(nfNum)} · Série 1</div>
          </div>
          <div class="mono" style="font-size:11px; color:var(--gray-400); text-align:right;">
            DANFE<br/>Remessa em Garantia
          </div>
        </div>
        <div class="info-row"><span class="k">Número da NF</span><span class="v mono">${escapeHtml(nfNum)}</span></div>
        <div class="info-row"><span class="k">CFOP Declarado</span><span class="v mono">${escapeHtml(cfop)}</span></div>
        <div class="info-row"><span class="k">Valor Unitário</span><span class="v">${formatCurrency(valor)}</span></div>
        <div class="info-row"><span class="k">Chave de Acesso</span><span class="v mono" style="font-size:10.5px;">${escapeHtml(w.warranty_invoice_key || 'Não informada')}</span></div>
        <div class="info-row"><span class="k">Opção Ressarcimento</span><span class="v">${escapeHtml(w.compensation_preference || 'CREDITO')}</span></div>
      </div>
    </div>

    <!-- CHECKLIST FISCAL ESTRITO -->
    <div class="card">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
        <h3 style="margin:0;">Auditoria Fiscal de Remessa</h3>
        ${isFiscalAprovada ? `
          <span class="badge b-green" style="display:flex; align-items:center; gap:4px; font-size:11px;">
            ${getIcon('check', 12)} NF Aprovada
          </span>
        ` : ''}
      </div>

      <div class="check-row"><span>CFOP (${escapeHtml(cfop)})</span><span class="${cfopMatches ? 'check-ok' : 'check-err'}">${getIcon(cfopMatches ? 'check' : 'alert', 14)} ${cfopMatches ? 'Conforme Diretrizes Fiscais' : 'Divergente (Esperado: ' + expectedCfop + ')'}</span></div>
      <div class="check-row"><span>Destinatário (BorgWarner Itatiba)</span><span class="check-ok">${getIcon('check', 14)} CNPJ 61.881.058/0001-86</span></div>
      <div class="check-row"><span>Part Number & Serial</span><span class="check-ok">${getIcon('check', 14)} Confere</span></div>
      <div class="check-row"><span>Volume Unitário</span><span class="check-ok">${getIcon('check', 14)} Exatamente 1 peça</span></div>
      <div class="check-row"><span>Natureza da Operação</span><span class="check-ok">${getIcon('check', 14)} Remessa em Garantia</span></div>

      <!-- ALT-07: CÓDIGOS SAP DE ENTRADA (PEDIDO, DELIVERY E DOCUMENTO DE FATURAMENTO) -->
      <div style="margin-top:16px; padding:14px 16px; background:var(--gray-50); border:1px solid var(--gray-200); border-radius:6px;">
        <div style="font-weight:700; font-size:12.5px; color:var(--navy-900); margin-bottom:10px; display:flex; align-items:center; justify-content:space-between;">
          <span>Controle de Entrada no SAP (Rastreabilidade Fiscal & Docas)</span>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-save-sap-inbound" data-protocol="${w.protocol}" style="padding:3px 10px; font-size:11.5px;">
            ${getIcon('check', 12)} Salvar Códigos SAP de Entrada
          </button>
        </div>
        <div class="form-grid" style="grid-template-columns:repeat(3, 1fr); gap:10px;">
          <div class="form-row">
            <label style="font-size:11.5px;">Nº Pedido de Entrada SAP</label>
            <input id="sap-in-order" class="mono" placeholder="Ex: 4500112233" value="${escapeHtml(w.sap_inbound_order_number || '')}" />
          </div>
          <div class="form-row">
            <label style="font-size:11.5px;">Nº Delivery (Portaria)</label>
            <input id="sap-in-delivery" class="mono" placeholder="Ex: 180099881" value="${escapeHtml(w.sap_inbound_delivery_number || '')}" />
          </div>
          <div class="form-row">
            <label style="font-size:11.5px;">Nº Doc. de Faturamento</label>
            <input id="sap-in-billing" class="mono" placeholder="Ex: 900445512" value="${escapeHtml(w.sap_inbound_billing_doc || '')}" />
          </div>
        </div>
      </div>
      
      ${isFiscalAprovada ? `
        <div style="margin-top:20px; padding:14px; background:var(--green-50); border:1px solid var(--green-300); border-radius:4px; color:var(--green-900);">
          <strong>Nota Fiscal Validada e Envio Liberado</strong>
          <p style="margin:6px 0 10px 0; font-size:12.5px; color:var(--green-800);">A auditoria fiscal desta NF foi concluída com conformidade fiscal plena.</p>
          <p style="margin:10px 0 0; font-size:12px;">O distribuidor ou a transportadora acompanha o envio no módulo de logística.</p>
        </div>
      ` : `
        <div class="wizard-actions" style="justify-content:flex-start; gap:10px; margin-top:20px; flex-wrap:wrap;">
          <button class="btn btn-success" id="btn-approve-nf" data-protocol="${w.protocol}">
            ${getIcon('check', 14)} Aprovar NF & Liberar Envio
          </button>
          <button class="btn btn-secondary" id="btn-nf-correction">Solicitar correção</button>
          <button class="btn btn-secondary" onclick="window.openAuthenticatedDocument('/api/warranties/${encodeURIComponent(w.id)}/laudo')">
            ${getIcon('file', 14)} Visualizar Relatório
          </button>
        </div>
      `}
    </div>
  </div>` : '<div class="card" style="margin-bottom:20px;"><p>Aguardando o distribuidor enviar a NF oficial com XML e PDF/DANFE.</p></div>'}

  ${renderInternalNotesCard(w)}`;
}

// =========================================================
// 14. TELA: COLETAS & LOGÍSTICA REVERSA (COLLECTIONS / ENVIO DE PEÇAS)
// =========================================================
function screenCollectionsList() {
  const isFornecedor = STATE.activeModule === 'fornecedor';
  const shipments = isFornecedor
    ? STATE.warranties.filter(w => ['NF_APROVADA', 'COLETA_AGENDADA', 'COLETADO', 'EM_TRANSITO', 'ENTREGUE_ITATIBA'].includes(w.status))
    : (STATE.shipments.length > 0 ? STATE.shipments : STATE.warranties.filter(w => ['NF_APROVADA', 'COLETA_AGENDADA', 'COLETADO', 'EM_TRANSITO', 'ENTREGUE_ITATIBA'].includes(w.status)));

  return `
  <div class="page-head">
    <div>
      <h1>${isFornecedor ? 'Envio de Peças — Logística' : 'Logística Reversa & Coletas'}</h1>
      <div class="page-sub">${isFornecedor ? 'Acompanhamento e registro de envio de peças em garantia para a planta de Itatiba/SP' : 'Acompanhamento e direcionamento de transporte para Itatiba/SP'}</div>
    </div>
  </div>

  <div class="grid grid-4">
    ${statCard(isFornecedor ? 'Prontas p/ Envio' : 'Pendentes', shipments.filter(s => s.status === 'NF_APROVADA').length, 'amber', getIcon('clock'), isFornecedor ? 'NF aprovada' : 'Aguardando agendamento', 'flat')}
    ${statCard(isFornecedor ? 'Agendadas/Despachadas' : 'Agendadas', shipments.filter(s => s.status === 'COLETA_AGENDADA').length, 'blue', getIcon('calendar'), isFornecedor ? 'Aguardando trânsito' : 'Janela confirmada', 'flat')}
    ${statCard('Em trânsito', shipments.filter(s => s.status === 'EM_TRANSITO' || s.status === 'COLETADO').length, 'blue', getIcon('truck'), 'Rumo a Itatiba', 'flat')}
    ${statCard('Entregues', shipments.filter(s => s.status === 'ENTREGUE_ITATIBA').length, 'green', getIcon('package'), 'Docas de Itatiba', 'flat')}
  </div>

  <div class="section-title"><h3>${isFornecedor ? 'Remessas em andamento' : 'Coletas em andamento'}</h3></div>
  <div class="table-card">
    ${shipments.length === 0 ? `
      <div class="empty-state">
        <div style="color:var(--gray-400); margin-bottom:8px;">${getIcon('truck', 32)}</div>
        <p>${isFornecedor ? 'Nenhuma remessa de peça pendente de envio no momento.' : 'Nenhuma ordem de coleta aberta no momento.'}</p>
      </div>` : `
      <table>
        <thead>
          <tr>
            <th>Protocolo</th>
            <th>Distribuidor</th>
            <th>Volumes</th>
            <th>Transportadora / Envio</th>
            <th>Data Prevista / Envio</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          ${shipments.map(s => {
            const badge = getStatusBadge(s.status);
            return `
            <tr class="clickable" data-go="${s.status.startsWith('DEVOLU') ? 'warranty-detail' : 'collection-detail'}" data-protocol="${s.protocol}">
              <td class="cell-strong mono">${s.protocol}</td>
              <td>${escapeHtml(s.customer_name || 'Distribuidor')}</td>
              <td>1 volume</td>
              <td>${escapeHtml(s.return_carrier_name || s.carrier_name || 'Aguardando definição')}</td>
              <td>${formatDate(s.return_dispatched_at || s.shipping_date || s.pickup_scheduled_date || s.created_at)}</td>
              <td><span class="badge b-${badge.tone}"><span class="dot"></span>${badge.label}</span></td>
            </tr>`;
          }).join('')}
        </tbody>
      </table>`}
  </div>`;
}

function screenCollectionDetail() {
  const w = getSelectedWarranty();
  if (!w) {
    return `<div class="empty-state"><h3>Coleta não encontrada</h3><button class="btn btn-primary btn-sm" data-go="collections-list">Voltar</button></div>`;
  }

  const isFornecedor = STATE.activeModule === 'fornecedor';
  const isCarrierModule = STATE.activeModule === 'transportadora';
  const isDistribuidorEnvia = isFornecedor || (!isCarrierModule && (STATE.user?.reverse_logistics_type !== 'TRANSPORTADORA_RETIRA'));

  const stepsColeta = isDistribuidorEnvia
    ? ['Solicitada', 'NF Validada', 'Enviada / Em trânsito', 'Entregue Itatiba']
    : ['Solicitada', 'Agendada', 'Coletada', 'Em trânsito', 'Entregue'];

  let cIdx = 0;
  if (isDistribuidorEnvia) {
    if (['NF_APROVADA'].includes(w.status)) cIdx = 1;
    else if (['COLETADO', 'EM_TRANSITO'].includes(w.status)) cIdx = 2;
    else if (['ENTREGUE_ITATIBA', 'RECEBIDO_FISICAMENTE', 'EM_ANALISE_TECNICA', 'LAUDO_EMITIDO_PROCEDENTE', 'LAUDO_EMITIDO_IMPROCEDENTE', 'CREDITO_GERADO'].includes(w.status)) cIdx = 3;
  } else {
    if (w.status === 'COLETA_AGENDADA') cIdx = 1;
    else if (w.status === 'COLETADO') cIdx = 2;
    else if (w.status === 'EM_TRANSITO') cIdx = 3;
    else if (['ENTREGUE_ITATIBA', 'RECEBIDO_FISICAMENTE', 'EM_ANALISE_TECNICA', 'LAUDO_EMITIDO_PROCEDENTE', 'LAUDO_EMITIDO_IMPROCEDENTE'].includes(w.status)) cIdx = 4;
  }

  const badge = getStatusBadge(w.status);

  return `
  <div class="breadcrumb">
    <a data-go="collections-list">${isDistribuidorEnvia ? 'Envio de Peças' : 'Coletas'}</a> / <span class="mono">${w.protocol}</span>
  </div>
  <div class="page-head">
    <div>
      <h1 class="mono">${w.protocol}</h1>
      <div class="page-sub">${escapeHtml(w.customer_name || 'Distribuidor')}</div>
    </div>
    <span class="badge b-${badge.tone}" style="font-size:13px; padding:7px 14px;">${badge.label}</span>
  </div>

  <div class="card" style="margin-bottom:20px;">
    <div class="proc-timeline">
      ${stepsColeta.map((s, i) => {
        const cls = i < cIdx ? 'done' : i === cIdx ? 'current' : '';
        const mark = i < cIdx ? getIcon('check', 12) : (i === cIdx ? '●' : (i + 1));
        return `
        <div class="proc-step ${cls}">
          <div class="line"></div>
          <div class="proc-node">${mark}</div>
          <div class="lbl">${s}</div>
        </div>`;
      }).join('')}
    </div>
  </div>

  <div class="detail-grid">
    <div class="card">
      <h3>${isDistribuidorEnvia ? 'Detalhes do Envio da Peça' : 'Detalhes da coleta'}</h3>
      <div class="info-row"><span class="k">Distribuidor</span><span class="v">${escapeHtml(w.customer_name || 'Distribuidor')}</span></div>
      <div class="info-row"><span class="k">Cidade / UF</span><span class="v">${escapeHtml((w.customer_city ? w.customer_city + ' / ' : '') + (w.customer_state || 'SP'))}</span></div>
      <div class="info-row"><span class="k">Contato no local</span><span class="v">${escapeHtml(w.applicant_name || 'Responsável Logística')}</span></div>
      <div class="info-row"><span class="k">Volumes</span><span class="v">1 caixa (Unitário)</span></div>
      <div class="info-row"><span class="k">NF de Remessa</span><span class="v mono">${escapeHtml(w.warranty_invoice_number || '—')} (CFOP ${escapeHtml(w.warranty_invoice_cfop || '—')})</span></div>
      <div class="info-row"><span class="k">${isDistribuidorEnvia ? 'Data de Envio' : 'Data Agendada'}</span><span class="v">${(w.shipping_date || w.pickup_scheduled_date) ? formatDate(w.shipping_date || w.pickup_scheduled_date) : (isDistribuidorEnvia ? 'Aguardando envio' : 'Aguardando agendamento')}</span></div>
      <div class="info-row"><span class="k">Rastreio / Comprovante</span><span class="v mono">${escapeHtml(w.tracking_code || '—')} ${w.cte_key ? '(CT-e: ' + escapeHtml(w.cte_key) + ')' : ''}</span></div>
      <div class="info-row"><span class="k">Transportador / Modo</span><span class="v">${escapeHtml(w.carrier_name || 'Aguardando informação')}</span></div>
      <div class="info-row"><span class="k">Destino Final</span><span class="v">BorgWarner Planta Itatiba/SP</span></div>
    </div>

    <div class="card">
      ${isFornecedor ? (
        STATE.user?.reverse_logistics_type === 'TRANSPORTADORA_RETIRA' ? `
          <h3>Logística Reversa Homologada</h3>
          <div style="padding:16px; background:var(--blue-50); border:1px solid var(--blue-200); border-radius:6px; margin-bottom:16px;">
            <p style="font-size:13px; color:var(--blue-900); margin:0; line-height:1.6;">
              Logística Reversa sob responsabilidade da Transportadora Parceira Homologada. A transportadora parceira realizará a retirada física do componente nas dependências do distribuidor conforme cronograma logístico.
            </p>
          </div>
          <div class="action-list">
            ${w.laudo_date ? `
              <button class="btn btn-secondary" onclick="window.openAuthenticatedDocument('/api/warranties/${encodeURIComponent(w.id)}/laudo')">
                ${getIcon('file', 14)} Visualizar Relatório Técnico
              </button>
            ` : ''}
            <button class="btn btn-secondary" data-go="collections-list">
              ${getIcon('arrowLeft', 14)} Voltar aos Envios
            </button>
          </div>
        ` : `
          <h3>Ações de envio da peça</h3>
          <div class="form-grid" style="margin-bottom:14px;">
            <div class="form-row"><label>Data de Envio</label><input type="date" id="col-sched-date" value="${escapeHtml(String(w.shipping_date || w.pickup_scheduled_date || '').slice(0, 10))}" /></div>
            <div class="form-row"><label>Código de Rastreamento</label><input id="col-tracking" placeholder="Informe o código real" value="${escapeHtml(w.tracking_code || '')}" /></div>
            <div class="form-row" style="grid-column:span 2;"><label>Transportadora / Modo de Envio</label><input id="col-cte" placeholder="Informe o transportador ou modo de envio" value="${escapeHtml(w.carrier_name || '')}" /></div>
          </div>
          <div class="action-list">
            ${w.status === 'NF_APROVADA' ? `<button class="btn btn-primary" id="btn-enviar-peca" data-protocol="${w.protocol}">
              ${getIcon('truck', 14)} Enviar Peça
            </button>` : '<span class="badge b-blue">Envio registrado</span>'}
            ${w.laudo_date ? `
              <button class="btn btn-secondary" onclick="window.openAuthenticatedDocument('/api/warranties/${encodeURIComponent(w.id)}/laudo')">
                ${getIcon('file', 14)} Visualizar Relatório Técnico
              </button>
            ` : ''}
            <button class="btn btn-secondary" data-go="collections-list">
              ${getIcon('arrowLeft', 14)} Voltar aos Envios
            </button>
          </div>
        `
      ) : `
        <h3>${isDistribuidorEnvia ? 'Ações de envio da peça' : 'Ações operacionais'}</h3>
        <div class="form-grid" style="margin-bottom:14px;">
          <div class="form-row"><label>${isDistribuidorEnvia ? 'Data de Envio' : 'Data de Agendamento'}</label><input type="date" id="col-sched-date" value="${escapeHtml(String(w.shipping_date || w.pickup_scheduled_date || '').slice(0, 10))}" /></div>
          <div class="form-row"><label>Código de Rastreamento</label><input id="col-tracking" placeholder="Informe o código real" value="${escapeHtml(w.tracking_code || '')}" /></div>
          <div class="form-row" style="grid-column:span 2;"><label>${isDistribuidorEnvia ? 'Transportadora / Modo de Envio' : 'Chave / Número CT-e'}</label><input id="col-cte" placeholder="${isDistribuidorEnvia ? 'Informe o transportador ou modo de envio' : 'Número do Conhecimento de Transporte'}" value="${escapeHtml(isDistribuidorEnvia ? (w.carrier_name || '') : (w.cte_key || ''))}" /></div>
        </div>
        <div class="action-list">
          ${isDistribuidorEnvia ? `
            ${w.status === 'NF_APROVADA' ? `<button class="btn btn-primary" id="btn-enviar-peca" data-protocol="${w.protocol}">
              ${getIcon('truck', 14)} Enviar Peça
            </button>` : '<span class="badge b-blue">Envio registrado</span>'}
            ${w.laudo_date ? `
              <button class="btn btn-secondary" onclick="window.openAuthenticatedDocument('/api/warranties/${encodeURIComponent(w.id)}/laudo')">
                ${getIcon('file', 14)} Visualizar Relatório Técnico
              </button>
            ` : ''}
            <button class="btn btn-secondary" data-go="collections-list">
              ${getIcon('arrowLeft', 14)} Voltar aos Envios
            </button>
          ` : `
            <button class="btn btn-primary" id="btn-coleta-agendar" data-protocol="${w.protocol}">
              ${getIcon('calendar', 14)} 1. Agendar Coleta no Distribuidor
            </button>
            <button class="btn btn-secondary" id="btn-coleta-coletar" data-protocol="${w.protocol}">
              ${getIcon('truck', 14)} 2. Confirmar Retirada & Iniciar Trânsito
            </button>
            <button class="btn btn-success" id="btn-coleta-entregar" data-protocol="${w.protocol}">
              ${getIcon('package', 14)} 3. Confirmar Entrega nas Docas Itatiba
            </button>
            ${STATE.activeModule === 'qualidade' ? `
              <button class="btn btn-primary" data-go="receiving" data-protocol="${w.protocol}">
                ${getIcon('check', 14)} 4. Recebimento Físico Qualidade (Disparar SLA 30d)
              </button>
            ` : ''}
            <button class="btn btn-secondary" onclick="window.openAuthenticatedDocument('/api/warranties/${encodeURIComponent(w.id)}/laudo')">
              ${getIcon('file', 14)} Visualizar Relatório Técnico
            </button>
            <button class="btn btn-danger" id="btn-occurrence">
              ${getIcon('alert', 14)} Registrar ocorrência operacional
            </button>
          `}
        </div>
      `}
    </div>
  </div>`;
}

// =========================================================
// 15. TELA: PAINEL DA TRANSPORTADORA (CARRIER DASHBOARD)
// =========================================================
function screenCarrierDashboard() {
  const list = STATE.warranties.filter(w => ['NF_APROVADA', 'COLETA_AGENDADA', 'COLETADO', 'EM_TRANSITO', 'ENTREGUE_ITATIBA', 'DEVOLUCAO_EM_TRANSITO', 'DEVOLVIDO_AO_DISTRIBUIDOR'].includes(w.status));

  return `
  <div class="page-head">
    <div>
      <h1>Painel de Logística Reversa — Transportadora</h1>
      <div class="page-sub">Acompanhamento e execução de coletas nos distribuidores homologados</div>
    </div>
  </div>

  <div class="grid grid-4">
    ${statCard('Coletas pendentes', list.filter(w => w.status === 'NF_APROVADA').length, 'amber', getIcon('clock'), 'Aguardando aceite', 'flat')}
    ${statCard('Coletas agendadas', list.filter(w => w.status === 'COLETA_AGENDADA').length, 'blue', getIcon('calendar'), 'Janela acordada', 'flat')}
    ${statCard('Em trânsito', list.filter(w => ['EM_TRANSITO', 'COLETADO', 'DEVOLUCAO_EM_TRANSITO'].includes(w.status)).length, 'blue', getIcon('truck'), 'Coleta ou devolução', 'flat')}
    ${statCard('Ocorrências', 0, 'green', getIcon('check'), 'Operação normal', 'flat')}
  </div>

  <div class="section-title"><h3>Coletas atribuídas</h3></div>
  <div class="table-card">
    ${list.length === 0 ? `
      <div class="empty-state">
        <div style="color:var(--gray-400); margin-bottom:8px;">${getIcon('truck', 32)}</div>
        <p>Nenhuma coleta atribuída à sua frota no momento.</p>
      </div>` : `
      <table>
        <thead>
          <tr>
            <th>Protocolo</th>
            <th>Cliente</th>
            <th>Endereço</th>
            <th>Volumes</th>
            <th>Status</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          ${list.map(c => {
            const b = getStatusBadge(c.status);
            return `
            <tr>
              <td class="cell-strong mono">${c.protocol}</td>
              <td>${escapeHtml(c.customer_name || 'Distribuidor')}</td>
              <td>${escapeHtml((c.customer_city ? c.customer_city + ' / ' : '') + (c.customer_state || 'SP'))}</td>
              <td>1 volume</td>
              <td><span class="badge b-${b.tone}">${b.label}</span></td>
              <td>
                <button class="btn btn-primary btn-sm" data-go="${c.status.startsWith('DEVOLU') ? 'warranty-detail' : 'collection-detail'}" data-protocol="${c.protocol}">
                  ${c.status.startsWith('DEVOLU') ? 'Gerenciar Devolução' : 'Gerenciar Coleta'}
                </button>
              </td>
            </tr>`;
          }).join('')}
        </tbody>
      </table>`}
  </div>`;
}

// =========================================================
// 16. TELA: RECEBIMENTO DA PEÇA (DISPARA O SLA DE 30 DIAS)
// =========================================================
function screenDocasQueue() {
  const list = STATE.warranties || [];
  return `<div class="page-head"><div><h1>Docas de Recebimento — Itatiba</h1><div class="page-sub">Notas fiscais aguardando chegada e conferência física da peça.</div></div></div>
    <div class="table-card">${list.length ? `<table><thead><tr><th>Protocolo</th><th>Distribuidor</th><th>NF de remessa</th><th>Peça</th><th>Status</th><th>Ação</th></tr></thead><tbody>
      ${list.map(w => `<tr><td class="mono">${escapeHtml(w.protocol)}</td><td>${escapeHtml(w.customer_name || '')}</td><td>${escapeHtml(w.warranty_invoice_number || '')}</td><td>${escapeHtml(w.part_number || '')}</td><td>${escapeHtml(getStatusBadge(w.status).label)}</td><td><button class="btn btn-primary btn-sm" data-go="receiving" data-protocol="${escapeHtml(w.protocol)}">Conferir chegada</button></td></tr>`).join('')}
    </tbody></table>` : '<div style="padding:28px;text-align:center">Nenhuma NF aguardando recebimento nas docas.</div>'}</div>`;
}

function screenReceiving() {
  const w = getSelectedWarranty();
  if (!w) {
    return `<div class="empty-state"><h3>Nenhuma peça selecionada para recebimento</h3><button class="btn btn-primary btn-sm" data-go="${STATE.activeModule === 'docas' ? 'docas-queue' : 'warranties-list'}">Voltar</button></div>`;
  }

  const queueNav = renderQueueNavigator('receiving', w);
  const isRecebido = Boolean(w.physical_receipt_date || ['RECEBIDO_FISICAMENTE', 'EM_ANALISE_TECNICA', 'CONCLUIDO_PROCEDENTE', 'CONCLUIDO_IMPROCEDENTE', 'LAUDO_EMITIDO_PROCEDENTE', 'LAUDO_EMITIDO_IMPROCEDENTE', 'CREDITO_GERADO', 'TROCA_AUTORIZADA'].includes(w.status));

  return `
  <div class="breadcrumb">
    <a data-go="${STATE.activeModule === 'docas' ? 'docas-queue' : 'warranties-list'}">NFs aguardando chegada</a> / <span>Recebimento</span>
  </div>
  <div class="page-head">
    <div>
      <h1>BorgWarner do Brasil — Docas de Recebimento</h1>
      <div class="page-sub">${w.protocol} · ${escapeHtml(w.customer_name || 'Distribuidor')}</div>
    </div>
  </div>

  ${queueNav}

  <div class="two-col">
    <div class="card">
      <div class="form-grid">
        <div class="form-row"><label>Protocolo</label><input value="${w.protocol}" disabled /></div>
        <div class="form-row"><label>Distribuidor</label><input value="${escapeHtml(w.customer_name || 'Distribuidor')}" disabled /></div>
        <div class="form-row"><label>NF de Remessa</label><input value="${escapeHtml(w.warranty_invoice_number || '')}" disabled /></div>
        <div class="form-row"><label>Data e Hora de Recebimento</label><input type="datetime-local" id="rec-date" value="${escapeHtml(w.physical_receipt_date ? String(w.physical_receipt_date).slice(0, 16) : '')}" ${isRecebido ? 'disabled' : ''} /></div>
        <div class="form-row"><label>Quantidade Esperada</label><input value="1 peça" disabled /></div>
        <div class="form-row"><label>Quantidade Recebida</label><input type="number" id="rec-qty" value="1" ${isRecebido ? 'disabled' : ''} /></div>
        <div class="form-row">
          <label>Condição da Embalagem</label>
          <select id="rec-pack" ${isRecebido ? 'disabled' : ''}><option value="">Selecione a condição observada</option><option value="INTEGRA">Íntegra e lacrada</option><option value="AVARIADA">Avariada</option><option value="MOLHADA">Com umidade</option></select>
        </div>
        <div class="form-row">
          <label>Condição Física Inicial</label>
          <select id="rec-cond" ${isRecebido ? 'disabled' : ''}><option value="">Selecione a condição observada</option><option value="CONFORME">Conforme relatado na abertura</option><option value="DIVERGENTE">Divergente do P/N informado</option></select>
        </div>
        <div class="form-row">
          <label>Nº Pedido de Entrada SAP</label>
          <input id="rec-sap-order" class="mono" placeholder="Ex: 4500112233" value="${escapeHtml(w.sap_inbound_order_number || '')}" ${isRecebido ? 'disabled' : ''} />
        </div>
        <div class="form-row">
          <label>Nº Delivery (Portaria Docas)</label>
          <input id="rec-sap-delivery" class="mono" placeholder="Ex: 180099881" value="${escapeHtml(w.sap_inbound_delivery_number || '')}" ${isRecebido ? 'disabled' : ''} />
        </div>
        <div class="form-row" style="grid-column:span 2;">
          <label>Nº Documento de Faturamento SAP (Entrada)</label>
          <input id="rec-sap-billing" class="mono" placeholder="Ex: 900445512" value="${escapeHtml(w.sap_inbound_billing_doc || '')}" ${isRecebido ? 'disabled' : ''} />
        </div>
      </div>

      ${isRecebido ? `
        <div style="margin-top:20px; padding:14px; background:var(--green-50); border:1px solid var(--green-300); border-radius:4px; color:var(--green-900);">
          <strong>Recebimento Físico Confirmado nas Docas de Itatiba</strong>
          <p style="margin:6px 0 10px 0; font-size:12.5px; color:var(--green-800);">Recebido em ${formatDate(w.physical_receipt_date || w.updated_at)}. Contagem regressiva de SLA de 30 dias iniciada.</p>
          <div style="display:flex; gap:10px; margin-top:10px; flex-wrap:wrap;">
            ${STATE.activeModule !== 'docas' ? `<button class="btn btn-primary btn-sm" data-go="physical-analysis" data-protocol="${w.protocol}">
              ${getIcon('flask', 14)} Abrir Bancada Técnica & Desmontagem
            </button>` : ''}
            <button class="btn btn-secondary btn-sm" data-go="${STATE.activeModule === 'docas' ? 'docas-queue' : 'warranties-list'}">
              ${getIcon('arrowLeft', 14)} ${STATE.activeModule === 'docas' ? 'Voltar à fila de recebimento' : 'Voltar para Garantias'}
            </button>
          </div>
        </div>
      ` : `
        <div class="wizard-actions" style="justify-content:flex-start;">
          <button class="btn btn-success" id="btn-confirm-receiving" data-protocol="${w.protocol}">
            ${getIcon('check', 14)} Confirmar Recebimento Físico (Disparar SLA 30d)
          </button>
        </div>
      `}
    </div>

    <div class="card">
      <h3>Contagem Regressiva de SLA Oficial</h3>
      <div class="badge b-amber" style="margin-bottom:10px; font-size:13px; padding:6px 12px;">
        Regulamento 30 Dias Corridos
      </div>
      <p style="font-size:13px; color:var(--gray-600); line-height:1.5;">
        Prazo Regulamentar (SLA 30 Dias): A contagem de 30 dias de análise inicia a partir da confirmação do recebimento da peça na fábrica.
      </p>
    </div>
  </div>

  ${STATE.activeModule === 'docas' ? '' : renderInternalNotesCard(w)}`;
}

// =========================================================
// 17. TELA: ANÁLISE FÍSICA (BANCADA TÉCNICA)
// =========================================================
function screenPhysicalAnalysis() {
  const w = getSelectedWarranty();
  if (!w) {
    return `<div class="empty-state"><h3>Nenhuma peça selecionada para análise de bancada</h3><button class="btn btn-primary btn-sm" data-go="warranties-list">Voltar</button></div>`;
  }

  // Garantir carregamento dinâmico dos códigos de diagnóstico se ainda não carregados
  if ((!STATE.defectCodes || !STATE.defectCodes.some(c => c.category === 'DIAGNOSTICO')) && !window._fetchingDiagCodes) {
    window._fetchingDiagCodes = true;
    api.get('/api/qualidade/defect-codes').then(dc => {
      STATE.defectCodes = dc.codes || dc.defect_codes || [];
      render();
    }).catch(e => console.warn('Falha ao carregar códigos de diagnóstico:', e)).finally(() => {
      window._fetchingDiagCodes = false;
    });
  }

  const productLine = (w.product_line || 'TURBOS').toUpperCase();
  const diagCodes = (STATE.defectCodes || []).filter(c =>
    c.category === 'DIAGNOSTICO' && (c.product_line === productLine || c.product_line === 'AMBOS')
  );

  const benchDraft = STATE.benchDraft?.warrantyId === w.id ? STATE.benchDraft : null;
  let currentDiag = (benchDraft?.diagnostic_code || w.diagnostic_code || '').trim().toUpperCase();
  let selectedFound = false;
  let selectedOpinionText = '';

  let diagOptionsHtml = '';
  if (diagCodes.length > 0) {
    diagOptionsHtml = diagCodes.map(c => {
      const items = (Array.isArray(c.items) && c.items.length > 0)
        ? c.items
        : [{ item: c.code, title: `${c.code} — ${c.description}`, text: c.technical_opinion || c.description }];

      const optionsForGroup = items.map(it => {
        const itCodeUpper = String(it.item || '').toUpperCase();
        const baseCodeUpper = String(c.code || '').toUpperCase();
        const isSelected = !selectedFound && currentDiag && (currentDiag === itCodeUpper || currentDiag === baseCodeUpper);
        if (isSelected) {
          selectedFound = true;
          selectedOpinionText = it.text || c.technical_opinion || '';
        }
        const resSug = c.result_suggestion || (it.title.toLowerCase().includes('procedente') ? 'PROCEDENTE' : 'IMPROCEDENTE');
        const resLabel = resSug === 'PROCEDENTE' ? 'Procedente' : 'Improcedente';
        const label = it.title.includes('(') ? it.title : `${it.title} (${resLabel})`;

        return `<option value="${escapeHtml(it.item)}" data-code="${escapeHtml(c.code)}" data-desc="${escapeHtml(c.description)}" data-result="${resSug}" data-opinion="${escapeHtml(it.text || c.technical_opinion || '')}" ${isSelected ? 'selected' : ''}>${escapeHtml(label)}</option>`;
      }).join('');

      if (items.length > 1) {
        return `<optgroup label="${escapeHtml(c.code + ' — ' + c.description)}">${optionsForGroup}</optgroup>`;
      }
      return optionsForGroup;
    }).join('\n');
  } else {
    diagOptionsHtml = `
      <option value="DP" data-code="DP" data-desc="Defeito comprovado de fabricação" data-result="PROCEDENTE" data-opinion="Inspeção pericial e ensaios metalográficos comprovaram desvio dimensional e defeito de processo de fabricação da fábrica BorgWarner. Garantia procedente autorizada." ${w.diagnostic_code === 'DP' ? 'selected' : ''}>DP — Defeito comprovado de fabricação (Procedente)</option>
      <option value="PQ (01)" data-code="PQ" data-desc="Marcas de superaquecimento e desgaste dos componentes" data-result="IMPROCEDENTE" data-opinion="O conjunto eixo-rotor apresenta marcas de superaquecimento, coloração escura e desgastes excessivos, especialmente na área dos mancais, indicando parada brusca do motor ainda quente." ${w.diagnostic_code === 'PQ' || w.diagnostic_code === 'PQ (01)' ? 'selected' : ''}>PQ (01) — Parada brusca do motor ainda quente (Improcedente)</option>
      <option value="SI (01)" data-code="SI" data-desc="Utilização indevida de silicone no retorno de óleo" data-result="IMPROCEDENTE" data-opinion="Foi constatada a adição de silicone na entrada e saída de óleo da carcaça central, restringindo o fluxo de óleo e causando falha de lubrificação." ${w.diagnostic_code === 'SI' || w.diagnostic_code === 'SI (01)' ? 'selected' : ''}>SI (01) — Silicone restringindo fluxo de óleo (Improcedente)</option>
      <option value="LC (01)" data-code="LC" data-desc="Lubrificante contaminado" data-result="IMPROCEDENTE" data-opinion="Os componentes internos do conjunto rotativo do turbocompressor apresentam desgaste excessivo indicando contaminação do óleo lubrificante por partículas duras e/ou abrasivas." ${w.diagnostic_code === 'LC' || w.diagnostic_code === 'LC (01)' ? 'selected' : ''}>LC (01) — Contaminação por partículas duras/abrasivas (Improcedente)</option>
    `;
  }

  const initialOpinion = benchDraft?.technical_opinion ?? (w.technical_opinion || (currentDiag ? selectedOpinionText : ''));
  const isProcedente = w.warranty_result === 'PROCEDENTE' || (!w.warranty_result && benchDraft?.decision === 'PROCEDENTE');
  const isImprocedente = w.warranty_result === 'IMPROCEDENTE' || (!w.warranty_result && benchDraft?.decision === 'IMPROCEDENTE');
  const isLaudoConcluido = Boolean(w.laudo_date || ['LAUDO_EMITIDO_PROCEDENTE', 'LAUDO_EMITIDO_IMPROCEDENTE', 'TROCA_AUTORIZADA', 'CREDITO_GERADO'].includes(w.status));
  const queueNav = renderQueueNavigator('physical-analysis', w);

  return `
  <div class="breadcrumb">
    <a data-go="warranty-detail" data-protocol="${w.protocol}">${w.protocol}</a> / <span>Análise física</span>
  </div>
  <div class="page-head">
    <div>
      <h1>Bancada Técnica & Desmontagem</h1>
      <div class="page-sub">Engenharia de Garantias · ${escapeHtml(w.part_number)} · Linha: ${escapeHtml(productLine)}</div>
    </div>
  </div>

  ${queueNav}

  <div class="two-col">
    <div class="card">
      <div class="form-grid">
        <div class="form-row"><label>Código da Peça (P/N)</label><input id="bench-pn" value="${escapeHtml(w.part_number)}" ${isLaudoConcluido ? 'disabled' : ''} /></div>
        <div class="form-row"><label>Número de Série (S/N)</label><input id="bench-sn" value="${escapeHtml(w.serial_number || '')}" ${isLaudoConcluido ? 'disabled' : ''} /></div>
        <div class="form-row"><label>Data de Desmontagem</label><input type="date" value="${new Date().toISOString().slice(0, 10)}" ${isLaudoConcluido ? 'disabled' : ''} /></div>
        <div class="form-row">
          <label>Diagnóstico de Engenharia</label>
          <select id="bench-diag" ${isLaudoConcluido ? 'disabled' : ''}>
            <option value="" ${!currentDiag ? 'selected' : ''}>Selecione o diagnóstico após a análise</option>
            ${diagOptionsHtml}
          </select>
        </div>
      </div>

      <div class="form-row" style="margin:16px 0;">
        <label>Análise Técnica e Parecer de Engenharia (Atualizado dinamicamente pelo diagnóstico)</label>
        <textarea id="bench-opinion" ${isLaudoConcluido ? 'readonly style="min-height:120px; line-height:1.45; background:var(--gray-50); color:var(--gray-700); cursor:not-allowed;"' : 'style="min-height:120px; line-height:1.45;"'}>${escapeHtml(initialOpinion)}</textarea>
      </div>

      <!-- ALT-09.1: CAMPO SEPARADO DE RECOMENDAÇÕES TÉCNICAS AO CLIENTE -->
      <div class="form-row" style="margin:0 0 16px 0;">
        <label>Recomendações e Orientações Técnicas ao Cliente (O que deveria ter sido feito / Cuidados na instalação)</label>
        <textarea id="bench-recommendations" ${isLaudoConcluido ? 'readonly style="min-height:85px; line-height:1.45; background:var(--gray-50); color:var(--gray-700); cursor:not-allowed;"' : 'style="min-height:85px; line-height:1.45;"'} placeholder="Descreva recomendações preventivas e orientações técnicas ao cliente/mecânico (ex.: verificar pressão e vazão de óleo, substituir filtro de ar, evitar desligamento brusco em alta rotação)...">${escapeHtml(benchDraft?.customer_recommendations ?? (w.customer_recommendations || ''))}</textarea>
      </div>

      <div class="form-row">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; flex-wrap:wrap; gap:8px;">
          <label style="margin:0;">Prancha de Fotos Técnicas Form PIG (6 Padrão + Extras com Recorte e Zoom)</label>
          <div style="display:flex; align-items:center; gap:8px;">
            ${!isLaudoConcluido ? `
              <button type="button" class="btn btn-secondary btn-sm" id="btn-add-extra-bench-photo" style="padding:3px 10px; font-size:11.5px;">
                ${getIcon('plus', 12)} Adicionar Foto Extra ao Laudo
              </button>
            ` : ''}
            <input type="file" id="bench-photo-input" accept="image/*" style="display:none;" />
          </div>
        </div>
        <div class="evidence-grid" style="display:grid; grid-template-columns:repeat(3,1fr); gap:10px;">
          ${(() => {
            let maxCount = Math.max(6, STATE.extraBenchSlots || 6, Array.isArray(w.photos) ? w.photos.length : 0);
            for (let k = 7; k <= 20; k++) {
              if (w[`photo_${k}_url`]) maxCount = Math.max(maxCount, k);
            }
            const slots = Array.from({ length: maxCount }, (_, idx) => idx + 1);
            return slots.map(n => {
              const photoUrl = getPhotoUrl(w, n);
              if (photoUrl) {
                return `
                <div class="ev-thumb" style="aspect-ratio:1; border-radius:6px; overflow:hidden; border:1px solid var(--gray-200); position:relative; cursor:pointer;" onclick="${isLaudoConcluido ? `window.openPhotoViewer('${escapeHtml(photoUrl)}', 'Foto Técnica 6.${n} - Protocolo ${escapeHtml(w.protocol)}')` : `selectBenchPhotoSlot(${n})`}">
                  <img id="bench-img-${n}" src="${escapeHtml(photoUrl)}" style="width:100%; height:100%; object-fit:cover;" alt="Foto Técnica 6.${n}" />
                  <span style="position:absolute; bottom:4px; left:4px; font-size:10px; background:rgba(0,0,0,0.65); color:#fff; padding:2px 6px; border-radius:3px;">6.${n} ${isLaudoConcluido ? '(Ver)' : '(Recortar/Trocar)'}</span>
                </div>`;
              }
              return `
              <div class="ev-thumb" id="bench-slot-${n}" style="aspect-ratio:1; border-radius:6px; border:1px dashed var(--gray-300); background:var(--gray-50); display:flex; flex-direction:column; align-items:center; justify-content:center; gap:6px; cursor:${isLaudoConcluido ? 'default' : 'pointer'}; text-align:center; padding:8px; position:relative;" onclick="${isLaudoConcluido ? '' : `selectBenchPhotoSlot(${n})`}">
                <div style="color:var(--gray-400);">${getIcon('camera', 22)}</div>
                <div style="font-size:10.5px; font-weight:600; color:var(--gray-600);">Slot 6.${n} ${isLaudoConcluido ? '- Não anexada' : '- Clique p/ anexar'}</div>
              </div>`;
            }).join('');
          })()}
        </div>
      </div>
    </div>

    <div class="card">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
        <h3 style="margin:0;">Conclusão do Laudo Técnico</h3>
        ${isLaudoConcluido ? `
          <span class="badge b-gray" style="display:flex; align-items:center; gap:4px; font-size:11px;">
            ${getIcon('lock', 12)} Laudo Definitivo
          </span>
        ` : ''}
      </div>

      <div style="background:var(--gray-50); border:1px solid var(--gray-200); border-radius:6px; padding:14px; margin-bottom:16px;">
        <div style="font-weight:700; font-size:12px; color:var(--gray-700); text-transform:uppercase; letter-spacing:0.5px; margin-bottom:10px;">
          Decisão Pericial (Parecer Final Form PIG)
        </div>
        <div style="display:flex; flex-direction:column; gap:10px;">
          <label style="display:flex; align-items:center; gap:8px; cursor:${isLaudoConcluido ? 'default' : 'pointer'}; font-weight:600; font-size:13px; color:var(--green-900);">
            <input type="radio" name="bench-decision" id="decision-radio-procedente" value="PROCEDENTE" ${isProcedente ? 'checked' : ''} ${isLaudoConcluido ? 'disabled' : ''} />
            <span>PROCEDENTE (Defeito de Fabricação / Troca ou Crédito)</span>
          </label>
          <label style="display:flex; align-items:center; gap:8px; cursor:${isLaudoConcluido ? 'default' : 'pointer'}; font-weight:600; font-size:13px; color:var(--red-900);">
            <input type="radio" name="bench-decision" id="decision-radio-improcedente" value="IMPROCEDENTE" ${isImprocedente ? 'checked' : ''} ${isLaudoConcluido ? 'disabled' : ''} />
            <span>IMPROCEDENTE (Causa Externa / Devolução Desmontada)</span>
          </label>
        </div>
        <div style="margin-top:12px; font-size:11.5px; color:var(--gray-600); display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
          <span>Decisão atual:</span>
          <span id="bench-decision-badge" class="badge b-${w.warranty_result === 'PROCEDENTE' ? 'green' : (w.warranty_result === 'IMPROCEDENTE' ? 'red' : 'amber')}">${w.warranty_result || 'EM DEFINIÇÃO'}</span>
          ${isProcedente ? `<span class="badge b-blue" style="font-size:10.5px;">${getIcon('lock', 11)} Laudo Interno de Uso Restrito BorgWarner (Oculto p/ Cliente)</span>` : ''}
        </div>
      </div>

      ${isLaudoConcluido ? `
        <div style="background:var(--green-50); border:1px solid var(--green-300); border-radius:6px; padding:14px; margin-bottom:14px;">
          <strong style="color:var(--green-900); font-size:13px; display:flex; align-items:center; gap:6px;">
            ${getIcon('check', 16)} Laudo Técnico Oficial Emitido — Decisão Definitiva
          </strong>
          <p style="margin:6px 0 10px 0; font-size:12px; color:var(--gray-700);">
            Laudo pericial Form PIG emitido em ${formatDate(w.laudo_date)}. Parecer pericial oficial: <strong>${w.warranty_result || (isProcedente ? 'PROCEDENTE' : 'IMPROCEDENTE')}</strong>.
          </p>
          <div style="display:flex; flex-direction:column; gap:8px; margin-top:10px;">
            <button class="btn btn-primary" id="btn-open-laudo-bench" onclick="window.openAuthenticatedDocument('/api/warranties/${encodeURIComponent(w.id)}/laudo')">
              ${getIcon('file', 14)} Visualizar Laudo Oficial Form PIG
            </button>
            ${isProcedente ? `
              <button class="btn btn-success" data-go="warranty-detail" data-protocol="${w.protocol}">
                ${getIcon('truck', 14)} Ir para Fluxo de Entrega da Peça de Reposição
              </button>
            ` : ''}
          </div>
        </div>
      ` : `
        <div class="action-list" style="display:flex; flex-direction:column; gap:10px;">
          <button class="btn btn-primary" id="btn-save-decision-laudo" data-protocol="${w.protocol}">
            ${getIcon('file', 14)} Salvar Decisão e Atualizar Laudo
          </button>
          <button class="btn btn-success" id="btn-conclude-ok" data-protocol="${w.protocol}">
            ${getIcon('check', 14)} Conclusão Procedente
          </button>
          <button class="btn btn-danger" id="btn-conclude-bad" data-protocol="${w.protocol}">
            ${getIcon('x', 14)} Conclusão Improcedente (Recusa Fundamentada)
          </button>
          ${w.laudo_date ? `
            <button class="btn btn-secondary" id="btn-open-laudo-bench" onclick="window.openAuthenticatedDocument('/api/warranties/${encodeURIComponent(w.id)}/laudo')">
              ${getIcon('file', 14)} Abrir Laudo Oficial Emitido Form PIG
            </button>
          ` : ''}
        </div>
      `}
    </div>
  </div>

  ${renderInternalNotesCard(w)}`;
}

// =========================================================
// 18. TELA: CONCLUSÃO DA GARANTIA (LAUDO TÉCNICO OFICIAL)
// =========================================================
function screenConclusion(ok) {
  const w = getSelectedWarranty();
  if (!w) {
    return `<div class="empty-state"><h3>Garantia não encontrada</h3><button class="btn btn-primary btn-sm" data-go="warranties-list">Voltar</button></div>`;
  }

  return `
  <div class="breadcrumb">
    <a data-go="warranty-detail" data-protocol="${w.protocol}">${w.protocol}</a> / <span>Conclusão da garantia</span>
  </div>
  <div class="page-head">
    <div>
      <h1>Conclusão da Garantia — Laudo Técnico Oficial</h1>
      <div class="page-sub">${w.protocol} · ${escapeHtml(w.customer_name || 'Distribuidor')}</div>
    </div>
  </div>

  <div class="result-banner ${ok ? 'ok' : 'bad'}" style="margin-bottom:20px;">
    <div class="ric">${ok ? getIcon('check', 24) : getIcon('x', 24)}</div>
    <div>
      <h2>${ok ? 'Garantia Procedente' : 'Garantia Improcedente'}</h2>
      <p>
        ${ok ? 'O defeito identificado foi confirmado como falha de fabricação, gerando autorização de crédito financeiro no valor real da NF.' : 'O laudo técnico fundamentou causa externa (hot shutdown, contaminação ou silicone), rejeitando a garantia.'}
      </p>
    </div>
  </div>

  <div class="detail-grid">
    <div class="card">
      <h3>Resumo da análise técnica</h3>
      <div class="info-row"><span class="k">Diagnóstico</span><span class="v">${ok ? 'Defeito de Fabricação (DP)' : 'Causa Externa / Superaquecimento (PQ)'}</span></div>
      <div class="info-row"><span class="k">Responsável Técnico</span><span class="v">Engenharia de Qualidade Itatiba</span></div>
      <div class="info-row"><span class="k">Data de Conclusão</span><span class="v">${formatDate(w.laudo_date || new Date().toISOString())}</span></div>
      <div class="info-row"><span class="k">Laudo Pericial</span><span class="v mono">Laudo Técnico BorgWarner</span></div>
    </div>

    <div class="card">
      <h3>Ações e Encaminhamento</h3>
      <div class="action-list">
        <button class="btn btn-primary" id="btn-open-laudo-modal">
          ${getIcon('print', 14)} Visualizar / Imprimir Laudo Técnico
        </button>
        ${ok ? `
          <button class="btn btn-success" id="btn-generate-credit" data-protocol="${w.protocol}">
            ${getIcon('scale', 14)} Gerar Crédito Financeiro (${formatCurrency(w.warranty_invoice_unit_price || 4200)})
          </button>
        ` : ''}
        <button class="btn btn-secondary" data-go="warranties-list">Encerrar e Voltar à Lista</button>
      </div>
    </div>
  </div>`;
}

// =========================================================
// 19. TELA: HISTÓRICO COMPLETO (AUDIT TRAIL)
// =========================================================
function screenHistory() {
  const w = getSelectedWarranty();
  if (!w) {
    return `<div class="empty-state"><h3>Garantia não encontrada</h3><button class="btn btn-primary btn-sm" data-go="warranties-list">Voltar</button></div>`;
  }

  return `
  <div class="breadcrumb">
    <a data-go="warranty-detail" data-protocol="${w.protocol}">${w.protocol}</a> / <span>Histórico completo</span>
  </div>
  <div class="page-head">
    <div>
      <h1>Trilha de Auditoria Completa</h1>
      <div class="page-sub">Histórico imutável de eventos registrados para ${w.protocol}</div>
    </div>
  </div>

  <div class="card" style="max-width:720px;">
    <div class="vtimeline">
      <div class="vitem"><div class="vtime">${formatDate(w.created_at)}</div><div class="vtext">Abertura da solicitação de garantia pelo distribuidor</div><div class="vwho">Distribuidor Autorizado</div></div>
      ${w.fiscal_validated_at ? `<div class="vitem"><div class="vtime">${formatDate(w.fiscal_validated_at)}</div><div class="vtext">Validação fiscal e aprovação de remessa</div><div class="vwho">Auditoria Fiscal Itatiba</div></div>` : ''}
      ${w.pickup_confirmed_date ? `<div class="vitem"><div class="vtime">${formatDate(w.pickup_confirmed_date)}</div><div class="vtext">Coleta realizada com comprovante de CT-e</div><div class="vwho">Transportadora Homologada</div></div>` : ''}
      ${w.physical_receipt_date ? `<div class="vitem"><div class="vtime">${formatDate(w.physical_receipt_date)}</div><div class="vtext">Recebimento físico nas docas de Itatiba (Início do SLA de 30 dias)</div><div class="vwho">Portaria Docas BorgWarner</div></div>` : ''}
      ${w.laudo_date ? `<div class="vitem"><div class="vtime">${formatDate(w.laudo_date)}</div><div class="vtext">Laudo técnico emitido: ${w.warranty_result}</div><div class="vwho">Engenharia de Qualidade</div></div>` : ''}
    </div>
  </div>`;
}

// =========================================================
// 20. TELA: RELATÓRIOS (REPORTS)
// =========================================================
function badge(label, tone = 'gray') {
  return `<span class="badge b-${tone}">${escapeHtml(label)}</span>`;
}

function screenReports() {
  const total = STATE.warranties.length;
  const concluidas = STATE.warranties.filter(w => ['LAUDO_EMITIDO_PROCEDENTE', 'LAUDO_EMITIDO_IMPROCEDENTE', 'CREDITO_GERADO'].includes(w.status)).length;
  const procedentes = STATE.warranties.filter(w => ['LAUDO_EMITIDO_PROCEDENTE', 'CREDITO_GERADO'].includes(w.status)).length;
  const taxa = concluidas > 0 ? Math.round((procedentes / concluidas) * 100) : 0;
  const valor = STATE.warranties.reduce((a, b) => a + (Number(b.warranty_invoice_unit_price) || 0), 0);

  return `
  <div class="page-head">
    <div>
      <h1>Relatórios & Inteligência de Garantias</h1>
      <div class="page-sub">Indicadores de performance operacional e histórico de falhas</div>
    </div>
    <button type="button" class="btn btn-primary btn-sm" id="btn-export-powerbi-reports" onclick="window.exportPowerBiCsv()">
      ${getIcon('file', 14)} Exportar Base Power BI (CSV/Excel)
    </button>
  </div>

  <div class="grid grid-4">
    ${statCard('Volume de garantias', total, 'blue', getIcon('file'), 'Registros totais', 'flat')}
    ${statCard('Taxa de procedência', `${taxa}%`, 'green', getIcon('check'), 'Critério técnico', 'flat')}
    ${statCard('Tempo médio de resolução', total > 0 ? '5,4 dias' : '—', 'amber', getIcon('clock'), 'Meta: 30 dias', 'flat')}
    ${statCard('Custo total liquidado', formatCurrency(valor), 'red', getIcon('scale'), 'Autorizações', 'flat')}
  </div>

  <div class="grid grid-2" style="margin-top:20px; align-items:stretch;">
    <div class="card">
      <h3>Garantias por cliente distribuidor</h3>
      ${donutChart()}
    </div>
    <div class="card">
      <h3>Principais causas de falha</h3>
      ${barChart()}
    </div>
  </div>

  <div class="table-card" style="margin-top:20px;">
    <div class="table-head">
      <h3>Relatórios Técnicos e Laudos de Processos (Validados e Concluídos)</h3>
    </div>
    <table>
      <thead>
        <tr>
          <th>Protocolo</th>
          <th>Distribuidor</th>
          <th>Componente</th>
          <th>Status do Processo</th>
          <th>Valor NF</th>
          <th>Relatório / Laudo Técnico</th>
        </tr>
      </thead>
      <tbody>
        ${STATE.warranties.length === 0 ? `<tr><td colspan="6" style="text-align:center; padding:24px; color:var(--gray-500);">Nenhum processo registrado.</td></tr>` : STATE.warranties.map(w => {
          const b = getStatusBadge(w.status);
          return `
            <tr>
              <td class="mono"><a data-go="warranty-detail" data-protocol="${escapeHtml(w.protocol)}">${escapeHtml(w.protocol)}</a></td>
              <td><strong>${escapeHtml(w.customer_name || '—')}</strong></td>
              <td class="mono">${escapeHtml(w.part_number || '—')}</td>
              <td>${badge(b.label, b.tone)}</td>
              <td class="mono">${w.warranty_invoice_unit_price ? formatCurrency(w.warranty_invoice_unit_price) : '—'}</td>
              <td style="display:flex; gap:8px;">
                <a class="btn btn-primary btn-sm" href="#" onclick="event.preventDefault(); window.openAuthenticatedDocument('/api/warranties/${encodeURIComponent(w.id)}/laudo')" style="text-decoration:none;">
                  ${getIcon('file', 13)} Abrir Relatório / Laudo
                </a>
                <button class="btn btn-secondary btn-sm" data-go="warranty-detail" data-protocol="${escapeHtml(w.protocol)}">Detalhes</button>
              </td>
            </tr>`;
        }).join('')}
      </tbody>
    </table>
  </div>`;
}

// =========================================================
// 21. TELA: CENTRAL DE NOTIFICAÇÕES (FULL)
// =========================================================
function screenNotificationsFull() {
  const notifs = STATE.notifications || [];

  return `
  <div class="page-head">
    <div>
      <h1>Central de Notificações</h1>
      <div class="page-sub">Eventos e atualizações em tempo real do sistema corporativo</div>
    </div>
  </div>

  <div class="table-card">
    ${notifs.length === 0 ? `
      <div style="padding:32px; text-align:center; color:var(--gray-500); font-size:14px;">
        Nenhuma notificação no histórico.
      </div>
    ` : notifs.map(n => `
      <div class="notif-item" style="cursor:pointer;" data-go="warranty-detail" data-protocol="${escapeHtml(n.protocol)}">
        <div class="notif-ic" style="background:var(--${n.tone}-50); color:var(--${n.tone}-600);">${getIcon(n.icon || 'bell', 16)}</div>
        <div style="flex:1;">
          <div class="notif-text" style="font-size:13.5px; font-weight:500;">${escapeHtml(n.text)}</div>
          <div class="notif-time" style="display:flex; gap:16px; margin-top:4px;">
            <span class="mono" style="font-weight:600; color:var(--blue-600);">${escapeHtml(n.protocol)}</span>
            <span>${formatDate(n.date)}</span>
            <span style="color:var(--gray-400);">Por: ${escapeHtml(n.user_name || 'Sistema')}</span>
          </div>
        </div>
        <div>
          <button class="btn btn-secondary btn-sm" data-go="warranty-detail" data-protocol="${escapeHtml(n.protocol)}">
            Ver Protocolo
          </button>
        </div>
      </div>`).join('')}
  </div>`;
}

// =========================================================
// 21.1 TELA: GESTÃO DE USUÁRIOS E CONTROLE DE ACESSOS (ESTILO 3SIST)
// =========================================================
function screenUsersManagement() {
  const users = STATE.users || [];
  const filters = STATE.userFilters || { search: '', role: 'TODOS', status: 'TODOS', logistics: 'TODOS' };

  let filtered = users;
  if (filters.search && filters.search.trim()) {
    const q = filters.search.trim().toLowerCase();
    filtered = filtered.filter(u =>
      (u.name && u.name.toLowerCase().includes(q)) ||
      (u.email && u.email.toLowerCase().includes(q)) ||
      (u.title && u.title.toLowerCase().includes(q)) ||
      (u.signature && u.signature.toLowerCase().includes(q))
    );
  }
  if (filters.role && filters.role !== 'TODOS') {
    filtered = filtered.filter(u => u.role === filters.role);
  }
  if (filters.status && filters.status !== 'TODOS') {
    const wantActive = filters.status === 'ATIVO';
    filtered = filtered.filter(u => (u.active !== false) === wantActive);
  }
  if (filters.logistics && filters.logistics !== 'TODOS') {
    filtered = filtered.filter(u => (u.reverse_logistics_type || 'DISTRIBUIDOR_ENVIA') === filters.logistics);
  }

  const totalUsers = users.length;
  const analistasCount = users.filter(u => u.role === 'ANALISTA_QUALIDADE').length;
  const fornecCount = users.filter(u => u.role === 'FORNECEDOR').length;
  const transCount = users.filter(u => u.role === 'TRANSPORTADORA').length;

  return `
  <div class="page-head">
    <div>
      <h1>Gestão Corporativa de Usuários & Controle de Acessos</h1>
      <div class="page-sub">Controle centralizado de acessos, perfis, assinaturas digitais e modelos de logística reversa</div>
    </div>
    <button class="btn btn-primary" id="btn-new-user">
      ${getIcon('plus', 14)} Novo Usuário
    </button>
  </div>

  <div class="grid grid-4">
    ${statCard('Total de Usuários', totalUsers, 'blue', getIcon('user'), `${users.filter(u => u.active !== false).length} ativos no sistema`, 'flat')}
    ${statCard('Analistas de Qualidade', analistasCount, 'blue', getIcon('flask'), 'Com poder de laudo pericial', 'flat')}
    ${statCard('Distribuidores (Envio Próprio)', users.filter(u => u.role === 'FORNECEDOR' && (u.reverse_logistics_type || 'DISTRIBUIDOR_ENVIA') === 'DISTRIBUIDOR_ENVIA').length, 'green', getIcon('file'), 'Logística reversa direta', 'flat')}
    ${statCard('Retirada Transportadora', users.filter(u => u.role === 'FORNECEDOR' && u.reverse_logistics_type === 'TRANSPORTADORA_RETIRA').length, 'amber', getIcon('truck'), 'Contratos especiais', 'flat')}
  </div>

  <div class="card" style="margin-top:20px;padding:18px">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
      <div><h3 style="margin:0 0 4px">Distribuidores e filiais</h3><div class="page-sub">Uma filial por CNPJ. Cadastre a filial antes de criar seu usuário.</div></div>
      <button class="btn btn-primary btn-sm" id="btn-new-supplier">${getIcon('plus',14)} Nova filial</button>
    </div>
    <div style="margin-top:14px;display:flex;gap:8px;align-items:center;flex-wrap:wrap">
      <input type="file" id="supplier-import-file" accept=".csv,.xlsx" aria-label="Planilha de filiais CSV ou XLSX" />
      <button class="btn btn-secondary btn-sm" id="btn-import-suppliers">Importar CSV / Excel</button>
      <button class="btn btn-secondary btn-sm" id="btn-download-supplier-template">Baixar modelo CSV</button>
    </div>
    <div style="overflow-x:auto;margin-top:14px"><table><thead><tr><th>Filial</th><th>Razão social</th><th>CNPJ</th><th>Cidade / UF</th><th>Contato</th><th>Ações</th></tr></thead><tbody>
      ${(STATE.suppliers || []).map(s => `<tr><td>${escapeHtml(s.trade_name)}</td><td>${escapeHtml(s.company_name)}</td><td>${escapeHtml(s.cnpj)}</td><td>${escapeHtml(s.city)} / ${escapeHtml(s.state)}</td><td>${escapeHtml(s.contact_name)}<br>${escapeHtml(s.contact_email)}</td><td><button class="btn btn-secondary btn-sm" data-edit-supplier-id="${escapeHtml(s.id)}">Editar</button></td></tr>`).join('') || '<tr><td colspan="6">Nenhuma filial cadastrada.</td></tr>'}
    </tbody></table></div>
  </div>

  <div class="card" style="margin-top:20px;padding:18px">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
      <div><h3 style="margin:0 0 4px">Transportadoras</h3><div class="page-sub">Cadastre a transportadora antes de criar seu usuário.</div></div>
      <button class="btn btn-primary btn-sm" id="btn-new-carrier">${getIcon('plus',14)} Nova transportadora</button>
    </div>
    <div style="overflow-x:auto;margin-top:14px"><table><thead><tr><th>Transportadora</th><th>Razão social</th><th>CNPJ</th><th>Contato</th><th>Ações</th></tr></thead><tbody>
      ${(STATE.carriers || []).map(c => `<tr><td>${escapeHtml(c.trade_name)}</td><td>${escapeHtml(c.company_name)}</td><td>${escapeHtml(c.cnpj)}</td><td>${escapeHtml(c.contact_email)}<br>${escapeHtml(c.contact_phone)}</td><td><button class="btn btn-secondary btn-sm" data-edit-carrier-id="${escapeHtml(c.id)}">Editar</button></td></tr>`).join('') || '<tr><td colspan="5">Nenhuma transportadora cadastrada.</td></tr>'}
    </tbody></table></div>
  </div>

  <div class="card" style="margin-top:20px; padding:14px 18px;">
    <div style="display:flex; gap:12px; flex-wrap:wrap; align-items:center;">
      <div style="flex:1; min-width:240px; position:relative;">
        <input type="text" id="users-search-input" placeholder="Buscar por nome, e-mail, cargo ou assinatura..." value="${escapeHtml(filters.search)}" class="form-input" style="width:100%; padding:8px 12px; font-size:13px; border:1px solid var(--gray-300); border-radius:6px;" />
      </div>
      <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
        <select id="users-filter-role" class="select-mini" style="padding:8px 12px; font-size:13px;">
          <option value="TODOS" ${filters.role === 'TODOS' ? 'selected' : ''}>Todos os Perfis</option>
          <option value="ADMIN" ${filters.role === 'ADMIN' ? 'selected' : ''}>Administradores</option>
          <option value="ANALISTA_QUALIDADE" ${filters.role === 'ANALISTA_QUALIDADE' ? 'selected' : ''}>Analistas de Qualidade</option>
          <option value="RECEBIMENTO_DOCAS" ${filters.role === 'RECEBIMENTO_DOCAS' ? 'selected' : ''}>Recebimento / Portaria (Docas)</option>
          <option value="FORNECEDOR" ${filters.role === 'FORNECEDOR' ? 'selected' : ''}>Distribuidores</option>
          <option value="TRANSPORTADORA" ${filters.role === 'TRANSPORTADORA' ? 'selected' : ''}>Transportadoras</option>
        </select>
        <select id="users-filter-logistics" class="select-mini" style="padding:8px 12px; font-size:13px;">
          <option value="TODOS" ${filters.logistics === 'TODOS' ? 'selected' : ''}>Toda Logística Reversa</option>
          <option value="DISTRIBUIDOR_ENVIA" ${filters.logistics === 'DISTRIBUIDOR_ENVIA' ? 'selected' : ''}>Envio Feito pelo Distribuidor</option>
          <option value="TRANSPORTADORA_RETIRA" ${filters.logistics === 'TRANSPORTADORA_RETIRA' ? 'selected' : ''}>Retirada por Transportadora</option>
        </select>
        <select id="users-filter-status" class="select-mini" style="padding:8px 12px; font-size:13px;">
          <option value="TODOS" ${filters.status === 'TODOS' ? 'selected' : ''}>Todos os Status</option>
          <option value="ATIVO" ${filters.status === 'ATIVO' ? 'selected' : ''}>Apenas Ativos</option>
          <option value="INATIVO" ${filters.status === 'INATIVO' ? 'selected' : ''}>Apenas Inativos</option>
        </select>
      </div>
    </div>
  </div>

  <div class="table-card" style="margin-top:16px;">
    ${filtered.length === 0 ? `
      <div style="padding:40px; text-align:center; color:var(--gray-500); font-size:14px;">
        Nenhum usuário encontrado para os filtros selecionados.
      </div>
    ` : `
      <table>
        <thead>
          <tr>
            <th>Usuário</th>
            <th>Perfil & Cargo</th>
            <th>Tipo de Logística Reversa</th>
            <th>Assinatura Digital</th>
            <th>Status</th>
            <th class="th-action">Ações</th>
          </tr>
        </thead>
        <tbody>
          ${filtered.map(u => {
            const roleBadge = u.role === 'ANALISTA_QUALIDADE'
              ? '<span class="badge b-blue">Analista Qualidade</span>'
              : (u.role === 'ADMIN'
                ? '<span class="badge b-green">Administrador</span>'
                : (u.role === 'RECEBIMENTO_DOCAS'
                  ? '<span class="badge b-amber">Recebimento / Docas</span>'
                  : (u.role === 'TRANSPORTADORA' ? '<span class="badge b-amber">Transportadora</span>' : '<span class="badge b-gray">Distribuidor</span>')));

            const logisBadge = (u.reverse_logistics_type === 'TRANSPORTADORA_RETIRA')
              ? '<span class="badge b-amber">Retirada Transportadora</span>'
              : '<span class="badge b-green">Envio pelo Distribuidor</span>';

            const activeBadge = u.active !== false
              ? '<span class="badge b-green">Ativo</span>'
              : '<span class="badge b-red">Inativo</span>';

            const ini = u.name ? u.name.slice(0, 2).toUpperCase() : 'US';
            const isImgSig = u.signature && (u.signature.startsWith('data:image/') || u.signature.startsWith('http://') || u.signature.startsWith('https://') || u.signature.startsWith('/'));

            return `
            <tr>
              <td>
                <div style="display:flex; align-items:center; gap:10px;">
                  <div class="avatar" style="background:var(--blue-600); color:#fff; width:34px; height:34px; font-size:12px; font-weight:700; flex-shrink:0;">${ini}</div>
                  <div>
                    <div style="font-weight:600; color:var(--gray-900); font-size:13.5px;">${escapeHtml(u.name)}</div>
                    <div class="mono" style="font-size:12px; color:var(--gray-500);">${escapeHtml(u.email)}</div>
                  </div>
                </div>
              </td>
              <td>
                <div>${roleBadge}</div>
                <div style="font-size:12px; color:var(--gray-600); margin-top:4px;">${escapeHtml(u.title || 'Cargo não informado')}</div>
              </td>
              <td>
                ${logisBadge}
              </td>
              <td style="max-width:240px;">
                ${u.signature ? (isImgSig ? `
                  <div style="display:inline-block; background:#fafbfc; border:1px solid var(--gray-200); border-radius:4px; padding:3px 8px;" title="Assinatura Digital Registrada">
                    <img src="${u.signature}" alt="Assinatura Digital" style="max-height:28px; max-width:180px; object-fit:contain; display:block;" />
                  </div>
                ` : `
                  <div style="font-size:12px; color:var(--blue-900); font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${escapeHtml(u.signature)}">
                    ${escapeHtml(u.signature)}
                  </div>
                `) : `
                  <span style="font-size:12px; color:var(--gray-400); font-style:italic;">Sem assinatura registrada</span>
                `}
              </td>
              <td>
                ${activeBadge}
              </td>
              <td>
                <div style="display:flex; gap:6px; justify-content:flex-end;">
                  <button class="btn btn-secondary btn-sm" data-edit-user-id="${u.id}" title="Editar Dados e Assinatura">
                    ${getIcon('edit', 13)} Editar
                  </button>
                  <button class="btn btn-secondary btn-sm" data-toggle-user-id="${u.id}" title="${u.active !== false ? 'Desativar acesso' : 'Ativar acesso'}" style="color:${u.active !== false ? 'var(--red-600)' : 'var(--green-600)'};">
                    ${u.active !== false ? 'Desativar' : 'Ativar'}
                  </button>
                </div>
              </td>
            </tr>`;
          }).join('')}
        </tbody>
      </table>
    `}
  </div>`;
}

// =========================================================
// 22. DELEGAÇÃO DE EVENTOS & INTEGRAÇÕES DAS APIS
// =========================================================
function attachEvents() {
  // Navegação pelos links [data-go]
  document.querySelectorAll('[data-go]').forEach(el => {
    el.onclick = async (e) => {
      e.stopPropagation();
      const dest = el.dataset.go;
      const proto = el.dataset.protocol;
      await go(dest, proto ? { protocol: proto } : null);
    };
  });

  // Seletor de Módulos na Topbar
  // Filtro de Status na Tabela de Garantias
  const filterStatus = document.getElementById('filter-status');
  if (filterStatus) {
    filterStatus.onchange = (e) => {
      STATE.filters.status = e.target.value;
      render();
    };
  }

  // Queue Navigator Events
  const queueSel = document.getElementById('queue-selector');
  if (queueSel) {
    queueSel.onchange = (e) => {
      STATE.selectedWarrantyId = e.target.value;
      const opt = e.target.options[e.target.selectedIndex];
      if (opt && opt.dataset.protocol) STATE.currentProtocol = opt.dataset.protocol;
      render();
    };
  }
  const queueSearch = document.getElementById('queue-search-input');
  if (queueSearch && queueSel) {
    queueSearch.oninput = (e) => {
      const q = (e.target.value || '').toLowerCase().trim();
      Array.from(queueSel.options).forEach(opt => {
        const match = !q || (opt.dataset.search && opt.dataset.search.includes(q)) || opt.text.toLowerCase().includes(q);
        opt.style.display = match ? '' : 'none';
      });
    };
  }
  const btnQPrev = document.getElementById('btn-queue-prev');
  if (btnQPrev && !btnQPrev.disabled) {
    btnQPrev.onclick = () => {
      if (btnQPrev.dataset.id) {
        STATE.selectedWarrantyId = btnQPrev.dataset.id;
        if (btnQPrev.dataset.protocol) STATE.currentProtocol = btnQPrev.dataset.protocol;
        render();
      }
    };
  }
  const btnQNext = document.getElementById('btn-queue-next');
  if (btnQNext && !btnQNext.disabled) {
    btnQNext.onclick = () => {
      if (btnQNext.dataset.id) {
        STATE.selectedWarrantyId = btnQNext.dataset.id;
        if (btnQNext.dataset.protocol) STATE.currentProtocol = btnQNext.dataset.protocol;
        render();
      }
    };
  }

  // Observações Técnicas Internas
  const btnSaveNote = document.getElementById('btn-save-internal-note');
  if (btnSaveNote) {
    btnSaveNote.onclick = async () => {
      const noteInput = document.getElementById('internal-note-input');
      const note = noteInput ? noteInput.value.trim() : '';
      const warId = btnSaveNote.dataset.warrantyId;
      if (!note) {
        alert('Por favor, digite a observação técnica antes de salvar.');
        noteInput?.focus();
        return;
      }
      btnSaveNote.disabled = true;
      btnSaveNote.innerText = 'Salvando...';
      try {
        await api.post(`/api/qualidade/warranties/${warId}/notas-internas`, {
          note: note,
          stage: STATE.screen === 'visual-analysis' ? 'TRIAGEM_VISUAL' : (STATE.screen === 'receiving' ? 'DOCAS_RECEBIMENTO' : 'BANCADA_TECNICA')
        });
        showToast('Anotação Salva', 'Observação técnica interna registrada com sucesso!', 'success');
        await loadData();
        render();
      } catch (err) {
        alert('Erro ao salvar anotação interna: ' + err.message);
        btnSaveNote.disabled = false;
        btnSaveNote.innerText = 'Salvar Anotação Interna';
      }
    };
  }

  // Ordenação de Colunas via Cabeçalhos <th> [data-sort] com Seta Interativa
  document.querySelectorAll('th[data-sort]').forEach(th => {
    th.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      const col = th.dataset.sort;
      if (!col) return;
      if (STATE.tableSort && STATE.tableSort.column === col) {
        STATE.tableSort.direction = STATE.tableSort.direction === 'asc' ? 'desc' : 'asc';
      } else {
        STATE.tableSort = { column: col, direction: 'asc' };
      }
      render();
    };
  });

  // Notificações Dropdown
  const btnNotif = document.getElementById('btn-notif');
  if (btnNotif) {
    btnNotif.onclick = () => {
      STATE.notifOpen = !STATE.notifOpen;
      render();
    };
  }
  const notifClose = document.getElementById('notif-close');
  if (notifClose) {
    notifClose.onclick = () => {
      STATE.notifOpen = false;
      render();
    };
  }

  // Modais - Fechamento
  document.querySelectorAll('[id="modal-cancel"]').forEach(button => {
    button.onclick = () => { STATE.modal = null; render(); };
  });
  const overlay = document.getElementById('modal-overlay');
  if (overlay) {
    overlay.onclick = (e) => {
      if (e.target.id === 'modal-overlay') { STATE.modal = null; render(); }
    };
  }

  // Modal de Laudo Form PIG
  const btnLaudo = document.getElementById('btn-open-laudo-modal');
  if (btnLaudo) {
    btnLaudo.onclick = async () => {
      try {
        const warranty = getSelectedWarranty();
        if (!warranty) throw new Error('Selecione uma garantia para visualizar o laudo.');
        await createDocumentSession(warranty.id);
        STATE.modal = 'laudo-view';
        render();
      } catch (err) {
        alert(err.message || 'Falha ao abrir o documento.');
      }
    };
  }

  // Excluir Solicitação de Garantia
  const btnDeleteWarranty = document.getElementById('btn-delete-warranty');
  if (btnDeleteWarranty) {
    btnDeleteWarranty.onclick = async () => {
      const w = getSelectedWarranty();
      if (!w) return;
      if (!confirm(`Deseja realmente excluir permanentemente a solicitação ${w.protocol}? Esta ação é irreversível.`)) return;
      try {
        await api.delete(`/api/qualidade/warranties/${w.protocol}`);
        alert(`Processo ${w.protocol} excluído com sucesso do sistema.`);
        await loadData();
        go('warranties-list');
      } catch (err) {
        alert('Erro ao excluir processo: ' + err.message);
      }
    };
  }

  // Modal de Ocorrência
  const btnOcc = document.getElementById('btn-occurrence');
  const btnOcc2 = document.getElementById('btn-occurrence-2');
  if (btnOcc || btnOcc2) {
    const handler = () => { STATE.modal = 'occurrence'; render(); };
    if (btnOcc) btnOcc.onclick = handler;
    if (btnOcc2) btnOcc2.onclick = handler;
  }
  const modalSendOcc = document.getElementById('modal-send-occ');
  if (modalSendOcc) {
    modalSendOcc.onclick = async () => {
      const w = getSelectedWarranty();
      const type = document.getElementById('occ-type')?.value;
      const notes = document.getElementById('occ-notes')?.value;
      if (w) {
        try {
          await api.post(`/api/transportadora/shipments/${w.id}/registrar-ocorrencia`, {
            occurrence_type: type,
            notes: notes,
            rescheduled_date: '2026-11-20'
          });
        } catch (e) {
          console.warn('Registro de ocorrência offline:', e.message);
        }
      }
      STATE.modal = null;
      alert('Ocorrência registrada com sucesso no sistema da transportadora.');
      await loadData();
      render();
    };
  }

  // Modal de Correção da NF
  const btnNfCorr = document.getElementById('btn-nf-correction');
  if (btnNfCorr) {
    btnNfCorr.onclick = () => { STATE.modal = 'nf-correction'; render(); };
  }
  const modalSendNfCorr = document.getElementById('modal-send-nf-corr');
  if (modalSendNfCorr) {
    modalSendNfCorr.onclick = async () => {
      const w = getSelectedWarranty();
      const notes = document.getElementById('nf-correction-notes')?.value || document.getElementById('nf-corr-notes')?.value || 'Divergência fiscal identificada conforme Boletim BCA0924';
      if (w) {
        try {
          await api.post(`/api/qualidade/warranties/${w.id}/validar-fiscal`, {
            decision: 'REPROVAR',
            approved: false,
            notes: notes
          });
        } catch (e) {
          console.warn('Reprovação fiscal local:', e.message);
        }
      }
      STATE.modal = null;
      alert('Solicitação de correção fiscal enviada ao distribuidor. Status atualizado para NF Reprovada.');
      await loadData();
      render();
    };
  }

  // Interatividade da Linha de Produto e Códigos de Defeito no Wizard (ALT-02: Thermal N/A no S/N)
  const wizLine = document.getElementById('wiz-line');
  if (wizLine) {
    wizLine.onchange = async (e) => {
      saveWizardCurrentInputs();
      STATE.wizardData.product_line = e.target.value;
      STATE.wizardData.product_type = e.target.value === 'THERMAL' ? 'EMBREAGEM_VISCOSA' : 'TURBO_NOVO';
      const typeEl = document.getElementById('wiz-product-type');
      if (typeEl) typeEl.innerHTML = productTypeOptions(e.target.value, STATE.wizardData.product_type);
      const snEl = document.getElementById('wiz-sn');
      const snBadgeEl = document.getElementById('wiz-sn-thermal-badge');
      if (e.target.value === 'THERMAL') {
        STATE.wizardData.serial_number = 'N/A';
        if (snEl) {
          snEl.value = 'N/A';
          snEl.readOnly = true;
          snEl.disabled = true;
          snEl.style.background = 'var(--gray-100)';
          snEl.style.color = 'var(--gray-600)';
          snEl.style.cursor = 'not-allowed';
        }
        if (snBadgeEl) snBadgeEl.style.display = 'inline-flex';
      } else {
        if (STATE.wizardData.serial_number === 'N/A') STATE.wizardData.serial_number = '';
        if (snEl) {
          if (snEl.value === 'N/A') snEl.value = '';
          snEl.readOnly = false;
          snEl.disabled = false;
          snEl.style.background = '';
          snEl.style.color = '';
          snEl.style.cursor = '';
        }
        if (snBadgeEl) snBadgeEl.style.display = 'none';
      }
      try {
        const dc = await api.get(`/api/fornecedor/defect-codes?product_line=${encodeURIComponent(STATE.wizardData.product_line)}`);
        if (dc && Array.isArray(dc.codes) && dc.codes.length > 0) {
          STATE.defectCodes = dc.codes;
          STATE.wizardData.claimed_defect_code = '';
          STATE.wizardData.claimed_defect_description = '';
        }
      } catch (err) {
        console.warn('Erro ao atualizar defeitos da linha:', err);
      }
    };
  }
  const kmInputs = [document.getElementById('wiz-initial-km'), document.getElementById('wiz-final-km')];
  kmInputs.forEach(input => { if (input) input.oninput = () => {
    const start = kmInputs[0]?.value;
    const end = kmInputs[1]?.value;
    const total = document.getElementById('wiz-total-km');
    if (total) total.value = start !== '' && end !== '' && Number(end) >= Number(start) ? String(Number(end) - Number(start)) : '';
  }; });
  const wizDefect = document.getElementById('wiz-defect');
  if (wizDefect) {
    wizDefect.onchange = (e) => {
      STATE.wizardData.claimed_defect_code = e.target.value;
      const otherRow = document.getElementById('row-other-defect');
      if (otherRow) {
        otherRow.style.display = (e.target.value === 'OUTRO') ? 'block' : 'none';
      }
      if (e.target.value === 'OUTRO') {
        STATE.wizardData.claimed_defect_description = document.getElementById('wiz-other-defect')?.value || 'Outro defeito não codificado';
      } else {
        const found = (STATE.defectCodes || []).find(c => c.code === e.target.value);
        if (found) STATE.wizardData.claimed_defect_description = found.description;
      }
    };
  }
  const wizOtherDefect = document.getElementById('wiz-other-defect');
  if (wizOtherDefect) {
    wizOtherDefect.oninput = (e) => {
      STATE.wizardData.other_defect = e.target.value;
      if (STATE.wizardData.claimed_defect_code === 'OUTRO') {
        STATE.wizardData.claimed_defect_description = e.target.value || 'Outro defeito não codificado';
      }
    };
  }

  // Wizard de Nova Garantia
  const wizBack = document.getElementById('wiz-back');
  if (wizBack) {
    wizBack.onclick = () => {
      saveWizardCurrentInputs();
      STATE.wizardStep = Math.max(1, STATE.wizardStep - 1);
      render();
    };
  }
  const wizNext = document.getElementById('wiz-next');
  if (wizNext) {
    wizNext.onclick = async () => {
      saveWizardCurrentInputs();
      if (STATE.wizardStep === 1) {
        if (!STATE.user?.supplier?.cnpj) { alert('Seu usuário não está vinculado a uma filial. Solicite o cadastro ao administrador.'); return; }
        const contact = document.getElementById('wiz-contact')?.value?.trim();
        if (!contact || contact.length < 3) {
          alert('Por favor, informe o Nome do Responsável ou Mecânico.');
          document.getElementById('wiz-contact')?.focus();
          return;
        }
        if (!document.getElementById('wiz-workshop')?.value?.trim()) { alert('Informe a oficina mecânica.'); document.getElementById('wiz-workshop')?.focus(); return; }
      } else if (STATE.wizardStep === 2) {
        const isThermalLine = (document.getElementById('wiz-line')?.value || STATE.wizardData.product_line) === 'THERMAL';
        const pn = document.getElementById('wiz-pn')?.value?.trim();
        const sn = isThermalLine ? 'N/A' : document.getElementById('wiz-sn')?.value?.trim();
        const desc = document.getElementById('wiz-desc')?.value?.trim();
        const nf = document.getElementById('wiz-nf')?.value?.trim();
        if (!pn) {
          alert('Por favor, informe o Código Part Number BorgWarner (P/N).');
          document.getElementById('wiz-pn')?.focus();
          return;
        }
        if (!isThermalLine && !sn) {
          alert('Por favor, informe o Número de Série (S/N) gravado na plaqueta.');
          document.getElementById('wiz-sn')?.focus();
          return;
        }
        if (isThermalLine) {
          STATE.wizardData.serial_number = 'N/A';
        }
        if (!desc) {
          alert('Por favor, informe a Descrição do Componente.');
          document.getElementById('wiz-desc')?.focus();
          return;
        }
        if (!nf) {
          alert('Por favor, informe o Número da NF de Compra.');
          document.getElementById('wiz-nf')?.focus();
          return;
        }
        const requiredFields = [
          ['wiz-date','Informe a data da NF de compra.'], ['wiz-sales-nf','Informe o número da NF de venda.'],
          ['wiz-sales-date','Informe a data da NF de venda.'], ['wiz-installation-date','Informe a data de instalação.'],
          ['wiz-removal-date','Informe a data de remoção.'], ['wiz-initial-km','Informe a quilometragem na instalação.'],
          ['wiz-final-km','Informe a quilometragem na remoção.'], ['wiz-vehicle-brand','Informe a marca do veículo.'],
          ['wiz-vehicle-model','Informe o modelo do veículo.'], ['wiz-vehicle-engine','Informe a motorização.'],
          ['wiz-vehicle-year','Informe o ano do veículo.'], ['wiz-vehicle-app','Selecione a aplicação do veículo.']
        ];
        for (const [id, message] of requiredFields) {
          const field = document.getElementById(id);
          if (!field?.value?.trim()) { alert(message); field?.focus(); return; }
        }
        const startKm = Number(document.getElementById('wiz-initial-km').value);
        const endKm = Number(document.getElementById('wiz-final-km').value);
        if (!Number.isFinite(startKm) || !Number.isFinite(endKm) || startKm < 0 || endKm < startKm) { alert('A quilometragem na remoção deve ser igual ou maior que na instalação.'); return; }
        const purchase = document.getElementById('wiz-date').value;
        const sale = document.getElementById('wiz-sales-date').value;
        const installation = document.getElementById('wiz-installation-date').value;
        const removal = document.getElementById('wiz-removal-date').value;
        if (purchase > sale || sale > installation || installation > removal) { alert('Confira a ordem das datas: compra, venda, instalação e remoção.'); return; }
      } else if (STATE.wizardStep === 3) {
        if (!document.getElementById('wiz-defect')?.value) { alert('Selecione o código do defeito reclamado.'); return; }
        if (document.getElementById('wiz-defect')?.value === 'OUTRO' && !document.getElementById('wiz-other-defect')?.value?.trim()) { alert('Especifique o defeito reclamado.'); return; }
        const notes = document.getElementById('wiz-notes')?.value?.trim();
        if (!notes || notes.length < 5) {
          alert('Por favor, descreva detalhadamente os sintomas observados no componente.');
          document.getElementById('wiz-notes')?.focus();
          return;
        }
      }

      if (STATE.wizardStep < 4) {
        STATE.wizardStep++;
        render();
      } else {
        // ALT-03: Validar Termo de Ciência de Desmontagem
        const ackEl = document.getElementById('wiz-disassembly-ack');
        if (ackEl && !ackEl.checked) {
          alert('Por favor, confirme o Termo de Ciência de Desmontagem Pericial do Componente antes de registrar a garantia.');
          ackEl.focus();
          return;
        }
        const signerInput = document.getElementById('wiz-disassembly-signer');
        if (!signerInput?.value.trim()) {
          alert('Informe o nome completo do responsável pela ciência de desmontagem.');
          signerInput?.focus();
          return;
        }
        // ALT-04: Bloqueio contra duplo clique
        if (STATE.isSubmittingWarranty) return;
        STATE.isSubmittingWarranty = true;
        wizNext.disabled = true;
        wizNext.innerText = 'Registrando...';

        syncWizardWithUserProfile(false);
        // Envio oficial via POST /api/fornecedor/warranties
        try {
          const totKm = Number(STATE.wizardData.total_km);
          const isThermal = (STATE.wizardData.product_line || 'TURBOS') === 'THERMAL';
          const signerName = signerInput.value.trim();
          STATE.wizardSubmissionKey ||= window.crypto.randomUUID();
          const payload = {
            idempotency_key: STATE.wizardSubmissionKey,
            product_line: STATE.wizardData.product_line || 'TURBOS',
            product_type: STATE.wizardData.product_type || (isThermal ? 'EMBREAGEM_VISCOSA' : 'TURBO_NOVO'),
            part_number: STATE.wizardData.part_number || '',
            serial_number: isThermal ? 'N/A' : (STATE.wizardData.serial_number || ''),
            applicant_name: STATE.wizardData.contact.trim(),
            disassembly_acknowledged: true,
            disassembly_acknowledged_by: signerName,
            customer_name: STATE.wizardData.client,
            customer_cnpj: STATE.wizardData.cnpj,
            workshop_name: STATE.wizardData.workshop_name.trim(),
            sales_invoice_number: STATE.wizardData.sales_invoice_number.trim(),
            sales_invoice_date: STATE.wizardData.sales_invoice_date,
            purchase_invoice_number: STATE.wizardData.purchase_invoice_number.trim(),
            purchase_invoice_date: STATE.wizardData.purchase_date,
            installation_date: STATE.wizardData.installation_date,
            initial_km: Number(STATE.wizardData.initial_km),
            removal_date: STATE.wizardData.removal_date,
            final_km: Number(STATE.wizardData.final_km),
            total_km: totKm,
            vehicle_brand: (STATE.wizardData.vehicle_brand || '').trim(),
            vehicle_model: (STATE.wizardData.vehicle_model || '').trim(),
            vehicle_application: (STATE.wizardData.vehicle_application || '').trim(),
            vehicle_engine: (STATE.wizardData.vehicle_engine || '').trim(),
            vehicle_year: Number(STATE.wizardData.vehicle_year) || null,
            claimed_defect_code: STATE.wizardData.claimed_defect_code,
            claimed_defect_description: STATE.wizardData.claimed_defect_description,
            claimed_notes: STATE.wizardData.claimed_notes || '',
            photos: STATE.wizardData.photos || [],
            video_url: STATE.wizardData.video_url || null,
            video_thumbnail_url: STATE.wizardData.video_thumbnail_url || null
          };
          const res = await api.post('/api/fornecedor/warranties', payload);
          STATE.currentProtocol = res.protocol || res.warranty?.protocol;
          if (!STATE.currentProtocol) throw new Error('O servidor não retornou o protocolo. Consulte Minhas Garantias antes de tentar novamente.');
          STATE.wizardSubmissionKey = null;
          STATE.wizardStep = 5;
          await loadData();
          render();
        } catch (e) {
          alert('Erro ao registrar garantia: ' + e.message);
        } finally {
          STATE.isSubmittingWarranty = false;
          if (wizNext) wizNext.disabled = false;
        }
      }
    };
  }

  // Tags Radios de Análise Visual
  document.querySelectorAll('[data-va-condicao]').forEach(el => {
    el.onclick = () => {
      STATE.va.condicaoCustom = document.getElementById('va-condicao-custom')?.value || '';
      STATE.va.tipoCustom = document.getElementById('va-tipo-custom')?.value || '';
      STATE.va.condicao = el.dataset.vaCondicao;
      render();
    };
  });
  document.querySelectorAll('[data-va-tipo]').forEach(el => {
    el.onclick = () => {
      STATE.va.condicaoCustom = document.getElementById('va-condicao-custom')?.value || '';
      STATE.va.tipoCustom = document.getElementById('va-tipo-custom')?.value || '';
      STATE.va.tipo = el.dataset.vaTipo;
      render();
    };
  });

  // Ações de Triagem Visual (ALT-05: envia complemento aberto de condição e tipo de problema)
  const btnTriagemOk = document.getElementById('btn-triagem-ok');
  if (btnTriagemOk) {
    btnTriagemOk.onclick = async () => {
      const activeProtocol = btnTriagemOk.dataset.protocol || STATE.currentProtocol;
      const w = STATE.warranties.find(item => item.protocol === activeProtocol || item.id === activeProtocol) || getSelectedWarranty();

      if (w) {
        const finalProtocol = w.protocol || activeProtocol;
        STATE.currentProtocol = finalProtocol;

        try {
          btnTriagemOk.disabled = true;
          btnTriagemOk.innerText = 'Processando...';

          const condText = [STATE.va.condicao, document.getElementById('va-condicao-custom')?.value?.trim()].filter(Boolean).join(' - ') || null;
          const probText = [STATE.va.tipo, document.getElementById('va-tipo-custom')?.value?.trim()].filter(Boolean).join(' - ') || null;

          await api.post(`/api/qualidade/warranties/${w.id}/triagem`, {
            decision: 'APROVAR',
            triagem_piece_condition: condText,
            triagem_problem_type: probText,
            technical_notes: document.getElementById('va-obs')?.value?.trim() || ''
          });
          alert(`Triagem do protocolo ${finalProtocol} aprovada com sucesso! Solicitação de Prévia e NF de remessa encaminhada ao distribuidor.`);
        } catch (e) {
          alert('Erro ao aprovar triagem: ' + e.message);
        }

        await loadData();
        STATE.currentProtocol = finalProtocol;
        render();
      } else {
        await loadData();
        render();
      }
    };
  }

  const btnTriagemBad = document.getElementById('btn-triagem-bad');
  if (btnTriagemBad) {
    btnTriagemBad.onclick = async () => {
      const activeProtocol = btnTriagemBad.dataset.protocol || STATE.currentProtocol;
      const w = STATE.warranties.find(item => item.protocol === activeProtocol || item.id === activeProtocol) || getSelectedWarranty();
      if (!w) return;

      const finalProtocol = w.protocol || activeProtocol;
      STATE.currentProtocol = finalProtocol;

      const reason = document.getElementById('va-obs')?.value || 'Garantia improcedente na triagem preliminar';
      if (!confirm(`Deseja realmente classificar a garantia ${finalProtocol} como Improcedente e emitir o Laudo Técnico de Recusa?`)) return;
      try {
        btnTriagemBad.disabled = true;
        btnTriagemBad.innerText = 'Processando...';

        const condText = [STATE.va.condicao, document.getElementById('va-condicao-custom')?.value?.trim()].filter(Boolean).join(' - ') || null;
        const probText = [STATE.va.tipo, document.getElementById('va-tipo-custom')?.value?.trim()].filter(Boolean).join(' - ') || null;

        await api.post(`/api/qualidade/warranties/${w.id}/triagem`, {
          decision: 'REPROVAR',
          reason: reason,
          triagem_piece_condition: condText,
          triagem_problem_type: probText
        });
        alert(`Garantia ${finalProtocol} concluída como Improcedente. Laudo técnico pericial de recusa emitido.`);
      } catch (e) {
        alert('Erro ao reprovar garantia: ' + e.message);
      }
      await loadData();
      STATE.currentProtocol = finalProtocol;
      render();
    };
  }

  // ALT-06: Upload e Envio da Prévia da Nota Fiscal pelo Distribuidor (1ª Etapa Fiscal)
  const previaFileInput = document.getElementById('previa-file-input');
  if (previaFileInput) {
    previaFileInput.onchange = async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const statusSpan = document.getElementById('previa-file-status');
      if (statusSpan) statusSpan.innerText = 'Enviando arquivo da prévia...';
      try {
        const upRes = await uploadFileUnified(file);
        if (upRes && upRes.url) {
          STATE.uploadedPreviaUrl = upRes.url;
          if (statusSpan) statusSpan.innerHTML = `Arquivo carregado: <a href="${escapeHtml(upRes.url)}" target="_blank" style="color:var(--blue-600); font-weight:600;">${escapeHtml(file.name)}</a>`;
        }
      } catch (err) {
        if (statusSpan) statusSpan.innerText = 'Falha no upload da prévia.';
        alert('Erro ao anexar arquivo da prévia: ' + err.message);
      }
    };
  }

  const btnSubmitPreviaNf = document.getElementById('btn-submit-previa-nf');
  if (btnSubmitPreviaNf) {
    btnSubmitPreviaNf.onclick = async () => {
      const proto = btnSubmitPreviaNf.dataset.protocol;
      const w = (proto ? STATE.warranties.find(x => x.protocol === proto || x.id === proto) : null) || getSelectedWarranty();
      if (!w) return;
      const amounts = ['previa-total-val','previa-taxes-val','previa-ipi-val','previa-icms-val'].map(id => document.getElementById(id)?.value?.trim() ?? '');
      if (amounts.some(value => value === '')) { alert('Preencha todos os valores da prévia, inclusive zero quando não houver imposto.'); return; }
      const [totalVal, taxesVal, ipiVal, icmsVal] = amounts.map(Number);
      if (!(STATE.uploadedPreviaUrl || w.invoice_preview_url) || !(totalVal > 0) ||
          [taxesVal, ipiVal, icmsVal].some(value => !Number.isFinite(value) || value < 0)) {
        alert('Anexe a prévia e informe os valores fiscais válidos.');
        return;
      }
      try {
        btnSubmitPreviaNf.disabled = true;
        btnSubmitPreviaNf.innerText = 'Enviando Prévia...';
        await api.post(`/api/fornecedor/warranties/${w.id}/upload-previa-nf`, {
          invoice_preview_url: STATE.uploadedPreviaUrl || w.invoice_preview_url || null,
          invoice_preview_total_value: totalVal,
          invoice_preview_total_taxes: taxesVal,
          invoice_preview_ipi_value: ipiVal,
          invoice_preview_icms_value: icmsVal
        });
        STATE.uploadedPreviaUrl = null;
        alert('Prévia da Nota Fiscal enviada com sucesso para validação de impostos no SAP pela BorgWarner!');
      } catch (err) {
        alert('Erro ao enviar Prévia da NF: ' + err.message);
      } finally {
        btnSubmitPreviaNf.disabled = false;
      }
      await loadData();
      render();
    };
  }

  // ALT-06 & ALT-07: Aprovação/Reprovação da Prévia e Salvamento de Códigos SAP de Entrada na Qualidade
  const btnApprovePreviaNf = document.getElementById('btn-approve-previa-nf');
  if (btnApprovePreviaNf) {
    btnApprovePreviaNf.onclick = async () => {
      const w = getSelectedWarranty();
      if (!w) return;
      try {
        await api.post(`/api/qualidade/warranties/${w.id}/validar-previa-nf`, {
          decision: 'APROVAR',
          approved: true,
          sap_inbound_order_number: document.getElementById('sap-in-order')?.value?.trim() || w.sap_inbound_order_number || null,
          sap_inbound_delivery_number: document.getElementById('sap-in-delivery')?.value?.trim() || w.sap_inbound_delivery_number || null,
          sap_inbound_billing_doc: document.getElementById('sap-in-billing')?.value?.trim() || w.sap_inbound_billing_doc || null
        });
        alert('Prévia da Nota Fiscal aprovada no SAP! O distribuidor foi liberado para emitir a NF Oficial no SEFAZ.');
        await loadData();
        render();
      } catch (err) {
        alert('Erro ao aprovar prévia: ' + err.message);
      }
    };
  }

  const btnRejectPreviaNf = document.getElementById('btn-reject-previa-nf');
  if (btnRejectPreviaNf) {
    btnRejectPreviaNf.onclick = async () => {
      const w = getSelectedWarranty();
      if (!w) return;
      const notes = prompt('Informe o ajuste necessário nos impostos da Prévia (IPI / ICMS / Valor Total):', 'Favor ajustar destaque de impostos conforme simulação SAP (sem ICMS-ST).');
      if (notes === null) return;
      try {
        await api.post(`/api/qualidade/warranties/${w.id}/validar-previa-nf`, {
          decision: 'REPROVAR',
          approved: false,
          notes: notes
        });
        alert('Prévia da Nota Fiscal reprovada. Solicitação de ajuste enviada ao distribuidor.');
        await loadData();
        render();
      } catch (err) {
        alert('Erro ao reprovar prévia: ' + err.message);
      }
    };
  }

  const btnSaveSapInbound = document.getElementById('btn-save-sap-inbound');
  if (btnSaveSapInbound) {
    btnSaveSapInbound.onclick = async () => {
      const w = getSelectedWarranty();
      if (!w) return;
      try {
        await api.post(`/api/qualidade/warranties/${w.id}/codigos-sap-entrada`, {
          sap_inbound_order_number: document.getElementById('sap-in-order')?.value?.trim() || null,
          sap_inbound_delivery_number: document.getElementById('sap-in-delivery')?.value?.trim() || null,
          sap_inbound_billing_doc: document.getElementById('sap-in-billing')?.value?.trim() || null
        });
        showToast('Códigos SAP Salvos', 'Pedido de Entrada, Delivery e Doc. de Faturamento registrados no processo.', 'success');
        await loadData();
        render();
      } catch (err) {
        alert('Erro ao salvar códigos SAP de entrada: ' + err.message);
      }
    };
  }

  // Vínculo de NF pelo Fornecedor
  const nfPdfInput = document.getElementById('nf-pdf-input');
  if (nfPdfInput) {
    nfPdfInput.onchange = async event => {
      const file = event.target.files?.[0];
      if (!file) return;
      if (!/\.pdf$/i.test(file.name)) { alert('Selecione um arquivo PDF/DANFE.'); return; }
      try {
        const result = await uploadFileUnified(file);
        if (!result?.url) throw new Error('O servidor não confirmou o arquivo.');
        STATE.uploadedNfPdfUrl = result.url;
        document.getElementById('nf-pdf-status').textContent = `PDF/DANFE anexado: ${file.name}`;
      } catch (error) { alert('Falha ao anexar PDF/DANFE: ' + error.message); }
    };
  }
  const btnSubmitNf = document.getElementById('btn-submit-nf');
  if (btnSubmitNf) {
    btnSubmitNf.onclick = async () => {
      const proto = btnSubmitNf.dataset.protocol;
      const w = (proto ? STATE.warranties.find(x => x.protocol === proto || x.id === proto) : null) || getSelectedWarranty();
      const num = (document.getElementById('nf-input-num')?.value || '').trim();
      const invoiceDate = document.getElementById('nf-input-date')?.value || '';
      const cfop = (document.getElementById('nf-input-cfop')?.value || '').trim();
      const val = parseFloat(document.getElementById('nf-input-val')?.value);
      const key = (document.getElementById('nf-input-key')?.value || '').trim();
      const compPref = document.getElementById('nf-compensation-pref')?.value || 'TROCA';
      if (!num) {
        alert('Por favor, preencha o Número da NF de Remessa.');
        document.getElementById('nf-input-num')?.focus();
        return;
      }
      if (!invoiceDate) { alert('Informe a data de emissão da NF oficial.'); document.getElementById('nf-input-date')?.focus(); return; }
      const expectedCfop = STATE.user?.supplier?.state === 'SP' ? '5949' : '6949';
      if (cfop !== expectedCfop) { alert(`O CFOP da filial deve ser ${expectedCfop}.`); document.getElementById('nf-input-cfop')?.focus(); return; }
      if (w?.fiscal_flow_version === 2 && (w.invoice_preview_status !== 'APROVADA' || !/^\d{44}$/.test(key) ||
          !(val > 0) || !(STATE.uploadedNfPdfUrl || w.warranty_invoice_url) ||
          !(STATE.uploadedNfXmlUrl || w.warranty_invoice_xml_url))) {
        alert('Aguarde a prévia aprovada e informe número, valor, chave de 44 dígitos, XML e PDF/DANFE da NF.');
        return;
      }
      if (w) {
        btnSubmitNf.disabled = true;
        btnSubmitNf.innerText = 'Vinculando NF...';
        try {
          await api.post(`/api/fornecedor/warranties/${w.id}/upload-nf`, {
            warranty_invoice_number: num,
            warranty_invoice_date: invoiceDate,
            warranty_invoice_cfop: cfop,
            warranty_invoice_recipient_cnpj: '61.881.058/0001-86',
            warranty_invoice_items_count: 1,
            warranty_invoice_unit_price: val,
            warranty_invoice_key: key,
            warranty_invoice_url: STATE.uploadedNfPdfUrl || w.warranty_invoice_url || null,
            warranty_invoice_xml_url: STATE.uploadedNfXmlUrl || w.warranty_invoice_xml_url || null,
            compensation_preference: compPref,
            status: 'NF_PENDENTE'
          });
          STATE.editingNf = null;
          STATE.uploadedNfPdfUrl = null;
          STATE.uploadedNfXmlUrl = null;
          alert('NF de remessa vinculada e enviada com sucesso! Processo aguardando validação fiscal da Qualidade.');
        } catch (e) {
          alert('Erro na vinculação da NF: ' + e.message);
        } finally {
          btnSubmitNf.disabled = false;
        }
      }
      await loadData();
      render();
    };
  }

  const btnEditNf = document.getElementById('btn-edit-nf');
  if (btnEditNf) {
    btnEditNf.onclick = () => {
      const w = getSelectedWarranty();
      STATE.editingNf = w ? w.protocol : null;
      render();
    };
  }
  const btnCancelEditNf = document.getElementById('btn-cancel-edit-nf');
  if (btnCancelEditNf) {
    btnCancelEditNf.onclick = () => {
      STATE.editingNf = null;
      render();
    };
  }
  const btnNfCorrInline = document.getElementById('btn-nf-correction-inline');
  if (btnNfCorrInline) {
    btnNfCorrInline.onclick = () => {
      STATE.modal = 'nf-correction';
      render();
    };
  }
  const btnApproveNfInline = document.getElementById('btn-approve-nf-inline');
  if (btnApproveNfInline) {
    btnApproveNfInline.onclick = async () => {
      const w = getSelectedWarranty();
      if (w) {
        try {
          await api.post(`/api/qualidade/warranties/${w.id}/validar-fiscal`, {
            decision: 'APROVAR',
            approved: true,
            notes: 'Validação fiscal aprovada conforme Boletim BCA0924'
          });
          alert('Nota Fiscal validada e aprovada com sucesso! Remessa liberada para agendamento de coleta pela transportadora.');
        } catch (e) {
          alert('Erro ao validar NF: ' + e.message);
        }
      }
      await loadData();
      render();
    };
  }

  // Aprovação Fiscal de NF (com Códigos SAP de Entrada ALT-07)
  const btnApproveNf = document.getElementById('btn-approve-nf');
  if (btnApproveNf) {
    btnApproveNf.onclick = async () => {
      const w = getSelectedWarranty();
      if (w) {
        try {
          await api.post(`/api/qualidade/warranties/${w.id}/validar-fiscal`, {
            decision: 'APROVAR',
            approved: true,
            notes: 'Validação fiscal aprovada conforme Boletim BCA0924',
            sap_inbound_order_number: document.getElementById('sap-in-order')?.value?.trim() || w.sap_inbound_order_number || null,
            sap_inbound_delivery_number: document.getElementById('sap-in-delivery')?.value?.trim() || w.sap_inbound_delivery_number || null,
            sap_inbound_billing_doc: document.getElementById('sap-in-billing')?.value?.trim() || w.sap_inbound_billing_doc || null
          });
          alert('Nota Fiscal validada e aprovada com sucesso! Remessa liberada para agendamento de coleta pela transportadora.');
        } catch (e) {
          alert('Erro ao validar NF: ' + e.message);
        }
      }
      await loadData();
      render();
    };
  }

  // Envio Direto de Peça pelo Distribuidor
  const btnEnviarPeca = document.getElementById('btn-enviar-peca');
  if (btnEnviarPeca) {
    btnEnviarPeca.onclick = async () => {
      const w = getSelectedWarranty();
      const sendDate = document.getElementById('col-sched-date')?.value;
      const tracking = document.getElementById('col-tracking')?.value.trim();
      const carrier = document.getElementById('col-cte')?.value.trim();
      if (!sendDate || !tracking || !carrier) {
        alert('Informe a data de envio, o rastreamento e a transportadora ou modo de envio reais.');
        return;
      }
      if (w) {
        try {
          btnEnviarPeca.disabled = true;
          btnEnviarPeca.innerText = 'Despachando...';
          await api.post(`/api/fornecedor/warranties/${w.id}/enviar-peca`, {
            shipping_date: sendDate,
            tracking_code: tracking,
            carrier_name: carrier
          });
          alert('Peça enviada com sucesso! O status da garantia foi atualizado para Em Trânsito.');
        } catch (e) {
          alert('Erro ao enviar peça: ' + e.message);
        } finally {
          btnEnviarPeca.disabled = false;
        }
      }
      await loadData();
      render();
    };
  }

  // Agendamento de Coleta (Transportadora Homologada)
  const btnAgendar = document.getElementById('btn-coleta-agendar');
  if (btnAgendar) {
    btnAgendar.onclick = async () => {
      const w = getSelectedWarranty();
      const schedDate = document.getElementById('col-sched-date')?.value || new Date().toISOString().slice(0, 10);
      if (w) {
        try {
          await api.post(`/api/transportadora/shipments/${w.id}/agendar`, {
            scheduled_date: schedDate,
            time_window: 'COMERCIAL (08h-18h)'
          });
          alert(`Coleta agendada com sucesso para ${schedDate}!`);
        } catch (e) {
          alert('Erro ao agendar coleta: ' + e.message);
        }
      }
      await loadData();
      render();
    };
  }

  // Confirmação de Coleta
  const btnColetar = document.getElementById('btn-coleta-coletar');
  if (btnColetar) {
    btnColetar.onclick = async () => {
      const w = getSelectedWarranty();
      const tracking = document.getElementById('col-tracking')?.value || `LOGEX-${w?.protocol || 'SP'}`;
      const cte = document.getElementById('col-cte')?.value || '98412';
      if (w) {
        try {
          await api.post(`/api/transportadora/shipments/${w.id}/confirmar-coleta`, {
            tracking_code: tracking,
            cte_number: cte,
            driver_name: 'Motorista Credenciado LogEx'
          });
          alert('Coleta confirmada com sucesso! Carga agora em trânsito com destino às docas de Itatiba/SP.');
        } catch (e) {
          alert('Erro ao confirmar coleta: ' + e.message);
        }
      }
      await loadData();
      render();
    };
  }

  // Confirmação de Entrega nas Docas pela Transportadora
  const btnEntregar = document.getElementById('btn-coleta-entregar');
  if (btnEntregar) {
    btnEntregar.onclick = async () => {
      const w = getSelectedWarranty();
      if (w) {
        try {
          await api.post(`/api/transportadora/shipments/${w.id}/confirmar-entrega`, {
            delivered_to: 'Portaria Docas BorgWarner Itatiba/SP',
            delivery_notes: 'Entrega física concluída nas docas de Itatiba.'
          });
          alert('Entrega nas docas de Itatiba confirmada pela transportadora! Aguardando conferência física da Qualidade.');
        } catch (e) {
          alert('Erro ao confirmar entrega: ' + e.message);
        }
      }
      await loadData();
      render();
    };
  }

  // Confirmação de Recebimento nas Docas de Itatiba (Dispara SLA 30d + Códigos SAP de Entrada ALT-08)
  const btnConfirmRec = document.getElementById('btn-confirm-receiving');
  if (btnConfirmRec) {
    btnConfirmRec.onclick = async () => {
      const w = getSelectedWarranty();
      if (!w) return;
      const receiptDate = document.getElementById('rec-date')?.value;
      const packageCondition = document.getElementById('rec-pack')?.value;
      const pieceCondition = document.getElementById('rec-cond')?.value;
      const quantity = Number(document.getElementById('rec-qty')?.value);
      const order = document.getElementById('rec-sap-order')?.value?.trim() || w.sap_inbound_order_number || '';
      const delivery = document.getElementById('rec-sap-delivery')?.value?.trim() || '';
      const billing = document.getElementById('rec-sap-billing')?.value?.trim() || '';
      if (!receiptDate || !packageCondition || !pieceCondition || quantity !== 1 || !order || !delivery || !billing) {
        alert('Informe data/hora, condições observadas, 1 peça e os três códigos SAP de entrada.'); return;
      }
      btnConfirmRec.disabled = true;
      try {
        await api.post(`/api/qualidade/warranties/${w.id}/recebimento-fisico`, {
          physical_receipt_date: new Date(receiptDate).toISOString(),
          package_condition: packageCondition,
          piece_condition: pieceCondition,
          received_quantity: quantity,
          sap_inbound_order_number: order,
          sap_inbound_delivery_number: delivery,
          sap_inbound_billing_doc: billing
        });
        alert('Recebimento físico confirmado. SLA de 30 dias iniciado.');
        await loadData();
        if (STATE.activeModule === 'docas') STATE.screen = 'docas-queue';
        render();
      } catch (e) { alert('Erro ao confirmar recebimento: ' + e.message); btnConfirmRec.disabled = false; }
    };
  }

  // Atualização Dinâmica do Parecer Técnico ao alterar Diagnóstico na Bancada
  const benchDiag = document.getElementById('bench-diag');
  if (benchDiag) {
    benchDiag.onchange = () => {
      const opt = benchDiag.selectedOptions?.[0];
      if (!opt) return;
      const opinionText = opt.getAttribute('data-opinion') || '';
      const resultSug = opt.getAttribute('data-result') || 'IMPROCEDENTE';
      const opinionEl = document.getElementById('bench-opinion');
      if (opinionEl && opinionText) {
        opinionEl.value = opinionText;
      }
      const radProc = document.getElementById('decision-radio-procedente');
      const radImproc = document.getElementById('decision-radio-improcedente');
      const badge = document.getElementById('bench-decision-badge');
      if (resultSug === 'PROCEDENTE') {
        if (radProc) radProc.checked = true;
        if (badge) {
          badge.className = 'badge b-green';
          badge.textContent = 'PROCEDENTE (Sugerido)';
        }
      } else {
        if (radImproc) radImproc.checked = true;
        if (badge) {
          badge.className = 'badge b-red';
          badge.textContent = 'IMPROCEDENTE (Sugerido)';
        }
      }
    };
  }

  // Monitorar alteração manual dos rádios de decisão
  const radProc = document.getElementById('decision-radio-procedente');
  const radImproc = document.getElementById('decision-radio-improcedente');
  if (radProc && radImproc) {
    const updateDecisionBadge = () => {
      const badge = document.getElementById('bench-decision-badge');
      if (radProc.checked) {
        if (badge) {
          badge.className = 'badge b-green';
          badge.textContent = 'PROCEDENTE';
        }
      } else {
        if (badge) {
          badge.className = 'badge b-red';
          badge.textContent = 'IMPROCEDENTE';
        }
      }
    };
    radProc.onchange = updateDecisionBadge;
    radImproc.onchange = updateDecisionBadge;
  }

  // Função Unificada para Salvar Decisão no Laudo Oficial Form PIG (ALT-09)
  async function saveBancadaDecision(decisionOverride) {
    const w = getSelectedWarranty();
    if (!w) return;

    const benchDiagEl = document.getElementById('bench-diag');
    const selectedOpt = benchDiagEl?.selectedOptions?.[0];
    const diagCode = benchDiagEl?.value || w.diagnostic_code || '';
    const diagDesc = selectedOpt?.getAttribute('data-desc') || w.diagnostic_description || '';
    const opinion = document.getElementById('bench-opinion')?.value.trim() || '';
    const recommendations = document.getElementById('bench-recommendations')?.value ?? (w.customer_recommendations || '');

    let decision = decisionOverride;
    if (!decision) {
      const isProcChecked = document.getElementById('decision-radio-procedente')?.checked;
      const isImprocChecked = document.getElementById('decision-radio-improcedente')?.checked;
      decision = isProcChecked ? 'PROCEDENTE' : (isImprocChecked ? 'IMPROCEDENTE' : '');
    }

    if (!diagCode || !diagDesc || !opinion || !decision) {
      alert('Selecione o diagnóstico, revise o parecer técnico e escolha a decisão antes de emitir o laudo.');
      return;
    }

    const slotIndices = Array.from({ length: 20 }, (_, idx) => idx + 1);
    const currentPhotos = slotIndices.map(i => {
      const url = w[`photo_${i}_url`] || getPhotoUrl(w, i);
      if (!url) return null;
      return {
        url: url,
        caption: w[`photo_${i}_caption`] || `6.${i} - Evidência técnica`
      };
    }).filter(Boolean);

    try {
      await api.post(`/api/qualidade/warranties/${w.id}/emitir-laudo`, {
        result: decision,
        diagnostic_code: diagCode,
        diagnosed_defect_code: diagCode,
        diagnostic_description: diagDesc,
        technical_opinion: opinion,
        customer_recommendations: recommendations,
        photos: currentPhotos
      });
      alert(`Decisão ${decision} salva no Laudo Técnico Oficial com sucesso para o protocolo ${w.protocol}!`);
      await loadData();
      STATE.benchDraft = null;
      render();
      window.openAuthenticatedDocument(`/api/warranties/${encodeURIComponent(w.id)}/laudo`);
    } catch (e) {
      alert('Erro ao salvar decisão no laudo: ' + e.message);
    }
  }

  const btnSaveDec = document.getElementById('btn-save-decision-laudo');
  if (btnSaveDec) {
    btnSaveDec.onclick = () => saveBancadaDecision();
  }

  // Bancada Técnica - Conclusão Procedente / Improcedente
  const btnConcOk = document.getElementById('btn-conclude-ok');
  if (btnConcOk) {
    btnConcOk.onclick = () => saveBancadaDecision('PROCEDENTE');
  }

  const btnConcBad = document.getElementById('btn-conclude-bad');
  if (btnConcBad) {
    btnConcBad.onclick = () => saveBancadaDecision('IMPROCEDENTE');
  }

  // Geração de Crédito Financeiro
  const btnGenCredit = document.getElementById('btn-generate-credit');
  if (btnGenCredit) {
    btnGenCredit.onclick = async () => {
      const w = getSelectedWarranty();
      if (w) {
        try {
          await api.post(`/api/qualidade/warranties/${w.id}/gerar-credito`, {});
          alert('Crédito financeiro autorizado e gerado com sucesso no valor real da NF!');
        } catch (e) {
          alert('Erro ao gerar crédito: ' + e.message);
        }
      }
      await loadData();
      render();
    };
  }

  // Logout
  const btnLogout = document.getElementById('btn-logout');
  if (btnLogout) {
    btnLogout.onclick = async () => {
      try { await api.post('/api/auth/logout', {}); } catch (_err) {}
      localStorage.removeItem('bw_token');
      localStorage.removeItem('bw_user');
      STATE.token = null;
      STATE.user = null;
      STATE.screen = 'login';
      render();
    };
  }

  // Upload no Wizard Step 4 (Drag & Drop e File Input)
  const dropzone = document.getElementById('wiz-dropzone');
  const wizFileInput = document.getElementById('wiz-file-input');
   
  async function handleWizardUpload(files) {
    if (!files || files.length === 0) return;
    const msgEl = document.getElementById('wiz-upload-msg');
    if (msgEl) {
      msgEl.innerText = 'Enviando arquivos de evidência...';
      msgEl.style.display = 'block';
    }
    try {
      if (!STATE.wizardData.photos) STATE.wizardData.photos = [];
      const fileList = Array.from(files);

      for (const file of fileList) {
        const isVid = isVideoUrl(file.name) || (file.type && file.type.startsWith('video/'));
        if (isVid) {
          const videoResult = await uploadFileUnified(file);
          if (videoResult && videoResult.url) {
            let thumbResult = null;
            try {
              const thumbFile = await captureVideoThumbnail(file);
              if (thumbFile) {
                thumbResult = await uploadFileUnified(thumbFile);
              }
            } catch (thumbErr) {
              console.warn('[THUMBNAIL] Falha na captura do thumbnail:', thumbErr);
            }
            STATE.wizardData.video_url = videoResult.url;
            STATE.wizardData.video_thumbnail_url = thumbResult ? thumbResult.url : null;
            if (STATE.wizardData.video_thumbnail_url) {
              STATE.wizardData.photos.push(STATE.wizardData.video_thumbnail_url);
            } else {
              STATE.wizardData.photos.push(videoResult.url);
            }
          }
        } else {
          const photoResult = await uploadFileUnified(file);
          if (photoResult && photoResult.url) {
            STATE.wizardData.photos.push(photoResult.url);
          }
        }
      }

      if (msgEl) msgEl.style.display = 'none';
      render();
    } catch (err) {
      alert('Erro no upload de arquivos: ' + err.message);
      if (msgEl) msgEl.style.display = 'none';
    }
  }

  if (dropzone) {
    dropzone.ondragover = (e) => { e.preventDefault(); dropzone.style.borderColor = 'var(--blue-600)'; dropzone.style.background = 'var(--blue-50)'; };
    dropzone.ondragleave = (e) => { e.preventDefault(); dropzone.style.borderColor = 'var(--gray-300)'; dropzone.style.background = ''; };
    dropzone.ondrop = async (e) => {
      e.preventDefault();
      dropzone.style.borderColor = 'var(--gray-300)';
      dropzone.style.background = '';
      if (e.dataTransfer && e.dataTransfer.files) await handleWizardUpload(e.dataTransfer.files);
    };
  }
  if (wizFileInput) {
    wizFileInput.onchange = async (e) => { await handleWizardUpload(e.target.files); };
  }

  // Botão de exclusão individual de foto do Wizard
  document.querySelectorAll('.btn-del-photo').forEach(btn => {
    btn.onclick = (e) => {
      e.stopPropagation();
      const idx = parseInt(btn.dataset.photoIdx, 10);
      if (!isNaN(idx) && STATE.wizardData && STATE.wizardData.photos) {
        const removed = STATE.wizardData.photos.splice(idx, 1)[0];
        if (removed && (removed === STATE.wizardData.video_url || removed === STATE.wizardData.video_thumbnail_url)) {
          STATE.wizardData.video_url = null;
          STATE.wizardData.video_thumbnail_url = null;
        }
        render();
      }
    };
  });


  // Importar XML da NF-e
  const nfXmlInput = document.getElementById('nf-xml-input');
  if (nfXmlInput) {
    nfXmlInput.onchange = async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const formData = new FormData();
      formData.append('xml', file);
      try {
        const res = await fetch('/api/upload/parse-nfe-xml', {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${STATE.token || ''}`, 'X-CSRF-Guard': '1' },
          body: formData
        });
        const data = await res.json();
        if (!res.ok || !data.valid) {
          const errs = data.validationErrors ? data.validationErrors.join('\n') : data.error;
          alert('Divergência Fiscal no XML da NF-e:\n' + errs);
          return;
        }
        if (data.data) {
          const d = data.data;
          if (!d.fileUrl) throw new Error('O XML foi lido, mas não foi salvo pelo servidor.');
          STATE.uploadedNfXmlUrl = d.fileUrl;
          const xmlStatus = document.getElementById('nf-xml-status');
          if (xmlStatus) xmlStatus.textContent = `XML anexado: ${file.name}`;
          const numEl = document.getElementById('nf-input-num');
          const cfopEl = document.getElementById('nf-input-cfop');
          const valEl = document.getElementById('nf-input-val');
          const keyEl = document.getElementById('nf-input-key');
          if (numEl) numEl.value = d.nNF;
          if (cfopEl) cfopEl.value = d.product.CFOP;
          if (valEl) valEl.value = d.product.vUnCom.toFixed(2);
          if (keyEl) keyEl.value = d.chNFe;
          alert(`XML da NF-e importado com sucesso!\nNF: ${d.nNF} · CFOP: ${d.product.CFOP} · Valor: R$ ${d.product.vUnCom.toFixed(2)}`);
        }
      } catch (err) {
        alert('Erro ao processar arquivo XML: ' + err.message);
      }
    };
  }

  // ALT-09.4: Adicionar Slot de Foto Extra na Bancada Técnica
  const btnAddExtraBenchPhoto = document.getElementById('btn-add-extra-bench-photo');
  if (btnAddExtraBenchPhoto) {
    btnAddExtraBenchPhoto.onclick = () => {
      const w = getSelectedWarranty();
      let curMax = Math.max(6, STATE.extraBenchSlots || 6, (w && Array.isArray(w.photos)) ? w.photos.length : 0);
      if (w) {
        for (let k = 7; k <= 20; k++) {
          if (w[`photo_${k}_url`]) curMax = Math.max(curMax, k);
        }
      }
      if (curMax >= 20) {
        alert('Limite máximo de 20 fotos técnicas atingido para este laudo.');
        return;
      }
      STATE.extraBenchSlots = curMax + 1;
      render();
    };
  }

  // ALT-09.3: Upload de Foto na Bancada Técnica com Editor de Recorte e Zoom (Crop)
  async function persistBenchPhotoFile(fileToUpload, slot) {
    const diagVal = document.getElementById('bench-diag')?.value || '';
    const opinionVal = document.getElementById('bench-opinion')?.value || '';
    const recVal = document.getElementById('bench-recommendations')?.value || '';
    const uploadResult = await uploadFileUnified(fileToUpload);
    const photoUrl = uploadResult?.url;
    if (photoUrl) {
      const w = getSelectedWarranty();
      if (w) {
        w[`photo_${slot}_url`] = photoUrl;
        if (!Array.isArray(w.photos)) w.photos = [];
        w.photos[slot - 1] = photoUrl;
        w.diagnostic_code = diagVal;
        w.technical_opinion = opinionVal;
        w.customer_recommendations = recVal;
        await api.post(`/api/qualidade/warranties/${w.id}/bancada-analise`, {
          photo_slot: slot,
          photo_url: photoUrl,
          diagnostic_code: diagVal,
          technical_opinion: opinionVal,
          customer_recommendations: recVal
        });
      }
      STATE.modal = null;
      STATE.pendingBenchFile = null;
      await loadData();
      render();
    }
  }

  const benchPhotoInput = document.getElementById('bench-photo-input');
  if (benchPhotoInput) {
    benchPhotoInput.onchange = async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const w = getSelectedWarranty();
      STATE.benchDraft = {
        warrantyId: w?.id,
        diagnostic_code: document.getElementById('bench-diag')?.value || '',
        technical_opinion: document.getElementById('bench-opinion')?.value || '',
        customer_recommendations: document.getElementById('bench-recommendations')?.value || '',
        decision: document.getElementById('decision-radio-procedente')?.checked ? 'PROCEDENTE' :
          (document.getElementById('decision-radio-improcedente')?.checked ? 'IMPROCEDENTE' : '')
      };
      STATE.pendingBenchFile = file;
      STATE.modal = 'bench-crop';
      render();
    };
  }

  // Inicialização do Canvas de Recorte e Zoom da Bancada (quando modal === 'bench-crop')
  const cropCanvas = document.getElementById('bench-crop-canvas');
  if (cropCanvas && STATE.pendingBenchFile) {
    const ctx = cropCanvas.getContext('2d');
    const zoomInput = document.getElementById('bench-crop-zoom');
    const zoomValEl = document.getElementById('bench-crop-zoom-val');
    const img = new Image();
    const objUrl = URL.createObjectURL(STATE.pendingBenchFile);
    let zoom = 1;
    let panX = 0;
    let panY = 0;
    let dragging = false;
    let startX = 0;
    let startY = 0;

    function drawCropPreview() {
      const cw = cropCanvas.width;
      const ch = cropCanvas.height;
      ctx.clearRect(0, 0, cw, ch);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, cw, ch);
      if (!img.width || !img.height) return;
      const baseScale = Math.min(cw / img.width, ch / img.height);
      const scale = baseScale * zoom;
      const dw = img.width * scale;
      const dh = img.height * scale;
      const dx = (cw - dw) / 2 + panX;
      const dy = (ch - dh) / 2 + panY;
      ctx.drawImage(img, dx, dy, dw, dh);
      ctx.strokeStyle = 'rgba(255,255,255,0.6)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(4, 4, cw - 8, ch - 8);
    }

    img.onload = () => {
      drawCropPreview();
    };
    img.src = objUrl;

    if (zoomInput) {
      zoomInput.oninput = (ev) => {
        zoom = parseFloat(ev.target.value) || 1;
        if (zoomValEl) zoomValEl.textContent = `${zoom.toFixed(2)}x`;
        drawCropPreview();
      };
    }

    cropCanvas.onmousedown = (ev) => {
      dragging = true;
      startX = ev.clientX - panX;
      startY = ev.clientY - panY;
      cropCanvas.style.cursor = 'grabbing';
    };
    cropCanvas.onmousemove = (ev) => {
      if (!dragging) return;
      panX = ev.clientX - startX;
      panY = ev.clientY - startY;
      drawCropPreview();
    };
    cropCanvas.onmouseup = () => { dragging = false; cropCanvas.style.cursor = 'grab'; };
    cropCanvas.onmouseleave = () => { dragging = false; cropCanvas.style.cursor = 'grab'; };

    const btnSkipCrop = document.getElementById('btn-skip-crop-upload');
    if (btnSkipCrop) {
      btnSkipCrop.onclick = async () => {
        try {
          btnSkipCrop.disabled = true;
          btnSkipCrop.innerText = 'Anexando...';
          URL.revokeObjectURL(objUrl);
          await persistBenchPhotoFile(STATE.pendingBenchFile, STATE.currentBenchSlot || 1);
        } catch (err) {
          alert('Erro no upload da foto: ' + err.message);
        }
      };
    }

    const btnApplyCrop = document.getElementById('btn-apply-crop-upload');
    if (btnApplyCrop) {
      btnApplyCrop.onclick = () => {
        btnApplyCrop.disabled = true;
        btnApplyCrop.innerText = 'Processando recorte...';
        cropCanvas.toBlob(async (blob) => {
          URL.revokeObjectURL(objUrl);
          const croppedFile = blob
            ? new File([blob], `crop_${STATE.pendingBenchFile.name || 'evidencia.jpg'}`, { type: 'image/jpeg' })
            : STATE.pendingBenchFile;
          try {
            await persistBenchPhotoFile(croppedFile, STATE.currentBenchSlot || 1);
          } catch (err) {
            alert('Erro no upload da foto recortada: ' + err.message);
          }
        }, 'image/jpeg', 0.92);
      };
    }
  }

  // Despacho de Devolução pelo Analista de Qualidade (ALT-10: envia Pedido SAP, Delivery SAP, NF Retorno e Transportadora)
  const btnDispatchReturn = document.getElementById('btn-dispatch-return');
  if (btnDispatchReturn) {
    btnDispatchReturn.onclick = async () => {
      const w = getSelectedWarranty();
      const carrierSel = document.getElementById('ret-carrier-id');
      const carrierId = carrierSel?.value;
      const carrierName = carrierSel?.selectedOptions?.[0]?.text || carrierId;
      const tracking = document.getElementById('ret-tracking')?.value;
      const sapOrder = document.getElementById('ret-sap-order')?.value?.trim() || null;
      const sapDelivery = document.getElementById('ret-sap-delivery')?.value?.trim() || null;
      const retInvNum = document.getElementById('ret-invoice-num')?.value?.trim() || null;
      const retInvDate = document.getElementById('ret-invoice-date')?.value || null;
      if (!w) return;
      try {
        await api.post(`/api/qualidade/warranties/${w.id}/devolucao`, {
          carrier_id: carrierId,
          carrier_name: carrierName,
          return_tracking_code: tracking,
          sap_order_number: sapOrder,
          sap_delivery_number: sapDelivery,
          return_invoice_number: retInvNum,
          return_invoice_date: retInvDate
        });
        alert('Retorno SAP registrado e devolução da peça despachada com sucesso!');
        await loadData();
        render();
      } catch (e) {
        alert('Erro ao despachar devolução: ' + e.message);
      }
    };
  }

  // Confirmação de Entrega da Devolução pela Transportadora
  const btnConfirmReturnDelivery = document.getElementById('btn-confirm-return-delivery');
  if (btnConfirmReturnDelivery) {
    btnConfirmReturnDelivery.onclick = async () => {
      const w = getSelectedWarranty();
      if (!w) return;
      try {
        await api.post(`/api/transportadora/shipments/${w.id}/confirmar-devolucao`, {
          return_receipt_protocol: `REC-DEV-${w.protocol || Date.now()}`
        });
        alert('Entrega da devolução confirmada com sucesso no distribuidor!');
        await loadData();
        render();
      } catch (e) {
        alert('Erro ao confirmar entrega: ' + e.message);
      }
    };
  }

    // Função auxiliar de coleta unificada dos dados das 5 etapas internas BorgWarner
  function collectDeliveryPayload(w) {
    const availEl = document.getElementById('deliv-item13-avail');
    const opEl = document.getElementById('deliv-item13-op');
    const forecastEl = document.getElementById('deliv-item13-forecast');

    const sapOrderEl = document.getElementById('deliv-item14-sap-order');
    const sapDelivEl = document.getElementById('deliv-item14-sap-delivery');
    const sapDateEl = document.getElementById('deliv-item14-sap-date');

    const invNumEl = document.getElementById('deliv-item15-inv-num');
    const invSeriesEl = document.getElementById('deliv-item15-inv-series');
    const invDateEl = document.getElementById('deliv-item15-inv-date');
    const invKeyEl = document.getElementById('deliv-item15-inv-key');

    const minutaEl = document.getElementById('deliv-item16-minuta');
    const labelsEl = document.getElementById('deliv-item16-labels');
    const packedEl = document.getElementById('deliv-item16-packed');
    const laudoEl = document.getElementById('deliv-item16-laudo');

    const resp1El = document.getElementById('deliv-item13-resp');
    const resp2El = document.getElementById('deliv-item14-resp');
    const resp3El = document.getElementById('deliv-item15-resp');
    const resp4El = document.getElementById('deliv-item16-resp');
    const resp5El = document.getElementById('deliv-item17-resp');

    const carrier17El = document.getElementById('deliv-item17-carrier') || document.getElementById('deliv-carrier-select');
    const carrier15El = document.getElementById('deliv-item15-carrier');
    const carrierEl = (carrier17El && carrier17El.value) ? carrier17El : (carrier15El || carrier17El);
    const trackEl = document.getElementById('deliv-item17-tracking') || document.getElementById('deliv-tracking-input');
    const estDateEl = document.getElementById('deliv-item17-est-date') || document.getElementById('deliv-est-date-input');
    const dispEl = document.getElementById('deliv-item17-dispatched');
    const delivEl = document.getElementById('deliv-item17-delivered');
    const consolEl = document.getElementById('deliv-item17-consolidated');
    const notesEl = document.getElementById('deliv-item17-notes') || document.getElementById('deliv-notes-input');

    return {
      stage1_responsible: resp1El ? resp1El.value.trim() : (w.stage1_responsible || ''),
      stage2_responsible: resp2El ? resp2El.value.trim() : (w.stage2_responsible || ''),
      stage3_responsible: resp3El ? resp3El.value.trim() : (w.stage3_responsible || ''),
      stage4_responsible: resp4El ? resp4El.value.trim() : (w.stage4_responsible || ''),
      stage5_responsible: resp5El ? resp5El.value.trim() : (w.stage5_responsible || ''),

      replacement_availability: availEl ? availEl.value : (w.replacement_availability || 'EM_ESTOQUE'),
      production_order_number: opEl ? opEl.value.trim() : (w.production_order_number || ''),
      production_forecast_date: forecastEl && forecastEl.value ? forecastEl.value : null,

      sap_order_number: sapOrderEl ? sapOrderEl.value.trim() : (w.sap_order_number || ''),
      sap_delivery_number: sapDelivEl ? sapDelivEl.value.trim() : (w.sap_delivery_number || ''),
      sap_created_at: sapDateEl && sapDateEl.value ? sapDateEl.value : null,

      replacement_invoice_number: invNumEl ? invNumEl.value.trim() : (w.replacement_invoice_number || w.delivery_invoice_number || ''),
      replacement_invoice_series: invSeriesEl ? invSeriesEl.value.trim() : (w.replacement_invoice_series || '1'),
      replacement_invoice_date: invDateEl && invDateEl.value ? invDateEl.value : null,
      replacement_invoice_key: invKeyEl ? invKeyEl.value.trim() : (w.replacement_invoice_key || ''),

      sap_minuta_generated: minutaEl ? Boolean(minutaEl.checked) : Boolean(w.sap_minuta_generated),
      labels_printed: labelsEl ? Boolean(labelsEl.checked) : Boolean(w.labels_printed),
      material_packed: packedEl ? Boolean(packedEl.checked) : Boolean(w.material_packed),
      laudo_printed_attached: laudoEl ? Boolean(laudoEl.checked) : Boolean(w.laudo_printed_attached),

      carrier_id: carrierEl && carrierEl.value ? carrierEl.value : null,
      delivery_carrier_id: carrierEl && carrierEl.value ? carrierEl.value : null,
      tracking_code: trackEl ? trackEl.value.trim() : '',
      delivery_tracking_code: trackEl ? trackEl.value.trim() : '',
      estimated_date: estDateEl && estDateEl.value ? estDateEl.value : null,
      delivery_estimated_date: estDateEl && estDateEl.value ? estDateEl.value : null,
      dispatched_at: dispEl && dispEl.value ? dispEl.value : null,
      delivery_dispatched_at: dispEl && dispEl.value ? dispEl.value : null,
      delivered_at: delivEl && delivEl.value ? delivEl.value : null,
      delivery_delivered_at: delivEl && delivEl.value ? delivEl.value : null,
      is_consolidated_collection: consolEl ? Boolean(consolEl.checked) : Boolean(w.is_consolidated_collection),
      notes: notesEl ? notesEl.value.trim() : '',
      delivery_notes: notesEl ? notesEl.value.trim() : ''
    };
  }

  // Tratamento dos Botões Dedicados de Conclusão de Etapa (.btn-stage-concluir)
  document.querySelectorAll('.btn-stage-concluir').forEach(btn => {
    btn.onclick = async () => {
      const w = getSelectedWarranty();
      if (!w) return;

      const stage = btn.dataset.stage;
      const step = btn.dataset.step;

      const payload = collectDeliveryPayload(w);
      payload.delivery_stage = stage;

      const requiredByStep = {
        '1': [[payload.production_order_number, 'Informe o P/N solicitado.'], [payload.stage1_responsible, 'Informe o responsavel pela etapa 1.']],
        '2': [[payload.sap_order_number, 'Informe o pedido SAP.'], [payload.sap_delivery_number, 'Informe o delivery SAP.'], [payload.sap_created_at, 'Informe a data do lancamento SAP.'], [payload.stage2_responsible, 'Informe o responsavel pela etapa 2.']],
        '3': [[payload.replacement_invoice_number, 'Informe o numero da NF de reposicao.'], [payload.replacement_invoice_series, 'Informe a serie da NF.'], [payload.replacement_invoice_date, 'Informe a data da NF.'], [payload.delivery_carrier_id, 'Selecione a transportadora cadastrada.'], [payload.stage3_responsible, 'Informe o responsavel pela etapa 3.']],
        '4': [[payload.stage4_responsible, 'Informe o responsavel pela etapa 4.'], [payload.sap_minuta_generated && payload.labels_printed && payload.material_packed && payload.laudo_printed_attached, 'Confirme os quatro itens da embalagem.']],
        '5': [[payload.delivery_carrier_id, 'Selecione a transportadora cadastrada.'], [payload.delivery_tracking_code, 'Informe o codigo de rastreamento.'], [payload.delivery_estimated_date, 'Informe a previsao de entrega.'], [payload.delivery_dispatched_at, 'Informe a data e hora do despacho.'], [payload.stage5_responsible, 'Informe o responsavel pela etapa 5.']],
        '5-entregue': [[payload.delivery_delivered_at, 'Informe a data e hora da entrega.']]
      };
      const missing = (requiredByStep[step] || []).find(([value]) => !value);
      if (missing) { alert(missing[1]); return; }
      if (step === '3' && !/^\d{44}$/.test(payload.replacement_invoice_key || '')) {
        alert('Informe a chave da NF-e com 44 digitos.'); return;
      }

      const stageLabels = {
        'SEPARACAO': 'Separação de Peça',
        'EMBALAGEM': 'Embalagem Concluída',
        'ENVIO': 'Enviado / Em Trânsito',
        'ENTREGUE': 'Entregue no Distribuidor'
      };

      try {
        await api.post(`/api/qualidade/warranties/${w.id}/atualizar-fluxo-entrega`, payload);
        alert(`Etapa concluída com sucesso! Status atualizado para: ${stageLabels[stage] || stage}`);
        await loadData();
        render();
      } catch (err) {
        alert('Erro ao concluir etapa do fluxo de entrega: ' + err.message);
      }
    };
  });

  // Botão Geral de Salvar Processos Internos BorgWarner
  const btnUpdDelivery = document.getElementById('btn-update-delivery-flow');
  if (btnUpdDelivery) {
    btnUpdDelivery.onclick = async () => {
      const w = getSelectedWarranty();
      if (!w) return;

      const payload = collectDeliveryPayload(w);

      try {
        await api.post(`/api/qualidade/warranties/${w.id}/atualizar-fluxo-entrega`, payload);
        alert('Processos internos BorgWarner e fluxo de entrega atualizados com sucesso!');
        await loadData();
        render();
      } catch (err) {
        alert('Erro ao atualizar fluxo de entrega: ' + err.message);
      }
    };
  }

  // Copiar Código de Rastreamento de Entrega
  const btnCopyDeliveryTrack = document.getElementById('btn-copy-delivery-tracking');
  if (btnCopyDeliveryTrack) {
    btnCopyDeliveryTrack.onclick = () => {
      const code = btnCopyDeliveryTrack.dataset.tracking;
      if (code && navigator.clipboard) {
        navigator.clipboard.writeText(code).then(() => {
          btnCopyDeliveryTrack.textContent = 'Copiado!';
          setTimeout(() => { btnCopyDeliveryTrack.textContent = 'Copiar'; }, 2000);
        });
      }
    };
  }

  // ----------------------------------------------------
  // Gestão de Usuários & Perfil (Estilo 3sist)
  // ----------------------------------------------------
  const userProfileBtn = document.getElementById('user-profile-btn');
  if (userProfileBtn) {
    userProfileBtn.onclick = () => {
      STATE.modal = 'my-profile';
      render();
    };
  }

  // Canvas de Assinatura Digital do Perfil
  const sigCanvas = document.getElementById('my-signature-canvas');
  if (sigCanvas) {
    const ctx = sigCanvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = sigCanvas.getBoundingClientRect();
    const width = Math.max(rect.width || 490, 300);
    const height = 140;

    sigCanvas.width = Math.round(width * dpr);
    sigCanvas.height = Math.round(height * dpr);
    ctx.scale(dpr, dpr);

    ctx.strokeStyle = '#0F253A';
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    let isDrawing = false;
    let hasDrawn = false;
    let lastX = 0;
    let lastY = 0;

    // Carregar assinatura existente se houver
    const userSig = STATE.user && STATE.user.signature;
    if (userSig && (userSig.startsWith('data:image/') || userSig.startsWith('http://') || userSig.startsWith('https://') || userSig.startsWith('/'))) {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        const padding = 16;
        const maxW = width - padding * 2;
        const maxH = height - padding * 2;
        const scale = Math.min(maxW / (img.width || 1), maxH / (img.height || 1), 1);
        const dw = (img.width || 1) * scale;
        const dh = (img.height || 1) * scale;
        const dx = (width - dw) / 2;
        const dy = (height - dh) / 2;
        ctx.drawImage(img, dx, dy, dw, dh);
        hasDrawn = true;
      };
      img.src = userSig;
    }

    function getPos(e) {
      const r = sigCanvas.getBoundingClientRect();
      const clientX = (e.touches && e.touches[0]) ? e.touches[0].clientX : e.clientX;
      const clientY = (e.touches && e.touches[0]) ? e.touches[0].clientY : e.clientY;
      return {
        x: clientX - r.left,
        y: clientY - r.top
      };
    }

    function onPointerDown(e) {
      isDrawing = true;
      const pos = getPos(e);
      lastX = pos.x;
      lastY = pos.y;
      ctx.beginPath();
      ctx.moveTo(pos.x, pos.y);
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
      hasDrawn = true;
      if (e.cancelable && (e.type.startsWith('touch') || e.type.startsWith('pointer'))) {
        e.preventDefault();
      }
    }

    function onPointerMove(e) {
      if (!isDrawing) return;
      const pos = getPos(e);
      ctx.beginPath();
      ctx.moveTo(lastX, lastY);
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
      lastX = pos.x;
      lastY = pos.y;
      hasDrawn = true;
      if (e.cancelable && (e.type.startsWith('touch') || e.type.startsWith('pointer'))) {
        e.preventDefault();
      }
    }

    function onPointerUp() {
      isDrawing = false;
    }

    // Eventos pointer unificados
    sigCanvas.addEventListener('pointerdown', onPointerDown);
    sigCanvas.addEventListener('pointermove', onPointerMove);
    sigCanvas.addEventListener('pointerup', onPointerUp);
    sigCanvas.addEventListener('pointerleave', onPointerUp);

    // Fallbacks para touch
    sigCanvas.addEventListener('touchstart', onPointerDown, { passive: false });
    sigCanvas.addEventListener('touchmove', onPointerMove, { passive: false });
    sigCanvas.addEventListener('touchend', onPointerUp);

    const btnClearSig = document.getElementById('btn-clear-my-signature');
    if (btnClearSig) {
      btnClearSig.onclick = (e) => {
        e.preventDefault();
        ctx.clearRect(0, 0, width, height);
        hasDrawn = false;
      };
    }

    sigCanvas._getSignatureData = () => {
      if (!hasDrawn) return '';
      return sigCanvas.toDataURL('image/png');
    };
  }

  const btnSaveMyProfile = document.getElementById('btn-save-my-profile');
  if (btnSaveMyProfile) {
    btnSaveMyProfile.onclick = async () => {
      const name = document.getElementById('my-name')?.value?.trim();
      const title = document.getElementById('my-title')?.value?.trim();

      const canvas = document.getElementById('my-signature-canvas');
      let signature = STATE.user?.signature || '';
      if (canvas && typeof canvas._getSignatureData === 'function') {
        signature = canvas._getSignatureData();
      }

      try {
        const res = await api.put('/api/auth/me/profile', { name, title, signature });
        if (res && res.user) {
          STATE.user = { ...STATE.user, ...res.user };
        }
        STATE.modal = null;
        alert('Perfil e Assinatura Digital atualizados com sucesso!');
        await loadData();
        render();
      } catch (err) {
        alert('Erro ao atualizar perfil: ' + err.message);
      }
    };
  }

  const btnNewUser = document.getElementById('btn-new-user');
  const btnNewCarrier = document.getElementById('btn-new-carrier');
  if (btnNewCarrier) btnNewCarrier.onclick = () => { STATE.editingCarrier = null; STATE.modal = 'carrier-form'; render(); };
  document.querySelectorAll('[data-edit-carrier-id]').forEach(el => {
    el.onclick = () => {
      STATE.editingCarrier = (STATE.carriers || []).find(c => c.id === el.dataset.editCarrierId) || null;
      STATE.modal = 'carrier-form'; render();
    };
  });
  const btnSaveCarrier = document.getElementById('btn-save-carrier');
  if (btnSaveCarrier) btnSaveCarrier.onclick = async () => {
    const fields = ['cnpj','company_name','trade_name','contact_email','contact_phone'];
    const payload = Object.fromEntries(fields.map(key => [key, document.getElementById(`carrier-${key}`)?.value?.trim() || '']));
    const missing = fields.find(key => !payload[key]);
    if (missing) { alert('Preencha todos os campos obrigatórios da transportadora.'); document.getElementById(`carrier-${missing}`)?.focus(); return; }
    try {
      if (STATE.editingCarrier?.id) await api.put(`/api/carriers/${STATE.editingCarrier.id}`, payload);
      else await api.post('/api/carriers', payload);
      STATE.modal = null; STATE.editingCarrier = null; await loadData(); render();
    } catch (err) { alert('Erro ao salvar transportadora: ' + err.message); }
  };
  const btnNewSupplier = document.getElementById('btn-new-supplier');
  if (btnNewSupplier) btnNewSupplier.onclick = () => { STATE.editingSupplier = null; STATE.modal = 'supplier-form'; render(); };
  document.querySelectorAll('[data-edit-supplier-id]').forEach(el => {
    el.onclick = () => {
      STATE.editingSupplier = (STATE.suppliers || []).find(s => s.id === el.dataset.editSupplierId) || null;
      STATE.modal = 'supplier-form'; render();
    };
  });
  const btnSaveSupplier = document.getElementById('btn-save-supplier');
  if (btnSaveSupplier) btnSaveSupplier.onclick = async () => {
    const fields = ['cnpj','company_name','trade_name','state','city','address','contact_name','contact_email','contact_phone'];
    const payload = Object.fromEntries(fields.map(key => [key, document.getElementById(`supplier-${key}`)?.value?.trim() || '']));
    payload.default_carrier_id = document.getElementById('supplier-default-carrier')?.value || null;
    const missing = fields.find(key => !payload[key]);
    if (missing) { alert('Preencha todos os campos obrigatórios da filial.'); document.getElementById(`supplier-${missing}`)?.focus(); return; }
    try {
      if (STATE.editingSupplier?.id) await api.put(`/api/suppliers/${STATE.editingSupplier.id}`, payload);
      else await api.post('/api/suppliers', payload);
      STATE.modal = null; STATE.editingSupplier = null; await loadData(); render();
    } catch (err) { alert('Erro ao salvar filial: ' + err.message); }
  };
  const btnImportSuppliers = document.getElementById('btn-import-suppliers');
  if (btnImportSuppliers) btnImportSuppliers.onclick = async () => {
    const file = document.getElementById('supplier-import-file')?.files?.[0];
    if (!file) { alert('Selecione um arquivo CSV ou XLSX.'); return; }
    const form = new FormData(); form.append('file', file);
    const basePath = window.location.pathname.startsWith('/garantiabw') ? '/garantiabw' : '';
    btnImportSuppliers.disabled = true;
    try {
      const response = await fetch(`${basePath}/api/suppliers/import`, { method: 'POST', credentials: 'same-origin', headers: { Authorization: `Bearer ${STATE.token || ''}`, 'X-CSRF-Guard': '1' }, body: form });
      const result = await response.json();
      if (!response.ok) throw new Error([result.error, ...(result.errors || []).map(e => `Linha ${e.line}: ${e.error}`)].join('\n'));
      alert(`${result.imported} filial(is) importada(s).`); await loadData(); render();
    } catch (err) { alert('Erro na importação: ' + err.message); }
    finally { btnImportSuppliers.disabled = false; }
  };
  const btnDownloadSupplierTemplate = document.getElementById('btn-download-supplier-template');
  if (btnDownloadSupplierTemplate) btnDownloadSupplierTemplate.onclick = () => {
    const csv = 'cnpj;company_name;trade_name;state;city;address;contact_name;contact_email;contact_phone\r\n';
    const url = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a'); link.href = url; link.download = 'modelo_filiais.csv'; link.click(); URL.revokeObjectURL(url);
  };
  if (btnNewUser) {
    btnNewUser.onclick = () => {
      STATE.editingUser = null;
      STATE.modal = 'user-form';
      render();
    };
  }

  document.querySelectorAll('[data-edit-user-id]').forEach(el => {
    el.onclick = () => {
      const uid = el.dataset.editUserId;
      const found = (STATE.users || []).find(u => u.id === uid);
      if (found) {
        STATE.editingUser = found;
        STATE.modal = 'user-form';
        render();
      }
    };
  });

  document.querySelectorAll('[data-toggle-user-id]').forEach(el => {
    el.onclick = async () => {
      const uid = el.dataset.toggleUserId;
      try {
        const res = await api.post(`/api/users/${uid}/toggle-status`, {});
        alert(res.message || 'Status do usuário atualizado com sucesso!');
        await loadData();
        render();
      } catch (err) {
        alert('Erro ao alterar status: ' + err.message);
      }
    };
  });

  const usersSearchInput = document.getElementById('users-search-input');
  if (usersSearchInput) {
    usersSearchInput.oninput = (e) => {
      STATE.userFilters.search = e.target.value;
      const tContainer = document.querySelector('.table-card');
      if (tContainer) render();
    };
  }

  const usersFilterRole = document.getElementById('users-filter-role');
  if (usersFilterRole) {
    usersFilterRole.onchange = (e) => {
      STATE.userFilters.role = e.target.value;
      render();
    };
  }

  const usersFilterLogistics = document.getElementById('users-filter-logistics');
  if (usersFilterLogistics) {
    usersFilterLogistics.onchange = (e) => {
      STATE.userFilters.logistics = e.target.value;
      render();
    };
  }

  const usersFilterStatus = document.getElementById('users-filter-status');
  if (usersFilterStatus) {
    usersFilterStatus.onchange = (e) => {
      STATE.userFilters.status = e.target.value;
      render();
    };
  }

  const btnSaveUser = document.getElementById('btn-save-user');
  const userRole = document.getElementById('user-role');
  if (userRole) userRole.onchange = () => {
    const role = userRole.value;
    document.getElementById('user-supplier-row').style.display = role === 'FORNECEDOR' ? '' : 'none';
    document.getElementById('user-carrier-row').style.display = role === 'TRANSPORTADORA' ? '' : 'none';
    document.getElementById('user-logistics-row').style.display = role === 'FORNECEDOR' ? '' : 'none';
  };
  if (btnSaveUser) {
    btnSaveUser.onclick = async () => {
      const name = document.getElementById('user-name')?.value?.trim();
      const email = document.getElementById('user-email')?.value?.trim();
      const role = document.getElementById('user-role')?.value;
      const title = document.getElementById('user-title')?.value?.trim();
      const reverse_logistics_type = document.getElementById('user-reverse-logistics-type')?.value;
      const signature = document.getElementById('user-signature')?.value?.trim();
      const password = document.getElementById('user-password')?.value?.trim();
      const active = document.getElementById('user-active')?.checked;
      const supplier_id = role === 'FORNECEDOR' ? (document.getElementById('user-supplier-id')?.value || null) : null;
      const carrier_id = role === 'TRANSPORTADORA' ? (document.getElementById('user-carrier-id')?.value || null) : null;

      if (!name) {
        alert('Por favor, informe o Nome Completo.');
        document.getElementById('user-name')?.focus();
        return;
      }
      if (!email) {
        alert('Por favor, informe o E-mail Corporativo.');
        document.getElementById('user-email')?.focus();
        return;
      }
      if (role === 'FORNECEDOR' && !supplier_id) { alert('Cadastre e selecione uma filial.'); return; }
      if (role === 'TRANSPORTADORA' && !carrier_id) { alert('Cadastre e selecione uma transportadora.'); return; }
      if (!STATE.editingUser && (!password || password.length < 12)) { alert('Informe uma senha com pelo menos 12 caracteres.'); return; }

      const payload = {
        name,
        email,
        role,
        title,
        reverse_logistics_type,
        signature,
        active,
        supplier_id,
        carrier_id
      };
      if (password) payload.password = password;

      try {
        if (STATE.editingUser && STATE.editingUser.id) {
          await api.put(`/api/users/${STATE.editingUser.id}`, payload);
          alert('Usuário atualizado com sucesso!');
        } else {
          await api.post('/api/users', payload);
          alert('Usuário cadastrado com sucesso!');
        }
        STATE.modal = null;
        STATE.editingUser = null;
        await loadData();
        render();
      } catch (err) {
        alert('Erro ao salvar usuário: ' + err.message);
      }
    };
  }
}

function saveWizardCurrentInputs() {
  syncWizardWithUserProfile(false);
  const d = STATE.wizardData;
  if (STATE.wizardStep === 1) {
    // Razão Social, CNPJ e E-mail permanecem sincronizados com o cadastro oficial
    if (document.getElementById('wiz-contact')) d.contact = document.getElementById('wiz-contact').value;
    if (document.getElementById('wiz-workshop')) d.workshop_name = document.getElementById('wiz-workshop').value;
  } else if (STATE.wizardStep === 2) {
    if (document.getElementById('wiz-line')) d.product_line = document.getElementById('wiz-line').value;
    if (document.getElementById('wiz-product-type')) d.product_type = document.getElementById('wiz-product-type').value;
    if (document.getElementById('wiz-pn')) d.part_number = document.getElementById('wiz-pn').value;
    if (document.getElementById('wiz-sn')) d.serial_number = document.getElementById('wiz-sn').value;
    if (document.getElementById('wiz-desc')) d.description = document.getElementById('wiz-desc').value;
    if (document.getElementById('wiz-date')) d.purchase_date = document.getElementById('wiz-date').value;
    if (document.getElementById('wiz-nf')) d.purchase_invoice_number = document.getElementById('wiz-nf').value;
    if (document.getElementById('wiz-sales-nf')) d.sales_invoice_number = document.getElementById('wiz-sales-nf').value;
    if (document.getElementById('wiz-sales-date')) d.sales_invoice_date = document.getElementById('wiz-sales-date').value;
    if (document.getElementById('wiz-installation-date')) d.installation_date = document.getElementById('wiz-installation-date').value;
    if (document.getElementById('wiz-removal-date')) d.removal_date = document.getElementById('wiz-removal-date').value;
    if (document.getElementById('wiz-initial-km')) d.initial_km = document.getElementById('wiz-initial-km').value;
    if (document.getElementById('wiz-final-km')) d.final_km = document.getElementById('wiz-final-km').value;
    d.total_km = d.initial_km !== '' && d.final_km !== '' ? Number(d.final_km) - Number(d.initial_km) : '';
    if (document.getElementById('wiz-vehicle-brand')) d.vehicle_brand = document.getElementById('wiz-vehicle-brand').value;
    if (document.getElementById('wiz-vehicle-model')) d.vehicle_model = document.getElementById('wiz-vehicle-model').value;
    if (document.getElementById('wiz-vehicle-engine')) d.vehicle_engine = document.getElementById('wiz-vehicle-engine').value;
    if (document.getElementById('wiz-vehicle-year')) d.vehicle_year = document.getElementById('wiz-vehicle-year').value;
    if (document.getElementById('wiz-total-km')) d.total_km = document.getElementById('wiz-total-km').value;
    if (document.getElementById('wiz-vehicle-app')) d.vehicle_application = document.getElementById('wiz-vehicle-app').value;
  } else if (STATE.wizardStep === 3) {
    if (document.getElementById('wiz-defect')) d.claimed_defect_code = document.getElementById('wiz-defect').value;
    if (document.getElementById('wiz-other-defect')) d.other_defect = document.getElementById('wiz-other-defect').value;
    if (d.claimed_defect_code === 'OUTRO') {
      d.claimed_defect_description = d.other_defect || 'Outro defeito não codificado';
    } else {
      const found = (STATE.defectCodes || []).find(c => c.code === d.claimed_defect_code);
      if (found) d.claimed_defect_description = found.description;
    }
    if (document.getElementById('wiz-notes')) d.claimed_notes = document.getElementById('wiz-notes').value;
  } else if (STATE.wizardStep === 4) {
    if (document.getElementById('wiz-disassembly-ack')) d.disassembly_acknowledged = document.getElementById('wiz-disassembly-ack').checked;
    if (document.getElementById('wiz-disassembly-signer')) d.disassembly_acknowledged_by = document.getElementById('wiz-disassembly-signer').value;
  }
}

// =========================================================
// 23. INICIALIZAÇÃO DA APLICAÇÃO
// =========================================================
async function initApp() {
  localStorage.removeItem('bw_token');
  localStorage.removeItem('bw_user');
  try {
    const res = await api.get('/api/auth/me');
    if (res?.user) {
      STATE.user = res.user;
      const role = res.user.role;
      if (role === 'ADMIN') STATE.activeModule = 'admin';
      else if (role === 'FORNECEDOR') STATE.activeModule = 'fornecedor';
      else if (role === 'TRANSPORTADORA') STATE.activeModule = 'transportadora';
      else if (role === 'RECEBIMENTO_DOCAS') STATE.activeModule = 'docas';
      else STATE.activeModule = 'qualidade';
      STATE.screen = getDefaultScreen(STATE.activeModule);
      syncWizardWithUserProfile(true);
      await loadData();
      render();
      return;
    }
  } catch (_err) {
    STATE.token = null;
    STATE.user = null;
  }

  STATE.screen = 'login';
  render();
}

window.addEventListener('DOMContentLoaded', initApp);
