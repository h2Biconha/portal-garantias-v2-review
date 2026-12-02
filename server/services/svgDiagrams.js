export function escapeXml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function generatePlaquetaSvg(pn = '14879880000', sn = '2603 A 133561 022') {
  const safePn = escapeXml(pn);
  const safeSn = escapeXml(sn);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="100%" height="100%">
  <defs>
    <linearGradient id="metalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#D1D5DB"/>
      <stop offset="20%" stop-color="#E5E7EB"/>
      <stop offset="40%" stop-color="#9CA3AF"/>
      <stop offset="60%" stop-color="#F3F4F6"/>
      <stop offset="80%" stop-color="#D1D5DB"/>
      <stop offset="100%" stop-color="#6B7280"/>
    </linearGradient>
    <linearGradient id="rivetGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#4B5563"/>
      <stop offset="50%" stop-color="#9CA3AF"/>
      <stop offset="100%" stop-color="#1F2937"/>
    </linearGradient>
    <filter id="plateShadow" x="-5%" y="-5%" width="110%" height="110%">
      <feDropShadow dx="3" dy="3" stdDeviation="4" flood-opacity="0.35"/>
    </filter>
  </defs>

  <rect x="15" y="15" width="570" height="370" rx="8" fill="url(#metalGrad)" stroke="#374151" stroke-width="3" filter="url(#plateShadow)"/>
  <rect x="25" y="25" width="550" height="350" rx="5" fill="none" stroke="#4B5563" stroke-width="1.5" stroke-dasharray="4 2"/>

  <circle cx="38" cy="38" r="6" fill="url(#rivetGrad)" stroke="#111827" stroke-width="1"/>
  <circle cx="562" cy="38" r="6" fill="url(#rivetGrad)" stroke="#111827" stroke-width="1"/>
  <circle cx="38" cy="362" r="6" fill="url(#rivetGrad)" stroke="#111827" stroke-width="1"/>
  <circle cx="562" cy="362" r="6" fill="url(#rivetGrad)" stroke="#111827" stroke-width="1"/>

  <rect x="35" y="35" width="530" height="52" rx="4" fill="#0A2540"/>
  <text x="50" y="70" font-family="'Sora', 'Arial Black', sans-serif" font-weight="900" font-size="24" fill="#FFFFFF" letter-spacing="3">BORGWARNER</text>
  <text x="440" y="62" font-family="'Inter', Arial, sans-serif" font-weight="700" font-size="11" fill="#93C5FD" text-anchor="middle">INDÚSTRIA BRASILEIRA</text>
  <text x="440" y="76" font-family="'Inter', Arial, sans-serif" font-size="9" fill="#E2E8F0" text-anchor="middle">FÁBRICA DE ITATIBA / SP</text>

  <rect x="35" y="98" width="350" height="72" rx="4" fill="#FFFFFF" stroke="#9CA3AF" stroke-width="1.5"/>
  <text x="47" y="116" font-family="'Inter', Arial, sans-serif" font-size="10" font-weight="700" fill="#4B5563">PART NUMBER (P/N BORGWARNER):</text>
  <text x="47" y="152" font-family="'JetBrains Mono', monospace, Arial" font-size="22" font-weight="800" fill="#0F172A" letter-spacing="1.5">${safePn}</text>

  <rect x="35" y="180" width="350" height="72" rx="4" fill="#FFFFFF" stroke="#9CA3AF" stroke-width="1.5"/>
  <text x="47" y="198" font-family="'Inter', Arial, sans-serif" font-size="10" font-weight="700" fill="#4B5563">SERIAL NUMBER (S/N DE RASTREABILIDADE):</text>
  <text x="47" y="234" font-family="'JetBrains Mono', monospace, Arial" font-size="18" font-weight="800" fill="#0F172A" letter-spacing="1">${safeSn}</text>

  <rect x="35" y="262" width="350" height="65" rx="4" fill="#FFFFFF" stroke="#9CA3AF" stroke-width="1.5"/>
  <text x="47" y="280" font-family="'Inter', Arial, sans-serif" font-size="10" font-weight="700" fill="#4B5563">MODELO TÉCNICO / ESPECIFICAÇÃO:</text>
  <text x="47" y="310" font-family="'JetBrains Mono', monospace, Arial" font-size="16" font-weight="700" fill="#0A2540">TURBOCHARGER B2G / K03 EURO VI</text>

  <rect x="398" y="98" width="167" height="154" rx="4" fill="#FFFFFF" stroke="#9CA3AF" stroke-width="1.5"/>
  <text x="481" y="117" font-family="'Inter', Arial, sans-serif" font-size="10" font-weight="700" fill="#4B5563" text-anchor="middle">CONTROLE DE SÉRIE OEM</text>

  <g transform="translate(410, 126)">
    <rect x="0" y="0" width="3" height="58" fill="#111827"/>
    <rect x="5" y="0" width="2" height="58" fill="#111827"/>
    <rect x="10" y="0" width="4" height="58" fill="#111827"/>
    <rect x="17" y="0" width="1" height="58" fill="#111827"/>
    <rect x="21" y="0" width="5" height="58" fill="#111827"/>
    <rect x="29" y="0" width="2" height="58" fill="#111827"/>
    <rect x="34" y="0" width="4" height="58" fill="#111827"/>
    <rect x="41" y="0" width="1" height="58" fill="#111827"/>
    <rect x="45" y="0" width="3" height="58" fill="#111827"/>
    <rect x="51" y="0" width="5" height="58" fill="#111827"/>
    <rect x="59" y="0" width="2" height="58" fill="#111827"/>
    <rect x="64" y="0" width="4" height="58" fill="#111827"/>
    <rect x="71" y="0" width="1" height="58" fill="#111827"/>
    <rect x="75" y="0" width="6" height="58" fill="#111827"/>
    <rect x="84" y="0" width="2" height="58" fill="#111827"/>
    <rect x="89" y="0" width="4" height="58" fill="#111827"/>
    <rect x="96" y="0" width="2" height="58" fill="#111827"/>
    <rect x="101" y="0" width="5" height="58" fill="#111827"/>
    <rect x="109" y="0" width="3" height="58" fill="#111827"/>
    <rect x="115" y="0" width="4" height="58" fill="#111827"/>
    <rect x="122" y="0" width="2" height="58" fill="#111827"/>
    <rect x="127" y="0" width="4" height="58" fill="#111827"/>
    <rect x="134" y="0" width="2" height="58" fill="#111827"/>
    <rect x="139" y="0" width="3" height="58" fill="#111827"/>
  </g>
  <text x="481" y="200" font-family="'JetBrains Mono', monospace" font-size="9" fill="#374151" text-anchor="middle">ITATIBA - OE</text>
  <text x="481" y="238" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="700" fill="#0A2540" text-anchor="middle">GENUÍNO BW</text>

  <rect x="398" y="262" width="167" height="65" rx="4" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.5"/>
  <text x="481" y="285" font-family="'Inter', Arial, sans-serif" font-size="11" font-weight="800" fill="#1E40AF" text-anchor="middle">TRIAGEM QUALIDADE</text>
  <text x="481" y="303" font-family="'Inter', Arial, sans-serif" font-size="9" font-weight="600" fill="#2563EB" text-anchor="middle">LAUDO TÉCNICO OFICIAL</text>
  <text x="481" y="318" font-family="'JetBrains Mono', monospace" font-size="9" fill="#1D4ED8" text-anchor="middle">STATUS: CONFERIDO</text>

  <text x="300" y="355" font-family="'Inter', Arial, sans-serif" font-size="9" fill="#4B5563" text-anchor="middle">Registro Fotográfico Oficial de Bancada · BorgWarner do Brasil · Assistência Técnica e Garantias</text>
</svg>`;
}

export function generateTurboGeralSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="100%" height="100%">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#0F172A"/>
      <stop offset="100%" stop-color="#1E293B"/>
    </linearGradient>
    <linearGradient id="turbineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#94A3B8"/>
      <stop offset="50%" stop-color="#64748B"/>
      <stop offset="100%" stop-color="#334155"/>
    </linearGradient>
    <linearGradient id="compGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#E2E8F0"/>
      <stop offset="50%" stop-color="#CBD5E1"/>
      <stop offset="100%" stop-color="#94A3B8"/>
    </linearGradient>
    <linearGradient id="actuatorGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#D97706"/>
      <stop offset="50%" stop-color="#F59E0B"/>
      <stop offset="100%" stop-color="#B45309"/>
    </linearGradient>
    <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#334155" stroke-width="0.5" stroke-opacity="0.4"/>
    </pattern>
  </defs>

  <rect width="600" height="400" fill="url(#bgGrad)"/>
  <rect width="600" height="400" fill="url(#grid)"/>
  <rect x="10" y="10" width="580" height="380" fill="none" stroke="#38BDF8" stroke-width="1.5" stroke-opacity="0.5"/>

  <rect x="20" y="20" width="560" height="42" rx="4" fill="#0A2540" fill-opacity="0.9" stroke="#1E40AF" stroke-width="1"/>
  <text x="35" y="47" font-family="'Sora', sans-serif" font-weight="800" font-size="16" fill="#38BDF8">BORGWARNER TURBO SYSTEMS</text>
  <text x="560" y="46" font-family="'JetBrains Mono', monospace" font-size="11" fill="#93C5FD" text-anchor="end">FOR-PIG-6.1 · VISTA GERAL</text>

  <path d="M 120 180 C 100 130 150 90 210 100 C 270 110 280 160 270 210 C 260 250 200 270 160 250 C 130 235 110 210 120 180 Z" fill="url(#turbineGrad)" stroke="#E2E8F0" stroke-width="2"/>
  <path d="M 140 140 C 160 120 190 120 210 135 C 230 150 220 180 200 190 C 180 200 150 180 140 140 Z" fill="#1E293B" stroke="#94A3B8" stroke-width="1.5"/>
  <rect x="90" y="190" width="45" height="75" rx="3" fill="#475467" stroke="#CBD5E1" stroke-width="1.5" transform="rotate(-15 110 225)"/>

  <rect x="250" y="170" width="70" height="60" rx="4" fill="#64748B" stroke="#F1F5F9" stroke-width="2"/>
  <rect x="265" y="150" width="40" height="20" fill="#475467" stroke="#CBD5E1" stroke-width="1.5"/>
  <rect x="265" y="230" width="40" height="20" fill="#475467" stroke="#CBD5E1" stroke-width="1.5"/>
  <line x1="285" y1="135" x2="285" y2="150" stroke="#FCD34D" stroke-width="3"/>
  <text x="285" y="130" font-family="'Inter', sans-serif" font-size="9" font-weight="700" fill="#FCD34D" text-anchor="middle">ENTRADA DE ÓLEO</text>

  <path d="M 320 190 C 310 140 350 95 410 100 C 470 105 490 155 480 210 C 470 260 410 280 360 260 C 330 245 315 220 320 190 Z" fill="url(#compGrad)" stroke="#FFFFFF" stroke-width="2.5"/>
  <ellipse cx="440" cy="190" rx="35" ry="45" fill="#334155" stroke="#F8FAFC" stroke-width="2"/>
  <ellipse cx="440" cy="190" rx="20" ry="28" fill="#0F172A" stroke="#38BDF8" stroke-width="1.5"/>
  <path d="M 440 170 L 440 210 M 425 180 L 455 200 M 425 200 L 455 180" stroke="#94A3B8" stroke-width="2"/>

  <path d="M 360 110 L 390 70 L 420 85 L 390 125 Z" fill="url(#compGrad)" stroke="#FFFFFF" stroke-width="2"/>

  <rect x="180" y="280" width="55" height="40" rx="6" fill="url(#actuatorGrad)" stroke="#FFFFFF" stroke-width="1.5"/>
  <line x1="235" y1="300" x2="310" y2="300" stroke="#E2E8F0" stroke-width="3"/>
  <circle cx="310" cy="300" r="4" fill="#F59E0B" stroke="#FFFFFF" stroke-width="1.5"/>
  <text x="207" y="336" font-family="'Inter', sans-serif" font-size="9" font-weight="700" fill="#FBBF24" text-anchor="middle">ATUADOR WASTEGATE</text>

  <line x1="155" y1="82" x2="160" y2="110" stroke="#38BDF8" stroke-width="1.5"/>
  <circle cx="160" cy="110" r="3" fill="#38BDF8"/>
  <text x="25" y="76" font-family="'Inter', sans-serif" font-size="10.5" font-weight="700" fill="#BAE6FD" text-anchor="start">1. Carcaça da Turbina (Gases Quentes)</text>

  <line x1="285" y1="200" x2="285" y2="270" stroke="#38BDF8" stroke-width="1.5"/>
  <circle cx="285" cy="200" r="3" fill="#38BDF8"/>
  <text x="285" y="285" font-family="'Inter', sans-serif" font-size="10" font-weight="700" fill="#BAE6FD" text-anchor="middle">2. Conjunto Central CHRA (Mancais)</text>

  <line x1="510" y1="102" x2="450" y2="150" stroke="#38BDF8" stroke-width="1.5"/>
  <circle cx="450" cy="150" r="3" fill="#38BDF8"/>
  <text x="575" y="95" font-family="'Inter', sans-serif" font-size="10.5" font-weight="700" fill="#BAE6FD" text-anchor="end">3. Carcaça do Compressor (Ar Frio)</text>

  <rect x="20" y="355" width="560" height="28" rx="3" fill="#0A2540" stroke="#1E3A8A" stroke-width="1"/>
  <text x="32" y="373" font-family="'JetBrains Mono', monospace" font-size="8.2" fill="#93C5FD">INSPEÇÃO VISUAL PRELIMINAR: VISTA ISOMÉTRICA CONFORME FORM PIG 10.02.05-02-01</text>
  <text x="568" y="373" font-family="'Inter', sans-serif" font-size="8.5" font-weight="700" fill="#34D399" text-anchor="end">INTEGRIDADE ESTRUTURAL: CONFORME</text>
</svg>`;
}

