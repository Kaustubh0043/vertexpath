// Personal details are sourced from the creator's published portfolio. Keep credentials
// and project URLs here so the public profile can be updated without editing its layout.
const github = 'https://github.com/Kaustubh0043';
const portfolio = 'https://my-portfolio-woad-eight-88.vercel.app';
export const founder = {
  name: 'Kaustubh Jadhav',
  role: 'Creator and Developer of VertexPath',
  portfolio,
  resume: portfolio + '/certifications/Kaustubh_Jadhav_Resume.pdf',
  portrait: '/assets/kaustubh-jadhav.jpg',
  introduction: 'A computer science and engineering student in Pune, Kaustubh builds web applications from their interfaces down to their APIs. His work spans developer tools, student discovery and full-stack systems.',
  approach: 'I enjoy creating seamless interactions, secure backends, and modular architectures.',
  message: 'I built VertexPath to bring the pieces of career preparation together. My aim is for a developer to leave each session with something concrete: a clearer project explanation, a stronger resume bullet or a next step they know how to take.',
  education: [
    ['2024 – 2027 (expected)', 'B.Tech in Computer Science & Engineering', 'Alard Group of Institutes, Alard University, Pune'],
    ['2021 – 2023', 'Diploma in Computer Science & Engineering', 'Government Polytechnic Nandurbar'],
  ],
  skills: [
    ['Languages', 'Java, TypeScript, JavaScript, Python and SQL'],
    ['Web engineering', 'React, Next.js, Node.js, Express, Spring Boot and REST APIs'],
    ['Data and tooling', 'PostgreSQL, MongoDB, MySQL, Git, Postman and Docker Compose'],
  ],
  experience: [
    ['Jul – Aug 2026', 'Junior Full Stack Developer Intern', 'YuvaIntern'],
    ['Feb – May 2026', 'Java Programming Intern', 'Anudip Foundation'],
    ['Mar – May 2025', 'Introduction to Programming', 'Anudip Foundation · A1 grade in the 132-hour course'],
    ['Jul – Aug 2022', 'Web Development Trainee', 'Sumago Infotech'],
  ],
  projects: [
    { name: 'College Discovery', stack: 'Next.js · Express · PostgreSQL', description: 'A student can compare Indian institutions, explore admission scenarios with a rank predictor and ask questions in a community forum.', repo: github + '/college-platform', demo: 'https://college-discovery.netlify.app/' },
    { name: 'Lake N Trails', stack: 'Next.js · TypeScript · Framer Motion', description: 'A resort website for a glamping destination in Khopoli. It combines an interactive stay presentation with booking calculations.', repo: github + '/lakentrails', demo: 'https://lakentrails.in' },
    { name: 'Student Management API', stack: 'Java · Spring Boot · PostgreSQL', description: 'A REST service for managing student records with a relational database.', repo: github + '/student-management-api', demo: '' },
  ],
  credentials: [
    ['Jul 2026', 'ServiceNow Administration Fundamentals (CSA Prep)', 'ServiceNow University & SmartBridge', 'Service%20Now.pdf'],
    ['Dec 2025', 'GenAI Powered Data Analytics Job Simulation', 'Tata · Forage', 'cert1.jpg'],
    ['Sep 2025', 'Build a computer vision app with Azure Cognitive Services', 'Microsoft · Coursera', 'azure.jpg'],
    ['Apr 2025', 'Artificial Intelligence Fundamentals', 'IBM SkillsBuild', 'cert2.jpg'],
  ].map(([date, title, issuer, file]) => ({ date, title, issuer, url: portfolio + '/certifications/' + file })),
  links: [
    ['GitHub', github], ['LinkedIn', 'https://www.linkedin.com/in/kaustubh-jadhav-6a2216248/'],
    ['Portfolio', portfolio], ['Email Kaustubh', 'mailto:kaustubhjadhav0043@gmail.com'],
  ],
};
