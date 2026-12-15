-- Create the public bucket used for diagnosis images.
-- The app uploads with the service-role key from Spring Boot only.
-- Public reads match the current app behavior, which exposes /uploads/** URLs.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'plant-images',
  'plant-images',
  true,
  10485760,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;
