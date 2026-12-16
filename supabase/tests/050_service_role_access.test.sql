BEGIN;

CREATE EXTENSION IF NOT EXISTS pgtap WITH SCHEMA extensions;
SET LOCAL search_path = public, extensions;

SELECT plan(2);

SELECT ok(
  has_table_privilege('service_role', 'public.content', 'SELECT')
  AND has_table_privilege('service_role', 'public.content', 'INSERT')
  AND NOT EXISTS (
    SELECT 1
    FROM unnest(
      ARRAY['UPDATE', 'DELETE', 'TRUNCATE', 'REFERENCES', 'TRIGGER']
    ) AS privilege(name)
    WHERE has_table_privilege(
      'service_role',
      'public.content',
      privilege.name
    )
  )
  AND NOT EXISTS (
    SELECT 1
    FROM unnest(
      ARRAY[
        'SELECT',
        'INSERT',
        'UPDATE',
        'DELETE',
        'TRUNCATE',
        'REFERENCES',
        'TRIGGER'
      ]
    ) AS privilege(name)
    WHERE has_table_privilege(
      'service_role',
      'public.content',
      privilege.name || ' WITH GRANT OPTION'
    )
  ),
  'service_role can only select and insert content without grant options'
);

SELECT ok(
  NOT EXISTS (
    SELECT 1
    FROM unnest(
      ARRAY['SELECT', 'INSERT', 'UPDATE', 'DELETE']
    ) AS privilege(name)
    WHERE NOT has_table_privilege(
      'service_role',
      'public.publication',
      privilege.name
    )
  )
  AND NOT EXISTS (
    SELECT 1
    FROM unnest(
      ARRAY['TRUNCATE', 'REFERENCES', 'TRIGGER']
    ) AS privilege(name)
    WHERE has_table_privilege(
      'service_role',
      'public.publication',
      privilege.name
    )
  )
  AND NOT EXISTS (
    SELECT 1
    FROM unnest(
      ARRAY[
        'SELECT',
        'INSERT',
        'UPDATE',
        'DELETE',
        'TRUNCATE',
        'REFERENCES',
        'TRIGGER'
      ]
    ) AS privilege(name)
    WHERE has_table_privilege(
      'service_role',
      'public.publication',
      privilege.name || ' WITH GRANT OPTION'
    )
  ),
  'service_role can edit and soft-delete publications without broader or grant-option privileges'
);

SELECT * FROM finish();

ROLLBACK;
