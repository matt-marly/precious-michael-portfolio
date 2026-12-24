// Precious's CV, in her own words. The page at /cv/ and the PDF are both made from this.
// After a change here: open /cv/, print it to PDF on A4, and save it over public/Precious-Michael-CV.pdf.
import { links } from './site';
export const file = '/Precious-Michael-CV.pdf';
// `logo` shows on the page only; the PDF stays plain so that application systems can read it.
export const contact: { text: string; href: string; logo?: string }[] = [
  { text: '+234 814 088 9175', href: 'tel:+2348140889175' },
  { logo: 'Gmail', text: links.email, href: `mailto:${links.email}` },
  { logo: 'LinkedIn', text: links.linkedinText, href: links.linkedin },
  { text: 'precious-michael-portfolio.vercel.app', href: 'https://precious-michael-portfolio.vercel.app/' },
];
export const summary = 'Executive Virtual Assistant and Business Operations Specialist with experience supporting founders, executives, and growing businesses across administrative operations, client communications, project coordination, workflow management, and content-related operations. Experienced in managing calendars, inboxes, meetings, documentation, follow-ups, task coordination, and day-to-day business workflows. Built and managed business initiatives while supporting clients across multiple projects. Personal projects include a live booking page and a Freshdesk helpdesk with 23 tickets handled. Known for strong organization, proactive communication, attention to detail, and the ability to manage competing priorities independently in remote environments.';
export const skills = ['Executive support', 'Inbox & calendar management', 'Customer support', 'Booking systems', 'Workflow automation', 'Lead generation', 'Telemarketing', 'Email marketing', 'Microsoft Office Suite', 'Data Entry', 'Canva', 'Internet Research', 'Problem-Solving and Adaptability', 'Project & task management (Asana, Trello)', 'Travel booking support (Airbnb, Booking.com)'];
export const jobs = [
  { role: 'Executive Virtual Assistant', where: 'Freelance, Remote', when: '2026 – Present', did: [
    'Managed calendar systems, keeping schedules accurate with no double-bookings.',
    'Entered and updated data with a strong focus on accuracy, completeness and consistency.'] },
  { role: 'Support Staff', where: 'Textile Labour House, Kaduna', when: '2024 – 2026', did: [
    'Provided executive and administrative support that kept daily operations organised and running smoothly.',
    'Managed enquiries and correspondence with clear, professional communication — and followed up until every matter was resolved.',
    'Organised records, files and documents into systems where information was accurate and easy to find.',
    'Scheduled meetings, prepared notes, and tracked action points and deadlines so nothing fell through the cracks.',
    'Handled data entry and updated registers and spreadsheets with speed and attention to detail.'] },
];
export const personal: [string, string][] = [
  ['Inbox', 'Cleared 900+ unread emails to zero in Gmail, with six colour-coded labels and a saved reply template.'],
  ['Booking page', 'Built a live PickTime page and coordinated bookings, confirmations, reminders and follow-ups, Monday to Saturday.'],
  ['Helpdesk', 'Built and ran a Freshdesk helpdesk with three departments, handling 23 tickets with none left overdue.'],
  ['Records and boards', 'Maintained organised digital records, trackers and project boards in Monday.com and Airtable, including 20 admission records with payment status.'],
];
export const kit: [string, string, string[]][] = [
  ['Productivity & communication', 'Google Workspace (Drive, Docs, Sheets, Gmail, Calendar), Dropbox, Slack, Microsoft Teams', ['Google Drive', 'Google Docs', 'Google Sheets', 'Gmail', 'Google Calendar', 'Dropbox', 'Slack', 'Microsoft Teams']],
  ['Customer support & CRM', 'HubSpot, Freshdesk, Zendesk, Intercom', ['HubSpot', 'Freshdesk', 'Zendesk', 'Intercom']],
  ['Project management & automation', 'Trello, Monday.com, ClickUp, Asana, Airtable, Zapier', ['Trello', 'Monday.com', 'ClickUp', 'Asana', 'Airtable', 'Zapier']],
  ['Booking & design', 'PickTime, Calendly, Canva', ['PickTime', 'Calendly', 'Canva']],
];
export const learning: { name: string; where: string; when: string; note?: string; logo?: string }[] = [
  { name: 'Certificate of Completion, In-Demand IT Skills Training', where: 'Digital Witch', logo: 'Digital Witch', when: '2026', note: 'Virtual Assistance, Customer Service, Technical Support, Workflow Automation, Calendar Management, Project Management Tools, CRM, Lead Generation, Email Management.' },
  { name: 'BSc Computer Science', where: 'IAEC University, Lomé, Togo', when: '2024' },
  { name: 'Associate Member', where: 'Chartered Institute of Loan & Risk Management of Nigeria', when: '2023' },
  { name: 'Computer Training Programme', where: 'MOP Computer Training Centre', when: '2019' },
];
export const languages = 'English, Igala';
