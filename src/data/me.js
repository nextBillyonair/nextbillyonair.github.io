// Facts about you. Every page reads them from here.
export const me = {
  name: 'Bill Watson',
  fullName: 'William Watson',
  links: [
    ['Google Scholar', 'https://scholar.google.com/citations?user=4pujax8AAAAJ'],
    ['GitHub', 'https://github.com/nextBillyonair'],
    ['LinkedIn', 'https://www.linkedin.com/in/nextbillyonair'],
    ['X', 'https://x.com/bwatsz'],
    ['ORCID', 'https://orcid.org/0000-0001-5516-262X'],
  ],
};

// Name, website, lab, lab website.
export const advisors = [
  ['Niloofar Mireshghallah', 'https://mireshghallah.github.io/', 'Looni Lab', 'https://looni-lab.github.io/'],
  ['Sauvik Das', 'https://sauvikdas.com/about', 'SPUD Lab', 'https://cmu-spuds.github.io/'],
];

export const education = [
  { when: '2026 to now', what: 'PhD in Language and Information Technologies', where: 'Carnegie Mellon University', note: 'Language Technologies Institute. Expected graduation in 2031.', advised: true },
  { when: '2018 to 2019', what: 'M.S.E. in Computer Science', where: 'Johns Hopkins University' },
  { when: '2014 to 2018', what: 'B.S. in Computer Science, minor in Applied Mathematics and Statistics', where: 'Johns Hopkins University', note: 'Departmental Honors, University General Honors and Upsilon Pi Epsilon.' },
];

export const work = [
  { when: '2024 to 2026', what: 'AI Scientist, Core Artificial Intelligence Technology', where: 'Millennium Management', note: 'Built research agents that propose and backtest portfolio ideas, deep research agents, agent memory, search across the firm’s documents, and ways to evaluate all of it.' },
  { when: '2021 to 2024', what: 'AI Research Lead and Vice President, AI Research', where: 'JPMorgan Chase', note: 'Developed HalluciBot, QueryBandits, LAW, HiddenTables and BizGraphQA. Launched AIDerivSelect, which tracks derivatives across more than 100,000 filings and was featured at the 2024 Investor Day.' },
  { when: '2019 to 2021', what: 'Data Scientist, Ratings Data Science', where: 'S&P Global', note: 'Built table extraction for scanned documents and search over ratings criteria, and led the language analysis for a report on women CEOs during COVID-19.' },
  { when: '2017 and 2018', what: 'Research Intern, Data Architecture and Predictive Analytics', where: 'Guardian Life Insurance' },
  { when: '2016', what: 'Research Intern, National Synchrotron Light Source II', where: 'Brookhaven National Laboratory' },
];

// The shorter lists on the CV: [what, when and where, link if there is one].
export const more = {
  Awards: [
    ['Tinker Research Grant, $5,000', 'Thinking Machines Lab, 2026'],
    ['NSF Graduate Research Fellowship', 'Awarded by the National Science Foundation, 2024'],
    ['Prolific Inventor', 'JPMorgan Chase, 2024'],
    ['Best Poster Runner-Up, for FlowMind', 'ICAIF 2023'],
    ['Digital & Platform Services Quarterly Excellence Award', 'JPMorgan Chase, first quarter of 2023'],
    ['AZBEES Gold Regional Award, for the women CEOs report', '2022', 'https://azbeeawards.secure-platform.com/a/gallery/rounds/46/details/20698'],
    ['Inventor Badge', 'S&P Global, 2021'],
  ],
  Teaching: [
    ['AI Agents', 'Teaching assistant, Carnegie Mellon, 2027'],
    ['Principles of Programming Languages', 'Graduate teaching assistant, Johns Hopkins, 2018'],
    ['Introduction to Java', 'Undergraduate teaching assistant, Johns Hopkins, 2016'],
  ],
  Reviewing: [
    ['Area chair, ACL Rolling Review', 'May 2026 cycle (EMNLP and AACL) and October 2026 cycle (NAACL and COLING 2027)'],
    ['Program committee, 2027', 'AAAI, ICLR, ICML and COLING System Demonstrations'],
    ['Program committee, 2026', 'AAAI, ICLR, ICML, NeurIPS and ICAIF'],
    ['Program committee, 2024 and 2025', 'ICAIF'],
    ['Primary reviewer, 2023', 'EMNLP'],
    ['Program committee, 2022', 'GLIndA at NeurIPS and WFS at ICAIF'],
  ],
  Press: [
    ['LAW', 'Deloitte Insights and Evident AI, 2025'],
    ['FlowMind', 'Analytics India Magazine, MarkTechPost and Cobus Greyling, 2024'],
    ['BizGraphQA', 'TWIML Podcast, 2024'],
    ['Leadership In Turbulent Times', 'Deloitte Insights, 2022'],
  ],
  Tools: [
    ['Languages', 'Python, SQL, JavaScript, HTML and CSS, Java, C and C++, OCaml, LaTeX'],
    ['Machine learning', 'PyTorch, TensorFlow, Transformers, OpenCV, scikit-learn, Tesseract'],
    ['Systems', 'MCP, AWS, Docker, Redis, FastAPI, React, Streamlit, Git, OpenSearch and Elasticsearch'],
  ],
};