export function generateContornoMancalSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="100%" height="100%">
  <defs>
    <linearGradient id="shaftSteel" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#E2E8F0"/>
      <stop offset="30%" stop-color="#CBD5E1"/>
      <stop offset="50%" stop-color="#94A3B8"/>
      <stop offset="70%" stop-color="#64748B"/>
      <stop offset="100%" stop-color="#334155"/>
    </linearGradient>
    <linearGradient id="bronzeBearing" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FCD34D"/>
      <stop offset="50%" stop-color="#D97706"/>
      <stop offset="100%" stop-color="#92400E"/>
    </linearGradient>
    <linearGradient id="contactZone" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#EF4444" stop-opacity="0.2"/>
      <stop offset="50%" stop-color="#DC2626" stop-opacity="0.7"/>
      <stop offset="100%" stop-color="#EF4444" stop-opacity="0.2"/>
    </linearGradient>
  </defs>

  <rect width="600" height="400" fill="#0B132B"/>
  <rect x="15" y="15" width="570" height="370" fill="none" stroke="#1D4ED8" stroke-width="1.5"/>

  <rect x="25" y="25" width="550" height="40" rx="4" fill="#1C2541"/>
  <text x="40" y="50" font-family="'Sora', sans-serif" font-weight="800" font-size="15" fill="#60A5FA">ANÁLISE DE EIXO E MANCAIS RADIAIS FLUTUANTES</text>
  <text x="560" y="50" font-family="'JetBrains Mono', monospace" font-size="11" fill="#93C5FD" text-anchor="end">FOR-PIG-6.3</text>

  <rect x="50" y="170" width="500" height="60" rx="3" fill="url(#shaftSteel)" stroke="#F8FAFC" stroke-width="2"/>
  
  <rect x="150" y="165" width="85" height="70" fill="#475467" stroke="#94A3B8" stroke-width="1.5"/>
  <rect x="155" y="150" width="75" height="20" rx="2" fill="url(#bronzeBearing)" stroke="#FFFFFF" stroke-width="1.5"/>
  <rect x="155" y="230" width="75" height="20" rx="2" fill="url(#bronzeBearing)" stroke="#FFFFFF" stroke-width="1.5"/>
  <circle cx="175" cy="160" r="3" fill="#111827"/>
  <circle cx="210" cy="160" r="3" fill="#111827"/>
  <circle cx="175" cy="240" r="3" fill="#111827"/>
  <circle cx="210" cy="240" r="3" fill="#111827"/>

  <rect x="160" y="170" width="65" height="60" fill="url(#contactZone)" stroke="#EF4444" stroke-width="2" stroke-dasharray="3 2"/>

  <rect x="360" y="165" width="85" height="70" fill="#475467" stroke="#94A3B8" stroke-width="1.5"/>
  <rect x="365" y="150" width="75" height="20" rx="2" fill="url(#bronzeBearing)" stroke="#FFFFFF" stroke-width="1.5"/>
  <rect x="365" y="230" width="75" height="20" rx="2" fill="url(#bronzeBearing)" stroke="#FFFFFF" stroke-width="1.5"/>
  <circle cx="385" cy="160" r="3" fill="#111827"/>
  <circle cx="420" cy="160" r="3" fill="#111827"/>
  <circle cx="385" cy="240" r="3" fill="#111827"/>
  <circle cx="420" cy="240" r="3" fill="#111827"/>

  <line x1="192" y1="200" x2="192" y2="100" stroke="#F87171" stroke-width="2"/>
  <polygon points="187,192 192,202 197,192" fill="#F87171"/>
  <rect x="100" y="70" width="185" height="32" rx="3" fill="#7F1D1D" stroke="#EF4444" stroke-width="1"/>
  <text x="192" y="86" font-family="'Inter', sans-serif" font-size="9" font-weight="700" fill="#FEE2E2" text-anchor="middle">CONTORNO DO MANCAL NO EIXO</text>
  <text x="192" y="96" font-family="'Inter', sans-serif" font-size="8" fill="#FECACA" text-anchor="middle">Marcação por atrito metal-metal</text>

  <line x1="402" y1="150" x2="402" y2="100" stroke="#60A5FA" stroke-width="2"/>
  <polygon points="397,142 402,152 407,142" fill="#60A5FA"/>
  <rect x="320" y="70" width="165" height="32" rx="3" fill="#1E3A8A" stroke="#3B82F6" stroke-width="1"/>
  <text x="402" y="86" font-family="'Inter', sans-serif" font-size="9" font-weight="700" fill="#DBEAFE" text-anchor="middle">MANCAL RADIAL DE BRONZE</text>
  <text x="402" y="96" font-family="'Inter', sans-serif" font-size="8" fill="#BFDBFE" text-anchor="middle">Folga micrométrica de óleo</text>

  <line x1="50" y1="275" x2="550" y2="275" stroke="#94A3B8" stroke-width="1" stroke-dasharray="4 2"/>
  <text x="300" y="292" font-family="'JetBrains Mono', monospace" font-size="11" fill="#CBD5E1" text-anchor="middle">COMPRIMENTO TOTAL DO EIXO: 142.80 mm ± 0.05</text>

  <rect x="25" y="315" width="550" height="55" rx="4" fill="#1E293B" stroke="#475467" stroke-width="1.5"/>
  <text x="40" y="337" font-family="'Inter', sans-serif" font-size="11" font-weight="700" fill="#F87171">CONSTATAÇÃO LABORATORIAL DE BANCADA:</text>
  <text x="40" y="355" font-family="'Inter', sans-serif" font-size="10" fill="#E2E8F0">Identificada estampa cilíndrica do mancal sobre a pista do eixo devido a colapso temporário da pressão de lubrificante.</text>
</svg>`;
}

export function generateSuperaquecimentoSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="100%" height="100%">
  <defs>
    <linearGradient id="heatGradient" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#0F172A"/>
      <stop offset="25%" stop-color="#1E1B4B"/>
      <stop offset="45%" stop-color="#3730A3"/>
      <stop offset="65%" stop-color="#9A3412"/>
      <stop offset="80%" stop-color="#D97706"/>
      <stop offset="100%" stop-color="#94A3B8"/>
    </linearGradient>
  </defs>

  <rect width="600" height="400" fill="#0A0F1D"/>
  <rect x="15" y="15" width="570" height="370" fill="none" stroke="#DC2626" stroke-width="1.5"/>

  <rect x="25" y="25" width="550" height="42" rx="4" fill="#450A0A" stroke="#B91C1C" stroke-width="1"/>
  <text x="38" y="50" font-family="'Sora', sans-serif" font-weight="800" font-size="11.5" fill="#FCA5A5">MICROSCOPIA METALÚRGICA - SUPERAQUECIMENTO / HOT SHUTDOWN</text>
  <text x="560" y="50" font-family="'JetBrains Mono', monospace" font-size="10.5" fill="#F87171" text-anchor="end">FOR-PIG-6.4 · CÓDIGO PQ</text>

  <rect x="40" y="150" width="520" height="80" rx="4" fill="url(#heatGradient)" stroke="#FFFFFF" stroke-width="2"/>

  <path d="M 40 120 L 40 260 L 90 230 L 90 150 Z" fill="#18181B" stroke="#EF4444" stroke-width="2"/>
  <text x="65" y="280" font-family="'Inter', sans-serif" font-size="10" font-weight="700" fill="#EF4444" text-anchor="middle">ROTOR TURBINA</text>
  <text x="65" y="293" font-family="'Inter', sans-serif" font-size="8" fill="#FCA5A5" text-anchor="middle">> 850°C Gases</text>

  <g transform="translate(100, 95)">
    <rect x="0" y="0" width="80" height="24" fill="#18181B" stroke="#450A0A" rx="2"/>
    <text x="40" y="16" font-family="'JetBrains Mono', monospace" font-size="9" font-weight="700" fill="#EF4444" text-anchor="middle">> 750°C Carbono</text>

    <rect x="90" y="0" width="80" height="24" fill="#312E81" stroke="#4338CA" rx="2"/>
    <text x="130" y="16" font-family="'JetBrains Mono', monospace" font-size="9" font-weight="700" fill="#A5B4FC" text-anchor="middle">~550°C Azul</text>

    <rect x="180" y="0" width="80" height="24" fill="#7C2D12" stroke="#C2410C" rx="2"/>
    <text x="220" y="16" font-family="'JetBrains Mono', monospace" font-size="9" font-weight="700" fill="#FDBA74" text-anchor="middle">~400°C Roxo</text>

    <rect x="270" y="0" width="80" height="24" fill="#B45309" stroke="#F59E0B" rx="2"/>
    <text x="310" y="16" font-family="'JetBrains Mono', monospace" font-size="9" font-weight="700" fill="#FDE68A" text-anchor="middle">~280°C Amarelo</text>

    <rect x="360" y="0" width="80" height="24" fill="#334155" stroke="#64748B" rx="2"/>
    <text x="400" y="16" font-family="'JetBrains Mono', monospace" font-size="9" font-weight="700" fill="#E2E8F0" text-anchor="middle">Normal &lt;150°C</text>
  </g>

  <path d="M 160 250 L 160 300 L 220 300" fill="none" stroke="#F87171" stroke-width="2"/>
  <circle cx="160" cy="245" r="4" fill="#EF4444"/>
  <text x="225" y="304" font-family="'Inter', sans-serif" font-size="10" font-weight="700" fill="#FCA5A5">Zona de Queima de Óleo por Desligamento Imediato</text>

  <rect x="25" y="325" width="550" height="48" rx="3" fill="#1C1917" stroke="#DC2626" stroke-width="1.5"/>
  <text x="40" y="344" font-family="'Inter', sans-serif" font-size="11" font-weight="800" fill="#EF4444">DIAGNÓSTICO OFICIAL: DEFEITO IMPROCEDENTE (FALHA OPERACIONAL)</text>
  <text x="40" y="360" font-family="'Inter', sans-serif" font-size="9.5" fill="#E7E5E4">Perda de têmpera do aço por cessação imediata de fluxo de lubrificação com motor em alta carga.</text>
</svg>`;
}

