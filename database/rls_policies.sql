-- RLS: Row Level Security для изоляции данных компаний
-- v1.3-rls: 2026-12-05

-- 1. ункция: получить company_id текущего пользователя
CREATE OR REPLACE FUNCTION public.get_company_id()
RETURNS bigint
LANGUAGE sql
STABLE
SECURITY DEFINER
AS \$\$
  SELECT company_id FROM public.admins WHERE email = auth.email() LIMIT 1;
\$\$;

-- 2. ключаем RLS на всех таблицах
ALTER TABLE public.companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.masters ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fixed_expenses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.financial_state ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.financial_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.equipment_breakdowns ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.penalties ENABLE ROW LEVEL SECURITY;

-- 3. даляем старые политики
DROP POLICY IF EXISTS companies_select ON public.companies;
DROP POLICY IF EXISTS companies_insert ON public.companies;
DROP POLICY IF EXISTS companies_update ON public.companies;
DROP POLICY IF EXISTS companies_delete ON public.companies;
DROP POLICY IF EXISTS admins_select ON public.admins;
DROP POLICY IF EXISTS admins_insert ON public.admins;
DROP POLICY IF EXISTS admins_update ON public.admins;
DROP POLICY IF EXISTS admins_delete ON public.admins;

-- 4. олитики для companies
CREATE POLICY companies_select ON public.companies FOR SELECT USING (id = public.get_company_id());
CREATE POLICY companies_insert ON public.companies FOR INSERT WITH CHECK (id = public.get_company_id());
CREATE POLICY companies_update ON public.companies FOR UPDATE USING (id = public.get_company_id());
CREATE POLICY companies_delete ON public.companies FOR DELETE USING (id = public.get_company_id());

-- 5. олитики для admins
CREATE POLICY admins_select ON public.admins FOR SELECT USING (company_id = public.get_company_id());
CREATE POLICY admins_insert ON public.admins FOR INSERT WITH CHECK (company_id = public.get_company_id());
CREATE POLICY admins_update ON public.admins FOR UPDATE USING (company_id = public.get_company_id());
CREATE POLICY admins_delete ON public.admins FOR DELETE USING (company_id = public.get_company_id());

-- 6. олитики для остальных таблиц
CREATE POLICY masters_select ON public.masters FOR SELECT USING (company_id = public.get_company_id());
CREATE POLICY masters_insert ON public.masters FOR INSERT WITH CHECK (company_id = public.get_company_id());
CREATE POLICY masters_update ON public.masters FOR UPDATE USING (company_id = public.get_company_id());
CREATE POLICY masters_delete ON public.masters FOR DELETE USING (company_id = public.get_company_id());

CREATE POLICY clients_select ON public.clients FOR SELECT USING (company_id = public.get_company_id());
CREATE POLICY clients_insert ON public.clients FOR INSERT WITH CHECK (company_id = public.get_company_id());
CREATE POLICY clients_update ON public.clients FOR UPDATE USING (company_id = public.get_company_id());
CREATE POLICY clients_delete ON public.clients FOR DELETE USING (company_id = public.get_company_id());

CREATE POLICY orders_select ON public.orders FOR SELECT USING (company_id = public.get_company_id());
CREATE POLICY orders_insert ON public.orders FOR INSERT WITH CHECK (company_id = public.get_company_id());
CREATE POLICY orders_update ON public.orders FOR UPDATE USING (company_id = public.get_company_id());
CREATE POLICY orders_delete ON public.orders FOR DELETE USING (company_id = public.get_company_id());

CREATE POLICY services_select ON public.services FOR SELECT USING (company_id = public.get_company_id());
CREATE POLICY services_insert ON public.services FOR INSERT WITH CHECK (company_id = public.get_company_id());
CREATE POLICY services_update ON public.services FOR UPDATE USING (company_id = public.get_company_id());
CREATE POLICY services_delete ON public.services FOR DELETE USING (company_id = public.get_company_id());

