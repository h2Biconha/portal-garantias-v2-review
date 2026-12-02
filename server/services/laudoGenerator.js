import { CONFIG, DEFAULT_RAFAEL_SIGNATURE } from '../config.js';
import { db } from '../db/database.js';

export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}

function safeDocumentUrl(value) {
  const url = String(value || '').trim();
  if (/^(https?:\/\/|\/|data:image\/)/i.test(url) && !/[\u0000-\u001f]/.test(url)) return escapeHtml(url);
  return '#';
}

export function isVideoUrl(url) {
  if (!url || typeof url !== 'string') return false;
  const clean = url.split('?')[0].split('#')[0].toLowerCase();
  return clean.endsWith('.mp4') || clean.endsWith('.webm') || clean.endsWith('.mov') || clean.endsWith('.m4v') || clean.endsWith('.avi');
}

export const VIDEO_POSTER_SVG = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300" fill="#0f253a">' +
  '<rect width="400" height="300" fill="#0f253a"/>' +
  '<circle cx="200" cy="150" r="38" fill="#ffffff" fill-opacity="0.18"/>' +
  '<polygon points="192,132 192,168 222,150" fill="#ffffff"/>' +
  '<text x="200" y="215" text-anchor="middle" fill="#ffffff" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="700" letter-spacing="1">EVIDENCIA EM VIDEO</text>' +
  '</svg>'
);