export function generateSiliconeRetornoSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="100%" height="100%">
  <defs>
    <linearGradient id="flangeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#64748B"/>
      <stop offset="100%" stop-color="#334155"/>
    </linearGradient>
  </defs>

  <rect width="600" height="400" fill="#0F172A"/>
  <rect x="15" y="15" width="570" height="370" fill="none" stroke="#F97316" stroke-width="1.5"/>

  <rect x="25" y="25" width="550" height="40" rx="4" fill="#431407" stroke="#EA580C" stroke-width="1"/>
  <text x="38" y="50" font-family="'Sora', sans-serif" font-weight="800" font-size="12.5" fill="#FED7AA">INSPEÇÃO DE MONTAGEM - FLANGE DE RETORNO DE ÓLEO</text>
  <text x="560" y="50" font-family="'JetBrains Mono', monospace" font-size="11" fill="#FDBA74" text-anchor="end">FOR-PIG-6.5</text>

  <rect x="100" y="90" width="400" height="70" rx="3" fill="url(#flangeGrad)" stroke="#CBD5E1" stroke-width="2"/>
  <text x="300" y="130" font-family="'Inter', sans-serif" font-size="12" font-weight="700" fill="#F8FAFC" text-anchor="middle">CARCAÇA CENTRAL DO TURBO (CHRA)</text>

  <rect x="260" y="160" width="80" height="120" fill="#1E293B" stroke="#94A3B8" stroke-width="1.5"/>
  <text x="300" y="242" font-family="'Inter', sans-serif" font-size="8.5" fill="#94A3B8" text-anchor="middle">Passagem de</text>
  <text x="300" y="255" font-family="'Inter', sans-serif" font-size="8.5" fill="#94A3B8" text-anchor="middle">Retorno p/ Cárter</text>

  <rect x="180" y="160" width="240" height="20" fill="#475467" stroke="#E2E8F0" stroke-width="1.5"/>
  <circle cx="210" cy="170" r="5" fill="#CBD5E1" stroke="#111827"/>
  <circle cx="390" cy="170" r="5" fill="#CBD5E1" stroke="#111827"/>

  <path d="M 245 160 Q 255 175 265 190 Q 275 170 285 180 Q 295 195 305 180 Q 320 200 335 185 Q 345 170 355 160 Z" fill="#EA580C" stroke="#C2410C" stroke-width="2"/>
  <circle cx="275" cy="205" r="8" fill="#F97316"/>
  <circle cx="315" cy="215" r="6" fill="#F97316"/>

  <line x1="275" y1="185" x2="160" y2="240" stroke="#F97316" stroke-width="2"/>
  <circle cx="275" cy="185" r="4" fill="#F97316"/>
  <rect x="60" y="240" width="180" height="45" rx="3" fill="#7C2D12" stroke="#EA580C" stroke-width="1"/>
  <text x="150" y="258" font-family="'Inter', sans-serif" font-size="10" font-weight="700" fill="#FFEDD5" text-anchor="middle">SILICONE RTV NÃO HOMOLOGADO</text>
  <text x="150" y="272" font-family="'Inter', sans-serif" font-size="8.5" fill="#FED7AA" text-anchor="middle">Excesso invadindo canal de escoamento</text>

  <line x1="325" y1="185" x2="440" y2="240" stroke="#EF4444" stroke-width="2"/>
  <circle cx="325" cy="185" r="4" fill="#EF4444"/>
  <rect x="360" y="240" width="180" height="45" rx="3" fill="#7F1D1D" stroke="#EF4444" stroke-width="1"/>
  <text x="450" y="258" font-family="'Inter', sans-serif" font-size="10" font-weight="700" fill="#FEE2E2" text-anchor="middle">RESTRIÇÃO DE DRENO DE ÓLEO</text>
  <text x="450" y="272" font-family="'Inter', sans-serif" font-size="8.5" fill="#FECACA" text-anchor="middle">Vazamento forçado pelos retentores</text>

  <rect x="25" y="315" width="550" height="55" rx="4" fill="#1E293B" stroke="#F97316" stroke-width="1.5"/>
  <text x="40" y="337" font-family="'Inter', sans-serif" font-size="11" font-weight="800" fill="#F97316">INFRAÇÃO ÀS DIRETRIZES TÉCNICAS BORGWARNER:</text>
  <text x="40" y="355" font-family="'Inter', sans-serif" font-size="10" fill="#E2E8F0">A BorgWarner proíbe expressamente colas e silicones líquidos nas conexões de óleo. Exige-se junta seca original.</text>
</svg>`;
}

export function generateSujidadeCompressorSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="100%" height="100%">
  <defs>
    <radialGradient id="inletGrad" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0F172A"/>
      <stop offset="60%" stop-color="#1E293B"/>
    <stop offset="100%" stop-color="#475467"/>
    </radialGradient>
    <linearGradient id="bladeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#E2E8F0"/>
      <stop offset="100%" stop-color="#64748B"/>
    </linearGradient>
  </defs>

  <rect width="600" height="400" fill="#0A0F1D"/>
  <rect x="15" y="15" width="570" height="370" fill="none" stroke="#EAB308" stroke-width="1.5"/>

  <rect x="25" y="25" width="550" height="40" rx="4" fill="#422006" stroke="#CA8A04" stroke-width="1"/>
  <text x="38" y="50" font-family="'Sora', sans-serif" font-weight="800" font-size="11.5" fill="#FEF08A">INSPEÇÃO DO ROTOR DO COMPRESSOR - CONTAMINAÇÃO / SUJIDADE</text>
  <text x="560" y="50" font-family="'JetBrains Mono', monospace" font-size="10.5" fill="#FDE047" text-anchor="end">FOR-PIG-6.6 · CÓDIGO CE</text>

  <circle cx="300" cy="190" r="110" fill="url(#inletGrad)" stroke="#CBD5E1" stroke-width="3"/>
  <circle cx="300" cy="190" r="85" fill="#0F172A" stroke="#94A3B8" stroke-width="1.5"/>

  <circle cx="300" cy="190" r="28" fill="#475467" stroke="#F8FAFC" stroke-width="2"/>
  <circle cx="300" cy="190" r="10" fill="#111827"/>

  <path d="M 300 162 C 310 130 330 115 350 110" stroke="url(#bladeGrad)" stroke-width="6" fill="none" stroke-linecap="round"/>
  <path d="M 326 178 C 355 170 375 160 385 145" stroke="url(#bladeGrad)" stroke-width="6" fill="none" stroke-linecap="round"/>
  <path d="M 326 202 C 350 215 365 235 370 255" stroke="url(#bladeGrad)" stroke-width="6" fill="none" stroke-linecap="round"/>
  <path d="M 300 218 C 305 245 315 265 330 275" stroke="url(#bladeGrad)" stroke-width="6" fill="none" stroke-linecap="round"/>
  <path d="M 274 202 C 250 220 230 230 215 235" stroke="url(#bladeGrad)" stroke-width="6" fill="none" stroke-linecap="round"/>
  <path d="M 274 178 C 245 170 225 155 215 135" stroke="url(#bladeGrad)" stroke-width="6" fill="none" stroke-linecap="round"/>

  <path d="M 230 115 Q 260 95 300 95 Q 340 100 370 120" stroke="#713F12" stroke-width="14" fill="none" stroke-opacity="0.8" stroke-linecap="round"/>
  <circle cx="350" cy="112" r="3" fill="#EAB308"/>
  <circle cx="360" cy="120" r="2" fill="#EAB308"/>
  <circle cx="340" cy="108" r="4" fill="#CA8A04"/>
  <circle cx="250" cy="110" r="3" fill="#CA8A04"/>

  <circle cx="350" cy="110" r="5" fill="#EF4444" stroke="#FFFFFF" stroke-width="1"/>
  <circle cx="385" cy="145" r="5" fill="#EF4444" stroke="#FFFFFF" stroke-width="1"/>

  <line x1="385" y1="145" x2="480" y2="120" stroke="#EF4444" stroke-width="2"/>
  <rect x="420" y="100" width="165" height="38" rx="3" fill="#7F1D1D" stroke="#EF4444" stroke-width="1"/>
  <text x="502" y="117" font-family="'Inter', sans-serif" font-size="9" font-weight="700" fill="#FEE2E2" text-anchor="middle">EROSÃO POR ABRASIVOS</text>
  <text x="502" y="129" font-family="'Inter', sans-serif" font-size="8" fill="#FECACA" text-anchor="middle">Palhetas picotadas por poeira</text>

  <line x1="280" y1="100" x2="160" y2="120" stroke="#CA8A04" stroke-width="2"/>
  <rect x="40" y="100" width="170" height="38" rx="3" fill="#713F12" stroke="#EAB308" stroke-width="1"/>
  <text x="125" y="117" font-family="'Inter', sans-serif" font-size="9" font-weight="700" fill="#FEF08A" text-anchor="middle">BORRA E ÓLEO VAPORIZADO</text>
  <text x="125" y="129" font-family="'Inter', sans-serif" font-size="8" fill="#FDE047" text-anchor="middle">Restrição no filtro de ar de admissão</text>

  <rect x="25" y="325" width="550" height="48" rx="3" fill="#1C1917" stroke="#CA8A04" stroke-width="1.5"/>
  <text x="40" y="344" font-family="'Inter', sans-serif" font-size="11" font-weight="800" fill="#FACC15">PARECER TÉCNICO: DESGASTE POR INGESTÃO DE CORPO ESTRANHO (CE)</text>
  <text x="40" y="360" font-family="'Inter', sans-serif" font-size="9.5" fill="#E7E5E4">Danos nas palhetas por passagem de partículas abrasivas na admissão do motor (filtro saturado/furado).</text>
</svg>`;
}

