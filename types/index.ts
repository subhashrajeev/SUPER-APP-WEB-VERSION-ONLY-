// Core Database Types
export interface User {
  id: string
  email: string
  full_name: string
  role: 'admin' | 'staff' | 'carpenter' | 'manager'
  avatar_url?: string
  phone?: string
  created_at: string
  updated_at: string
}

export interface Client {
  id: string
  name: string
  email?: string
  phone: string
  address?: string
  city?: string
  pincode?: string
  notes?: string
  created_at: string
  updated_at: string
}

export interface Lead {
  id: string
  client_id: string
  client?: Client
  source: 'referral' | 'website' | 'social_media' | 'walk_in' | 'advertisement' | 'other'
  status: 'new' | 'contacted' | 'visit_scheduled' | 'visited' | 'quotation_sent' | 'negotiation' | 'confirmed' | 'lost'
  priority: 'low' | 'medium' | 'high'
  project_type: 'kitchen' | 'wardrobe' | 'full_home' | 'bedroom' | 'living_room' | 'office' | 'other'
  estimated_value?: number
  notes?: string
  assigned_to?: string
  follow_up_date?: string
  lost_reason?: string
  created_at: string
  updated_at: string
}

export interface Quotation {
  id: string
  lead_id: string
  lead?: Lead
  quotation_number: string
  client_id: string
  client?: Client
  items: QuotationItem[]
  subtotal: number
  discount_percentage: number
  discount_amount: number
  tax_percentage: number
  tax_amount: number
  total: number
  valid_until: string
  terms?: string
  notes?: string
  status: 'draft' | 'sent' | 'approved' | 'rejected' | 'expired'
  created_by: string
  created_at: string
  updated_at: string
}

export interface QuotationItem {
  id: string
  quotation_id: string
  description: string
  category: string
  quantity: number
  unit: string
  rate: number
  amount: number
  notes?: string
}

export interface Project {
  id: string
  quotation_id?: string
  quotation?: Quotation
  client_id: string
  client?: Client
  project_number: string
  title: string
  description?: string
  status: 'planning' | 'material_ordered' | 'in_progress' | 'on_hold' | 'completed' | 'cancelled'
  start_date: string
  estimated_end_date?: string
  actual_end_date?: string
  total_value: number
  project_manager_id?: string
  site_address: string
  created_at: string
  updated_at: string
}

export interface ProjectLog {
  id: string
  project_id: string
  log_type: 'update' | 'issue' | 'milestone' | 'material' | 'inspection' | 'other'
  title: string
  description: string
  images?: string[]
  logged_by: string
  logged_at: string
}

export interface Task {
  id: string
  project_id?: string
  title: string
  description?: string
  assigned_to: string
  assigned_by: string
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  due_date?: string
  completed_at?: string
  created_at: string
  updated_at: string
}

export interface InventoryItem {
  id: string
  name: string
  category: 'laminate' | 'plywood' | 'hardware' | 'tools' | 'accessories' | 'other'
  sku?: string
  current_stock: number
  unit: string
  reorder_level: number
  cost_price: number
  selling_price: number
  supplier_id?: string
  location?: string
  notes?: string
  created_at: string
  updated_at: string
}

export interface StockMovement {
  id: string
  item_id: string
  movement_type: 'in' | 'out' | 'adjustment'
  quantity: number
  reference_type?: 'purchase_order' | 'project' | 'return' | 'damage' | 'other'
  reference_id?: string
  notes?: string
  moved_by: string
  moved_at: string
}

export interface Measurement {
  id: string
  client_id: string
  client?: Client
  project_id?: string
  site_address: string
  measured_by: string
  measurement_date: string
  rooms: MeasurementRoom[]
  notes?: string
  status: 'draft' | 'completed' | 'approved'
  created_at: string
  updated_at: string
}

export interface MeasurementRoom {
  id: string
  name: string
  length?: number
  width?: number
  height?: number
  notes?: string
  images: MeasurementImage[]
}

export interface MeasurementImage {
  id: string
  url: string
  annotations?: string // JSON string of canvas annotations
  notes?: string
}

export interface CatalogItem {
  id: string
  category: 'laminate' | 'plywood' | 'hardware' | 'finish' | 'accessories'
  brand: string
  name: string
  code?: string
  description?: string
  image_url?: string
  specifications?: Record<string, any>
  price: number
  availability: boolean
  created_at: string
  updated_at: string
}

export interface Agreement {
  id: string
  client_id: string
  client?: Client
  project_id?: string
  agreement_number: string
  type: 'service' | 'contract' | 'warranty' | 'other'
  content: string
  total_amount: number
  payment_terms?: string
  start_date: string
  end_date?: string
  status: 'draft' | 'pending_signature' | 'signed' | 'active' | 'expired' | 'terminated'
  signature_data?: string
  signed_at?: string
  created_at: string
  updated_at: string
}

