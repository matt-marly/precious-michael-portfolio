export const links = {
  book: 'https://www.picktime.com/preciousmichaelva',
  whatsapp: 'https://wa.me/2348140889175',
  whatsappText: '0814 088 9175',
  email: 'preciousmic1234@gmail.com',
  mailto: 'mailto:preciousmic1234@gmail.com?subject=Virtual%20Assistant%20enquiry',
  linkedin: 'https://www.linkedin.com/in/precious-michae1',
  linkedinText: 'linkedin.com/in/precious-michae1',
};
export const nav = [
  { href: '/', label: 'Home' },
  { href: '/work/', label: 'Work' },
  { href: '/services/', label: 'Services' },
  { href: '/about/', label: 'About' },
  { href: '/cv/', label: 'CV' },
  { href: '/contact/', label: 'Contact' },
];
export const services = [
  { name: 'Executive support', line: 'Your calendar, trips and meetings looked after, with follow-ups and reminders.', short: 'Executive support', items: ['Calendar and schedule management', 'Appointment coordination', 'Travel planning and arrangements', 'Meeting preparation', 'Follow-ups and reminders'] },
  { name: 'Administrative support', line: 'Data, documents and research kept accurate, well formatted and easy to find.', short: 'Administration', items: ['Data entry and management', 'Document preparation and formatting', 'Internet research', 'File and document organisation', 'Records management'] },
  { name: 'Email and inbox management', line: 'Messages sorted by priority, professional replies drafted and follow-ups kept.', short: 'Email and inbox', work: 'email-management', items: ['Email organisation and prioritisation', 'Inbox monitoring and management', 'Drafting professional responses', 'Follow-up management', 'Managing important correspondence'] },
  { name: 'Project and task management', line: 'Tasks organised and tracked, with deadlines watched and regular progress updates.', short: 'Projects and tasks', work: 'project-management', items: ['Project coordination', 'Task organisation and tracking', 'Deadline monitoring', 'Progress updates', 'Workflow organisation'] },
  { name: 'Client and customer relationship management', line: 'Customers answered, appointments followed up and records kept in order.', short: 'Clients and CRM', work: 'customer-support', items: ['Customer support', 'Client communication', 'CRM management', 'Appointment follow-ups', 'Customer records management'] },
  { name: 'Meeting and communication coordination', line: 'Meetings scheduled with an agenda, then documented with a follow-up summary.', short: 'Meetings', work: 'calendar-booking', items: ['Meeting scheduling', 'Agenda preparation', 'Meeting documentation', 'Follow-up summaries', 'Team communication support'] },
  { name: 'Business operations and workflow automation', line: 'Processes written down as SOPs, with routine tasks automated.', short: 'Operations and automation', work: 'ai-screening', items: ['Workflow organisation', 'Process documentation', 'SOP creation', 'Task automation', 'Digital workspace organisation'] },
];
// `file` is a picture in src/assets/images, and `photo` describes it. A step without a file shows no picture.
export const steps: { name: string; short: string; text: string; brief: string; photo: string; file?: string }[] = [
  { name: 'Discovery call', short: 'Call', text: 'You reach out by email, WhatsApp or my booking link, and we schedule a quick call about your needs, your priorities and where you are losing time.', brief: 'We schedule a quick call about your needs, your priorities and where you are losing time.', photo: 'Precious on a call' },
  { name: 'Proposal and agreement', short: 'Proposal', text: 'I send a customised proposal that outlines the services, the timeline and your engagement options.', brief: 'I send a customised proposal that outlines the services, the timeline and your engagement options.', photo: 'Hands reading a proposal' },
  { name: 'Contract and invoice', short: 'Contract', text: 'Once you are ready to go ahead, I send a contract and an initial invoice to start our partnership officially.', brief: 'Once you are ready to go ahead, I send a contract and an initial invoice.', photo: 'Signing a contract' },
  { name: 'Onboarding form', short: 'Form', text: 'You fill out a simple form and safely share the tools or accounts I need.', brief: 'You fill out a simple form and safely share the tools or accounts I need.', photo: 'Filling in a form' },
  { name: 'A clear plan', short: 'Plan', text: 'I set up your priorities in one place, agree what “done” looks like for each task and confirm deadlines before I start. No guessing.', brief: 'I set up your priorities in one place and agree what “done” looks like. No guessing.', file: 'booking-week', photo: 'A managed week in Google Calendar, with names covered' },
  { name: 'Steady work and a weekly update', short: 'Weekly update', text: 'Inbox, calendar, bookings, customer messages and project boards stay current. I flag urgent items the same day, and each week I tell you what was completed, what is in progress and what needs your decision.', brief: 'I flag urgent items the same day, and each week I tell you what needs your decision.', file: 'school-dashboard', photo: 'A dashboard that shows progress at a glance' },
];
export const expect = [
  ['Reliable support', 'I am committed to completing tasks accurately and on time.'],
  ['Strong organisation', 'I keep schedules, documents and priorities well organised.'],
  ['Attention to detail', 'I make sure information is accurate and nothing falls through the cracks.'],
  ['Professional communication', 'Clear, respectful and timely communication at all times.'],
  ['Tech-savvy and adaptable', 'I am comfortable learning new tools and systems to support your business.'],
  ['Proactive mindset', 'I take initiative, stay organised and help your operations run smoothly.'],
];
export const options = [
  { name: 'Part-time support', line: 'Flexible help, weekly', hours: '10 to 20 hours a month', items: ['Flexible administrative assistance', 'Calendar and inbox management', 'Customer support', 'Ongoing business support'] },
  { name: 'Full-time opportunities', line: 'Dedicated executive assistance', hours: 'Hours agreed with you', items: ['Dedicated executive assistance', 'Long-term business support', 'Growth-focused partnership', 'Weekly operations report'] },
  { name: 'Contract projects', line: 'One system, built right', hours: 'Flexible scope', items: ['Short-term administrative support', 'Project coordination and organisation', 'One-time setups, such as a booking page, inbox clean-up or helpdesk', 'Seasonal assistance'] },
];
export const tools = [
  ['Email and files', ['Google Workspace', 'Gmail', 'Google Drive', 'Google Sheets', 'Google Docs', 'Dropbox', 'Microsoft Office']],
  ['Calendar and booking', ['Google Calendar', 'Calendly', 'PickTime']],
  ['Projects and data', ['Asana', 'Trello', 'ClickUp', 'Monday.com', 'Airtable']],
  ['Customers', ['Freshdesk', 'HubSpot', 'Zendesk', 'Intercom']],
  ['Messages, automation and design', ['Slack', 'Microsoft Teams', 'Zapier', 'Canva']],
  ['Travel booking', ['Airbnb', 'Booking.com']],
] as [string, string[]][];
export const certificate = {
  name: 'In-Demand IT Skills Training', issuer: 'Digital Witch', trainer: 'Okeh Ekwutosi Cynthia', id: 'DWSC27081', date: '23 December 2026',
  skills: ['Virtual assistance', 'Customer service', 'Technical support', 'Email management', 'Calendar management', 'Workflow automation', 'Project management tools', 'Customer relationship management', 'Appointment setting and scheduling'],
};
// The chat on the home page answers with these and with `questions`. They are ready answers: nobody is typing.
export const where = ['Where are you based?', 'I work remotely, from Kaduna, Nigeria.'];
export const questions = [
  ['Can we start small?', 'Yes. I am happy to start with a small trial task.'],
  ['When do you work?', 'Monday to Saturday, 9am to 6pm in Kaduna, Nigeria (WAT). I work remotely with clients everywhere.'],
  ['What does it cost?', 'It depends on how much support your week needs. Book a discovery call and I will send you a quote.'],
  ['How will I know what is done?', 'You get clear updates from day one. Urgent items reach you the same day, and a short weekly update covers what was completed, what is in progress and what needs your decision.'],
];
