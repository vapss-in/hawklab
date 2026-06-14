-- ============================================
-- HAWKLAB SEED DATA
-- Run after 001_initial_schema.sql
-- ============================================

-- Services
insert into public.services (slug, title, description, icon, price_range, sort_order) values
  ('hardware-sales', 'Hardware Sales', 'Laptops, desktops, servers, networking gear — sourced, configured and delivered.', 'Monitor', 'Quote-based', 1),
  ('laptop-repair', 'Laptop & PC Repair', 'Screen replacement, battery, keyboard, motherboard, water damage, port repair.', 'Wrench', '₹500 – ₹12,000', 2),
  ('it-support-amc', 'IT Support & AMC', 'On-site + remote support. Annual Maintenance Contracts for businesses of all sizes.', 'Headphones', '₹2,500/month', 3),
  ('software-development', 'Software Development', 'Custom web apps, mobile apps, APIs, ERP, CRM and HRMS integrations.', 'Code2', 'Project-based', 4),
  ('automation-ai', 'Automation & AI', 'RPA, workflow automation, AI agents, chatbot integration, n8n/Zapier.', 'Bot', 'Project-based', 5),
  ('cloud-networking', 'Cloud & Networking', 'AWS/Azure/GCP setup, VPN, firewall, structured cabling, NAS/SAN.', 'Cloud', 'Project-based', 6),
  ('cctv-intercom', 'CCTV & Intercom', 'IP camera installation, DVR/NVR setup, intercom systems, video doorbells.', 'Camera', '₹8,000 – ₹50,000', 7),
  ('server-setup', 'Server Setup', 'Rack servers, NAS, domain controllers, Active Directory, virtualisation.', 'Server', 'Project-based', 8);

-- Sample Products
insert into public.products (name, brand, category, price, specs, in_stock) values
  ('ThinkPad E14 Gen 5', 'Lenovo', 'Laptops', 62999, '{"processor": "Intel Core i5-1335U", "ram": "8GB DDR4", "storage": "512GB SSD", "display": "14\" FHD IPS", "os": "Windows 11 Home"}', true),
  ('HP Pavilion 15', 'HP', 'Laptops', 54999, '{"processor": "AMD Ryzen 5 7520U", "ram": "8GB DDR5", "storage": "512GB SSD", "display": "15.6\" FHD", "os": "Windows 11 Home"}', true),
  ('PowerEdge T150', 'Dell', 'Servers', 124999, '{"processor": "Intel Xeon E-2314", "ram": "16GB ECC DDR4", "storage": "2TB SATA", "form_factor": "Tower", "os": "No OS"}', true),
  ('SG300-28 Managed Switch', 'Cisco', 'Networking', 18999, '{"ports": "28 x GbE", "type": "Managed", "layer": "L3", "poe": false}', true);

-- Roles
insert into public.roles (name, description) values
  ('admin', 'Super Administrator with full access'),
  ('staff', 'Staff member with limited access'),
  ('user', 'Default regular user')
on conflict (name) do nothing;

-- Permissions
insert into public.permissions (name, description) values
  ('manage_users', 'Can manage all users and roles'),
  ('manage_content', 'Can manage blogs, services, products'),
  ('manage_settings', 'Can manage global settings'),
  ('view_audit_logs', 'Can view audit logs')
on conflict (name) do nothing;

-- Settings
insert into public.settings (key, value, description) values
  ('site_config', '{"site_name": "HawkLab", "contact_email": "support@hawklab.in", "maintenance_mode": false}', 'Global site configuration'),
  ('notification_preferences', '{"email_alerts_enabled": true}', 'Global notification preferences')
on conflict (key) do nothing;