export interface Invoice {
  id: string
  invoice_number: string
  client_id: string
  client?: Client
  project_id?: string
  items: InvoiceItem[]
  subtotal: number
  tax_percentage: number
  tax_amount: number
  total: number
  amount_paid: number
  balance: number
  due_date: string
  status: 'draft' | 'sent' | 'partially_paid' | 'paid' | 'overdue' | 'cancelled'
  notes?: string
  created_at: string
  updated_at: string
}

export interface InvoiceItem {
  id: string
  description: string
  quantity: number
  rate: number
  amount: number
}

export interface Payment {
  id: string
  invoice_id?: string
  project_id?: string
  client_id: string
  amount: number
  payment_method: 'cash' | 'card' | 'upi' | 'bank_transfer' | 'cheque' | 'other'
  payment_date: string
  reference_number?: string
  notes?: string
  received_by: string
  created_at: string
}

export interface EMIPlan {
  id: string
  project_id: string
  client_id: string
  total_amount: number
  down_payment: number
  emi_amount: number
  number_of_installments: number
  installments: EMIInstallment[]
  status: 'active' | 'completed' | 'defaulted'
  created_at: string
  updated_at: string
}

export interface EMIInstallment {
  id: string
  installment_number: number
  due_date: string
  amount: number
  status: 'pending' | 'paid' | 'overdue'
  paid_date?: string
  payment_id?: string
}

export interface Vendor {
  id: string
  name: string
  category: string
  contact_person?: string
  email?: string
  phone: string
  address?: string
  city?: string
  pincode?: string
  gst_number?: string
  payment_terms?: string
  notes?: string
  rating?: number
  created_at: string
  updated_at: string
}

export interface VendorPrice {
  id: string
  vendor_id: string
  item_name: string
  category: string
  unit: string
  price: number
  effective_from: string
  effective_until?: string
  notes?: string
  created_at: string
  updated_at: string
}

export interface PurchaseOrder {
  id: string
  po_number: string
  vendor_id: string
  vendor?: Vendor
  project_id?: string
  items: PurchaseOrderItem[]
  subtotal: number
  tax_percentage: number
  tax_amount: number
  total: number
  delivery_address?: string
  expected_delivery_date?: string
  status: 'draft' | 'sent' | 'acknowledged' | 'partially_received' | 'received' | 'cancelled'
  notes?: string
  created_by: string
  created_at: string
  updated_at: string
}

export interface PurchaseOrderItem {
  id: string
  description: string
  quantity: number
  unit: string
  rate: number
  amount: number
  received_quantity?: number
}

export interface ServiceTicket {
  id: string
  ticket_number: string
  client_id: string
  client?: Client
  project_id?: string
  type: 'warranty' | 'repair' | 'maintenance' | 'complaint' | 'other'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  subject: string
  description: string
  status: 'open' | 'assigned' | 'in_progress' | 'on_hold' | 'resolved' | 'closed'
  assigned_to?: string
  scheduled_date?: string
  resolved_date?: string
  images?: string[]
  notes?: string
  created_at: string
  updated_at: string
}

export interface ServiceLog {
  id: string
  ticket_id: string
  description: string
  work_done?: string
  parts_used?: string
  time_spent?: number
  images?: string[]
  logged_by: string
  logged_at: string
}

export interface Attendance {
  id: string
  user_id: string
  user?: User
  date: string
  check_in: string
  check_out?: string
  location?: string
  status: 'present' | 'absent' | 'half_day' | 'leave'
  notes?: string
  approved_by?: string
  created_at: string
}

export interface Appointment {
  id: string
  client_id: string
  client?: Client
  lead_id?: string
  type: 'consultation' | 'site_visit' | 'measurement' | 'installation' | 'follow_up' | 'other'
  title: string
  description?: string
  scheduled_date: string
  duration_minutes: number
  location?: string
  assigned_to: string
  status: 'scheduled' | 'confirmed' | 'completed' | 'cancelled' | 'rescheduled'
  reminder_sent?: boolean
  notes?: string
  created_at: string
  updated_at: string
}

export interface Notification {
  id: string
  user_id: string
  type: 'info' | 'success' | 'warning' | 'error'
  category: 'lead' | 'project' | 'payment' | 'task' | 'appointment' | 'service' | 'inventory' | 'system'
  title: string
  message: string
  action_url?: string
  is_read: boolean
  created_at: string
}

export interface AnalyticsEvent {
  id: string
  event_type: string
  event_data: Record<string, any>
  user_id?: string
  created_at: string
}

export interface Route {
  id: string
  date: string
  user_id: string
  appointments: string[] // appointment IDs
  optimized_order: string[]
  total_distance_km: number
  estimated_duration_minutes: number
  status: 'planned' | 'in_progress' | 'completed'
  created_at: string
  updated_at: string
}

// UI Component Types
export interface NavItem {
  label: string
  href: string
  icon: any
  badge?: number
}

export interface QuickAction {
  label: string
  icon: any
  href: string
  color: string
}

export interface DashboardStats {
  leads: {
    total: number
    new: number
    converted: number
    lost: number
  }
  projects: {
    active: number
    completed: number
    onHold: number
  }
  payments: {
    pending: number
    received: number
    overdue: number
  }
  serviceTickets: {
    open: number
    inProgress: number
    resolved: number
  }
}
