var KRN = {};

KRN.jobs = [
    { id: 1, title: 'Software QA Engineer', type: 'Full-time', location: 'Chennai', category: 'QA / Testing', experience: '2–4 Years', salary: '₹4L – ₹8L', posted: '2 days ago', skills: ['Selenium', 'Java', 'TestNG', 'JIRA', 'SQL'],
      desc: 'We are looking for a detail-oriented Software QA Engineer to ensure the quality of our software products. You will design and execute test cases, report defects, and collaborate with the development team.',
      responsibilities: ['Design, develop, and execute test cases and scripts', 'Perform functional, regression, and integration testing', 'Log and track defects using JIRA', 'Collaborate with developers to resolve issues', 'Participate in requirement reviews and sprint ceremonies'],
      requirements: ['2+ years of QA testing experience', 'Proficiency in Selenium WebDriver with Java', 'Experience with TestNG or JUnit', 'Good understanding of SDLC and STLC', 'Strong analytical and problem-solving skills', 'Knowledge of SQL for database testing'] },

    { id: 2, title: 'Automation Test Lead', type: 'Full-time', location: 'Bangalore', category: 'QA / Testing', experience: '5–8 Years', salary: '₹12L – ₹20L', posted: '1 week ago', skills: ['Playwright', 'Python', 'CI/CD', 'Leadership', 'Cypress'],
      desc: 'Seeking an experienced Automation Test Lead to manage the QA automation team and drive quality initiatives across multiple product lines.',
      responsibilities: ['Lead a team of 4–6 QA automation engineers', 'Define automation strategy and frameworks', 'Integrate automated tests into CI/CD pipelines', 'Review test plans and automation scripts', 'Report testing metrics to stakeholders'],
      requirements: ['5+ years in QA with 3+ years in automation', 'Expert in Playwright/Cypress/Selenium', 'Experience with Jenkins/GitLab CI', 'Python or JavaScript proficiency', 'Strong leadership and communication skills'] },

    { id: 3, title: 'Manual Test Analyst', type: 'Full-time', location: 'Hyderabad', category: 'QA / Testing', experience: '1–3 Years', salary: '₹2.5L – ₹5L', posted: '3 days ago', skills: ['Manual Testing', 'JIRA', 'Agile', 'Regression Testing', 'SQL'],
      desc: 'Join our QA team as a Manual Test Analyst. You will be responsible for creating and executing comprehensive test plans to validate software functionality.',
      responsibilities: ['Create detailed test plans and test cases', 'Execute manual test cases across browsers and devices', 'Report and track bugs in JIRA', 'Conduct regression, smoke, and sanity testing', 'Collaborate with developers in Agile sprints'],
      requirements: ['1+ year in manual software testing', 'Hands-on experience with JIRA', 'Knowledge of Agile/Scrum methodology', 'Good understanding of web application testing', 'Basic SQL knowledge preferred'] },

    { id: 4, title: 'Performance Test Engineer', type: 'Full-time', location: 'Pune', category: 'QA / Testing', experience: '3–5 Years', salary: '₹7L – ₹13L', posted: '5 days ago', skills: ['JMeter', 'Gatling', 'LoadRunner', 'AWS', 'Grafana'],
      desc: 'We need a Performance Test Engineer to ensure our systems handle production-scale loads. You will design and execute load, stress, and endurance tests.',
      responsibilities: ['Design performance test scenarios and scripts', 'Execute load and stress tests using JMeter/Gatling', 'Analyze performance bottlenecks and provide recommendations', 'Monitor system metrics using Grafana and AWS CloudWatch', 'Collaborate with DevOps for environment setup'],
      requirements: ['3+ years in performance testing', 'Proficiency in JMeter or Gatling', 'Understanding of web protocols (HTTP, REST)', 'Experience with cloud platforms (AWS/Azure)', 'Knowledge of monitoring tools like Grafana'] },

    { id: 5, title: 'API Test Engineer', type: 'Contract', location: 'Remote', category: 'QA / Testing', experience: '2–4 Years', salary: '₹5L – ₹10L', posted: '1 day ago', skills: ['Postman', 'REST Assured', 'Python', 'JSON', 'OAuth'],
      desc: 'Looking for an API Test Engineer to validate our REST and SOAP APIs. You will work closely with the backend team to ensure API reliability and security.',
      responsibilities: ['Design and execute API test cases using Postman and REST Assured', 'Validate request/response payloads and status codes', 'Test authentication mechanisms (OAuth, JWT)', 'Automate API tests in CI/CD pipelines', 'Document API test coverage and results'],
      requirements: ['2+ years of API testing experience', 'Proficiency in Postman and REST Assured', 'Knowledge of HTTP methods and status codes', 'Experience with JSON/XML validation', 'Python scripting is a plus'] },

    { id: 6, title: 'Mobile QA Engineer', type: 'Full-time', location: 'Chennai', category: 'QA / Testing', experience: '2–5 Years', salary: '₹5L – ₹11L', posted: '4 days ago', skills: ['Appium', 'Android', 'iOS', 'Espresso', 'XCUITest'],
      desc: 'We are hiring a Mobile QA Engineer to test our iOS and Android applications. Experience with Appium and native testing frameworks is required.',
      responsibilities: ['Test mobile applications on Android and iOS devices', 'Develop automated mobile tests using Appium', 'Perform compatibility testing across device sizes and OS versions', 'Report defects with detailed reproduction steps', 'Coordinate with mobile developers on issue resolution'],
      requirements: ['2+ years of mobile app testing experience', 'Experience with Appium framework', 'Knowledge of Android Studio and Xcode', 'Understanding of mobile CI/CD pipelines', 'ISTQB certification is a plus'] },

    { id: 7, title: 'DevOps QA Engineer', type: 'Full-time', location: 'Bangalore', category: 'DevOps', experience: '4–6 Years', salary: '₹10L – ₹18L', posted: '6 days ago', skills: ['Docker', 'Jenkins', 'Kubernetes', 'Terraform', 'Selenium'],
      desc: 'Seeking a DevOps QA Engineer to integrate quality assurance into our CI/CD pipelines and help build a culture of shift-left testing.',
      responsibilities: ['Integrate automated tests into Jenkins/GitLab CI pipelines', 'Manage test environments using Docker and Kubernetes', 'Implement shift-left testing strategies', 'Monitor test results and maintain dashboards', 'Collaborate with DevOps and QA teams'],
      requirements: ['4+ years in QA with 2+ years in DevOps practices', 'Proficiency with Docker and Kubernetes', 'Experience with Jenkins, GitHub Actions, or GitLab CI', 'Selenium or similar automation framework experience', 'Understanding of Infrastructure as Code (Terraform)'] },

    { id: 8, title: 'Security Test Engineer', type: 'Full-time', location: 'Delhi', category: 'Security', experience: '3–6 Years', salary: '₹8L – ₹16L', posted: '2 weeks ago', skills: ['OWASP', 'Burp Suite', 'Nessus', 'Penetration Testing', 'Python'],
      desc: 'Join our security team as a Security Test Engineer. You will be responsible for identifying vulnerabilities and ensuring our applications meet security standards.',
      responsibilities: ['Conduct VAPT (Vulnerability Assessment and Penetration Testing)', 'Perform OWASP Top 10 testing on web applications', 'Use Burp Suite for intercepting and analyzing web traffic', 'Write security test reports with remediation recommendations', 'Work with development teams to fix vulnerabilities'],
      requirements: ['3+ years in application security testing', 'Proficiency in Burp Suite and OWASP methodologies', 'CEH or OSCP certification preferred', 'Knowledge of common vulnerabilities (SQLi, XSS, CSRF)', 'Scripting skills in Python or Bash'] },

    { id: 9, title: 'QA Manager', type: 'Full-time', location: 'Mumbai', category: 'Management', experience: '8+ Years', salary: '₹20L – ₹35L', posted: '3 weeks ago', skills: ['Team Leadership', 'JIRA', 'Risk Management', 'Agile', 'Strategic Planning'],
      desc: 'We are looking for an experienced QA Manager to lead our quality engineering function, define QA strategy, and build a high-performance team.',
      responsibilities: ['Lead and grow a team of 10–15 QA engineers', 'Define and implement QA strategy and processes', 'Coordinate with product, development, and operations teams', 'Report quality metrics and KPIs to leadership', 'Drive continuous improvement in quality practices'],
      requirements: ['8+ years in software QA with 3+ years in management', 'Proven experience building and leading QA teams', 'Deep knowledge of QA methodologies and tools', 'Excellent communication and stakeholder management', 'PMP or Scrum Master certification is a plus'] },

    { id: 10, title: 'Junior Test Analyst', type: 'Full-time', location: 'Chennai', category: 'QA / Testing', experience: 'Fresher / 0–1 Year', salary: '₹1.8L – ₹3L', posted: '1 day ago', skills: ['Manual Testing', 'Bug Reporting', 'Test Cases', 'Communication', 'Agile'],
      desc: 'Great opportunity for freshers or junior testers to kick-start their career in software testing at KRN Informatix.',
      responsibilities: ['Execute manual test cases under supervision', 'Report and document defects clearly', 'Participate in daily standups and sprint reviews', 'Learn automation basics and contribute to test automation', 'Support senior QA engineers in testing activities'],
      requirements: ['Bachelor\'s degree in CS, IT, or related field', 'Basic understanding of software testing concepts', 'Eagerness to learn and grow in QA domain', 'Good communication skills', 'ISTQB Foundation certification is an advantage'] }
];

KRN.getJob = function (id) {
    return KRN.jobs.find(function (j) { return j.id === parseInt(id, 10); }) || null;
};

KRN.myApplications = [
    { ref: 'APP-2025-001', jobTitle: 'Automation Test Lead', location: 'Bangalore', type: 'Full-time', appliedDate: '12 Jun 2025', status: 'Under Review' },
    { ref: 'APP-2025-002', jobTitle: 'Software QA Engineer', location: 'Chennai', type: 'Full-time', appliedDate: '05 Jun 2025', status: 'Shortlisted' },
    { ref: 'APP-2025-003', jobTitle: 'API Test Engineer', location: 'Remote', type: 'Contract', appliedDate: '28 May 2025', status: 'Rejected' }
];
