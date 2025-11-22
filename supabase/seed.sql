-- Seed data for IVR Interiors Super App
-- Run this after running the initial schema migration

-- Note: Replace 'user-uuid-here' with actual user UUIDs from your Supabase Auth users

-- Insert sample clients
INSERT INTO clients (name, email, phone, address, city, pincode) VALUES
('Rajesh Kumar', 'rajesh@example.com', '+919876543210', '123 MG Road', 'Bangalore', '560001'),
('Priya Sharma', 'priya@example.com', '+919876543211', '456 Brigade Road', 'Bangalore', '560002'),
('Amit Patel', 'amit@example.com', '+919876543212', '789 Indiranagar', 'Bangalore', '560038'),
('Sneha Reddy', 'sneha@example.com', '+919876543213', '321 Koramangala', 'Bangalore', '560034'),
('Vikram Singh', 'vikram@example.com', '+919876543214', '654 Whitefield', 'Bangalore', '560066');

-- Insert sample vendors
INSERT INTO vendors (name, category, contact_person, phone, email, city, rating) VALUES
('Premium Laminates India', 'Laminates', 'Suresh Kumar', '+919876000001', 'sales@premiumlaminates.com', 'Mumbai', 4.5),
('Greenply Industries', 'Plywood', 'Ramesh Gupta', '+919876000002', 'contact@greenply.com', 'Kolkata', 4.8),
('Hettich Hardware', 'Hardware', 'Mohan Das', '+919876000003', 'info@hettich.com', 'Bangalore', 4.9),
('Asian Paints', 'Paints & Finishes', 'Rajiv Mehta', '+919876000004', 'sales@asianpaints.com', 'Mumbai', 4.7),
('Godrej Interio', 'Furniture Fittings', 'Arvind Shah', '+919876000005', 'contact@godrejinterio.com', 'Mumbai', 4.6);

-- Insert sample catalog items
INSERT INTO catalog_items (category, brand, name, code, price, specifications, availability) VALUES
('laminate', 'Formica', 'Walnut Premium Laminate', 'FOR-WAL-001', 1500, '{"thickness": "1mm", "finish": "matte", "size": "8x4 feet"}', true),
('laminate', 'Greenlam', 'Oak Wood Texture', 'GRL-OAK-002', 1350, '{"thickness": "0.8mm", "finish": "glossy", "size": "8x4 feet"}', true),
('plywood', 'Century', 'Marine Plywood 18mm', 'CEN-MAR-18', 3000, '{"thickness": "18mm", "grade": "BWR", "size": "8x4 feet"}', true),
('plywood', 'Greenply', 'Commercial Plywood 12mm', 'GRP-COM-12', 1800, '{"thickness": "12mm", "grade": "MR", "size": "8x4 feet"}', true),
('hardware', 'Hettich', 'Soft Close Hinges', 'HET-SCH-001', 120, '{"opening_angle": "110°", "weight_capacity": "20kg"}', true),
('hardware', 'Blum', 'Tandem Drawer Slides', 'BLU-TDS-001', 850, '{"length": "450mm", "weight_capacity": "40kg"}', true);

-- Insert sample inventory items
INSERT INTO inventory_items (name, category, sku, current_stock, unit, reorder_level, cost_price, selling_price) VALUES
('Walnut Premium Laminate', 'laminate', 'LAM-WAL-001', 45, 'sheets', 50, 1200, 1500),
('Oak Wood Texture Laminate', 'laminate', 'LAM-OAK-002', 30, 'sheets', 40, 1100, 1350),
('Marine Plywood 18mm', 'plywood', 'PLY-MAR-18', 15, 'sheets', 20, 2500, 3000),
('Commercial Plywood 12mm', 'plywood', 'PLY-COM-12', 25, 'sheets', 30, 1500, 1800),
('Soft Close Hinges', 'hardware', 'HW-SCH-001', 250, 'pieces', 100, 85, 120),
('Drawer Slides 450mm', 'hardware', 'HW-DS-450', 120, 'pieces', 50, 650, 850),
('Wood Screws 1.5"', 'hardware', 'HW-SCR-15', 5000, 'pieces', 1000, 0.50, 1.00),
('Edge Band White', 'accessories', 'ACC-EB-WHT', 200, 'meters', 100, 15, 25);

-- Insert sample leads (note: you'll need to replace user IDs)
-- INSERT INTO leads (client_id, source, status, priority, project_type, estimated_value, notes)
-- SELECT id, 'website', 'new', 'high', 'full_home', 500000, 'Interested in complete home interior for 3BHK'
-- FROM clients WHERE name = 'Rajesh Kumar';

-- Note: The following inserts require actual user UUIDs from Supabase Auth
-- You should create these after setting up authentication

-- Example of how to insert quotations, projects, etc. once you have real user data:
-- INSERT INTO quotations (quotation_number, client_id, subtotal, tax_percentage, tax_amount, total, valid_until, status, created_by)
-- VALUES ('QT-2401-001', (SELECT id FROM clients WHERE name = 'Rajesh Kumar'), 500000, 18, 90000, 590000, '2024-02-15', 'draft', 'user-uuid-here');

-- Sample vendor prices
INSERT INTO vendor_prices (vendor_id, item_name, category, unit, price, effective_from)
SELECT v.id, 'Walnut Laminate 8x4', 'Laminates', 'sheet', 1200, '2024-01-01'
FROM vendors v WHERE v.name = 'Premium Laminates India';

INSERT INTO vendor_prices (vendor_id, item_name, category, unit, price, effective_from)
SELECT v.id, 'Marine Plywood 18mm', 'Plywood', 'sheet', 2500, '2024-01-01'
FROM vendors v WHERE v.name = 'Greenply Industries';

INSERT INTO vendor_prices (vendor_id, item_name, category, unit, price, effective_from)
SELECT v.id, 'Soft Close Hinges', 'Hardware', 'piece', 85, '2024-01-01'
FROM vendors v WHERE v.name = 'Hettich Hardware';

-- Success message
DO $$
BEGIN
  RAISE NOTICE 'Seed data inserted successfully!';
  RAISE NOTICE 'Remember to:';
  RAISE NOTICE '1. Create users via Supabase Auth';
  RAISE NOTICE '2. Insert leads, quotations, and projects using actual user UUIDs';
  RAISE NOTICE '3. Configure storage buckets for file uploads';
END $$;