export function generateFallbackSvg(filename = 'evidencia.jpg', pn = '14879880000', sn = '2603 A 133561 022') {
  const safeFilename = escapeXml(filename);
  const safePn = escapeXml(pn);
  const safeSn = escapeXml(sn);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="100%" height="100%">
  <rect width="600" height="400" fill="#0A2540"/>
  <rect x="15" y="15" width="570" height="370" fill="none" stroke="#2563EB" stroke-width="2" stroke-dasharray="6 3"/>
  <text x="300" y="70" font-family="'Sora', sans-serif" font-weight="800" font-size="22" fill="#FFFFFF" text-anchor="middle">BORGWARNER BRASIL</text>
  <text x="300" y="95" font-family="'Inter', sans-serif" font-size="12" fill="#93C5FD" text-anchor="middle">Engenharia de Qualidade Fabril · Planta de Itatiba/SP</text>

  <rect x="60" y="130" width="480" height="150" rx="6" fill="#1E293B" stroke="#3B82F6" stroke-width="1.5"/>
  <text x="300" y="165" font-family="'Inter', sans-serif" font-size="12" font-weight="700" fill="#60A5FA" text-anchor="middle">REGISTRO DE EVIDÊNCIA TÉCNICA OFICIAL</text>
  <text x="300" y="200" font-family="'JetBrains Mono', monospace" font-size="18" font-weight="800" fill="#F8FAFC" text-anchor="middle">${safeFilename}</text>
  <text x="300" y="235" font-family="'JetBrains Mono', monospace" font-size="12" fill="#94A3B8" text-anchor="middle">P/N: ${safePn} · S/N: ${safeSn}</text>

  <rect x="60" y="310" width="480" height="45" rx="4" fill="#065F46" stroke="#10B981" stroke-width="1"/>
  <text x="300" y="337" font-family="'Inter', sans-serif" font-size="11" font-weight="700" fill="#ECFDF5" text-anchor="middle">PADRÃO OFICIAL DE ENGENHARIA BORGWARNER</text>
</svg>`;
}

export function generateVistaGeralChraSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="100%" height="100%">
  <defs>
    <linearGradient id="chraBg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#0B132B"/>
      <stop offset="100%" stop-color="#1E293B"/>
    </linearGradient>
    <linearGradient id="castIron" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#64748B"/>
      <stop offset="50%" stop-color="#475467"/>
      <stop offset="100%" stop-color="#334155"/>
    </linearGradient>
    <linearGradient id="inconelWheel" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#94A3B8"/>
      <stop offset="50%" stop-color="#CBD5E1"/>
      <stop offset="100%" stop-color="#475467"/>
    </linearGradient>
    <linearGradient id="billetComp" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#F8FAFC"/>
      <stop offset="50%" stop-color="#CBD5E1"/>
      <stop offset="100%" stop-color="#94A3B8"/>
    </linearGradient>
    <pattern id="chraGrid" width="20" height="20" patternUnits="userSpaceOnUse">
      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#334155" stroke-width="0.5" stroke-opacity="0.45"/>
    </pattern>
  </defs>

  <rect width="600" height="400" fill="url(#chraBg)"/>
  <rect width="600" height="400" fill="url(#chraGrid)"/>
  <rect x="12" y="12" width="576" height="376" fill="none" stroke="#38BDF8" stroke-width="1.5" stroke-opacity="0.6"/>

  <rect x="22" y="22" width="556" height="40" rx="4" fill="#0A2540" stroke="#1D4ED8" stroke-width="1"/>
  <text x="36" y="47" font-family="'Sora', sans-serif" font-weight="800" font-size="12" fill="#38BDF8">CONJUNTO CENTRAL ROTATIVO (CHRA) EM BANCADA METROLÓGICA</text>
  <text x="560" y="47" font-family="'JetBrains Mono', monospace" font-size="11" fill="#93C5FD" text-anchor="end">FOR-PIG-6.1</text>

  <polygon points="210,295 250,295 250,245 230,265 210,245" fill="#1E3A8A" stroke="#60A5FA" stroke-width="1.5"/>
  <polygon points="350,295 390,295 390,245 370,265 350,245" fill="#1E3A8A" stroke="#60A5FA" stroke-width="1.5"/>
  <rect x="140" y="295" width="320" height="14" rx="2" fill="#334155" stroke="#94A3B8" stroke-width="1.5"/>

  <rect x="95" y="182" width="410" height="26" rx="2" fill="#E2E8F0" stroke="#475467" stroke-width="1.5"/>

  <path d="M 195 125 L 405 125 L 420 155 L 420 235 L 405 265 L 195 265 L 180 235 L 180 155 Z" fill="url(#castIron)" stroke="#E2E8F0" stroke-width="2"/>
  <rect x="195" y="170" width="210" height="50" fill="#0F172A" stroke="#64748B" stroke-width="1"/>
  <rect x="195" y="183" width="210" height="24" fill="#CBD5E1" stroke="#334155" stroke-width="1"/>

  <rect x="225" y="172" width="42" height="10" rx="1" fill="#F59E0B" stroke="#FEF3C7" stroke-width="1"/>
  <rect x="225" y="208" width="42" height="10" rx="1" fill="#F59E0B" stroke="#FEF3C7" stroke-width="1"/>
  <rect x="325" y="172" width="42" height="10" rx="1" fill="#F59E0B" stroke="#FEF3C7" stroke-width="1"/>
  <rect x="325" y="208" width="42" height="10" rx="1" fill="#F59E0B" stroke="#FEF3C7" stroke-width="1"/>
  <rect x="378" y="160" width="14" height="70" rx="2" fill="#D97706" stroke="#FEF3C7" stroke-width="1"/>

  <rect x="282" y="105" width="36" height="22" fill="#475467" stroke="#CBD5E1" stroke-width="1.5"/>
  <path d="M 300 88 L 300 120" stroke="#FACC15" stroke-width="3"/>
  <text x="300" y="82" font-family="'JetBrains Mono', monospace" font-size="9" font-weight="700" fill="#FACC15" text-anchor="middle">ENTRADA DE ÓLEO (M12x1.5)</text>

  <rect x="275" y="265" width="50" height="20" fill="#475467" stroke="#CBD5E1" stroke-width="1.5"/>

  <path d="M 85 150 L 145 130 L 165 168 L 165 222 L 145 260 L 85 240 Z" fill="url(#inconelWheel)" stroke="#F8FAFC" stroke-width="2"/>
  <line x1="100" y1="162" x2="152" y2="152" stroke="#1E293B" stroke-width="2.5"/>
  <line x1="100" y1="182" x2="155" y2="178" stroke="#1E293B" stroke-width="2.5"/>
  <line x1="100" y1="205" x2="155" y2="210" stroke="#1E293B" stroke-width="2.5"/>
  <line x1="100" y1="226" x2="152" y2="236" stroke="#1E293B" stroke-width="2.5"/>

  <path d="M 435 165 L 455 126 L 515 152 L 515 238 L 455 264 L 435 225 Z" fill="url(#billetComp)" stroke="#0F172A" stroke-width="2"/>
  <line x1="448" y1="150" x2="502" y2="165" stroke="#334155" stroke-width="2"/>
  <line x1="445" y1="175" x2="505" y2="185" stroke="#334155" stroke-width="2"/>
  <line x1="445" y1="215" x2="505" y2="205" stroke="#334155" stroke-width="2"/>
  <line x1="448" y1="240" x2="502" y2="225" stroke="#334155" stroke-width="2"/>

  <line x1="120" y1="138" x2="90" y2="95" stroke="#38BDF8" stroke-width="1.5"/>
  <circle cx="120" cy="138" r="3" fill="#38BDF8"/>
  <text x="90" y="88" font-family="'Inter', sans-serif" font-size="9.5" font-weight="700" fill="#BAE6FD" text-anchor="middle">ROTOR TURBINA INCONEL</text>

  <line x1="480" y1="138" x2="505" y2="95" stroke="#38BDF8" stroke-width="1.5"/>
  <circle cx="480" cy="138" r="3" fill="#38BDF8"/>
  <text x="500" y="88" font-family="'Inter', sans-serif" font-size="9.5" font-weight="700" fill="#BAE6FD" text-anchor="middle">ROTOR COMPRESSOR BILLET</text>

  <line x1="385" y1="160" x2="435" y2="112" stroke="#FBBF24" stroke-width="1.5"/>
  <circle cx="385" cy="160" r="3" fill="#FBBF24"/>
  <text x="435" y="106" font-family="'Inter', sans-serif" font-size="9" font-weight="700" fill="#FDE68A" text-anchor="middle">COLAR AXIAL</text>

  <rect x="22" y="325" width="556" height="50" rx="4" fill="#064E3B" stroke="#10B981" stroke-width="1.5"/>
  <text x="38" y="346" font-family="'Inter', sans-serif" font-size="11" font-weight="800" fill="#6EE7B7">INSPEÇÃO EXTERNA E CONJUNTO ROTATIVO: SEM AVARIAS EXTERNAS (CONFORME)</text>
  <text x="38" y="363" font-family="'JetBrains Mono', monospace" font-size="9.5" fill="#D1FAE5">Rotores íntegros, ausência de impacto externo e carcaça central sem sinais de superaquecimento.</text>
</svg>`;
}

