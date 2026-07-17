import type { PortfolioData } from "../types/portfolio";

export const portfolioData: PortfolioData = {
  fullName: "Divya B",
  designation: "Software Engineer",
  intro:
    "Full Stack Developer skilled in React, JavaScript, TypeScript, and Playwright automation, focused on building reliable enterprise web applications.",
  summary:
    "Results-driven Software Engineer with 3+ years of experience in designing, developing, and testing scalable enterprise applications. Proficient in React.js, JavaScript, TypeScript, Node.js, .NET Core, SQL, REST APIs, Playwright, and Postman with strong Agile collaboration.",
  yearsOfExperience: 3,
  typingRoles: [
    "Software Engineer",
    "Playwright Developer",
    "Full Stack Developer",
    "React Developer",
    "TypeScript Developer",
    "Playwright Automation Engineer",
  ],
  metrics: [
    { label: "Years Experience", value: 3, suffix: "+" },
    { label: "Companies", value: 2 },
    { label: "Notable Projects", value: 3 },
  ],
  strengths: [
    "React.js frontend development with responsive, user-focused UI implementation",
    "Playwright automation with TypeScript using the Page Object Model",
    "REST API and authentication integration including JWT-based flows",
    "Quality engineering across UI, functional, regression, smoke, and API testing",
    "Cross-team collaboration in Agile delivery with Git, GitHub, and Jira",
  ],
  socialLinks: [
    { label: "Email", href: "mailto:divyajes226@gmail.com" },
    { label: "Phone", href: "tel:+918072460998" },
  ],
  skills: [
    {
      title: "Programming Languages",
      skills: [
        { name: "JavaScript", level: 92 },
        { name: "TypeScript", level: 90 },
        { name: "HTML5", level: 95 },
        { name: "CSS3", level: 90 },
      ],
    },
    {
      title: "Frontend Technologies",
      skills: [
        { name: "React.js", level: 94 },
        { name: "Carbon Design System", level: 80 },
        { name: "Ant Design", level: 82 },
        { name: "jQuery", level: 78 },
        { name: "Responsive Web Design", level: 90 },
      ],
    },
    {
      title: "Backend Technologies",
      skills: [
        { name: ".NET Core", level: 72 },
        { name: "ASP.NET", level: 70 },
        { name: "Node.js", level: 68 },
        { name: "Express.js", level: 67 },
        { name: "REST API Development", level: 85 },
      ],
    },
    {
      title: "Databases",
      skills: [
        { name: "SQL Server", level: 86 },
        { name: "MongoDB", level: 75 },
        { name: "Stored Procedures", level: 80 },
        { name: "Data Modeling", level: 78 },
      ],
    },
    {
      title: "Cloud, Tools, and Testing",
      skills: [
        { name: "Azure (Basic)", level: 65 },
        { name: "AWS (Basic)", level: 60 },
        { name: "VS Code", level: 95 },
        { name: "Postman", level: 90 },
        { name: "Playwright", level: 92 },
        { name: "GitHub", level: 92 },
        { name: "Jira", level: 86 },
      ],
    },
  ],
  experience: [
    {
      company: "LoanDna Private Limited",
      role: "Software Engineer",
      duration: "Mar 2025 - Present",
      responsibilities: [
        "Developed the Rate Lock application using React.js with responsive and user-friendly interfaces integrated with backend REST APIs.",
        "Built frontend features with JavaScript, TypeScript, HTML5, CSS3, and Bootstrap for responsive cross-browser behavior.",
        "Integrated RESTful APIs and implemented JWT-based authentication for secure access and authorization.",
        "Worked on functional workflows and performed UI, functional, regression, smoke, and API testing.",
        "Developed and maintained Playwright end-to-end automation scripts in TypeScript using the Page Object Model.",
      ],
      achievements: [
        "Automated critical business workflows including login, product search, file upload, navigation, and form validation.",
        "Validated API requests and responses with Postman, including payloads and HTTP status codes.",
        "Collaborated with product owners, developers, QA engineers, and business analysts in an Agile environment.",
      ],
    },
    {
      company: "Analytic Brains Technologies",
      role: "Programmer",
      duration: "Aug 2023 - Feb 2025",
      responsibilities: [
        "Tested the SpectraIQ data visualization application using detailed test cases for dashboards, data accuracy, and interactions.",
        "Performed UI, functional, sanity, and regression testing to ensure reliability and performance.",
        "Validated charts, graphs, reports, filters, and dashboard components for accurate data representation.",
        "Identified, documented, and tracked defects while collaborating with developers to verify fixes.",
      ],
      achievements: [
        "Helped improve cross-browser consistency and responsiveness across environments.",
        "Supported successful software releases through close collaboration with stakeholders.",
      ],
    },
  ],
  projects: [
    {
      title: "Rate Lock Automation and Manual Test Case Suite",
      description:
        "Combined quality engineering project for mortgage Rate Lock workflows covering Playwright automation, manual test case design, and Postman/API validation assets.",
      repoUrl:
        "https://github.com/divyabalamuralidharan/Automation-Rate-Lock-Application",
      repoLinks: [
        {
          label: "Automation Rate Lock (Playwright)",
          href: "https://github.com/divyabalamuralidharan/Automation-Rate-Lock-Application",
        },
        {
          label: "Manual + Postman Testing",
          href: "https://github.com/divyabalamuralidharan/Manual-testing-postman-testing",
        },
        {
          label: "Login Page Manual Test Cases",
          href: "https://github.com/divyabalamuralidharan/Login-Page-Test-Case-Manual/blob/main/Login_Test_Cases.xlsx",
        },
        {
          label: "Automation Login Page Rate Lock",
          href: "https://github.com/divyabalamuralidharan/Automation-Login-page-rate-lock",
        },
        {
          label: "Test Cases Rate Lock Application",
          href: "https://github.com/divyabalamuralidharan/Testcase-RateLock-Application",
        },
      ],
      technologies: [
        "Playwright",
        "TypeScript",
        "Node.js",
        "Postman",
        "Manual Testing",
        "VS Code",
        "Git",
        "GitHub",
        "Page Object Model (POM)",
      ],
      impact:
        "Improved release confidence by combining automated regression coverage with structured manual test suites and API validation artifacts.",
      responsibilities: [
        "Built reusable Playwright scripts in TypeScript using POM for login, dashboard, loan product search, rate lock, and navigation testing.",
        "Created and maintained manual test cases for authentication, form validation, eligibility checks, and UI behavior across core pages.",
        "Validated API behavior and test data flows with Postman and documented execution assets for repeatable regression cycles.",
      ],
    },
    {
      title: "Rate Lock Management System",
      description:
        "Real-time mortgage rate lock platform enabling customers to lock interest rates for property purchases.",
      technologies: [
        ".NET Core Web API",
        "React.js",
        "TypeScript",
        "SQL Server",
        "JWT Authentication",
        "Playwright",
        "Postman",
      ],
      impact:
        "Improved application quality through automated UI testing with Playwright, API validation with Postman, and effective defect resolution.",
      responsibilities: [
        "Built responsive React interfaces and integrated secure REST APIs.",
        "Automated critical user workflows and strengthened quality through regression and API testing.",
      ],
    },
    {
      title: "SpectraIQ Data Visualization Application",
      description:
        "Data visualization platform with interactive dashboards, charts, graphs, and reports for business insights.",
      technologies: [
        "React.js",
        "TypeScript",
        "Data Visualization",
        "REST APIs",
        "Playwright",
        "Postman",
      ],
      impact:
        "Improved application quality by validating data accuracy, testing visualization components, and automating key workflows.",
      responsibilities: [
        "Executed functional and regression testing for dashboards, reports, and filters.",
        "Worked with development teams to analyze defects, validate fixes, and stabilize releases.",
      ],
    },
  ],
  achievements: [
    {
      title: "Java Full Stack Development Certification",
      description:
        "Completed Java Full Stack Development certification at Capgemini Private Limited in 2023.",
      type: "Certification",
    },
    {
      title: "Bachelor of Computer Science (B.Sc)",
      description:
        "Graduated from Sri Kanyaka Parameswari Arts and Science College for Women in 2022.",
      type: "Milestone",
    },
    {
      title: "Playwright Automation Implementation",
      description:
        "Implemented and maintained Playwright automation using TypeScript and the Page Object Model for business-critical workflows.",
      type: "Recognition",
    },
  ],
  contact: {
    email: "divyajes226@gmail.com",
    phone: "+91-8072460998",
    github: "",
    linkedin: "",
    location: "Chennai, India",
  },
  resumeFile: "/resume-preview.txt",
  resumePreviewFile: "/resume-preview.txt",
};
