-- ============================================================================
-- PORTAL DE GARANTIAS BORGWARNER DO BRASIL (PLANTA ITATIBA/SP)
-- Esquema SQL de Referência Completo (Tabelas, Restrições e Índices)
-- ============================================================================

-- Entidades referenciadas devem existir antes dos usuários.
CREATE TABLE IF NOT EXISTS suppliers (
  extra_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  id TEXT PRIMARY KEY,
  cnpj TEXT UNIQUE NOT NULL,
  company_name TEXT NOT NULL,
  trade_name TEXT NOT NULL,
  state TEXT NOT NULL,
  city TEXT NOT NULL,
  address TEXT NOT NULL,
  contact_name TEXT NOT NULL,
  contact_email TEXT NOT NULL,
  contact_phone TEXT NOT NULL,
  default_carrier_id TEXT,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS carriers (
  extra_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  id TEXT PRIMARY KEY,
  cnpj TEXT UNIQUE NOT NULL,
  company_name TEXT NOT NULL,
  trade_name TEXT NOT NULL,
  contact_email TEXT NOT NULL,
  contact_phone TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS users (
  extra_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  auth_version INTEGER NOT NULL DEFAULT 0,
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL CHECK(role IN (
    'FORNECEDOR',
    'ANALISTA_QUALIDADE',
    'TRANSPORTADORA',
    'RECEBIMENTO_DOCAS',
    'ADMIN'
  )),
  title TEXT,
  signature TEXT,
  reverse_logistics_type TEXT NOT NULL DEFAULT 'DISTRIBUIDOR_ENVIA' CHECK(reverse_logistics_type IN (
    'DISTRIBUIDOR_ENVIA',
    'TRANSPORTADORA_RETIRA'
  )),
  active BOOLEAN NOT NULL DEFAULT TRUE,
  supplier_id TEXT,
  carrier_id TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT,
  FOREIGN KEY (supplier_id) REFERENCES suppliers(id),
  FOREIGN KEY (carrier_id) REFERENCES carriers(id)
);

-- 4. TABELA DE CATÁLOGO OFICIAL DE CÓDIGOS DE DEFEITOS (BCA0924 / ENGENHARIA)
CREATE TABLE IF NOT EXISTS defect_codes (
  extra_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  code TEXT NOT NULL,
  category TEXT NOT NULL CHECK(category IN ('RECLAMADO', 'DIAGNOSTICO')),
  product_line TEXT NOT NULL CHECK(product_line IN ('TURBOS', 'THERMAL', 'AMBOS')),
  description TEXT NOT NULL,
  result_suggestion TEXT CHECK(result_suggestion IN ('PROCEDENTE', 'IMPROCEDENTE', NULL)),
  technical_opinion TEXT,
  items_json TEXT,
  PRIMARY KEY (code, category, product_line)
);

-- 5. TABELA PRINCIPAL DE GARANTIAS
CREATE TABLE IF NOT EXISTS warranties (
  extra_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  id TEXT PRIMARY KEY,
  protocol TEXT UNIQUE NOT NULL,
  idempotency_key TEXT,
  fiscal_flow_version INTEGER,
  supplier_id TEXT NOT NULL,
  carrier_id TEXT,
  carrier_name TEXT,
  status TEXT NOT NULL,

  -- 17 CAMPOS OBRIGATÓRIOS DA PLANILHA XLS DE CAMPO
  product_line TEXT NOT NULL CHECK(product_line IN ('TURBOS', 'THERMAL')),
  product_type TEXT NOT NULL,
  part_number TEXT NOT NULL,
  serial_number TEXT NOT NULL,

  -- DADOS DO SOLICITANTE / DISTRIBUIDOR / OFICINA
  applicant_name TEXT NOT NULL,
  customer_name TEXT NOT NULL,
  customer_cnpj TEXT NOT NULL,
  customer_state TEXT,
  workshop_name TEXT,
  compensation_preference TEXT CHECK(compensation_preference IN ('CREDITO', 'TROCA', NULL)),

  -- DADOS FISCAIS DE COMPRA E VENDA ORIGINAL
  sales_invoice_number TEXT NOT NULL,
  sales_invoice_date TEXT NOT NULL,
  purchase_invoice_number TEXT NOT NULL,
  purchase_invoice_date TEXT NOT NULL,

  -- DADOS VEICULARES
  installation_date TEXT NOT NULL,
  initial_km INTEGER NOT NULL,
  removal_date TEXT NOT NULL,
  final_km INTEGER NOT NULL,
  total_km INTEGER NOT NULL,
  vehicle_brand TEXT NOT NULL,
  vehicle_model TEXT NOT NULL,
  vehicle_application TEXT NOT NULL,
  vehicle_engine TEXT NOT NULL,
  vehicle_year INTEGER NOT NULL,

  -- DEFEITO RECLAMADO E EVIDÊNCIAS DE ABERTURA (FOTOS / VÍDEO)
  claimed_defect_code TEXT NOT NULL,
  claimed_defect_description TEXT NOT NULL,
  claimed_notes TEXT,
  video_url TEXT,
  video_thumbnail_url TEXT,
  disassembly_acknowledged BOOLEAN NOT NULL DEFAULT FALSE,
  disassembly_acknowledged_by TEXT,
  disassembly_acknowledged_at TEXT,

  -- TRIAGEM VISUAL PRELIMINAR
  triagem_decision TEXT,
  triagem_priority TEXT,
  triagem_piece_condition TEXT,
  triagem_problem_type TEXT,
  triagem_notes TEXT,

  -- PRÉVIA DA NOTA FISCAL DE REMESSA (AUDITORIA FISCAL PRÉ-EMISSÃO)
  invoice_preview_url TEXT,
  invoice_preview_total_value REAL,
  invoice_preview_total_taxes REAL,
  invoice_preview_ipi_value REAL,
  invoice_preview_icms_value REAL,
  invoice_preview_status TEXT,
  invoice_preview_notes TEXT,
  invoice_preview_submitted_at TEXT,
  invoice_preview_validated_at TEXT,

  -- NOTA FISCAL DE REMESSA PARA GARANTIA (BOLETIM BCA0924)
  warranty_invoice_number TEXT,
  warranty_invoice_date TEXT,
  warranty_invoice_cfop TEXT,
  warranty_invoice_recipient_cnpj TEXT,
  warranty_invoice_items_count INTEGER,
  warranty_invoice_unit_price REAL,
  warranty_invoice_key TEXT,
  warranty_invoice_url TEXT,
  warranty_invoice_xml_url TEXT,
  fiscal_validation_status TEXT,
  fiscal_validation_errors TEXT,
  fiscal_validated_at TEXT,
  fiscal_notes TEXT,

  -- INTEGRAÇÃO SAP DE ENTRADA (INBOUND)
  sap_inbound_order_number TEXT,
  sap_inbound_delivery_number TEXT,
  sap_inbound_billing_doc TEXT,

  -- LOGÍSTICA REVERSA / TRANSPORTE ATÉ ITATIBA
  shipping_date TEXT,
  shipping_notes TEXT,
  pickup_scheduled_date TEXT,
  pickup_time_window TEXT,
  pickup_confirmed_date TEXT,
  pickup_driver_name TEXT,
  pickup_vehicle_plate TEXT,
  pickup_notes TEXT,
  pickup_receipt_url TEXT,
  tracking_code TEXT,
  cte_key TEXT,
  driver_name TEXT,
  volumes_collected INTEGER,
  carrier_incident_notes TEXT,
  delivered_itatiba_date TEXT,
  delivered_received_by TEXT,
  delivered_gate_protocol TEXT,
  delivered_cargo_condition TEXT,
  delivered_notes TEXT,
  delivered_itatiba_receipt_url TEXT,

  -- RECEBIMENTO FÍSICO E SLA FÁBRICA ITATIBA (30 DIAS APÓS CHEGADA FÍSICA)
  physical_receipt_date TEXT,
  physical_receipt_by TEXT,
  sla_target_date TEXT,
  package_condition TEXT,
  piece_condition TEXT,
  received_quantity INTEGER,
  physical_receipt_notes TEXT,

  -- ANÁLISE TÉCNICA, BANCADA E PRANCHA FOTOGRÁFICA (ATÉ 20 FOTOS VIA photos_json)
  technical_analyst_name TEXT,
  technical_analyst_id TEXT,
  diagnostic_code TEXT,
  diagnostic_description TEXT,
  technical_opinion TEXT,
  additional_comments TEXT,
  customer_recommendations TEXT,
  is_laudo_restricted BOOLEAN NOT NULL DEFAULT FALSE,
  photos_json TEXT,
  internal_notes_json TEXT,
  photo_1_url TEXT,
  photo_1_caption TEXT,
  photo_2_url TEXT,
  photo_2_caption TEXT,
  photo_3_url TEXT,
  photo_3_caption TEXT,
  photo_4_url TEXT,
  photo_4_caption TEXT,
  photo_5_url TEXT,
  photo_5_caption TEXT,
  photo_6_url TEXT,
  photo_6_caption TEXT,

  -- CONCLUSÃO TÉCNICA, LAUDO FORM PIG E LIQUIDAÇÃO (CRÉDITO / TROCA / DEVOLUÇÃO)
  warranty_result TEXT CHECK(warranty_result IN ('PROCEDENTE', 'IMPROCEDENTE', NULL)),
  laudo_date TEXT,
  laudo_html TEXT,
  rejection_reason TEXT,
  credit_status TEXT,
  credit_number TEXT,
  credit_auth_number TEXT,
  credit_amount REAL,
  credit_generated_at TEXT,
  exchange_number TEXT,

  -- PÓS-LAUDO: PRODUÇÃO, SAP OUTBOUND, FATURAMENTO DE REPOSIÇÃO E LOGÍSTICA DE RETORNO/ENTREGA
  delivery_stage TEXT,
  replacement_availability TEXT,
  production_order_number TEXT,
  production_forecast_date TEXT,
  sap_order_number TEXT,
  sap_delivery_number TEXT,
  sap_created_at TEXT,
  replacement_invoice_number TEXT,
  replacement_invoice_date TEXT,
  replacement_invoice_key TEXT,
  replacement_invoice_series TEXT,
  return_invoice_number TEXT,
  return_invoice_date TEXT,
  return_carrier_id TEXT,
  return_carrier_name TEXT,
  return_tracking_code TEXT,
  delivery_carrier_id TEXT,
  delivery_carrier_name TEXT,
  delivery_tracking_code TEXT,
  delivery_dispatched_at TEXT,
  delivery_delivered_at TEXT,
  delivery_history_json TEXT,

  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  FOREIGN KEY (supplier_id) REFERENCES suppliers(id),
  FOREIGN KEY (carrier_id) REFERENCES carriers(id),
  FOREIGN KEY (return_carrier_id) REFERENCES carriers(id),
  FOREIGN KEY (delivery_carrier_id) REFERENCES carriers(id)
);

-- Arquivos anexados e vínculo de autorização por tenant.
CREATE TABLE IF NOT EXISTS file_records (
  id TEXT PRIMARY KEY,
  warranty_id TEXT REFERENCES warranties(id) ON DELETE CASCADE,
  purpose TEXT NOT NULL,
  filename TEXT NOT NULL,
  owner_supplier_id TEXT REFERENCES suppliers(id),
  owner_carrier_id TEXT REFERENCES carriers(id),
  created_by TEXT REFERENCES users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  extra_json JSONB NOT NULL DEFAULT '{}'::jsonb
);
CREATE INDEX IF NOT EXISTS idx_file_records_warranty ON file_records(warranty_id);
CREATE INDEX IF NOT EXISTS idx_file_records_owner_supplier ON file_records(owner_supplier_id);
CREATE INDEX IF NOT EXISTS idx_file_records_owner_carrier ON file_records(owner_carrier_id);

-- 6. AUDITORIA E HISTÓRICO DE MUDANÇAS (COMPLIANCE)
CREATE TABLE IF NOT EXISTS audit_logs (
  extra_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  id TEXT PRIMARY KEY,
  warranty_id TEXT NOT NULL,
  user_id TEXT,
  user_name TEXT,
  action TEXT NOT NULL,
  details TEXT,
  created_at TEXT NOT NULL,
  FOREIGN KEY (warranty_id) REFERENCES warranties(id) ON DELETE CASCADE
);

-- 7. ÍNDICES DE ALTA PERFORMANCE (ESCALA DE 2.000 DISTRIBUIDORES)
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
CREATE INDEX IF NOT EXISTS idx_users_supplier_id ON users(supplier_id);
CREATE INDEX IF NOT EXISTS idx_users_carrier_id ON users(carrier_id);
CREATE INDEX IF NOT EXISTS idx_suppliers_cnpj ON suppliers(cnpj);
CREATE INDEX IF NOT EXISTS idx_carriers_cnpj ON carriers(cnpj);
CREATE INDEX IF NOT EXISTS idx_defect_codes_category_line ON defect_codes(category, product_line);
CREATE INDEX IF NOT EXISTS idx_warranties_protocol ON warranties(protocol);
CREATE INDEX IF NOT EXISTS idx_warranties_supplier_id ON warranties(supplier_id);
CREATE INDEX IF NOT EXISTS idx_warranties_status ON warranties(status);
CREATE INDEX IF NOT EXISTS idx_warranties_carrier_id ON warranties(carrier_id);
CREATE INDEX IF NOT EXISTS idx_warranties_physical_receipt ON warranties(physical_receipt_date);
CREATE INDEX IF NOT EXISTS idx_warranties_part_serial ON warranties(part_number, serial_number);
CREATE INDEX IF NOT EXISTS idx_warranties_delivery_stage ON warranties(delivery_stage);
CREATE INDEX IF NOT EXISTS idx_warranties_created_at ON warranties(created_at);
CREATE INDEX IF NOT EXISTS idx_audit_logs_warranty_id ON audit_logs(warranty_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created_at ON audit_logs(created_at);