export function generatePlaquetaHe200vgSvg(pn = '13879880033', sn = '2603 A 198420 015') {
  const safePn = escapeXml(pn);
  const safeSn = escapeXml(sn);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="100%" height="100%">
  <defs>
    <linearGradient id="heavyPlateGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#CBD5E1"/>
      <stop offset="25%" stop-color="#E2E8F0"/>
      <stop offset="50%" stop-color="#94A3B8"/>
      <stop offset="75%" stop-color="#F1F5F9"/>
      <stop offset="100%" stop-color="#64748B"/>
    </linearGradient>
    <linearGradient id="heavyRivet" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#64748B"/>
      <stop offset="50%" stop-color="#CBD5E1"/>
      <stop offset="100%" stop-color="#1E293B"/>
    </linearGradient>
  </defs>

  <rect width="600" height="400" fill="#0F172A"/>
  <rect x="18" y="18" width="564" height="364" rx="10" fill="url(#heavyPlateGrad)" stroke="#334155" stroke-width="3"/>
  <rect x="28" y="28" width="544" height="344" rx="6" fill="none" stroke="#0B1F2A" stroke-width="1.5" stroke-dasharray="6 3"/>

  <circle cx="42" cy="42" r="7" fill="url(#heavyRivet)" stroke="#0F172A" stroke-width="1.5"/>
  <circle cx="558" cy="42" r="7" fill="url(#heavyRivet)" stroke="#0F172A" stroke-width="1.5"/>
  <circle cx="42" cy="358" r="7" fill="url(#heavyRivet)" stroke="#0F172A" stroke-width="1.5"/>
  <circle cx="558" cy="358" r="7" fill="url(#heavyRivet)" stroke="#0F172A" stroke-width="1.5"/>

  <rect x="38" y="38" width="524" height="54" rx="4" fill="#0B1F2A"/>
  <text x="54" y="72" font-family="'Sora', 'Arial Black', sans-serif" font-weight="900" font-size="24" fill="#FFFFFF" letter-spacing="2.5">BORGWARNER</text>
  <text x="435" y="61" font-family="'Inter', Arial, sans-serif" font-weight="800" font-size="11" fill="#38BDF8" text-anchor="middle">COMMERCIAL DIESEL · LINHA PESADA</text>
  <text x="435" y="78" font-family="'JetBrains Mono', monospace" font-size="9.5" fill="#CBD5E1" text-anchor="middle">FOR-PIG-6.2 · PLANTA ITATIBA/SP</text>

  <rect x="38" y="102" width="345" height="68" rx="4" fill="#FFFFFF" stroke="#64748B" stroke-width="1.5"/>
  <text x="50" y="120" font-family="'Inter', Arial, sans-serif" font-size="10" font-weight="700" fill="#475467">PART NUMBER (P/N BORGWARNER):</text>
  <text x="50" y="154" font-family="'JetBrains Mono', monospace" font-size="22" font-weight="800" fill="#0B1F2A" letter-spacing="1.5">${safePn}</text>

  <rect x="38" y="180" width="345" height="68" rx="4" fill="#FFFFFF" stroke="#64748B" stroke-width="1.5"/>
  <text x="50" y="198" font-family="'Inter', Arial, sans-serif" font-size="10" font-weight="700" fill="#475467">SERIAL NUMBER (S/N RASTREABILIDADE):</text>
  <text x="50" y="232" font-family="'JetBrains Mono', monospace" font-size="18" font-weight="800" fill="#0B1F2A" letter-spacing="1">${safeSn}</text>

  <rect x="38" y="258" width="345" height="68" rx="4" fill="#FFFFFF" stroke="#64748B" stroke-width="1.5"/>
  <text x="50" y="276" font-family="'Inter', Arial, sans-serif" font-size="10" font-weight="700" fill="#475467">MODELO TÉCNICO / FAMÍLIA:</text>
  <text x="50" y="308" font-family="'JetBrains Mono', monospace" font-size="15.5" font-weight="800" fill="#0B1F2A">TURBO HE200VG / R2S EURO VI</text>

  <rect x="395" y="102" width="167" height="146" rx="4" fill="#FFFFFF" stroke="#64748B" stroke-width="1.5"/>
  <text x="478" y="120" font-family="'Inter', Arial, sans-serif" font-size="9.5" font-weight="800" fill="#334155" text-anchor="middle">DATAMATRIX 2D OEM</text>

  <g transform="translate(415, 130)">
    <rect x="0" y="0" width="48" height="48" fill="none" stroke="#0F172A" stroke-width="3"/>
    <rect x="6" y="6" width="8" height="8" fill="#0F172A"/>
    <rect x="20" y="6" width="8" height="8" fill="#0F172A"/>
    <rect x="34" y="12" width="8" height="8" fill="#0F172A"/>
    <rect x="12" y="18" width="12" height="8" fill="#0F172A"/>
    <rect x="6" y="30" width="10" height="10" fill="#0F172A"/>
    <rect x="24" y="26" width="16" height="8" fill="#0F172A"/>
    <rect x="30" y="36" width="10" height="6" fill="#0F172A"/>
  </g>
  <g transform="translate(475, 130)">
    <rect x="0" y="0" width="3" height="48" fill="#0F172A"/>
    <rect x="6" y="0" width="2" height="48" fill="#0F172A"/>
    <rect x="11" y="0" width="5" height="48" fill="#0F172A"/>
    <rect x="19" y="0" width="2" height="48" fill="#0F172A"/>
    <rect x="24" y="0" width="4" height="48" fill="#0F172A"/>
    <rect x="31" y="0" width="2" height="48" fill="#0F172A"/>
    <rect x="36" y="0" width="6" height="48" fill="#0F172A"/>
    <rect x="45" y="0" width="3" height="48" fill="#0F172A"/>
    <rect x="51" y="0" width="2" height="48" fill="#0F172A"/>
    <rect x="56" y="0" width="4" height="48" fill="#0F172A"/>
  </g>
  <text x="478" y="200" font-family="'JetBrains Mono', monospace" font-size="9.5" font-weight="700" fill="#0F172A" text-anchor="middle">BW-OEM-HE200VG</text>
  <text x="478" y="232" font-family="'JetBrains Mono', monospace" font-size="10" font-weight="800" fill="#0D9488" text-anchor="middle">SÉRIE VALIDADA SAP</text>

  <rect x="395" y="258" width="167" height="68" rx="4" fill="#ECFDF5" stroke="#0D9488" stroke-width="2"/>
  <text x="478" y="282" font-family="'Inter', Arial, sans-serif" font-size="9.5" font-weight="800" fill="#065F46" text-anchor="middle">LOTE RASTREADO · ITATIBA/SP</text>
  <text x="478" y="300" font-family="'Inter', Arial, sans-serif" font-size="9" font-weight="700" fill="#047857" text-anchor="middle">GARANTIA OEM BORGWARNER</text>
  <text x="478" y="315" font-family="'JetBrains Mono', monospace" font-size="9" fill="#065F46" text-anchor="middle">CONFERÊNCIA: APROVADA</text>

  <text x="300" y="352" font-family="'Inter', Arial, sans-serif" font-size="9.5" font-weight="700" fill="#1E293B" text-anchor="middle">FOR-PIG-6.2 · PLAQUETA IDENTIFICADORA BORGWARNER (LINHA PESADA)</text>
</svg>`;
}

export function generateMetrologiaMancalDpSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="100%" height="100%">
  <defs>
    <pattern id="metroGrid" width="20" height="20" patternUnits="userSpaceOnUse">
      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1E3A8A" stroke-width="0.6" stroke-opacity="0.5"/>
    </pattern>
  </defs>

  <rect width="600" height="400" fill="#081024"/>
  <rect width="600" height="400" fill="url(#metroGrid)"/>
  <rect x="14" y="14" width="572" height="372" fill="none" stroke="#38BDF8" stroke-width="1.5"/>

  <rect x="24" y="24" width="552" height="40" rx="4" fill="#0F2942" stroke="#0284C7" stroke-width="1"/>
  <text x="38" y="49" font-family="'Sora', sans-serif" font-weight="800" font-size="11.5" fill="#7DD3FC">METROLOGIA DIMENSIONAL - ALOJAMENTO DO MANCAL (CÓDIGO DP)</text>
  <text x="560" y="49" font-family="'JetBrains Mono', monospace" font-size="11" fill="#38BDF8" text-anchor="end">FOR-PIG-6.3</text>

  <circle cx="185" cy="195" r="95" fill="#334155" stroke="#94A3B8" stroke-width="3"/>
  <circle cx="185" cy="195" r="58" fill="#0B132B" stroke="#E2E8F0" stroke-width="2"/>
  <circle cx="185" cy="195" r="64" fill="none" stroke="#EF4444" stroke-width="2" stroke-dasharray="5 3"/>

  <rect x="177" y="80" width="16" height="115" fill="#CBD5E1" stroke="#0F172A" stroke-width="1.5"/>
  <circle cx="185" cy="195" r="14" fill="#0284C7" stroke="#F8FAFC" stroke-width="2"/>
  <line x1="127" y1="195" x2="171" y2="195" stroke="#38BDF8" stroke-width="3"/>
  <line x1="199" y1="195" x2="243" y2="195" stroke="#38BDF8" stroke-width="3"/>
  <polygon points="127,195 136,190 136,200" fill="#EF4444"/>
  <polygon points="243,195 234,190 234,200" fill="#EF4444"/>

  <text x="185" y="232" font-family="'JetBrains Mono', monospace" font-size="10" font-weight="700" fill="#FCA5A5" text-anchor="middle">Ø 15.908 mm</text>
  <text x="185" y="308" font-family="'Inter', sans-serif" font-size="10" font-weight="700" fill="#93C5FD" text-anchor="middle">SONDA PNEUMÁTICA / SÚBITO 0.001 mm</text>

  <rect x="315" y="82" width="255" height="225" rx="6" fill="#0F172A" stroke="#38BDF8" stroke-width="2"/>
  <rect x="328" y="95" width="229" height="28" rx="3" fill="#1E293B"/>
  <text x="442" y="114" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="800" fill="#38BDF8" text-anchor="middle">TELEMETRIA METROLOGIA 3D</text>

  <rect x="328" y="134" width="229" height="48" rx="4" fill="#064E3B" stroke="#10B981" stroke-width="1"/>
  <text x="338" y="151" font-family="'Inter', sans-serif" font-size="9.5" font-weight="700" fill="#A7F3D0">COTA NOMINAL DE PROJETO:</text>
  <text x="338" y="172" font-family="'JetBrains Mono', monospace" font-size="13.5" font-weight="800" fill="#ECFDF5">NOMINAL: Ø 15.880 mm (±0.005)</text>

  <rect x="328" y="192" width="229" height="52" rx="4" fill="#7F1D1D" stroke="#EF4444" stroke-width="1.5"/>
  <text x="338" y="209" font-family="'Inter', sans-serif" font-size="9.5" font-weight="700" fill="#FECACA">LEITURA ENCONTRADA EM BANCADA:</text>
  <text x="338" y="231" font-family="'JetBrains Mono', monospace" font-size="12.5" font-weight="800" fill="#FFFFFF">ENCONTRADO: Ø 15.908 mm</text>

  <rect x="328" y="254" width="229" height="40" rx="4" fill="#451A03" stroke="#F59E0B" stroke-width="1"/>
  <text x="442" y="271" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="800" fill="#FDE68A" text-anchor="middle">DESVIO +0.028 mm (FORA DE TOL.)</text>
  <text x="442" y="286" font-family="'Inter', sans-serif" font-size="9" fill="#FCD34D" text-anchor="middle">Folga radial excessiva por usinagem de origem</text>

  <rect x="24" y="325" width="552" height="50" rx="4" fill="#064E3B" stroke="#10B981" stroke-width="1.5"/>
  <text x="38" y="346" font-family="'Inter', sans-serif" font-size="11" font-weight="800" fill="#34D399">DIAGNÓSTICO OFICIAL: GARANTIA PROCEDENTE — DESVIO DE USINAGEM FABRIL (DP)</text>
  <text x="38" y="363" font-family="'Inter', sans-serif" font-size="9.5" fill="#D1FAE5">Constatada variação dimensional no diâmetro interno do alojamento do mancal acima da especificação BorgWarner.</text>
</svg>`;
}

export function generateMetalografiaTrincaDmSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="100%" height="100%">
  <defs>
    <radialGradient id="microscopeView" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#E2E8F0"/>
      <stop offset="75%" stop-color="#94A3B8"/>
      <stop offset="95%" stop-color="#334155"/>
      <stop offset="100%" stop-color="#0F172A"/>
    </radialGradient>
  </defs>

  <rect width="600" height="400" fill="#090D16"/>
  <rect x="14" y="14" width="572" height="372" fill="none" stroke="#8B5CF6" stroke-width="1.5"/>

  <rect x="24" y="24" width="552" height="40" rx="4" fill="#2E1065" stroke="#7C3AED" stroke-width="1"/>
  <text x="38" y="49" font-family="'Sora', sans-serif" font-weight="800" font-size="11.5" fill="#DDD6FE">ENSAIO METALOGRÁFICO 200x - MICROTRINCA DE MATERIAL (CÓDIGO DM)</text>
  <text x="560" y="49" font-family="'JetBrains Mono', monospace" font-size="11" fill="#C4B5FD" text-anchor="end">FOR-PIG-6.4</text>

  <circle cx="195" cy="195" r="108" fill="url(#microscopeView)" stroke="#7C3AED" stroke-width="4"/>
  <path d="M 120 145 L 165 160 L 185 125 M 165 160 L 155 215 L 110 230 M 155 215 L 215 235 L 265 205 L 245 150 L 185 125" fill="none" stroke="#64748B" stroke-width="1.2"/>
  <path d="M 215 235 L 205 285 M 265 205 L 290 230" fill="none" stroke="#64748B" stroke-width="1.2"/>

  <ellipse cx="190" cy="188" rx="12" ry="7" fill="#1E293B" stroke="#DC2626" stroke-width="2"/>
  <path d="M 142 162 L 165 178 L 190 188 L 218 196 L 238 214 L 256 218" fill="none" stroke="#DC2626" stroke-width="3.5" stroke-linecap="round"/>

  <line x1="87" y1="195" x2="303" y2="195" stroke="#0F172A" stroke-width="0.8" stroke-dasharray="4 3"/>
  <line x1="195" y1="87" x2="195" y2="303" stroke="#0F172A" stroke-width="0.8" stroke-dasharray="4 3"/>

  <rect x="145" y="262" width="100" height="22" rx="3" fill="#0F172A" fill-opacity="0.85"/>
  <line x1="158" y1="270" x2="208" y2="270" stroke="#38BDF8" stroke-width="2.5"/>
  <text x="226" y="276" font-family="'JetBrains Mono', monospace" font-size="9.5" font-weight="700" fill="#38BDF8" text-anchor="middle">500 µm</text>

  <rect x="330" y="85" width="242" height="218" rx="6" fill="#111827" stroke="#6D28D9" stroke-width="1.5"/>
  <text x="451" y="110" font-family="'Inter', sans-serif" font-size="11" font-weight="800" fill="#C4B5FD" text-anchor="middle">LAUDO LABORATORIAL METALÚRGICO</text>

  <rect x="344" y="124" width="214" height="52" rx="4" fill="#7F1D1D" stroke="#EF4444" stroke-width="1.5"/>
  <text x="451" y="144" font-family="'Inter', sans-serif" font-size="9.2" font-weight="800" fill="#FEE2E2" text-anchor="middle">TRINCA INTERNA DE FUNDIÇÃO: 1.42 mm</text>
  <text x="451" y="162" font-family="'JetBrains Mono', monospace" font-size="9" fill="#FECACA" text-anchor="middle">Inclusão não-metálica subsuperficial</text>

  <text x="346" y="198" font-family="'JetBrains Mono', monospace" font-size="9.5" fill="#E2E8F0">Ampliação Óptica: 200x (Nital 2%)</text>
  <text x="346" y="218" font-family="'JetBrains Mono', monospace" font-size="9.5" fill="#E2E8F0">Liga: Inconel 713C / Aço 4140</text>
  <text x="346" y="238" font-family="'JetBrains Mono', monospace" font-size="9.5" fill="#E2E8F0">Propagação: Fadiga de alto ciclo</text>
  <text x="346" y="258" font-family="'JetBrains Mono', monospace" font-size="9.5" fill="#34D399">Uso/Lubrificação: Isento de culpa</text>

  <line x1="218" y1="196" x2="344" y2="150" stroke="#EF4444" stroke-width="2"/>
  <circle cx="218" cy="196" r="4" fill="#EF4444"/>

  <rect x="24" y="325" width="552" height="50" rx="4" fill="#064E3B" stroke="#10B981" stroke-width="1.5"/>
  <text x="38" y="346" font-family="'Inter', sans-serif" font-size="10.5" font-weight="800" fill="#34D399">DIAGNÓSTICO OFICIAL: GARANTIA PROCEDENTE - ANOMALIA METALÚRGICA DE LOTE (DM)</text>
  <text x="38" y="363" font-family="'Inter', sans-serif" font-size="9.5" fill="#D1FAE5">Identificada descontinuidade interna originada na fundição da matéria-prima, sem relação com operação externa.</text>
