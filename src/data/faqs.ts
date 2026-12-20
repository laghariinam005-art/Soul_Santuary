export interface FaqItem {
  id: string;
  topic: 'Organization' | 'Programs' | 'Sessions & Retreats' | 'Registration & Contact';
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: 'faq-what-is',
    topic: 'Organization',
    question: 'What is Soul Sanctuary Pakistan?',
    answer:
      'Soul Sanctuary Pakistan is a center for self mastery and conscious living founded by Shahnaz Minallah. We host yoga, meditation, breathwork (including SKY Breath Meditation / Sudarshan Kriya), retreats, and community gatherings centered on service to humanity and nature.',
  },
  {
    id: 'faq-philosophy',
    topic: 'Organization',
    question: 'Is Soul Sanctuary affiliated with a specific religion?',
    answer:
      'Our practices — breathing, yoga, meditation, and quiet service — are universal human tools open to people of all faiths, backgrounds, and walks of life.',
  },
  {
    id: 'faq-beginners',
    topic: 'Programs',
    question: 'Can complete beginners join your yoga and meditation sessions?',
    answer:
      'Yes. Both our weekly Classical Hatha Yoga sessions and our Happiness Programs welcome complete beginners. Instructors guide practices gently and invite participants to move at a comfortable, sustainable pace.',
  },
  {
    id: 'faq-kriya',
    topic: 'Programs',
    question: 'How do I learn SKY Breath Meditation / Sudarshan Kriya?',
    answer:
      'Sudarshan Kriya is taught step by step during our in-person Happiness Program under certified instruction. Once completed, participants are warmly invited to attend our weekly Sunday Follow-up Kriya from 3–5 PM.',
  },
  {
    id: 'faq-programs-list',
    topic: 'Programs',
    question: 'Which programs are currently offered?',
    answer:
      'Our core offerings include the Happiness Program, Classical Hatha Yoga, Meditation Sessions, SKY Breath Meditation / Sudarshan Kriya, seasonal Retreats, and Sound Bath Meditation. Contact us on WhatsApp for any newly announced sessions.',
  },
  {
    id: 'faq-locations',
    topic: 'Sessions & Retreats',
    question: 'Where do weekly classes and retreats take place?',
    answer:
      'Weekly yoga classes and Sunday Follow-up Kriya sessions are hosted at Eco Haveli, Peach St. Eco Lodge, Banigala, Islamabad. Multi-day programs and workshops are also organized at partner venues in Lahore and Karachi.',
  },
  {
    id: 'faq-weekly-schedule',
    topic: 'Sessions & Retreats',
    question: 'What is the current weekly schedule at Eco Haveli?',
    answer:
      'Classical Hatha Yoga runs Monday, Wednesday, and Friday from 3–5 PM with Shakeel, and Tuesday and Thursday from 3–5 PM with Saby. Sunday Follow-up Kriya meets every Sunday from 3–5 PM. Please message us on WhatsApp to confirm before your first visit.',
  },
  {
    id: 'faq-silence-retreat',
    topic: 'Sessions & Retreats',
    question: 'What can I expect at a retreat?',
    answer:
      'Our retreats offer restorative time away from urban noise — weaving together morning yoga, guided breathwork, silent reflection, nourishing meals, nature walks, and warm community fellowship. For the Winter Silence Retreat (21–24 January 2027), enquire directly to confirm participation guidelines.',
  },
  {
    id: 'faq-register',
    topic: 'Registration & Contact',
    question: 'How do I register for a program or event?',
    answer:
      'WhatsApp is our primary registration and enquiry channel. Reach out to our team with the program or event name, and we will share current availability, venue details, and confirmation steps directly.',
  },
  {
    id: 'faq-contact-numbers',
    topic: 'Registration & Contact',
    question: 'Which WhatsApp number should I message?',
    answer:
      'For general enquiries, weekly classes, volunteering, or partnerships, message +92 321 5554803. For event tickets and workshop registration enquiries, message +92 321 8551366. You may also email teamsoulsanctuary@gmail.com.',
  },
];