CREATE POLICY inventory_select ON public.inventory FOR SELECT USING (company_id = public.get_company_id());
CREATE POLICY inventory_insert ON public.inventory FOR INSERT WITH CHECK (company_id = public.get_company_id());
CREATE POLICY inventory_update ON public.inventory FOR UPDATE USING (company_id = public.get_company_id());
CREATE POLICY inventory_delete ON public.inventory FOR DELETE USING (company_id = public.get_company_id());

CREATE POLICY order_services_select ON public.order_services FOR SELECT USING (company_id = public.get_company_id());
CREATE POLICY order_services_insert ON public.order_services FOR INSERT WITH CHECK (company_id = public.get_company_id());
CREATE POLICY order_services_update ON public.order_services FOR UPDATE USING (company_id = public.get_company_id());
CREATE POLICY order_services_delete ON public.order_services FOR DELETE USING (company_id = public.get_company_id());

CREATE POLICY order_inventory_select ON public.order_inventory FOR SELECT USING (company_id = public.get_company_id());
CREATE POLICY order_inventory_insert ON public.order_inventory FOR INSERT WITH CHECK (company_id = public.get_company_id());
CREATE POLICY order_inventory_update ON public.order_inventory FOR UPDATE USING (company_id = public.get_company_id());
CREATE POLICY order_inventory_delete ON public.order_inventory FOR DELETE USING (company_id = public.get_company_id());

CREATE POLICY fixed_expenses_select ON public.fixed_expenses FOR SELECT USING (company_id = public.get_company_id());
CREATE POLICY fixed_expenses_insert ON public.fixed_expenses FOR INSERT WITH CHECK (company_id = public.get_company_id());
CREATE POLICY fixed_expenses_update ON public.fixed_expenses FOR UPDATE USING (company_id = public.get_company_id());
CREATE POLICY fixed_expenses_delete ON public.fixed_expenses FOR DELETE USING (company_id = public.get_company_id());

CREATE POLICY financial_state_select ON public.financial_state FOR SELECT USING (company_id = public.get_company_id());
CREATE POLICY financial_state_insert ON public.financial_state FOR INSERT WITH CHECK (company_id = public.get_company_id());
CREATE POLICY financial_state_update ON public.financial_state FOR UPDATE USING (company_id = public.get_company_id());
CREATE POLICY financial_state_delete ON public.financial_state FOR DELETE USING (company_id = public.get_company_id());

CREATE POLICY financial_settings_select ON public.financial_settings FOR SELECT USING (company_id = public.get_company_id());
CREATE POLICY financial_settings_insert ON public.financial_settings FOR INSERT WITH CHECK (company_id = public.get_company_id());
CREATE POLICY financial_settings_update ON public.financial_settings FOR UPDATE USING (company_id = public.get_company_id());
CREATE POLICY financial_settings_delete ON public.financial_settings FOR DELETE USING (company_id = public.get_company_id());

CREATE POLICY equipment_breakdowns_select ON public.equipment_breakdowns FOR SELECT USING (company_id = public.get_company_id());
CREATE POLICY equipment_breakdowns_insert ON public.equipment_breakdowns FOR INSERT WITH CHECK (company_id = public.get_company_id());
CREATE POLICY equipment_breakdowns_update ON public.equipment_breakdowns FOR UPDATE USING (company_id = public.get_company_id());
CREATE POLICY equipment_breakdowns_delete ON public.equipment_breakdowns FOR DELETE USING (company_id = public.get_company_id());

CREATE POLICY penalties_select ON public.penalties FOR SELECT USING (company_id = public.get_company_id());
CREATE POLICY penalties_insert ON public.penalties FOR INSERT WITH CHECK (company_id = public.get_company_id());
CREATE POLICY penalties_update ON public.penalties FOR UPDATE USING (company_id = public.get_company_id());
CREATE POLICY penalties_delete ON public.penalties FOR DELETE USING (company_id = public.get_company_id());