</svg>`;
}

export function generateGaleriaOleoConformeSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="100%" height="100%">
  <rect width="600" height="400" fill="#0A1628"/>
  <rect x="14" y="14" width="572" height="372" fill="none" stroke="#10B981" stroke-width="1.5"/>

  <rect x="24" y="24" width="552" height="40" rx="4" fill="#064E3B" stroke="#10B981" stroke-width="1"/>
  <text x="38" y="49" font-family="'Sora', sans-serif" font-weight="800" font-size="12" fill="#A7F3D0">INSPEÇÃO ENDOSCÓPICA - GALERIAS DE LUBRIFICAÇÃO LIMPAS</text>
  <text x="560" y="49" font-family="'JetBrains Mono', monospace" font-size="11" fill="#6EE7B7" text-anchor="end">FOR-PIG-6.5</text>

  <rect x="120" y="88" width="360" height="72" rx="4" fill="#475467" stroke="#E2E8F0" stroke-width="2"/>
  <text x="300" y="116" font-family="'Inter', sans-serif" font-size="11" font-weight="800" fill="#F8FAFC" text-anchor="middle">GALERIA INTERNA DO CONJUNTO CENTRAL (CHRA)</text>

  <rect x="255" y="130" width="90" height="150" fill="#0F172A" stroke="#CBD5E1" stroke-width="2"/>

  <line x1="280" y1="145" x2="280" y2="255" stroke="#10B981" stroke-width="3.5"/>
  <polygon points="274,250 280,264 286,250" fill="#10B981"/>
  <line x1="320" y1="145" x2="320" y2="255" stroke="#10B981" stroke-width="3.5"/>
  <polygon points="314,250 320,264 326,250" fill="#10B981"/>

  <rect x="175" y="160" width="250" height="14" rx="2" fill="#94A3B8" stroke="#34D399" stroke-width="2"/>
  <circle cx="205" cy="167" r="4" fill="#0F172A"/>
  <circle cx="395" cy="167" r="4" fill="#0F172A"/>

  <line x1="275" y1="205" x2="175" y2="225" stroke="#10B981" stroke-width="2"/>
  <circle cx="275" cy="205" r="4" fill="#10B981"/>
  <rect x="32" y="200" width="200" height="55" rx="4" fill="#064E3B" stroke="#10B981" stroke-width="1.5"/>
  <text x="132" y="222" font-family="'Inter', sans-serif" font-size="9" font-weight="800" fill="#ECFDF5" text-anchor="middle">FLUXO DE ÓLEO 100% DESOBSTRUÍDO</text>
  <text x="132" y="238" font-family="'Inter', sans-serif" font-size="8.5" fill="#A7F3D0" text-anchor="middle">Zero coqueificação / Sem borra</text>

  <line x1="395" y1="167" x2="455" y2="200" stroke="#38BDF8" stroke-width="2"/>
  <circle cx="395" cy="167" r="4" fill="#38BDF8"/>
  <rect x="362" y="200" width="208" height="55" rx="4" fill="#0F2942" stroke="#38BDF8" stroke-width="1.5"/>
  <text x="466" y="222" font-family="'Inter', sans-serif" font-size="8" font-weight="800" fill="#E0F2FE" text-anchor="middle">JUNTA METÁLICA ORIGINAL SECA - SEM SILICONE</text>
  <text x="466" y="238" font-family="'Inter', sans-serif" font-size="8.5" fill="#BAE6FD" text-anchor="middle">Montagem em estrita conformidade OEM</text>

  <rect x="24" y="325" width="552" height="50" rx="4" fill="#064E3B" stroke="#10B981" stroke-width="1.5"/>
  <text x="38" y="346" font-family="'Inter', sans-serif" font-size="11" font-weight="800" fill="#34D399">CONDIÇÃO DE MONTAGEM E LUBRIFICAÇÃO DO MOTOR: 100% CONFORME</text>
  <text x="38" y="363" font-family="'Inter', sans-serif" font-size="9.5" fill="#D1FAE5">Paredes metálicas limpas, ausência de contaminantes e aplicação correta de junta metálica original.</text>
</svg>`;
}

export function generateAtuadorEletronicoDaSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="100%" height="100%">
  <rect width="600" height="400" fill="#0B1120"/>
  <rect x="14" y="14" width="572" height="372" fill="none" stroke="#38BDF8" stroke-width="1.5"/>

  <rect x="24" y="24" width="552" height="40" rx="4" fill="#0F2942" stroke="#0284C7" stroke-width="1"/>
  <text x="38" y="49" font-family="'Sora', sans-serif" font-weight="800" font-size="11.5" fill="#38BDF8">BANCADA ELETRÔNICA CAN - ATUADOR ELETRÔNICO VTG (CÓDIGO DA)</text>
  <text x="560" y="49" font-family="'JetBrains Mono', monospace" font-size="11" fill="#93C5FD" text-anchor="end">FOR-PIG-6.6</text>

  <rect x="35" y="82" width="245" height="220" rx="8" fill="#1E293B" stroke="#94A3B8" stroke-width="2"/>
  <rect x="50" y="97" width="215" height="190" rx="4" fill="#064E3B" stroke="#10B981" stroke-width="1.5"/>
  <text x="157" y="114" font-family="'JetBrains Mono', monospace" font-size="9.5" font-weight="700" fill="#A7F3D0" text-anchor="middle">PLACA PCB - CONTROLADOR VTG 24V</text>

  <circle cx="110" cy="185" r="38" fill="#475467" stroke="#CBD5E1" stroke-width="2" stroke-dasharray="6 3"/>
  <circle cx="110" cy="185" r="14" fill="#0F172A" stroke="#F8FAFC" stroke-width="1.5"/>
  <text x="110" y="238" font-family="'Inter', sans-serif" font-size="8.5" font-weight="700" fill="#E2E8F0" text-anchor="middle">SETOR DENTADO VTG</text>

  <rect x="172" y="155" width="68" height="46" rx="3" fill="#7F1D1D" stroke="#EF4444" stroke-width="2"/>
  <text x="206" y="176" font-family="'JetBrains Mono', monospace" font-size="9" font-weight="800" fill="#FEE2E2" text-anchor="middle">IC HALL PWM</text>
  <text x="206" y="191" font-family="'JetBrains Mono', monospace" font-size="8" fill="#FCA5A5" text-anchor="middle">ERR_OPEN_CKT</text>

  <rect x="300" y="82" width="270" height="220" rx="6" fill="#090D16" stroke="#334155" stroke-width="2"/>
  <text x="435" y="104" font-family="'JetBrains Mono', monospace" font-size="10" font-weight="800" fill="#38BDF8" text-anchor="middle">OSCILOSCÓPIO CAN J1939 / SINAL PWM</text>

  <line x1="320" y1="215" x2="550" y2="215" stroke="#334155" stroke-width="1"/>
  <polyline points="320,195 360,150 410,150 450,180 500,145 550,145" fill="none" stroke="#10B981" stroke-width="2" stroke-dasharray="4 2"/>
  <polyline points="320,195 360,152 395,152 400,212 455,212 460,148 490,212 550,212" fill="none" stroke="#EF4444" stroke-width="2.5"/>

  <rect x="315" y="232" width="242" height="54" rx="4" fill="#7F1D1D" stroke="#EF4444" stroke-width="1.5"/>
  <text x="436" y="252" font-family="'Inter', sans-serif" font-size="8" font-weight="800" fill="#FEE2E2" text-anchor="middle">FALHA NO SENSOR HALL INTERNO - SINAL PWM INTERMITENTE</text>
  <text x="436" y="270" font-family="'JetBrains Mono', monospace" font-size="8.5" fill="#FECACA" text-anchor="middle">Perda de feedback de posição aos 85°C (Solda Fria CI)</text>

  <rect x="24" y="325" width="552" height="50" rx="4" fill="#064E3B" stroke="#10B981" stroke-width="1.5"/>
  <text x="38" y="346" font-family="'Inter', sans-serif" font-size="10.5" font-weight="800" fill="#34D399">DIAGNÓSTICO OFICIAL: GARANTIA PROCEDENTE - FALHA ELETRÔNICA INTERNA (DA)</text>
  <text x="38" y="363" font-family="'Inter', sans-serif" font-size="9.5" fill="#D1FAE5">Queda intermitente do sinal Hall interno comprovada em bancada térmica BorgWarner. Sem avaria externa.</text>
</svg>`;
}

export function generateFolgaAxialRelogioSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="100%" height="100%">
  <rect width="600" height="400" fill="#0F172A"/>
  <rect x="14" y="14" width="572" height="372" fill="none" stroke="#F59E0B" stroke-width="1.5"/>

  <rect x="24" y="24" width="552" height="40" rx="4" fill="#451A03" stroke="#D97706" stroke-width="1"/>
  <text x="38" y="49" font-family="'Sora', sans-serif" font-weight="800" font-size="11" fill="#FDE68A">EVIDÊNCIA DE CAMPO · MEDIÇÃO DE FOLGA AXIAL COM RELÓGIO COMPARADOR (CÓDIGO FA)</text>

  <rect x="45" y="155" width="150" height="90" rx="6" fill="#475467" stroke="#CBD5E1" stroke-width="2"/>
  <rect x="195" y="182" width="55" height="36" rx="2" fill="#94A3B8" stroke="#F8FAFC" stroke-width="2"/>
  <text x="120" y="204" font-family="'Inter', sans-serif" font-size="10" font-weight="800" fill="#F8FAFC" text-anchor="middle">PONTA DO EIXO</text>

  <line x1="250" y1="200" x2="320" y2="200" stroke="#38BDF8" stroke-width="4"/>
  <circle cx="250" cy="200" r="5" fill="#EF4444"/>
  <text x="225" y="166" font-family="'JetBrains Mono', monospace" font-size="10" font-weight="800" fill="#FBBF24" text-anchor="middle">&lt;-- 0.42 mm --&gt;</text>

  <circle cx="385" cy="185" r="78" fill="#F8FAFC" stroke="#334155" stroke-width="6"/>
  <circle cx="385" cy="185" r="66" fill="none" stroke="#64748B" stroke-width="1" stroke-dasharray="3 3"/>
  <text x="385" y="135" font-family="'JetBrains Mono', monospace" font-size="10" font-weight="800" fill="#0F172A" text-anchor="middle">0.01 mm</text>
  <line x1="385" y1="185" x2="438" y2="215" stroke="#DC2626" stroke-width="3.5" stroke-linecap="round"/>
  <circle cx="385" cy="185" r="7" fill="#0F172A"/>
  <rect x="348" y="218" width="74" height="24" rx="3" fill="#0F172A"/>
  <text x="385" y="234" font-family="'JetBrains Mono', monospace" font-size="12" font-weight="800" fill="#EF4444" text-anchor="middle">0.42 mm</text>

  <rect x="45" y="268" width="510" height="44" rx="4" fill="#1E293B" stroke="#F59E0B" stroke-width="1.5"/>
  <text x="65" y="295" font-family="'JetBrains Mono', monospace" font-size="12" font-weight="800" fill="#FCA5A5">FOLGA AXIAL MEDIDA: 0.42 mm</text>
  <text x="535" y="295" font-family="'JetBrains Mono', monospace" font-size="12" font-weight="800" fill="#34D399" text-anchor="end">LIMITE MÁXIMO BORGWARNER: 0.09 mm</text>

  <rect x="24" y="325" width="552" height="50" rx="4" fill="#1C1917" stroke="#F59E0B" stroke-width="1.5"/>
  <text x="38" y="346" font-family="'Inter', sans-serif" font-size="10.5" font-weight="800" fill="#FBBF24">EVIDÊNCIA DE ABERTURA (DISTRIBUIDOR): EXCESSO DE FOLGA AXIAL E RADIAL (FA/FR)</text>
  <text x="38" y="363" font-family="'Inter', sans-serif" font-size="9.5" fill="#E7E5E4">Deslocamento axial acima do limite máximo admissível constatado na pré-triagem técnica do fornecedor.</text>
</svg>`;
}

export function generateVazamentoOleoCompressorSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="100%" height="100%">
  <rect width="600" height="400" fill="#0B132B"/>
  <rect x="14" y="14" width="572" height="372" fill="none" stroke="#F59E0B" stroke-width="1.5"/>

  <rect x="24" y="24" width="552" height="40" rx="4" fill="#451A03" stroke="#D97706" stroke-width="1"/>
  <text x="38" y="49" font-family="'Sora', sans-serif" font-weight="800" font-size="11" fill="#FDE68A">EVIDÊNCIA DE CAMPO · VAZAMENTO DE ÓLEO NA VOLUTA DO COMPRESSOR (CÓDIGO VA)</text>

  <circle cx="230" cy="195" r="95" fill="#CBD5E1" stroke="#F8FAFC" stroke-width="3"/>
  <circle cx="230" cy="195" r="62" fill="#1E293B" stroke="#475467" stroke-width="2"/>
  <rect x="275" y="88" width="62" height="90" rx="4" fill="#CBD5E1" stroke="#F8FAFC" stroke-width="2"/>

  <path d="M 168 215 Q 230 268 292 215 Q 265 255 230 255 Q 190 255 168 215 Z" fill="#B45309" stroke="#78350F" stroke-width="2"/>
  <ellipse cx="306" cy="130" rx="16" ry="32" fill="#92400E" stroke="#F59E0B" stroke-width="1.5"/>

  <line x1="306" y1="130" x2="375" y2="130" stroke="#F59E0B" stroke-width="2"/>
  <circle cx="306" cy="130" r="4" fill="#F59E0B"/>
  <rect x="375" y="102" width="195" height="60" rx="4" fill="#451A03" stroke="#F59E0B" stroke-width="1.5"/>
  <text x="472" y="123" font-family="'Inter', sans-serif" font-size="9" font-weight="800" fill="#FEF3C7" text-anchor="middle">ACÚMULO DE ÓLEO LUBRIFICANTE</text>
  <text x="472" y="137" font-family="'Inter', sans-serif" font-size="8.5" font-weight="700" fill="#FDE68A" text-anchor="middle">NO BOCAL DE SAÍDA INTERCOOLER</text>
  <text x="472" y="151" font-family="'JetBrains Mono', monospace" font-size="8" fill="#FCD34D" text-anchor="middle">Filme líquido no difusor frio</text>

  <line x1="230" y1="242" x2="375" y2="230" stroke="#EF4444" stroke-width="2"/>
  <circle cx="230" cy="242" r="4" fill="#EF4444"/>
  <rect x="375" y="200" width="195" height="58" rx="4" fill="#7F1D1D" stroke="#EF4444" stroke-width="1.5"/>
  <text x="472" y="222" font-family="'Inter', sans-serif" font-size="9.5" font-weight="800" fill="#FEE2E2" text-anchor="middle">ANEL DE SEGMENTO DINÂMICO</text>
  <text x="472" y="240" font-family="'Inter', sans-serif" font-size="8.5" fill="#FECACA" text-anchor="middle">Passagem de óleo pelo colar do compressor</text>

  <rect x="24" y="325" width="552" height="50" rx="4" fill="#1C1917" stroke="#F59E0B" stroke-width="1.5"/>
  <text x="38" y="346" font-family="'Inter', sans-serif" font-size="10.5" font-weight="800" fill="#FBBF24">EVIDÊNCIA DE ABERTURA (DISTRIBUIDOR): PASSAGEM DE ÓLEO PELO CONJUNTO CENTRAL (VA)</text>
  <text x="38" y="363" font-family="'Inter', sans-serif" font-size="9.5" fill="#E7E5E4">Presença de óleo lubrificante na carcaça fria registrada na abertura do chamado de garantia.</text>
</svg>`;
}

export function generateImpactoRotorTurbinaSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="100%" height="100%">
  <rect width="600" height="400" fill="#0F0A0A"/>
  <rect x="14" y="14" width="572" height="372" fill="none" stroke="#EF4444" stroke-width="1.5"/>

  <rect x="24" y="24" width="552" height="40" rx="4" fill="#450A0A" stroke="#DC2626" stroke-width="1"/>
  <text x="38" y="49" font-family="'Sora', sans-serif" font-weight="800" font-size="10.5" fill="#FCA5A5">FOR-PIG-6.6 · ROTOR DA TURBINA (LADO QUENTE) - INGESTÃO DE CORPO ESTRANHO (CÓDIGO CT)</text>

  <circle cx="210" cy="195" r="102" fill="#1E293B" stroke="#64748B" stroke-width="4"/>
  <circle cx="210" cy="195" r="30" fill="#94A3B8" stroke="#F8FAFC" stroke-width="2"/>

  <line x1="210" y1="165" x2="210" y2="105" stroke="#CBD5E1" stroke-width="6" stroke-linecap="round"/>
  <line x1="180" y1="195" x2="120" y2="195" stroke="#CBD5E1" stroke-width="6" stroke-linecap="round"/>
  <line x1="210" y1="225" x2="210" y2="285" stroke="#CBD5E1" stroke-width="6" stroke-linecap="round"/>
  <path d="M 235 175 L 265 145 L 252 132" fill="none" stroke="#EF4444" stroke-width="6" stroke-linecap="round"/>
  <path d="M 240 195 L 278 190 L 285 208" fill="none" stroke="#EF4444" stroke-width="6" stroke-linecap="round"/>
  <path d="M 232 215 L 262 242" fill="none" stroke="#EF4444" stroke-width="6" stroke-dasharray="8 4"/>

  <circle cx="268" cy="142" r="7" fill="#DC2626" stroke="#FFFFFF" stroke-width="1.5"/>
  <circle cx="282" cy="198" r="7" fill="#DC2626" stroke="#FFFFFF" stroke-width="1.5"/>

  <line x1="275" y1="142" x2="345" y2="125" stroke="#EF4444" stroke-width="2"/>
  <rect x="345" y="92" width="225" height="72" rx="4" fill="#7F1D1D" stroke="#EF4444" stroke-width="1.5"/>
  <text x="457" y="116" font-family="'Inter', sans-serif" font-size="9.5" font-weight="800" fill="#FEE2E2" text-anchor="middle">FRATURA E AMASSAMENTO POR</text>
  <text x="457" y="131" font-family="'Inter', sans-serif" font-size="9.5" font-weight="800" fill="#FEE2E2" text-anchor="middle">IMPACTO DE CORPO ESTRANHO</text>
  <text x="457" y="150" font-family="'JetBrains Mono', monospace" font-size="8.5" fill="#FECACA" text-anchor="middle">Liga Inconel 713C cisalhada a quente</text>

  <rect x="345" y="182" width="225" height="85" rx="4" fill="#1E293B" stroke="#94A3B8" stroke-width="1.5"/>
  <text x="457" y="205" font-family="'Inter', sans-serif" font-size="9.5" font-weight="800" fill="#F8FAFC" text-anchor="middle">ORIGEM DO DETRITO METÁLICO:</text>
  <text x="457" y="225" font-family="'Inter', sans-serif" font-size="8.5" fill="#CBD5E1" text-anchor="middle">Fragmento proveniente do coletor de</text>
  <text x="457" y="240" font-family="'Inter', sans-serif" font-size="8.5" fill="#CBD5E1" text-anchor="middle">escape, sede de válvula ou anel do motor</text>

  <rect x="24" y="325" width="552" height="50" rx="4" fill="#450A0A" stroke="#EF4444" stroke-width="1.5"/>
  <text x="38" y="346" font-family="'Inter', sans-serif" font-size="10.5" font-weight="800" fill="#FCA5A5">DIAGNÓSTICO OFICIAL: GARANTIA IMPROCEDENTE - DANO POR AGENTE EXTERNO DO MOTOR (CT)</text>
  <text x="38" y="363" font-family="'Inter', sans-serif" font-size="9.5" fill="#FECACA">Avaria mecânica severa nas palhetas da turbina causada por impacto de material sólido expelido pelo motor.</text>
</svg>`;
}

export function generateEmbreagemViscosaThermalSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="100%" height="100%">
  <rect width="600" height="400" fill="#0A1424"/>
  <rect x="14" y="14" width="572" height="372" fill="none" stroke="#38BDF8" stroke-width="1.5"/>

  <rect x="24" y="24" width="552" height="40" rx="4" fill="#0F2942" stroke="#0284C7" stroke-width="1"/>
  <text x="38" y="49" font-family="'Sora', sans-serif" font-weight="800" font-size="11.5" fill="#7DD3FC">LINHA THERMAL · INSPEÇÃO DE EMBREAGEM VISCOSA BORGWARNER (CÓDIGO VT)</text>

  <circle cx="205" cy="195" r="105" fill="#94A3B8" stroke="#F8FAFC" stroke-width="3"/>
  <circle cx="205" cy="195" r="82" fill="#475467" stroke="#CBD5E1" stroke-width="2" stroke-dasharray="8 4"/>
  <circle cx="205" cy="195" r="42" fill="#1E293B" stroke="#E2E8F0" stroke-width="2"/>

  <path d="M 205 195 C 215 185 225 195 215 208 C 200 220 185 205 192 185 C 202 168 228 175 230 198" fill="none" stroke="#F59E0B" stroke-width="3.5"/>

  <path d="M 218 225 Q 235 255 220 278 Q 202 262 218 225 Z" fill="#D97706" fill-opacity="0.85" stroke="#FEF3C7" stroke-width="1.5"/>

  <line x1="215" y1="185" x2="355" y2="120" stroke="#F59E0B" stroke-width="2"/>
  <rect x="355" y="90" width="215" height="62" rx="4" fill="#1E293B" stroke="#F59E0B" stroke-width="1.5"/>
  <text x="462" y="112" font-family="'Inter', sans-serif" font-size="9.5" font-weight="800" fill="#FDE68A" text-anchor="middle">ESPIRAL BIMETÁLICA DE</text>
  <text x="462" y="126" font-family="'Inter', sans-serif" font-size="9.5" font-weight="800" fill="#FDE68A" text-anchor="middle">CONTROLE TÉRMICO</text>
  <text x="462" y="143" font-family="'JetBrains Mono', monospace" font-size="8.5" fill="#CBD5E1" text-anchor="middle">P/N 70201250000 · BorgWarner Thermal</text>

  <line x1="224" y1="255" x2="355" y2="230" stroke="#EF4444" stroke-width="2"/>
  <rect x="355" y="195" width="215" height="65" rx="4" fill="#7F1D1D" stroke="#EF4444" stroke-width="1.5"/>
  <text x="462" y="218" font-family="'Inter', sans-serif" font-size="9.5" font-weight="800" fill="#FEE2E2" text-anchor="middle">EXSUDAÇÃO DE FLUIDO</text>
  <text x="462" y="233" font-family="'Inter', sans-serif" font-size="9.5" font-weight="800" fill="#FEE2E2" text-anchor="middle">VISCOSO DE SILICONE</text>
  <text x="462" y="250" font-family="'JetBrains Mono', monospace" font-size="8.5" fill="#FECACA" text-anchor="middle">Perda de acoplamento no retentor frontal</text>

  <rect x="24" y="325" width="552" height="50" rx="4" fill="#0F2942" stroke="#38BDF8" stroke-width="1.5"/>
  <text x="38" y="346" font-family="'Inter', sans-serif" font-size="11" font-weight="800" fill="#38BDF8">ANÁLISE TÉCNICA LINHA THERMAL: EMBREAGEM VISCOSA BORGWARNER (VT)</text>
  <text x="38" y="363" font-family="'Inter', sans-serif" font-size="9.5" fill="#E0F2FE">Inspeção de estanqueidade do fluido de cisalhamento de silicone e calibração da mola bimetálica frontal.</text>
