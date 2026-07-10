/*
# ArdyStudio — Create order_notifications table

1. New Tables
   - `order_notifications`: logs every notification sent for an order (email, status, recipient)

2. Security
   - RLS enabled; only authenticated (admin) users can SELECT
   - INSERT allowed for anon + authenticated (edge function uses service role which bypasses RLS, but anon insert is a safety net)

3. Notes
   - This table serves as the durable notification log required by the CMS "Notification log" feature
*/

CREATE TABLE IF NOT EXISTS order_notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid REFERENCES orders(id) ON DELETE CASCADE,
  recipient_email text NOT NULL,
  subject text NOT NULL,
  status text NOT NULL DEFAULT 'sent',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE order_notifications ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "admin_select_notifications" ON order_notifications;
CREATE POLICY "admin_select_notifications" ON order_notifications FOR SELECT
  TO authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_notifications" ON order_notifications;
CREATE POLICY "anon_insert_notifications" ON order_notifications FOR INSERT
  TO anon, authenticated WITH CHECK (true);
