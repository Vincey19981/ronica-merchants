DROP POLICY IF EXISTS "Anyone can submit an enquiry" ON public.enquiries;
CREATE POLICY "Anyone can submit a valid enquiry" ON public.enquiries FOR INSERT TO anon, authenticated
WITH CHECK (
  char_length(name) BETWEEN 1 AND 200
  AND char_length(organization) BETWEEN 1 AND 200
  AND char_length(email) BETWEEN 3 AND 255 AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND char_length(phone) BETWEEN 5 AND 40
  AND char_length(enquiry_type) BETWEEN 1 AND 100
  AND char_length(products_needed) BETWEEN 1 AND 5000
  AND (source IS NULL OR char_length(source) <= 100)
  AND attachment_path IS NULL
);

DROP POLICY IF EXISTS "Anyone can submit a quote request" ON public.quote_requests;
CREATE POLICY "Anyone can submit a valid quote request" ON public.quote_requests FOR INSERT TO anon, authenticated
WITH CHECK (
  status = 'new'
  AND char_length(full_name) BETWEEN 1 AND 200
  AND char_length(company_name) BETWEEN 1 AND 200
  AND char_length(email) BETWEEN 3 AND 255 AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND char_length(phone) BETWEEN 5 AND 40
  AND (notes IS NULL OR char_length(notes) <= 5000)
  AND attachment_path IS NULL
);

DROP POLICY IF EXISTS "Anyone can submit quote line items" ON public.quote_request_items;
CREATE POLICY "Anyone can submit valid quote line items" ON public.quote_request_items FOR INSERT TO anon, authenticated
WITH CHECK (
  char_length(product_name) BETWEEN 1 AND 300
  AND quantity BETWEEN 1 AND 1000000
  AND (uom IS NULL OR char_length(uom) <= 50)
  AND (notes IS NULL OR char_length(notes) <= 2000)
);

DROP POLICY IF EXISTS "Anyone can upload BOQs" ON storage.objects;
CREATE POLICY "Users can upload BOQs to own folder" ON storage.objects FOR INSERT TO authenticated
WITH CHECK (
  bucket_id = 'boq-uploads'
  AND (storage.foldername(name))[1] = (select auth.uid())::text
);