</svg>`;
}

export function generateVentiladorRupturaPalhetaSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="100%" height="100%">
  <rect width="600" height="400" fill="#0B111E"/>
  <rect x="14" y="14" width="572" height="372" fill="none" stroke="#F97316" stroke-width="1.5"/>

  <rect x="24" y="24" width="552" height="40" rx="4" fill="#431407" stroke="#EA580C" stroke-width="1"/>
  <text x="38" y="49" font-family="'Sora', sans-serif" font-weight="800" font-size="11" fill="#FED7AA">LINHA THERMAL · ANÁLISE ESTRUTURAL DE VENTILADOR AXIAL 9 PÁS (CÓDIGO OB)</text>

  <circle cx="205" cy="195" r="104" fill="none" stroke="#475467" stroke-width="2" stroke-dasharray="6 4"/>
  <circle cx="205" cy="195" r="38" fill="#64748B" stroke="#F8FAFC" stroke-width="2.5"/>
  <circle cx="205" cy="195" r="16" fill="#0F172A" stroke="#CBD5E1" stroke-width="1.5"/>

  <path d="M 205 157 C 195 115 215 95 230 98 C 235 120 222 145 215 159" fill="#334155" stroke="#CBD5E1" stroke-width="1.5"/>
  <path d="M 167 195 C 125 185 105 205 108 220 C 130 225 155 212 169 205" fill="#334155" stroke="#CBD5E1" stroke-width="1.5"/>
  <path d="M 205 233 C 215 275 195 295 180 292 C 175 270 188 245 195 231" fill="#334155" stroke="#CBD5E1" stroke-width="1.5"/>
  <path d="M 178 168 C 145 135 135 155 142 172 C 155 180 168 178 178 168" fill="#334155" stroke="#CBD5E1" stroke-width="1.5"/>
  <path d="M 178 222 C 145 255 165 268 180 258 C 188 245 185 232 178 222" fill="#334155" stroke="#CBD5E1" stroke-width="1.5"/>

  <path d="M 243 185 L 265 172 L 258 198 L 243 202 Z" fill="#7F1D1D" stroke="#EF4444" stroke-width="2.5"/>
  <path d="M 278 162 L 308 148 L 312 175 L 275 188 Z" fill="#334155" stroke="#EF4444" stroke-width="2" stroke-dasharray="4 2"/>

  <line x1="262" y1="182" x2="350" y2="135" stroke="#EF4444" stroke-width="2"/>
  <circle cx="262" cy="182" r="4" fill="#EF4444"/>
  <rect x="350" y="95" width="220" height="75" rx="4" fill="#7F1D1D" stroke="#EF4444" stroke-width="1.5"/>
  <text x="460" y="118" font-family="'Inter', sans-serif" font-size="9.5" font-weight="800" fill="#FEE2E2" text-anchor="middle">RUPTURA NA RAIZ DA PALHETA</text>
  <text x="460" y="133" font-family="'Inter', sans-serif" font-size="9.5" font-weight="800" fill="#FEE2E2" text-anchor="middle">POR IMPACTO EXTERNO</text>
  <text x="460" y="152" font-family="'JetBrains Mono', monospace" font-size="8.5" fill="#FECACA" text-anchor="middle">P/N 70508910000 · Polímero PA66-GF30</text>

  <rect x="350" y="190" width="220" height="72" rx="4" fill="#1E293B" stroke="#F97316" stroke-width="1.5"/>
  <text x="460" y="214" font-family="'Inter', sans-serif" font-size="9" font-weight="800" fill="#FED7AA" text-anchor="middle">VETOR DE DESBALANCEAMENTO DINÂMICO</text>
  <text x="460" y="232" font-family="'Inter', sans-serif" font-size="8.5" fill="#E2E8F0" text-anchor="middle">Fratura súbita por interferência física</text>
  <text x="460" y="246" font-family="'Inter', sans-serif" font-size="8.5" fill="#E2E8F0" text-anchor="middle">no defletor do radiador (Código OB)</text>

  <rect x="24" y="325" width="552" height="50" rx="4" fill="#431407" stroke="#F97316" stroke-width="1.5"/>
  <text x="38" y="346" font-family="'Inter', sans-serif" font-size="11" font-weight="800" fill="#FDBA74">ANÁLISE TÉCNICA LINHA THERMAL: VENTILADOR DE ARREFECIMENTO MOTOR (OB)</text>
  <text x="38" y="363" font-family="'Inter', sans-serif" font-size="9.5" fill="#FFEDD5">Superfície de fratura frágil sem porosidade no cubo central, típica de choque mecânico em operação.</text>
</svg>`;
}

export function generateEmbalagemRecebimentoDocasSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="100%" height="100%">
  <rect width="600" height="400" fill="#0A192F"/>
  <rect x="14" y="14" width="572" height="372" fill="none" stroke="#10B981" stroke-width="1.5"/>

  <rect x="24" y="24" width="552" height="40" rx="4" fill="#064E3B" stroke="#10B981" stroke-width="1"/>
  <text x="38" y="49" font-family="'Sora', sans-serif" font-weight="800" font-size="11" fill="#A7F3D0">PORTARIA / DOCAS ITATIBA · RECEBIMENTO FÍSICO E CONFERÊNCIA DE VOLUME UNITÁRIO</text>

  <polygon points="85,270 315,270 345,292 65,292" fill="#78350F" stroke="#F59E0B" stroke-width="1.5"/>
  <rect x="95" y="110" width="210" height="160" rx="4" fill="#B45309" stroke="#FDE68A" stroke-width="2"/>
  <rect x="95" y="110" width="210" height="26" fill="#0A2540"/>
  <text x="200" y="127" font-family="'Sora', sans-serif" font-size="11" font-weight="800" fill="#FFFFFF" text-anchor="middle">BORGWARNER · VOLUME OFICIAL</text>

  <rect x="112" y="150" width="176" height="65" rx="3" fill="#F8FAFC" stroke="#0284C7" stroke-width="2"/>
  <text x="200" y="169" font-family="'Inter', sans-serif" font-size="8" font-weight="800" fill="#0F172A" text-anchor="middle">DANFE NF-e (CFOP 5949 / 6949 · 1 PEÇA)</text>
  <text x="200" y="186" font-family="'JetBrains Mono', monospace" font-size="9" font-weight="700" fill="#1E40AF" text-anchor="middle">PROTOCOLO BW-2026 · NFE VALIDADA</text>
  <text x="200" y="202" font-family="'JetBrains Mono', monospace" font-size="8.5" fill="#334155" text-anchor="middle">DOCA 02 - PLANTA ITATIBA/SP</text>

  <rect x="335" y="100" width="235" height="190" rx="6" fill="#0F2942" stroke="#38BDF8" stroke-width="1.5"/>
  <text x="452" y="126" font-family="'Inter', sans-serif" font-size="10.5" font-weight="800" fill="#7DD3FC" text-anchor="middle">CHECKLIST LOGÍSTICO PORTARIA</text>
  <text x="350" y="152" font-family="'JetBrains Mono', monospace" font-size="9.5" fill="#D1FAE5">[OK] Conferência 1 NF-e = 1 Peça</text>
  <text x="350" y="174" font-family="'JetBrains Mono', monospace" font-size="9.5" fill="#D1FAE5">[OK] CFOP 5949 (SP) / 6949 (Outros)</text>
  <text x="350" y="196" font-family="'JetBrains Mono', monospace" font-size="9.5" fill="#D1FAE5">[OK] Lacre de Segurança Intacto</text>

  <rect x="348" y="218" width="208" height="54" rx="4" fill="#064E3B" stroke="#10B981" stroke-width="2"/>
  <text x="452" y="240" font-family="'Inter', sans-serif" font-size="9.5" font-weight="800" fill="#ECFDF5" text-anchor="middle">RECEBIMENTO FÍSICO CONFIRMADO</text>
  <text x="452" y="257" font-family="'JetBrains Mono', monospace" font-size="9" font-weight="800" fill="#34D399" text-anchor="middle">INÍCIO SLA 30 DIAS</text>

  <rect x="24" y="325" width="552" height="50" rx="4" fill="#064E3B" stroke="#10B981" stroke-width="1.5"/>
  <text x="38" y="346" font-family="'Inter', sans-serif" font-size="10.5" font-weight="800" fill="#34D399">RECEBIMENTO FÍSICO CONFIRMADO - INÍCIO SLA 30 DIAS (DOCA 02 - PLANTA ITATIBA/SP)</text>
  <text x="38" y="363" font-family="'Inter', sans-serif" font-size="9.5" fill="#D1FAE5">Data de entrada física registrada pela Portaria/Expedição como marco zero do prazo de análise de 30 dias.</text>
</svg>`;
}

export const EXAMPLE_DIAGRAMS_CATALOG = [
  { id: 1, filename: '01_vista_geral_turbocompressor', legacyNames: ['turbo_geral.jpg', 'p1.jpg'], title: 'FOR-PIG-6.1 · Vista Geral do Turbocompressor', renderSvg: () => generateTurboGeralSvg() },
  { id: 2, filename: '02_plaqueta_identificacao_b2g', legacyNames: ['plaqueta_pn_sn.jpg', 'p2.jpg'], title: 'FOR-PIG-6.2 · Plaqueta de Identificação P/N e S/N (B2G/K03)', renderSvg: () => generatePlaquetaSvg() },
  { id: 3, filename: '03_contorno_mancal_eixo_fl', legacyNames: ['contorno_mancal_eixo.jpg', 'p3.jpg'], title: 'FOR-PIG-6.3 · Contorno do Mancal no Eixo (Código FL)', renderSvg: () => generateContornoMancalSvg() },
  { id: 4, filename: '04_superaquecimento_eixo_pq', legacyNames: ['superaquecimento_mancal.jpg', 'p4.jpg'], title: 'FOR-PIG-6.4 · Superaquecimento / Hot Shutdown (Código PQ)', renderSvg: () => generateSuperaquecimentoSvg() },
  { id: 5, filename: '05_silicone_flange_retorno_oleo', legacyNames: ['silicone_retorno_oleo.jpg', 'p5.jpg'], title: 'FOR-PIG-6.5 · Aplicação Indevida de Silicone no Retorno de Óleo', renderSvg: () => generateSiliconeRetornoSvg() },
  { id: 6, filename: '06_sujidade_rotor_compressor_ce', legacyNames: ['sujidade_compressor.jpg', 'p6.jpg'], title: 'FOR-PIG-6.6 · Erosão e Sujidade no Rotor do Compressor (Código CE)', renderSvg: () => generateSujidadeCompressorSvg() },
  { id: 7, filename: '07_chra_conjunto_central_bancada', legacyNames: ['dp_1.jpg'], title: 'FOR-PIG-6.1 · Conjunto Central Rotativo (CHRA) em Bancada', renderSvg: () => generateVistaGeralChraSvg() },
  { id: 8, filename: '08_plaqueta_identificacao_he200vg', legacyNames: ['dp_2.jpg'], title: 'FOR-PIG-6.2 · Plaqueta Identificadora BorgWarner (Linha Pesada HE200VG)', renderSvg: () => generatePlaquetaHe200vgSvg() },
  { id: 9, filename: '09_metrologia_alojamento_mancal_dp', legacyNames: ['dp_3.jpg'], title: 'FOR-PIG-6.3 · Metrologia Dimensional do Alojamento do Mancal (Código DP)', renderSvg: () => generateMetrologiaMancalDpSvg() },
  { id: 10, filename: '10_metalografia_microtrinca_dm', legacyNames: ['dp_4.jpg'], title: 'FOR-PIG-6.4 · Ensaio Metalográfico 200x — Microtrinca de Material (Código DM)', renderSvg: () => generateMetalografiaTrincaDmSvg() },
  { id: 11, filename: '11_galeria_lubrificacao_conforme', legacyNames: ['dp_5.jpg'], title: 'FOR-PIG-6.5 · Inspeção Endoscópica — Galerias de Lubrificação Limpas', renderSvg: () => generateGaleriaOleoConformeSvg() },
  { id: 12, filename: '12_atuador_eletronico_vtg_da', legacyNames: ['dp_6.jpg'], title: 'FOR-PIG-6.6 · Bancada Eletrônica CAN — Atuador Eletrônico VTG (Código DA)', renderSvg: () => generateAtuadorEletronicoDaSvg() },
  { id: 13, filename: '13_medicao_folga_axial_relogio_fa', legacyNames: [], title: 'Evidência de Campo · Medição de Folga Axial com Relógio Comparador (Código FA)', renderSvg: () => generateFolgaAxialRelogioSvg() },
  { id: 14, filename: '14_vazamento_oleo_voluta_compressor_va', legacyNames: [], title: 'Evidência de Campo · Vazamento de Óleo na Voluta do Compressor (Código VA)', renderSvg: () => generateVazamentoOleoCompressorSvg() },
  { id: 15, filename: '15_impacto_rotor_turbina_ct', legacyNames: [], title: 'FOR-PIG-6.6 · Rotor da Turbina — Ingestão de Corpo Estranho (Código CT)', renderSvg: () => generateImpactoRotorTurbinaSvg() },
  { id: 16, filename: '16_embreagem_viscosa_thermal_vt', legacyNames: [], title: 'Linha Thermal · Inspeção de Embreagem Viscosa BorgWarner (Código VT)', renderSvg: () => generateEmbreagemViscosaThermalSvg() },
  { id: 17, filename: '17_ventilador_ruptura_palheta_ob', legacyNames: [], title: 'Linha Thermal · Análise Estrutural de Ventilador Axial 9 Pás (Código OB)', renderSvg: () => generateVentiladorRupturaPalhetaSvg() },
  { id: 18, filename: '18_embalagem_recebimento_docas_itatiba', legacyNames: [], title: 'Portaria / Docas Itatiba · Recebimento Físico e Conferência de Volume Unitário', renderSvg: () => generateEmbalagemRecebimentoDocasSvg() }
];