export function generateLaudoHtml(warranty, supplier) {
  const isProcedente = warranty.warranty_result === 'PROCEDENTE' || warranty.status === 'CREDITO_GERADO' || warranty.status === 'TROCA_AUTORIZADA' || warranty.status === 'LAUDO_EMITIDO_PROCEDENTE';
  const isImprocedente = warranty.warranty_result === 'IMPROCEDENTE' || warranty.status === 'TRIAGEM_REPROVADA' || warranty.status === 'LAUDO_EMITIDO_IMPROCEDENTE';
  const isValidadoEmCurso = !isProcedente && !isImprocedente && [
    'TRIAGEM_APROVADA', 'AGUARDANDO_NF', 'NF_PENDENTE', 'NF_APROVADA',
    'COLETA_AGENDADA', 'COLETADO', 'EM_TRANSITO', 'ENTREGUE_ITATIBA',
    'RECEBIDO_FISICAMENTE', 'EM_ANALISE_TECNICA'
  ].includes(warranty.status);

  const dateFormatted = warranty.laudo_date
    ? new Date(warranty.laudo_date).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })
    : new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });

  // Resolucao de assinatura desenhada (imagem)
  let signatureImg = null;
  const rawSig = warranty.technical_analyst_signature || '';
  if (rawSig && (rawSig.startsWith('data:image/') || rawSig.startsWith('http://') || rawSig.startsWith('https://') || rawSig.startsWith('/'))) {
    signatureImg = rawSig;
  }
  if (!signatureImg && warranty.technical_analyst_id) {
    try {
      const analyst = db.findById('users', warranty.technical_analyst_id);
      if (analyst && analyst.signature && (analyst.signature.startsWith('data:image/') || analyst.signature.startsWith('http://') || analyst.signature.startsWith('https://') || analyst.signature.startsWith('/'))) {
        signatureImg = analyst.signature;
      }
    } catch (_) {}
  }
  if (!signatureImg) {
    try {
      const defaultAnalyst = db.findOne('users', u => u.role === 'ANALISTA_QUALIDADE');
      if (defaultAnalyst && defaultAnalyst.signature && (defaultAnalyst.signature.startsWith('data:image/') || defaultAnalyst.signature.startsWith('http://') || defaultAnalyst.signature.startsWith('https://') || defaultAnalyst.signature.startsWith('/'))) {
        signatureImg = defaultAnalyst.signature;
      }
    } catch (_) {}
  }
  if (!signatureImg) {
    signatureImg = DEFAULT_RAFAEL_SIGNATURE;
  }

  // Coleta estrita de fotos anexadas reais (zero mocks / fallbacks inventados)
  const attachedPhotos = [];

  // 1. Slots de bancada tecnica 1 a 20 (ALT-09: suporte a fotos extras alem das 6 padrao)
  for (let i = 1; i <= 20; i++) {
    const rawUrl = warranty['photo_' + i + '_url'];
    if (rawUrl && typeof rawUrl === 'string' && rawUrl.trim() !== '') {
      const trimmedUrl = rawUrl.trim();
      const isVid = isVideoUrl(trimmedUrl);
      const isThumbMatch = Boolean(
        warranty.video_thumbnail_url &&
        trimmedUrl === warranty.video_thumbnail_url.trim() &&
        warranty.video_url
      );

      let displayUrl = trimmedUrl;
      let videoUrl = null;
      let isVideo = false;

      if (isVid) {
        displayUrl = warranty.video_thumbnail_url || VIDEO_POSTER_SVG;
        videoUrl = trimmedUrl;
        isVideo = true;
      } else if (isThumbMatch) {
        videoUrl = warranty.video_url;
        isVideo = true;
      }

      attachedPhotos.push({
        url: displayUrl,
        videoUrl: videoUrl,
        isVideo: isVideo,
        caption: warranty['photo_' + i + '_caption'] || `6.${i} - Evidência técnica`
      });
    }
  }

  // 2. Fotos anexadas pelo Wizard do distribuidor (warranty.photos)
  if (Array.isArray(warranty.photos)) {
    warranty.photos.forEach((p) => {
      if (!p) return;
      const photoUrl = typeof p === 'string' ? p : (p.url || null);
      if (photoUrl && typeof photoUrl === 'string' && photoUrl.trim() !== '') {
        const trimmedUrl = photoUrl.trim();
        const isVid = isVideoUrl(trimmedUrl);
        const isThumbMatch = Boolean(
          warranty.video_thumbnail_url &&
          trimmedUrl === warranty.video_thumbnail_url.trim() &&
          warranty.video_url
        );

        let displayUrl = trimmedUrl;
        let videoUrl = (typeof p === 'object' && p.videoUrl) ? p.videoUrl : null;
        let isVideo = (typeof p === 'object' && Boolean(p.isVideo)) || false;

        if (isVid) {
          displayUrl = warranty.video_thumbnail_url || (typeof p === 'object' && p.thumbnail) || VIDEO_POSTER_SVG;
          videoUrl = trimmedUrl;
          isVideo = true;
        } else if (isThumbMatch) {
          videoUrl = warranty.video_url;
          isVideo = true;
        }

        const alreadyExists = attachedPhotos.some(item =>
          item.url === displayUrl || (videoUrl && item.videoUrl === videoUrl)
        );

        if (!alreadyExists) {
          const caption = (typeof p === 'object' && p.caption)
            ? p.caption
            : (warranty['photo_' + (attachedPhotos.length + 1) + '_caption'] || `6.${attachedPhotos.length + 1} - Evidência técnica`);
          attachedPhotos.push({
            url: displayUrl,
            videoUrl: videoUrl,
            isVideo: isVideo,
            caption: caption
          });
        }
      }
    });
  }

  // 3. Fallback: Se existir video_url cadastrado e nenhum item em attachedPhotos foi sinalizado como video
  if (warranty.video_url && !attachedPhotos.some(item => item.isVideo)) {
    attachedPhotos.push({
      url: warranty.video_thumbnail_url || VIDEO_POSTER_SVG,
      videoUrl: warranty.video_url,
      isVideo: true,
      caption: '6.' + (attachedPhotos.length + 1) + ' - Evidência em Vídeo'
    });
  }

  // Secao 6: HTML das fotos ou mensagem limpa quando nao houver evidencias
  const photosHtml = attachedPhotos.length === 0
    ? `<div style="border: 1px dashed #999; padding: 18px; text-align: center; color: #666; font-size: 11px; background: #fafafa; margin-top: 8px; margin-bottom: 12px; border-radius: 4px;">Nenhuma evidência fotográfica foi anexada a este processo.</div>`
    : `<div class="photo-grid">
${attachedPhotos.map((p, idx) => {
  if (p.isVideo) {
    return `    <div class="photo-card" style="position: relative;">
      <a href="${safeDocumentUrl(p.videoUrl || p.url)}" target="_blank" rel="noopener noreferrer" style="display: block; position: relative; text-decoration: none;">
        <img class="photo-img" src="${safeDocumentUrl(p.url)}" alt="Evidência ${idx + 1} (Vídeo)">
        <div style="position: absolute; bottom: 6px; right: 6px; background: rgba(15,37,58,0.88); color: #ffffff; padding: 3px 6px; font-size: 8px; font-weight: 700; border-radius: 3px; display: inline-flex; align-items: center; gap: 4px; letter-spacing: 0.04em; text-transform: uppercase;"><svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" style="display: inline-block; vertical-align: middle;"><path d="M8 5v14l11-7z"/></svg> Assistir Vídeo</div>
      </a>
      <div class="photo-caption">${escapeHtml(p.caption)} <span style="color: #0066cc; font-weight: normal; font-size: 8.5px;">[Vídeo Anexado]</span></div>
    </div>`;
  }
  return `    <div class="photo-card">
      <a href="${safeDocumentUrl(p.url)}" target="_blank" rel="noopener noreferrer" style="display: block;">
        <img class="photo-img" src="${safeDocumentUrl(p.url)}" alt="Evidência ${idx + 1}">
      </a>
      <div class="photo-caption">${escapeHtml(p.caption)}</div>
    </div>`;
}).join('\n')}
  </div>`;

  // Navegacao segura para fornecedor / distribuidor
  const supplierName = supplier
    ? (supplier.company_name || supplier.trade_name || warranty.customer_name || 'Distribuidor')
    : (warranty.customer_name || 'Distribuidor');

  const supplierLocation = supplier && (supplier.city || supplier.state)
    ? `${supplier.city || ''} / ${supplier.state || ''}`.replace(/^\s*\/\s*$/, '-').trim()
    : (warranty.customer_city ? `${warranty.customer_city} / ${warranty.customer_state || 'SP'}` : '-');

  // Formatacao de Veiculo / Motorizacao e Km Rodados
  const vehParts = [];
  if (warranty.vehicle_brand && String(warranty.vehicle_brand).trim()) vehParts.push(String(warranty.vehicle_brand).trim());
  if (warranty.vehicle_model && String(warranty.vehicle_model).trim()) vehParts.push(String(warranty.vehicle_model).trim());
  if (warranty.vehicle_year) vehParts.push(`(${warranty.vehicle_year})`);
  const vehName = vehParts.join(' ');
  const engineStr = warranty.vehicle_engine && String(warranty.vehicle_engine).trim()
    ? ` - Motor ${String(warranty.vehicle_engine).trim()}`
    : '';
  const vehicleDisplay = (vehName + engineStr).trim() || 'Não informado';

  const kmVal = warranty.total_km !== undefined && warranty.total_km !== null && Number(warranty.total_km) > 0
    ? Number(warranty.total_km)
    : (warranty.final_km !== undefined && warranty.final_km !== null && Number(warranty.final_km) > 0 ? Number(warranty.final_km) : null);
  const kmDisplay = kmVal !== null ? `${kmVal.toLocaleString('pt-BR')} km` : 'Não informado';

  const nfPriceStr = warranty.warranty_invoice_unit_price
    ? `R$ ${Number(warranty.warranty_invoice_unit_price).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`
    : 'Não informado';

  let diagnosticDisplay = 'Código: ND — Descrição: Em avaliação laboratorial';
  if (warranty.diagnostic_code) {
    diagnosticDisplay = `Código: ${warranty.diagnostic_code} — Descrição: ${warranty.diagnostic_description || 'Diagnóstico registrado pela Engenharia'}`;
  } else if (isValidadoEmCurso) {
    diagnosticDisplay = 'Código: TV/AF — Descrição: Processo Validado na Triagem Visual e Auditoria Fiscal (Em Processamento / Logística)';
  }

  let opinionDisplay = warranty.technical_opinion;
  if (!opinionDisplay) {
    if (warranty.triagem_notes) {
      opinionDisplay = warranty.triagem_notes;
    } else if (isValidadoEmCurso) {
      const parts = ['Solicitação de garantia deferida na triagem técnica pela Engenharia de Qualidade BorgWarner.'];
      if (warranty.fiscal_validation_status === 'APROVADO') {
        parts.push(`Auditoria fiscal da NF de remessa concluída com êxito sob CFOP ${warranty.warranty_invoice_cfop || '5949/6949'}.`);
      }
      if (warranty.physical_receipt_date) {
        parts.push(`Componente recebido fisicamente nas docas de Itatiba/SP em ${new Date(warranty.physical_receipt_date).toLocaleDateString('pt-BR')}, com SLA regulamentar de 30 dias ativo.`);
      }
      opinionDisplay = parts.join(' ');
    } else {
      opinionDisplay = 'Análise técnica em andamento nos laboratórios de qualidade da fábrica de Itatiba.';
    }
  }

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Laudo de Análise de Garantia - ${warranty.protocol || 'BW'} - BorgWarner</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&display=swap" rel="stylesheet">
  <style>
    @page { size: A4; margin: 12mm 15mm; }
    * { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    body { font-family: Arial, Helvetica, sans-serif; font-size: 11px; line-height: 1.35; color: #111; margin: 0; padding: 20px; background: #fff; }
    .header-table { width: 100%; border-collapse: collapse; margin-bottom: 12px; }
    .header-table td { vertical-align: top; font-size: 10px; }
    .logo-title { text-align: right; font-size: 26px; font-weight: 900; letter-spacing: 1px; color: #000; }
    .report-title { font-size: 14px; font-weight: bold; margin: 8px 0 4px 0; text-transform: uppercase; }
    .info-box { border: 1px solid #000; padding: 8px; margin-bottom: 12px; }
    .info-row { display: flex; justify-content: space-between; margin-bottom: 4px; }
    .info-cell { flex: 1; }
    .section-title { font-weight: bold; font-size: 11px; margin-top: 10px; margin-bottom: 4px; }
    .code-box { background: #f2f2f2; border: 1px solid #ccc; padding: 5px 8px; font-weight: bold; margin-bottom: 6px; }
    .text-justified { text-align: justify; margin-bottom: 8px; font-size: 10.5px; }
    .result-container { margin: 12px 0; padding: 8px; border: 2px solid #000; font-size: 12px; font-weight: bold; display: flex; align-items: center; justify-content: center; gap: 24px; flex-wrap: wrap; }
    .checkbox-box { display: inline-block; width: 14px; height: 14px; border: 1.5px solid #000; text-align: center; line-height: 13px; font-size: 11px; margin-right: 6px; vertical-align: middle; }
    .photo-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 10px; margin-bottom: 15px; }
    .photo-card { border: 1px solid #999; padding: 4px; text-align: center; background: #fafafa; }
    .photo-img { width: 100%; height: 130px; object-fit: cover; border: 1px solid #ccc; background: #eee; }
    .photo-caption { font-size: 9.5px; font-weight: bold; margin-top: 4px; }
    .disclaimer-box { border: 1px solid #d9534f; background: #fff5f5; color: #a94442; padding: 8px; font-size: 9.5px; text-align: center; font-weight: bold; margin: 10px 0; }
    .approved-box { border: 1px solid #2f855a; background: #f0fff4; color: #22543d; padding: 8px; font-size: 9.5px; text-align: center; font-weight: bold; margin: 10px 0; }
    .progress-box { border: 1px solid #2b6cb0; background: #ebf8ff; color: #2a4365; padding: 8px; font-size: 9.5px; text-align: center; font-weight: bold; margin: 10px 0; }
    .footer-table { width: 100%; border-top: 1px solid #000; margin-top: 15px; padding-top: 8px; font-size: 9px; }
    .form-code { font-size: 8.5px; color: #666; text-align: right; }
  </style>
</head>
<body>
  <table class="header-table">
    <tr>
      <td style="width: 35%;">
        <strong>BorgWarner do Brasil Ltda.</strong><br>
        Av. Fioravante Piovani, 2500 - Cep 13257-700<br>
        Itatiba - São Paulo - Brasil
      </td>
      <td style="width: 35%;">
        Telefones: 55 (11) 3183 0505 / 0532<br>
        SAC: 0800 722 5701<br>
        WhatsApp: +55 (11) 94235-1797<br>
        garantia@borgwarner.com
      </td>
      <td style="width: 30%; text-align: right;">
        <div class="logo-title"><img src="/logo-borgwarner-dark.png" alt="BORGWARNER" style="height: 22px; width: auto; object-fit: contain;" /></div>
        <div style="font-size: 10px; color: #555; margin-top: 4px;">Itatiba, ${dateFormatted}</div>
      </td>
    </tr>
  </table>

  <div class="report-title">Laudo de Análise de Garantia</div>
  ${isProcedente ? `<div style="background:#0f253a; color:#ffffff; padding:5px 10px; font-size:9.5px; font-weight:700; text-transform:uppercase; letter-spacing:0.06em; margin-bottom:8px; border-radius:3px; display:inline-block;">DOCUMENTO DE USO INTERNO RESTRITO BORGWARNER — NÃO COMPARTILHADO COM O CLIENTE</div>` : ''}
  <div><strong>Material Analisado:</strong> ${warranty.product_line === 'TURBOS' ? 'Turboalimentador' : 'Sistema Térmico (Embreagem Viscosa / Ventilador)'}</div>

  <div class="info-box">
    <div class="info-row">
      <div class="info-cell"><strong>Distribuidor / Cliente:</strong> ${supplierName}</div>
      <div class="info-cell"><strong>Cliente Final:</strong> ${warranty.customer_name || 'Não informado'}</div>
    </div>
    <div class="info-row">
      <div class="info-cell"><strong>Cidade / UF:</strong> ${supplierLocation}</div>
      <div class="info-cell"><strong>Protocolo BW:</strong> ${warranty.protocol || '-'}</div>
    </div>
    <div class="info-row">
      <div class="info-cell"><strong>NF Remessa:</strong> ${warranty.warranty_invoice_number || 'S/N'} (${warranty.warranty_invoice_date || '-'})</div>
      <div class="info-cell"><strong>P/N BorgWarner:</strong> ${warranty.part_number || '-'}</div>
      <div class="info-cell"><strong>S/N Peça:</strong> ${warranty.serial_number || '-'}</div>
    </div>
    <div class="info-row">
      <div class="info-cell"><strong>Veículo / Motor:</strong> ${vehicleDisplay}</div>
      <div class="info-cell"><strong>Km Rodados:</strong> ${kmDisplay}</div>
    </div>
    <div class="info-row">
      <div class="info-cell"><strong>CFOP Remessa:</strong> ${warranty.warranty_invoice_cfop || '-'}</div>
      <div class="info-cell"><strong>Valor NF:</strong> ${nfPriceStr}</div>
      <div class="info-cell"><strong>Status Atual:</strong> ${warranty.status || '-'}</div>
      <div class="info-cell"><strong>Transportadora:</strong> ${warranty.carrier_id || 'LogEx Cargas'}${warranty.tracking_code ? ' (' + warranty.tracking_code + ')' : ''}</div>
    </div>
  </div>

  <div class="section-title">1 - Defeito Reclamado pelo Cliente</div>
  <div class="code-box">Código: ${warranty.claimed_defect_code || 'ND'} — Descrição: ${warranty.claimed_defect_description || 'Defeito informado na abertura'}</div>

  <div class="section-title">2 - Resultado da Análise Técnica</div>
  <div class="code-box">${diagnosticDisplay}</div>

  <div class="section-title">3 - Parecer Técnico da Engenharia de Qualidade</div>
  <div class="text-justified">
    ${opinionDisplay}
  </div>

  <div class="section-title">4 - Comentários Adicionais de Montagem e Periferia</div>
  <div class="text-justified">
    ${warranty.additional_comments || 'Nenhum comentário complementar registrado.'}
  </div>

  ${warranty.customer_recommendations ? `
  <div class="section-title">4.1 - Recomendações e Orientações Técnicas ao Cliente</div>
  <div class="text-justified">
    ${warranty.customer_recommendations}
  </div>` : ''}

  <div class="result-container">
    <span>5 - Conclusão Final da Garantia:</span>
    <span><span class="checkbox-box">${isProcedente ? 'X' : ''}</span> PROCEDENTE</span>
    <span><span class="checkbox-box">${isImprocedente ? 'X' : ''}</span> IMPROCEDENTE</span>
    ${isValidadoEmCurso ? `<span><span class="checkbox-box">X</span> PROCESSO VALIDADO EM CURSO</span>` : ''}
  </div>

  <div class="section-title">6 - Evidências Fotográficas e Registros Microscópicos de Bancada</div>
  ${photosHtml}

  ${isProcedente ? `
    <div class="approved-box">
      ${warranty.status === 'TROCA_AUTORIZADA' || warranty.exchange_number ? `GARANTIA PROCEDENTE VALIDADA — Processo pericial aprovado pela Engenharia de Qualidade BorgWarner. Troca de Peça (Substituição por Produto Novo) autorizada.${warranty.exchange_number ? ' Código: ' + warranty.exchange_number : ''}` : `GARANTIA PROCEDENTE VALIDADA — Processo pericial aprovado pela Engenharia de Qualidade BorgWarner. ${warranty.credit_number || warranty.credit_auth_number ? 'Crédito financeiro de exceção autorizado (' + (warranty.credit_number || warranty.credit_auth_number) + ')' : 'Troca de peça autorizada conforme diretrizes oficiais BorgWarner.'}`}
    </div>
  ` : (isValidadoEmCurso ? `
    <div class="progress-box">
      RELATÓRIO TÉCNICO DE PROCESSO VALIDADO — Solicitação aprovada na triagem preliminar e em conformidade operacional com as diretrizes BorgWarner do Brasil.
    </div>
  ` : `
    <div class="disclaimer-box">
      Após a análise do turbo, ele será devolvido desmontado para evitar possíveis danos aos componentes essenciais, assegurando a viabilidade de remanufatura em uma futura oportunidade, bem como a prova visual das evidências constatadas na peça e devidamente descritas no laudo.
    </div>
  `)}

  <table class="footer-table">
    <tr>
      <td style="width: 70%;">
        <strong>Garantia e Assistência Técnica</strong><br>
        BorgWarner Emissions, Thermal and Turbo Systems do Brasil<br>
        Analista Responsável: ${warranty.technical_analyst_name || 'Rafael Nunes'}<br>
        Cargo: ${warranty.technical_analyst_title || 'Analista de Qualidade'}<br>
        ${signatureImg ? `
        <div style="margin-top:6px;">
          <div style="font-size:8.5px; color:#475569; font-weight:600; text-transform:uppercase; letter-spacing:0.04em; margin-bottom:2px;">
            Assinatura Digital:
          </div>
          <div style="display:inline-block; border-bottom:1.5px solid #0f253a; padding-bottom:2px; min-width:180px;">
            <img src="${signatureImg}" alt="Assinatura Digital" style="max-height:48px; max-width:220px; object-fit:contain; display:block;" />
          </div>
          ${warranty.laudo_signed_at ? `
          <div style="font-size:8px; color:#64748b; margin-top:2px; font-family:'JetBrains Mono', monospace;">
            Chancela Digital BorgWarner Form PIG 10.02.05-02-01 · Emitido em ${new Date(warranty.laudo_signed_at).toLocaleString('pt-BR')}
          </div>` : ''}
        </div>
        ` : `
        <span style="display:inline-block; margin-top:4px; font-weight:bold; color:#0f253a;">
          Assinatura Digital: ${warranty.technical_analyst_signature || (warranty.technical_analyst_name ? `${warranty.technical_analyst_name} - Analista de Qualidade BorgWarner` : 'Rafael Nunes - Analista de Qualidade BorgWarner')}
        </span>
        ${warranty.laudo_signed_at ? `<br><span style="font-size:8.5px; color:#555;">Chancela Digital Registrada em: ${new Date(warranty.laudo_signed_at).toLocaleString('pt-BR')}</span>` : ''}
        `}
      </td>
      <td class="form-code">
        ${CONFIG.BORGWARNER.FORM_CODE}
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function generateProcedenteCustomerNoticeHtml(warranty, supplier) {
  const dateFormatted = warranty.laudo_date
    ? new Date(warranty.laudo_date).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })
    : new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });

  const supplierName = supplier
    ? (supplier.company_name || supplier.trade_name || warranty.customer_name || 'Distribuidor Autorizado')
    : (warranty.customer_name || 'Distribuidor Autorizado');

  const supplierCnpj = supplier ? (supplier.cnpj || warranty.customer_cnpj || '-') : (warranty.customer_cnpj || '-');
  const exchangeCode = warranty.exchange_number || `TR-${new Date().getFullYear()}-${String(warranty.protocol || '0000').replace(/[^0-9]/g, '').slice(-4)}`;

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Comunicado Oficial de Garantia Procedente - ${warranty.protocol || 'BW'} - BorgWarner</title>
  <style>
    @page { size: A4; margin: 18mm 18mm; }
    * { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    body { font-family: Arial, Helvetica, sans-serif; font-size: 12px; line-height: 1.5; color: #0f253a; margin: 0; padding: 28px; background: #fff; }
    .header-table { width: 100%; border-collapse: collapse; margin-bottom: 22px; border-bottom: 2px solid #0f253a; padding-bottom: 12px; }
    .header-table td { vertical-align: top; font-size: 10.5px; padding-bottom: 12px; }
    .notice-badge { display: inline-block; background: #ecfdf5; color: #065f46; border: 1px solid #10b981; padding: 6px 14px; font-weight: 800; font-size: 11px; border-radius: 4px; letter-spacing: 0.05em; text-transform: uppercase; margin-bottom: 10px; }
    .title { font-size: 17px; font-weight: 800; color: #0f253a; text-transform: uppercase; margin: 4px 0 16px 0; }
    .summary-card { border: 1px solid #cbd5e1; border-radius: 6px; padding: 14px 16px; background: #f8fafc; margin-bottom: 20px; }
    .summary-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 18px; font-size: 11.5px; }
    .body-box { border: 1px solid #e2e8f0; border-left: 4px solid #0066cc; padding: 16px 18px; background: #ffffff; margin-bottom: 20px; text-align: justify; }
    .status-banner { border: 1.5px solid #059669; background: #f0fdf4; color: #065f46; padding: 14px; border-radius: 6px; font-weight: 700; text-align: center; margin: 20px 0; font-size: 12.5px; }
    .footer { border-top: 1px solid #cbd5e1; margin-top: 32px; padding-top: 12px; font-size: 10px; color: #475569; display: flex; justify-content: space-between; }
  </style>
</head>
<body>
  <table class="header-table">
    <tr>
      <td style="width: 40%;">
        <strong>BorgWarner do Brasil Ltda.</strong><br>
        Av. Fioravante Piovani, 2500 - CEP 13257-700<br>
        Itatiba - São Paulo - Brasil
      </td>
      <td style="width: 30%;">
        SAC: 0800 722 5701<br>
        garantia@borgwarner.com
      </td>
      <td style="width: 30%; text-align: right;">
        <img src="/logo-borgwarner-dark.png" alt="BORGWARNER" style="height: 24px; width: auto; object-fit: contain;" />
        <div style="font-size: 10px; color: #64748b; margin-top: 6px;">Itatiba, ${dateFormatted}</div>
      </td>
    </tr>
  </table>

  <div class="notice-badge">Garantia Deferida — Substituição Autorizada</div>
  <div class="title">Comunicado Oficial de Garantia Procedente — Autorização de Substituição por Produto Novo</div>

  <div class="summary-card">
    <div class="summary-grid">
      <div><strong>Protocolo BorgWarner:</strong> ${warranty.protocol || '-'}</div>
      <div><strong>Código de Autorização:</strong> ${exchangeCode}</div>
      <div><strong>Distribuidor / Solicitante:</strong> ${supplierName}</div>
      <div><strong>CNPJ:</strong> ${supplierCnpj}</div>
      <div><strong>Linha / Componente:</strong> ${warranty.product_line === 'THERMAL' ? 'Sistema Térmico' : 'Turboalimentador'}</div>
      <div><strong>Part Number (P/N):</strong> ${warranty.part_number || '-'}</div>
      <div><strong>Número de Série (S/N):</strong> ${warranty.serial_number || 'N/A'}</div>
      <div><strong>NF de Remessa:</strong> ${warranty.warranty_invoice_number || '-'}</div>
    </div>
  </div>

  <div class="body-box">
    <p style="margin-top:0;">Prezado Parceiro / Distribuidor,</p>
    <p>Informamos que a análise técnica do componente referente ao protocolo <strong>${warranty.protocol || '-'}</strong> (Part Number <strong>${warranty.part_number || '-'}</strong>) foi concluída pelo Departamento de Engenharia de Qualidade da <strong>BorgWarner do Brasil Ltda.</strong> na planta de Itatiba/SP.</p>
    <p>O parecer final do processo foi classificado como <strong>GARANTIA PROCEDENTE</strong>. Em conformidade com a política oficial de pós-venda e garantia da BorgWarner, foi autorizada a <strong>substituição do componente por uma peça nova de reposição</strong> (ou tratativa comercial equivalente aplicável ao processo).</p>
    ${warranty.customer_recommendations ? `<p><strong>Recomendações e Orientações Técnicas na Instalação:</strong><br>${warranty.customer_recommendations}</p>` : ''}
    <p style="margin-bottom:0;">O acompanhamento das etapas de separação, faturamento SAP e despacho logístico do novo componente encontra-se disponível em tempo real no Portal de Garantias BorgWarner.</p>
  </div>

  <div class="status-banner">
    CONCLUSÃO OFICIAL: GARANTIA PROCEDENTE — SUBSTITUIÇÃO POR PRODUTO NOVO AUTORIZADA (${exchangeCode})
  </div>

  <div class="footer">
    <div>
      <strong>Departamento de Garantia e Qualidade Pós-Venda</strong><br>
      BorgWarner Emissions, Thermal and Turbo Systems do Brasil — Planta Itatiba/SP
    </div>
    <div style="text-align: right;">
      Documento Oficial do Cliente<br>
      Protocolo ${warranty.protocol || '-'}
    </div>
  </div>
</body>
</html>`;
}
