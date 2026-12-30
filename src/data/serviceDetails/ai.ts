import type { ServiceDetail } from './types';

export const ai: ServiceDetail = {
  metaTitle: 'AI & Machine Learning Services',
  metaDescription:
    'AI consulting, generative AI, chatbots, machine learning and predictive analytics, integrated with the business systems you already use.',
  introTitle: 'Artificial intelligence with a clear job to do',
  intro: [
    'Artificial intelligence is useful to a business when it takes over a specific task: reading an invoice, answering a routine question, estimating next month’s demand. Our AI and machine learning services begin with that task. We look at how it is done today, what a mistake costs and what good enough would look like, and only then choose a model.',
    'Not every problem needs AI. If a simple rule or a better report would solve it, we will say so. When AI is the right answer, we take the work from first trial to daily use, including the less visible parts: preparing data, connecting systems, setting access rights and checking quality after launch.',
  ],
  challengesTitle: 'Where AI projects usually get stuck',
  challengesLead:
    'Many companies have tried an AI tool. Fewer have one that staff rely on every day. These are the obstacles we help to remove.',
  challenges: [
    { title: 'An idea without a business case', text: 'There is pressure to use AI but no agreement on which task to start with, or how to tell whether it worked.' },
    { title: 'Information locked in documents', text: 'Contracts, forms, emails and PDFs hold the answers, but people have to open and read them one at a time.' },
    { title: 'Data that is scattered or incomplete', text: 'Records sit in several systems with different names and formats, so a model has nothing reliable to learn from.' },
    { title: 'Answers nobody can check', text: 'A general chatbot sounds confident but does not know your policies, prices or products, and cannot show its source.' },
    { title: 'A trial that never reaches daily work', text: 'The demonstration was convincing, but the tool was never connected to the software where the work happens.' },
    { title: 'Concerns about confidential data', text: 'Teams are unsure what may be entered into an AI service, where it is stored and who is able to see it.' },
  ],
  capabilitiesTitle: 'AI and machine learning capabilities',
  capabilities: [
    {
      title: 'AI consulting and implementation',
      text: 'We help you choose where to begin. Together we list candidate tasks, compare their likely value with the effort and risk involved, and turn the strongest one into a defined project.',
      points: ['Review of tasks and available data', 'Comparison of value, effort and risk', 'Trial plan with agreed success criteria'],
    },
    {
      title: 'Generative AI solutions',
      text: 'Generative AI can draft, summarise, translate and search. We connect it to content you have approved, so replies are based on your documents instead of general knowledge from the internet.',
      points: ['Question answering over internal documents', 'Drafting of replies, reports and descriptions', 'Summaries of long documents and conversations'],
    },
    {
      title: 'AI-powered applications',
      text: 'AI works best where people already are. We build web and mobile applications in which a prediction, a classification or a suggestion appears as part of a normal screen, with no separate tool to open.',
      points: ['Smart search and recommendations', 'Image and document recognition', 'Suggestions that a user can accept or correct'],
    },
    {
      title: 'AI chatbots and virtual assistants',
      text: 'An assistant can answer common questions from customers or staff at any hour. We define what it may answer, which sources it uses and when it must pass the conversation to a person.',
      points: ['Website and customer service assistants', 'Internal helpdesk and policy assistants', 'Handover to a person with the full conversation'],
    },
    {
      title: 'Machine learning and predictive analytics',
      text: 'Models trained on your own history can estimate what is likely to happen next. We test each forecast against past periods, so you can see how accurate it would have been before relying on it.',
      points: ['Demand and sales forecasting', 'Detection of unusual transactions', 'Lead, risk and priority scoring'],
    },
    {
      title: 'Intelligent workflow automation',
      text: 'AI handles the part of a process that rules cannot: reading free text, sorting requests, recognising a document. The rest of the workflow then continues automatically or waits for approval.',
      points: ['Data capture from invoices and forms', 'Sorting and routing of incoming email', 'Checks for missing or conflicting details'],
    },
    {
      title: 'AI integration with existing business systems',
      text: 'We connect AI services to your CRM, ERP, website, document storage or database through APIs. Results are written back to the right record, with a note of where they came from.',
      points: ['Integration through secure APIs', 'Permissions that follow existing user roles', 'Logs of requests, answers and corrections'],
    },
  ],
  approachTitle: 'How we introduce AI step by step',
  approachLead:
    'AI is less predictable than ordinary software, so we test it early, on real examples, before you commit to a larger budget.',
  approach: [
    { title: 'Choose the task', text: 'We pick one process with enough volume to matter and agree how success will be measured.' },
    { title: 'Review the data', text: 'We check quality, gaps, ownership and privacy, and tell you what must be improved first.' },
    { title: 'Run a trial', text: 'A small working version is tested on real examples, including the difficult ones.' },
    { title: 'Add controls', text: 'We set limits, review steps and access rights, and decide what happens when the model is unsure.' },
    { title: 'Connect and launch', text: 'The solution moves into the software your team uses, starting with a pilot group.' },
    { title: 'Monitor and improve', text: 'Accuracy, usage and cost are reviewed regularly, and the model is adjusted as your data changes.' },
  ],
  technologyLead:
    'We choose the model and platform after the task is clear, based on accuracy, data location, running cost and the systems you already have. Typical options include:',
  technologies: [
    { area: 'AI models', items: ['Commercial language models', 'Open-source language models', 'Document and image recognition', 'Speech and translation services'] },
    { area: 'Machine learning', items: ['Python', 'scikit-learn', 'TensorFlow and PyTorch', 'Time-series forecasting'] },
    { area: 'Data', items: ['SQL databases', 'Vector search', 'Document storage', 'Data preparation pipelines'] },
    { area: 'Platforms', items: ['AWS AI services', 'Azure AI services', 'Google Cloud AI services', 'REST APIs and webhooks'] },
  ],
  benefitsTitle: 'What a well-chosen AI solution gives you',
  benefits: [
    { title: 'Less manual reading and typing', text: 'Staff check and approve information instead of copying it from one place to another.' },
    { title: 'Quicker answers for customers', text: 'Common questions are answered straight away, and people have more time for the unusual ones.' },
    { title: 'Earlier warning', text: 'Changes in demand and unusual activity show up while there is still time to respond.' },
    { title: 'Knowledge that is easier to find', text: 'New and experienced colleagues can search company information in plain language.' },
  ],
  useCasesTitle: 'Practical examples',
  useCases: [
    { title: 'Accounts payable', text: 'Supplier invoices arrive by email. The amount, date and order number are read automatically, compared with the order and passed on for approval.' },
    { title: 'Customer service', text: 'A website assistant answers questions about delivery, opening hours or an application process, and creates a ticket when it cannot help.' },
    { title: 'Stock planning', text: 'A forecast based on past sales and seasonal patterns suggests order quantities, which the buyer can change.' },
    { title: 'Internal knowledge', text: 'Employees ask a question about a policy or a procedure and receive a short answer with a link to the original document.' },
  ],
  whyTitle: 'Why work with Aziwa Infosystems on AI?',
  why: [
    { title: 'We start with the process', text: 'You will hear from us about your workflow and your data before you hear about models.' },
    { title: 'A person stays in charge', text: 'Where a decision affects a customer, a payment or an employee, we design a review step into the solution.' },
    { title: 'AI, software and cloud together', text: 'The same company can build the application, prepare the data and run the environment around the model.' },
    { title: 'Honest about limits', text: 'We show you the cases a model gets wrong, so you can decide where it should and should not be used.' },
  ],
  faqs: [
    { q: 'How do we know whether our business is ready for AI?', a: 'You need a repeated task, some examples of how it is done well and a person who can judge the result. A short review of these three points is usually enough to decide whether a trial makes sense.' },
    { q: 'Will our data be used to train public AI models?', a: 'That depends on the service and contract chosen, so we settle it before any data is shared. Many business services exclude customer data from training, and some models can run in an environment you control.' },
    { q: 'How accurate will the results be?', a: 'Accuracy depends on the task and on your data, so we do not promise a figure in advance. We measure it during the trial with your own examples and agree what level is acceptable for daily use.' },
    { q: 'Can AI work with our existing CRM or ERP system?', a: 'In most cases, yes, if the system offers an API, a database connection or a regular export. Where none of these exist, robotic process automation can sometimes bridge the gap.' },
    { q: 'What does it cost to run an AI solution?', a: 'There is usually a one-time cost for setup and integration, then running costs that depend on usage. We estimate both during the trial, when real volumes are known.' },
  ],
};
