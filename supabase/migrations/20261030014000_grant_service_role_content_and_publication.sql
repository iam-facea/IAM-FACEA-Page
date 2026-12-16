-- Supabase grants service_role broad privileges on newly exposed public tables.
-- Image uploads insert content; the editor reads it but does not modify it.
REVOKE UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER
ON TABLE public.content
FROM service_role;

REVOKE GRANT OPTION FOR SELECT, INSERT
ON TABLE public.content
FROM service_role;

GRANT SELECT, INSERT
ON TABLE public.content
TO service_role;

-- The editorial REST DELETE invokes the publication soft-delete trigger.
REVOKE TRUNCATE, REFERENCES, TRIGGER
ON TABLE public.publication
FROM service_role;

REVOKE GRANT OPTION FOR SELECT, INSERT, UPDATE, DELETE
ON TABLE public.publication
FROM service_role;

GRANT SELECT, INSERT, UPDATE, DELETE
ON TABLE public.publication
TO service_role;
