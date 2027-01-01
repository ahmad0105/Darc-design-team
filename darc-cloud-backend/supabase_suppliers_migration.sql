-- ==============================================================================
-- DARC DESIGN TEAM — SUPPLIERS HUB MIGRATION (v5.2)
-- Idempotent | Zero-Trust RLS (auth_helpers.*) | Prefixed VARCHAR(50) IDs
-- Target: Supabase PostgreSQL 17.x (Project: yjfmrpwkjstxldnwegob)
-- ==============================================================================

BEGIN;

-- ==============================================================================
-- 1. TABLES (6 NEW TABLES IN public)
-- ==============================================================================

-- 1.1 Suppliers Directory
CREATE TABLE IF NOT EXISTS public.suppliers (
    id VARCHAR(50) PRIMARY KEY DEFAULT public.generate_prefixed_id('sup'),
    name_ar TEXT NOT NULL,
    name_en TEXT,
    role_type TEXT DEFAULT 'wholesaler'
        CHECK (role_type IN ('manufacturer', 'distributor', 'wholesaler', 'retail', 'supply_install')),
    csi_divisions TEXT[] DEFAULT '{}',
    tags TEXT[] DEFAULT '{}',
    city TEXT DEFAULT 'الرياض',
    district TEXT,
    coverage_cities TEXT[] DEFAULT '{}',
    address TEXT,
    lat DOUBLE PRECISION,
    lng DOUBLE PRECISION,
    maps_url TEXT,
    website TEXT,
    phone TEXT,
    phone_normalized TEXT,
    phone_type TEXT
        CHECK (phone_type IS NULL OR phone_type IN ('mobile', 'landline', 'unified')),
    whatsapp TEXT,
    email TEXT,
    contacts JSONB DEFAULT '[]'::jsonb,
    payment_term_type TEXT DEFAULT 'transfer'
        CHECK (payment_term_type IN ('cod', 'transfer', 'net_30', 'net_60', 'cheque')),
    zatca_compliant BOOLEAN DEFAULT FALSE,
    vat_number TEXT,
    cr_number TEXT,
    iban TEXT,
    bank_name TEXT,
    approval_status TEXT DEFAULT 'approved'
        CHECK (approval_status IN ('preferred', 'approved', 'probation', 'blacklisted')),
    internal_rating NUMERIC(2,1) DEFAULT 0
        CHECK (internal_rating >= 0 AND internal_rating <= 5),
    rating_count INTEGER DEFAULT 0
        CHECK (rating_count >= 0),
    google_place_id TEXT,
    google_rating NUMERIC(2,1),
    google_review_count INTEGER DEFAULT 0,
    business_status TEXT DEFAULT 'OPERATIONAL',
    opening_hours JSONB,
    last_places_sync_at TIMESTAMPTZ,
    notes TEXT,
    custom_fields JSONB DEFAULT '{}'::jsonb,
    created_by VARCHAR(50),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    deleted_at TIMESTAMPTZ
);

-- 1.2 Supplier Price Catalog Items
CREATE TABLE IF NOT EXISTS public.supplier_items (
    id VARCHAR(50) PRIMARY KEY DEFAULT public.generate_prefixed_id('sit'),
    supplier_id VARCHAR(50) NOT NULL REFERENCES public.suppliers(id) ON DELETE CASCADE,
    sku TEXT,
    name_ar TEXT NOT NULL,
    name_en TEXT,
    brand TEXT,
    origin_country TEXT,
    csi_division TEXT,
    unit TEXT NOT NULL DEFAULT 'حبة',
    normalized_unit TEXT,
    conversion_factor NUMERIC(12,4) DEFAULT 1,
    unit_price NUMERIC(12,2) NOT NULL CHECK (unit_price >= 0),
    currency TEXT DEFAULT 'SAR',
    vat_included BOOLEAN DEFAULT FALSE,
    vat_rate NUMERIC(5,2) DEFAULT 15,
    delivery_scope TEXT DEFAULT 'ex_works'
        CHECK (delivery_scope IN ('ex_works', 'delivered_site', 'delivered_offloaded')),
    delivery_fee NUMERIC(12,2) DEFAULT 0 CHECK (delivery_fee >= 0),
    moq TEXT,
    availability TEXT DEFAULT 'in_stock'
        CHECK (availability IN ('in_stock', 'made_to_order', 'import', 'out_of_stock')),
    lead_time_days INTEGER,
    valid_until DATE,
    specs JSONB DEFAULT '{}'::jsonb,
    source_type TEXT DEFAULT 'manual',
    price_updated_at TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    deleted_at TIMESTAMPTZ
);

