export const LEAD_SOURCES = [
  { value: 'WEBSITE', label: 'Website' },
  { value: 'REFERRAL', label: 'Referral' },
  { value: 'SOCIAL_MEDIA', label: 'Social Media' },
  { value: 'EMAIL_CAMPAIGN', label: 'Email Campaign' },
  { value: 'COLD_CALL', label: 'Cold Call' },
  { value: 'TRADE_SHOW', label: 'Trade Show' },
  { value: 'OTHER', label: 'Other' },
] as const

export const LEAD_STATUSES = [
  { value: 'NEW_LEAD', label: 'New Lead', color: 'bg-slate-100 text-slate-700 border-slate-200' },
  { value: 'CHECK', label: 'Check', color: 'bg-gray-100 text-gray-700 border-gray-200' },
  { value: 'FOLLOW_UP', label: 'Follow up', color: 'bg-blue-50 text-blue-700 border-blue-200' },
  { value: 'SITE_VISIT', label: 'Site Visit', color: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
  { value: 'RE_VISIT', label: 'Re-Visit', color: 'bg-violet-50 text-violet-700 border-violet-200' },
  { value: 'CALL_BACK', label: 'Call Back', color: 'bg-cyan-50 text-cyan-700 border-cyan-200' },
  { value: 'SITE_VISIT_FOLLOW_UP', label: 'Site Visit follow up', color: 'bg-indigo-100 text-indigo-800 border-indigo-300' },
  { value: 'SITE_VISIT_PLANNED', label: 'Site Visit Planned', color: 'bg-indigo-200 text-indigo-900 border-indigo-400' },
  { value: 'SITE_VISIT_POSTPONED', label: 'Site Visit Postponed', color: 'bg-amber-100 text-amber-800 border-amber-300' },
  { value: 'FOLLOW_UP_OFFICE_VISIT', label: 'Follow up for office Visit/Revisit', color: 'bg-blue-100 text-blue-800 border-blue-300' },
  { value: 'DISCUSSION_ONGOING', label: 'Discussion on Going', color: 'bg-sky-50 text-sky-700 border-sky-200' },
  { value: 'DETAILS_SHARED', label: 'Details Shared', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  { value: 'NOT_RESPONDING', label: 'Not Responding', color: 'bg-red-50 text-red-700 border-red-200' },
  { value: 'NOT_CONNECTING', label: 'Not Connecting', color: 'bg-orange-50 text-orange-700 border-orange-200' },
  { value: 'BOOKING_DONE', label: 'Booking Done', color: 'bg-green-100 text-green-800 border-green-200' },
  { value: 'CHANNEL_PARTNER', label: 'Channel Partner', color: 'bg-purple-50 text-purple-700 border-purple-200' },
  { value: 'PROSPECT', label: 'Prospect', color: 'bg-amber-50 text-amber-700 border-amber-200' },
  { value: 'INTERESTED_CV', label: 'Interested - CV', color: 'bg-emerald-100 text-emerald-800 border-emerald-300' },
  { value: 'CV_SV', label: 'CV - SV', color: 'bg-teal-100 text-teal-800 border-teal-300' },
  { value: 'SV_NEG', label: 'SV - NEG', color: 'bg-cyan-100 text-cyan-800 border-cyan-300' },
  { value: 'NEG_SALE', label: 'NEG - SALE', color: 'bg-green-200 text-green-900 border-green-400' },
  { value: 'CV_NOT_INTERESTED', label: 'CV - NOT INTERESTED', color: 'bg-rose-100 text-rose-800 border-rose-300' },
  { value: 'LOST_LOCATION', label: 'Lost Due To Location', color: 'bg-stone-100 text-stone-700 border-stone-200' },
  { value: 'LOST', label: 'Lost', color: 'bg-gray-200 text-gray-800 border-gray-300' },
  { value: 'INTERESTED_SITE_VISIT', label: 'INTERESTED - SV', color: 'bg-emerald-100 text-emerald-800 border-emerald-300' },
  { value: 'SITE_VISIT_DONE', label: 'Site Visit Done', color: 'bg-indigo-100 text-indigo-800 border-indigo-300' },
  { value: 'CUSTOMER_GET_BACK_DS', label: 'Customer will Get back---DS.', color: 'bg-blue-50 text-blue-700 border-blue-200' },
  { value: 'SVD_CUSTOMER_GET_BACK', label: 'SVD Customer will get back', color: 'bg-blue-100 text-blue-800 border-blue-300' },
  { value: 'LAND_LORD', label: 'Land Lord', color: 'bg-stone-200 text-stone-800 border-stone-400' },
  { value: 'CONVERTED', label: 'converted', color: 'bg-green-500 text-white border-green-600' },
  { value: 'LOAN', label: 'loan', color: 'bg-yellow-50 text-yellow-700 border-yellow-200' },
  { value: 'VISITED_TO_FOLLOWUP', label: 'Visited to Followup', color: 'bg-blue-50 text-blue-700 border-blue-200' },
  { value: 'RETURNS_EXPECTED', label: 'Returns Excepted', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  { value: 'SV_PLAN_DROP', label: 'SV - Plan Drop', color: 'bg-rose-100 text-rose-800 border-rose-300' },
  { value: 'MARKETING_PURPOSE', label: 'Marketing purpose', color: 'bg-pink-50 text-pink-700 border-pink-200' },
  { value: 'JOB_ENQUIRY', label: 'Job Enquiry', color: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
  { value: 'CANCELLED', label: 'Cancelled', color: 'bg-red-200 text-red-900 border-red-400' },
  { value: 'CUSTOMER_VISIT_DONE', label: 'Customer visit Done', color: 'bg-teal-50 text-teal-700 border-teal-200' },
  { value: 'NOT_INTERESTED', label: 'Not Interested', color: 'bg-red-50 text-red-700 border-red-200' },
  { value: 'INVALID_LEAD', label: 'Invalid/Junk Lead', color: 'bg-gray-300 text-gray-900 border-gray-500' },
  { value: 'INTERESTED_OTHER_PROJECT', label: 'Interested in Other Project', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  { value: 'LOOKING_FOR_READY', label: 'Looking for ready to move', color: 'bg-sky-50 text-sky-700 border-sky-200' },
  { value: 'LOW_BUDGET', label: 'Low Budget', color: 'bg-orange-100 text-orange-800 border-orange-300' },
  { value: 'PAYMENT_DELAYED', label: 'Payment Delayed', color: 'bg-amber-100 text-amber-800 border-amber-300' },
  { value: 'PLAN_DROPPED', label: 'Plan Dropped', color: 'bg-red-100 text-red-800 border-red-300' },
  { value: 'NO_RESPONSE_FOLLOWUP', label: 'Not answering after multiple follow ups', color: 'bg-red-50 text-red-700 border-red-200' },
  { value: 'BOOKED_WITH_OTHER', label: 'Booked with other builders', color: 'bg-gray-100 text-gray-700 border-gray-200' },
  { value: 'LOST_DUE_PRICE', label: 'Lost due to price', color: 'bg-orange-50 text-orange-700 border-orange-200' },
  { value: 'FUTURE_PROSPECT', label: 'Future Prospect', color: 'bg-teal-50 text-teal-700 border-teal-200' },
  { value: 'DISTANCE_ISSUE', label: 'Distance Issue', color: 'bg-stone-100 text-stone-700 border-stone-200' },
  { value: 'JUST_ENQUIRED', label: 'Just Enquired', color: 'bg-slate-50 text-slate-700 border-slate-200' },
] as const


export const LEAD_OWNERS = [
  'Priya Mehta',
  'Rahul Verma',
  'Kiran Patel',
  'Sneha Reddy',
  'Arjun Das',
]

export interface Owner {
  id: string
  firstName: string
  lastName: string
  phone: string
  createdAt: string
  updatedAt: string
}

export interface Owner {
  id: string
  firstName: string
  lastName: string
  phone: string
  createdAt: string
  updatedAt: string
}

export type LeadSource = typeof LEAD_SOURCES[number]['value']
export type LeadStatus = typeof LEAD_STATUSES[number]['value']

export interface Lead {
  id: string
  name: string
  email: string
  phone?: string | null
  company?: string | null
  leadSource: string
  leadStatus: string
  leadOwner: string
  notes?: string | null
  createdAt: string
  updatedAt: string
}

export interface LeadFilters {
  search?: string
  leadSource?: string[]
  leadStatus?: string[]
  leadOwner?: string[]
}

export const TABLE_COLUMNS = [
  { id: 'name', label: 'Name', required: true },
  { id: 'email', label: 'Email' },
  { id: 'phone', label: 'Phone' },
  { id: 'company', label: 'Company' },
  { id: 'leadSource', label: 'Lead Source' },
  { id: 'leadStatus', label: 'Lead Status' },
  { id: 'leadOwner', label: 'Lead Owner' },
  { id: 'updatedAt', label: 'Last Modified' },
]