-- 1.3 Supplier Item Price History
CREATE TABLE IF NOT EXISTS public.supplier_price_history (
    id VARCHAR(50) PRIMARY KEY DEFAULT public.generate_prefixed_id('sph'),
    item_id VARCHAR(50) NOT NULL REFERENCES public.supplier_items(id) ON DELETE CASCADE,
    supplier_id VARCHAR(50) NOT NULL REFERENCES public.suppliers(id) ON DELETE CASCADE,
    unit_price NUMERIC(12,2) NOT NULL CHECK (unit_price >= 0),
    currency TEXT DEFAULT 'SAR',
    vat_included BOOLEAN DEFAULT FALSE,
    vat_rate NUMERIC(5,2) DEFAULT 15,
    source_rfq_id VARCHAR(50),
    recorded_by VARCHAR(50),
    recorded_at TIMESTAMPTZ DEFAULT NOW(),
    note TEXT
);

-- 1.4 Supplier RFQs (Requests for Quotation)
CREATE TABLE IF NOT EXISTS public.supplier_rfqs (
    id VARCHAR(50) PRIMARY KEY DEFAULT public.generate_prefixed_id('rfq'),
    title TEXT NOT NULL,
    search_query TEXT,
    requested_items JSONB DEFAULT '[]'::jsonb,
    message_body TEXT NOT NULL,
    delivery_city TEXT,
    delivery_scope TEXT DEFAULT 'delivered_site'
        CHECK (delivery_scope IN ('ex_works', 'delivered_site', 'delivered_offloaded')),
    site_location_url TEXT,
    required_by DATE,
    channel TEXT DEFAULT 'whatsapp'
        CHECK (channel IN ('whatsapp', 'email', 'both')),
    dispatch_mode TEXT DEFAULT 'guided'
        CHECK (dispatch_mode IN ('guided', 'direct_scheduled')),
    project_id VARCHAR(50) REFERENCES public.projects(id) ON DELETE SET NULL,
    task_id VARCHAR(50) REFERENCES public.tasks(id) ON DELETE SET NULL,
    status TEXT DEFAULT 'open'
        CHECK (status IN ('open', 'awarded', 'closed', 'cancelled')),
    created_by VARCHAR(50),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 1.5 Supplier RFQ Recipients & Bid Tabulation
CREATE TABLE IF NOT EXISTS public.supplier_rfq_recipients (
    id VARCHAR(50) PRIMARY KEY DEFAULT public.generate_prefixed_id('rfqr'),
    rfq_id VARCHAR(50) NOT NULL REFERENCES public.supplier_rfqs(id) ON DELETE CASCADE,
    supplier_id VARCHAR(50) NOT NULL REFERENCES public.suppliers(id) ON DELETE CASCADE,
    delivery_method TEXT DEFAULT 'wa_link',
    status TEXT DEFAULT 'pending'
        CHECK (status IN ('pending', 'queued', 'sent', 'replied', 'awarded', 'not_awarded', 'skipped', 'failed')),
    scheduled_send_at TIMESTAMPTZ,
    sent_at TIMESTAMPTZ,
    replied_at TIMESTAMPTZ,
    replied_price NUMERIC(12,2),
    replied_vat_included BOOLEAN DEFAULT FALSE,
    delivery_fee NUMERIC(12,2) DEFAULT 0,
    delivery_scope TEXT,
    lead_time_days INTEGER,
    valid_until DATE,
    quoted_items JSONB DEFAULT '[]'::jsonb,
    quote_attachment_url TEXT,
    error_reason TEXT,
    notes TEXT,
    UNIQUE(rfq_id, supplier_id)
);

-- 1.6 Task-to-Supplier Links
CREATE TABLE IF NOT EXISTS public.task_suppliers (
    id VARCHAR(50) PRIMARY KEY DEFAULT public.generate_prefixed_id('tsup'),
    task_id VARCHAR(50) NOT NULL REFERENCES public.tasks(id) ON DELETE CASCADE,
    supplier_id VARCHAR(50) NOT NULL REFERENCES public.suppliers(id) ON DELETE CASCADE,
    status TEXT DEFAULT 'shortlisted'
        CHECK (status IN ('shortlisted', 'rfq_sent', 'quoted', 'awarded', 'delivered')),
    quoted_amount NUMERIC(12,2),
    vat_included BOOLEAN DEFAULT FALSE,
    currency TEXT DEFAULT 'SAR',
    rfq_id VARCHAR(50) REFERENCES public.supplier_rfqs(id) ON DELETE SET NULL,
    role_note TEXT,
    linked_by VARCHAR(50),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(task_id, supplier_id)
);

-- ==============================================================================
-- 2. UPDATED_AT TRIGGERS
-- ==============================================================================
DO $$
DECLARE
    t TEXT;
BEGIN
    FOR t IN SELECT unnest(ARRAY['suppliers', 'supplier_items', 'supplier_rfqs', 'task_suppliers']) LOOP
        EXECUTE format('DROP TRIGGER IF EXISTS trg_%I_updated_at ON public.%I;', t, t);
        EXECUTE format('CREATE TRIGGER trg_%I_updated_at BEFORE UPDATE ON public.%I FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();', t, t);
    END LOOP;
END;
$$;

-- ==============================================================================
-- 3. INDEXES (SEARCH, DEDUPLICATION & FOREIGN KEYS)
-- ==============================================================================

-- Suppliers search & deduplication indexes
CREATE UNIQUE INDEX IF NOT EXISTS idx_suppliers_google_place_id_active
    ON public.suppliers (google_place_id)
    WHERE google_place_id IS NOT NULL AND deleted_at IS NULL;

CREATE INDEX IF NOT EXISTS idx_suppliers_phone_norm
    ON public.suppliers (phone_normalized)
    WHERE deleted_at IS NULL;

CREATE INDEX IF NOT EXISTS idx_suppliers_city_status
    ON public.suppliers (city, approval_status)
    WHERE deleted_at IS NULL;

CREATE INDEX IF NOT EXISTS idx_suppliers_tags_gin
    ON public.suppliers USING GIN (tags);

CREATE INDEX IF NOT EXISTS idx_suppliers_csi_gin
    ON public.suppliers USING GIN (csi_divisions);

-- Supplier items FK & filter indexes
CREATE INDEX IF NOT EXISTS idx_supplier_items_supplier_id
    ON public.supplier_items (supplier_id);

CREATE INDEX IF NOT EXISTS idx_supplier_items_active_csi
    ON public.supplier_items (csi_division)
    WHERE deleted_at IS NULL;

-- Supplier price history FK indexes
CREATE INDEX IF NOT EXISTS idx_supplier_price_history_item_id
    ON public.supplier_price_history (item_id, recorded_at DESC);

CREATE INDEX IF NOT EXISTS idx_supplier_price_history_supplier_id
    ON public.supplier_price_history (supplier_id);

-- Supplier RFQs FK & listing indexes
CREATE INDEX IF NOT EXISTS idx_supplier_rfqs_project_id
    ON public.supplier_rfqs (project_id);

CREATE INDEX IF NOT EXISTS idx_supplier_rfqs_task_id
    ON public.supplier_rfqs (task_id);

CREATE INDEX IF NOT EXISTS idx_supplier_rfqs_status_created
    ON public.supplier_rfqs (status, created_at DESC);

-- Supplier RFQ recipients FK indexes
CREATE INDEX IF NOT EXISTS idx_supplier_rfq_recipients_rfq_id
    ON public.supplier_rfq_recipients (rfq_id);

CREATE INDEX IF NOT EXISTS idx_supplier_rfq_recipients_supplier_id
    ON public.supplier_rfq_recipients (supplier_id);

-- Task suppliers FK indexes
CREATE INDEX IF NOT EXISTS idx_task_suppliers_task_id
    ON public.task_suppliers (task_id);

CREATE INDEX IF NOT EXISTS idx_task_suppliers_supplier_id
    ON public.task_suppliers (supplier_id);

CREATE INDEX IF NOT EXISTS idx_task_suppliers_rfq_id
    ON public.task_suppliers (rfq_id);

-- ==============================================================================
-- 4. LEAST-PRIVILEGE GRANTS & ROW LEVEL SECURITY (RLS)
-- ==============================================================================
-- Backend Worker uses service_role; direct anon/authenticated table access is revoked.
REVOKE ALL ON TABLE
    public.suppliers,
    public.supplier_items,
    public.supplier_price_history,
    public.supplier_rfqs,
    public.supplier_rfq_recipients,
    public.task_suppliers
FROM anon, authenticated;

GRANT ALL ON TABLE
    public.suppliers,
    public.supplier_items,
    public.supplier_price_history,
    public.supplier_rfqs,
    public.supplier_rfq_recipients,
    public.task_suppliers
TO service_role;

ALTER TABLE public.suppliers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.supplier_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.supplier_price_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.supplier_rfqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.supplier_rfq_recipients ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.task_suppliers ENABLE ROW LEVEL SECURITY;

-- 4.1 public.suppliers policies
DROP POLICY IF EXISTS suppliers_select_policy ON public.suppliers;
CREATE POLICY suppliers_select_policy ON public.suppliers
    FOR SELECT TO authenticated
    USING ((SELECT auth_helpers.current_user_id()) IS NOT NULL);

DROP POLICY IF EXISTS suppliers_insert_policy ON public.suppliers;
CREATE POLICY suppliers_insert_policy ON public.suppliers
    FOR INSERT TO authenticated
    WITH CHECK (auth_helpers.is_admin());

DROP POLICY IF EXISTS suppliers_update_policy ON public.suppliers;
CREATE POLICY suppliers_update_policy ON public.suppliers
    FOR UPDATE TO authenticated
    USING (auth_helpers.is_admin())
    WITH CHECK (auth_helpers.is_admin());

DROP POLICY IF EXISTS suppliers_delete_policy ON public.suppliers;
CREATE POLICY suppliers_delete_policy ON public.suppliers
    FOR DELETE TO authenticated
    USING (auth_helpers.is_admin());

-- 4.2 public.supplier_items policies
DROP POLICY IF EXISTS supplier_items_select_policy ON public.supplier_items;
CREATE POLICY supplier_items_select_policy ON public.supplier_items
    FOR SELECT TO authenticated
    USING ((SELECT auth_helpers.current_user_id()) IS NOT NULL);

DROP POLICY IF EXISTS supplier_items_insert_policy ON public.supplier_items;
CREATE POLICY supplier_items_insert_policy ON public.supplier_items
    FOR INSERT TO authenticated
    WITH CHECK (auth_helpers.is_admin());

DROP POLICY IF EXISTS supplier_items_update_policy ON public.supplier_items;
CREATE POLICY supplier_items_update_policy ON public.supplier_items
    FOR UPDATE TO authenticated
    USING (auth_helpers.is_admin())
    WITH CHECK (auth_helpers.is_admin());

DROP POLICY IF EXISTS supplier_items_delete_policy ON public.supplier_items;
CREATE POLICY supplier_items_delete_policy ON public.supplier_items
    FOR DELETE TO authenticated
    USING (auth_helpers.is_admin());

-- 4.3 public.supplier_price_history policies
DROP POLICY IF EXISTS supplier_price_history_select_policy ON public.supplier_price_history;
CREATE POLICY supplier_price_history_select_policy ON public.supplier_price_history
    FOR SELECT TO authenticated
    USING ((SELECT auth_helpers.current_user_id()) IS NOT NULL);

DROP POLICY IF EXISTS supplier_price_history_insert_policy ON public.supplier_price_history;
CREATE POLICY supplier_price_history_insert_policy ON public.supplier_price_history
    FOR INSERT TO authenticated
    WITH CHECK (auth_helpers.is_admin());

DROP POLICY IF EXISTS supplier_price_history_update_policy ON public.supplier_price_history;
CREATE POLICY supplier_price_history_update_policy ON public.supplier_price_history
    FOR UPDATE TO authenticated
    USING (auth_helpers.is_admin())
    WITH CHECK (auth_helpers.is_admin());

DROP POLICY IF EXISTS supplier_price_history_delete_policy ON public.supplier_price_history;
CREATE POLICY supplier_price_history_delete_policy ON public.supplier_price_history
    FOR DELETE TO authenticated
    USING (auth_helpers.is_admin());

-- 4.4 public.supplier_rfqs policies
DROP POLICY IF EXISTS supplier_rfqs_select_policy ON public.supplier_rfqs;
CREATE POLICY supplier_rfqs_select_policy ON public.supplier_rfqs
    FOR SELECT TO authenticated
    USING (
        auth_helpers.is_admin()
        OR created_by = (SELECT auth_helpers.current_user_id())
        OR (project_id IS NOT NULL AND auth_helpers.is_project_member(project_id))
        OR (project_id IS NULL AND (SELECT auth_helpers.current_user_id()) IS NOT NULL)
    );

DROP POLICY IF EXISTS supplier_rfqs_insert_policy ON public.supplier_rfqs;
CREATE POLICY supplier_rfqs_insert_policy ON public.supplier_rfqs
    FOR INSERT TO authenticated
    WITH CHECK (
        auth_helpers.is_admin()
        OR (
            created_by = (SELECT auth_helpers.current_user_id())
            AND (project_id IS NULL OR auth_helpers.is_project_member(project_id))
        )
    );

DROP POLICY IF EXISTS supplier_rfqs_update_policy ON public.supplier_rfqs;
CREATE POLICY supplier_rfqs_update_policy ON public.supplier_rfqs
    FOR UPDATE TO authenticated
    USING (
        auth_helpers.is_admin()
        OR created_by = (SELECT auth_helpers.current_user_id())
        OR (project_id IS NOT NULL AND auth_helpers.is_project_member(project_id))
    )
    WITH CHECK (
        auth_helpers.is_admin()
        OR created_by = (SELECT auth_helpers.current_user_id())
        OR (project_id IS NOT NULL AND auth_helpers.is_project_member(project_id))
    );

DROP POLICY IF EXISTS supplier_rfqs_delete_policy ON public.supplier_rfqs;
CREATE POLICY supplier_rfqs_delete_policy ON public.supplier_rfqs
    FOR DELETE TO authenticated
    USING (auth_helpers.is_admin());

-- 4.5 public.supplier_rfq_recipients policies
DROP POLICY IF EXISTS supplier_rfq_recipients_select_policy ON public.supplier_rfq_recipients;
CREATE POLICY supplier_rfq_recipients_select_policy ON public.supplier_rfq_recipients
    FOR SELECT TO authenticated
    USING (
        auth_helpers.is_admin()
        OR EXISTS (
            SELECT 1
            FROM public.supplier_rfqs r
            WHERE r.id = supplier_rfq_recipients.rfq_id
              AND (
                  r.created_by = (SELECT auth_helpers.current_user_id())
                  OR (r.project_id IS NOT NULL AND auth_helpers.is_project_member(r.project_id))
                  OR (r.project_id IS NULL AND (SELECT auth_helpers.current_user_id()) IS NOT NULL)
              )
        )
    );

DROP POLICY IF EXISTS supplier_rfq_recipients_insert_policy ON public.supplier_rfq_recipients;
CREATE POLICY supplier_rfq_recipients_insert_policy ON public.supplier_rfq_recipients
    FOR INSERT TO authenticated
    WITH CHECK (
        auth_helpers.is_admin()
        OR EXISTS (
            SELECT 1
            FROM public.supplier_rfqs r
            WHERE r.id = supplier_rfq_recipients.rfq_id
              AND (
                  r.created_by = (SELECT auth_helpers.current_user_id())
                  OR (r.project_id IS NOT NULL AND auth_helpers.is_project_member(r.project_id))
              )
        )
    );

DROP POLICY IF EXISTS supplier_rfq_recipients_update_policy ON public.supplier_rfq_recipients;
CREATE POLICY supplier_rfq_recipients_update_policy ON public.supplier_rfq_recipients
    FOR UPDATE TO authenticated
    USING (
        auth_helpers.is_admin()
        OR EXISTS (
            SELECT 1
            FROM public.supplier_rfqs r
            WHERE r.id = supplier_rfq_recipients.rfq_id
              AND (
                  r.created_by = (SELECT auth_helpers.current_user_id())
                  OR (r.project_id IS NOT NULL AND auth_helpers.is_project_member(r.project_id))
              )
        )
    )
    WITH CHECK (
        auth_helpers.is_admin()
        OR EXISTS (
            SELECT 1
            FROM public.supplier_rfqs r
            WHERE r.id = supplier_rfq_recipients.rfq_id
              AND (
                  r.created_by = (SELECT auth_helpers.current_user_id())
                  OR (r.project_id IS NOT NULL AND auth_helpers.is_project_member(r.project_id))
              )
        )
    );

DROP POLICY IF EXISTS supplier_rfq_recipients_delete_policy ON public.supplier_rfq_recipients;
CREATE POLICY supplier_rfq_recipients_delete_policy ON public.supplier_rfq_recipients
    FOR DELETE TO authenticated
    USING (auth_helpers.is_admin());

-- 4.6 public.task_suppliers policies
DROP POLICY IF EXISTS task_suppliers_select_policy ON public.task_suppliers;
CREATE POLICY task_suppliers_select_policy ON public.task_suppliers
    FOR SELECT TO authenticated
    USING (
        auth_helpers.is_admin()
        OR EXISTS (
            SELECT 1
            FROM public.tasks t
            WHERE t.id = task_suppliers.task_id
              AND auth_helpers.is_project_member(t.project_id)
        )
    );

DROP POLICY IF EXISTS task_suppliers_insert_policy ON public.task_suppliers;
CREATE POLICY task_suppliers_insert_policy ON public.task_suppliers
    FOR INSERT TO authenticated
    WITH CHECK (
        auth_helpers.is_admin()
        OR EXISTS (
            SELECT 1
            FROM public.tasks t
            WHERE t.id = task_suppliers.task_id
              AND auth_helpers.is_project_member(t.project_id)
        )
    );

DROP POLICY IF EXISTS task_suppliers_update_policy ON public.task_suppliers;
CREATE POLICY task_suppliers_update_policy ON public.task_suppliers
    FOR UPDATE TO authenticated
    USING (
        auth_helpers.is_admin()
        OR EXISTS (
            SELECT 1
            FROM public.tasks t
            WHERE t.id = task_suppliers.task_id
              AND auth_helpers.is_project_member(t.project_id)
        )
    )
    WITH CHECK (
        auth_helpers.is_admin()
        OR EXISTS (
            SELECT 1
            FROM public.tasks t
            WHERE t.id = task_suppliers.task_id
              AND auth_helpers.is_project_member(t.project_id)
        )
    );

DROP POLICY IF EXISTS task_suppliers_delete_policy ON public.task_suppliers;
CREATE POLICY task_suppliers_delete_policy ON public.task_suppliers
    FOR DELETE TO authenticated
    USING (
        auth_helpers.is_admin()
        OR EXISTS (
            SELECT 1
            FROM public.tasks t
            WHERE t.id = task_suppliers.task_id
              AND auth_helpers.is_project_member(t.project_id)
        )
    );

-- ==============================================================================
-- 5. RBAC ROLE PERMISSIONS UPDATE (IDEMPOTENT JSONB)
-- ==============================================================================

-- 5.1 view_suppliers -> all active roles without '*' or 'view_suppliers'
UPDATE public.roles
SET permissions = COALESCE(permissions, '[]'::jsonb) || '["view_suppliers"]'::jsonb
WHERE deleted_at IS NULL
  AND NOT (COALESCE(permissions, '[]'::jsonb) ? 'view_suppliers')
  AND NOT (COALESCE(permissions, '[]'::jsonb) ? '*');

-- 5.2 send_rfq -> all active operational roles EXCEPT 'viewer' and '*'
UPDATE public.roles
SET permissions = COALESCE(permissions, '[]'::jsonb) || '["send_rfq"]'::jsonb
WHERE deleted_at IS NULL
  AND id <> 'viewer'
  AND NOT (COALESCE(permissions, '[]'::jsonb) ? 'send_rfq')
  AND NOT (COALESCE(permissions, '[]'::jsonb) ? '*');

-- 5.3 manage_suppliers -> 'project_manager' and 'portfolio_manager'
UPDATE public.roles
SET permissions = COALESCE(permissions, '[]'::jsonb) || '["manage_suppliers"]'::jsonb
WHERE deleted_at IS NULL
  AND id IN ('project_manager', 'portfolio_manager')
  AND NOT (COALESCE(permissions, '[]'::jsonb) ? 'manage_suppliers')
  AND NOT (COALESCE(permissions, '[]'::jsonb) ? '*');

COMMIT;
