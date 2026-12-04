
const { env } = require("./env");

/** @type import("./src/types").CV */ 
module.exports = {
  "name": "Krisztián Kőrösi",
  "nick": "Krisz",
  "role": "Senior Full-Stack Engineer · TypeScript, React, Node.js · AI Integration · FinTech",
  "links": {
    "github": "https://github.com/Koeroesi86",
    "linkedin": "https://www.linkedin.com/in/krisztiankorosi",
    "website": "https://chris.koro.si",
    "phone": env.PII_PHONE,
    "email": env.PII_EMAIL,
  },
  "location": env.PII_LOCATION,
  "notes": [
    "Available immediately",
    "Remote or hybrid (2+ days from home)",
    "EU (Hungarian) citizen",
    "Hungarian (native), English (fluent, 5 years in the UK)",
  ],
  "desire": "Full-stack engineer with 17 years' experience, focused on TypeScript, React/Next.js and NestJS. Built a greenfield payment service at Fizetésipont, helped scale the Fizz.hu marketplace from ~200 to 4M+ users, and delivered finance software in London for Jefferies, Caplin and Deko. Experienced in leading and mentoring engineering teams.",
  "skills": [
    {
      "title": "Core",
      "list": [
        "React",
        "Next.js",
        "TypeScript",
        "Node.js/NestJS",
        "JavaScript (ES6+)",
        "RESTful APIs",
        "GraphQL",
        "State Management (Redux, Context)"
      ]
    },
    {
      "title": "Payments & Security",
      "list": [
        "Payment systems",
        "OWASP Top 10",
        "AWS Cryptography",
        "MQTT",
        "OAuth/Authentication"
      ]
    },
    {
      "title": "Backend & Database",
      "list": [
        "PostgreSQL (Prisma ORM)",
        "MongoDB",
        "WebSockets"
      ]
    },
    {
      "title": "Cloud & DevOps",
      "list": [
        "AWS (EC2, S3, RDS, IAM, Lambda)",
        "Docker",
        "CI/CD (GitHub Actions, Jenkins)",
        "Git"
      ]
    },
    {
      "title": "Testing",
      "list": [
        "TDD",
        "BDD",
        "Jest",
        "Vitest",
        "React Testing Library",
        "Playwright",
        "Cypress",
        "Cucumber",
        "Supertest",
        "k6",
      ]
    },
    {
      "title": "Tools",
      "list": [
        "AI workflows (Claude AI)",
        "Storybook",
        "SCSS/CSS Modules",
        "Angular"
      ]
    }
  ],
  "experiences": [
    {
      "title": "Fizetésipont Kft. (Budapest, HU)",
      "from": "2026 Jan.",
      "to": "2026 Oct.",
      "role": "Senior Backend Developer & Architect",
      "details": {
        "company": "Fizetésipont",
        "description": "Payment service provider"
      },
      "responsibilities": [
        {
          "text": "Established security compliance with HSM and AWS Cryptography, integrated MQTT messaging and built backoffice management tools."
        },
        {
          "text": "Stack: NestJS, React, Next.js, Docker, PostgreSQL, GitHub Actions, AWS, MQTT, HSM"
        }
      ],
      "achievements": [
        "Architected and deployed a greenfield payment engine and its core RESTful APIs, with integrated transaction management and automated compliance controls.",
        "Integrated AI (Claude) end to end into project management and development, speeding up delivery and testing."
      ]
    },
    {
      "title": "Spreadmonitor (Budapest, HU)",
      "from": "2024 Sep.",
      "to": "2025 Nov.",
      "role": "Full Stack Software Developer",
      "details": {
        "company": "Spreadmonitor",
        "description": "IT outsourcing for energy providers"
      },
      "responsibilities": [
        {
          "text": "Refactored platform components for stability; integrated data science predictions."
        },
        {
          "text": "Project: ",
          "links": [
            {
              "text": "Apocam",
              "url": "https://app.apocam.io"
            }
          ]
        },
        {
          "text": "Stack: Angular, NestJS, Routing Controller, Docker, PostgreSQL, GitHub Actions"
        }
      ],
      "achievements": [
        "Migrated core services to a strictly typed architecture, decreasing manual QA."
      ]
    },
    {
      "title": "Fizz.hu (Budapest, HU)",
      "from": "2023 Jun.",
      "to": "2024 Aug.",
      "role": "Lead / Full Stack Software Developer",
      "details": {
        "company": "Fizz",
        "description": "E-commerce marketplace"
      },
      "responsibilities": [
        {
          "text": "Led the team to bring the marketplace live and began introducing AI into workflows."
        },
        {
          "text": "Stack: React, NestJS, Next.js, Docker, PostgreSQL, MongoDB, GitHub Actions"
        }
      ],
      "achievements": [
        "Scaled the application architecture to support growth from ~200 to over 4,000,000 users.",
        "Established architectural patterns in Next.js and NestJS that improved release reliability and reduced production incidents."
      ]
    },
    {
      "title": "Shares S.A.S (Remote)",
      "from": "2022 Jan.",
      "to": "2023 Jun.",
      "role": "Full Stack Software Engineer",
      "details": {
        "company": "Shares",
        "description": "Investment app"
      },
      "responsibilities": [
        {
          "text": "Engineered and optimized applications powering critical internal operations."
        },
        {
          "text": "Stack: React, Node.js, Docker, PostgreSQL, GitHub Actions"
        }
      ],
      "achievements": [
        "Re-engineered the backoffice web application in React and Node.js, significantly reducing load times through optimized data fetching."
      ]
    },
    {
      "title": "EPAM (Budapest, HU)",
      "from": "2021 Jun.",
      "to": "2022 Jan.",
      "role": "Senior Software Engineer",
      "details": {
        "company": "EPAM",
        "description": "IT outsourcing company"
      },
      "responsibilities": [
        {
          "text": "Mentored engineers and helped leadership organize sprint objectives and release schedules."
        },
        {
          "text": "Stack: React, SCSS, Docker, Jenkins"
        }
      ],
      "achievements": [
        "Streamlined client deployment processes by introducing automated CI/CD release controls."
      ]
    },
    {
      "title": "Deko (London, UK)",
      "from": "2020 Mar.",
      "to": "2021 May",
      "role": "Senior / Lead Developer",
      "details": {
        "company": "Deko",
        "description": "Point-of-sale finance"
      },
      "responsibilities": [
        {
          "text": "Mentored the engineering team and aligned technical deliverables."
        },
        {
          "text": "Stack: React, Node.js, Docker, PostgreSQL, AWS, Jenkins, Datadog"
        }
      ],
      "achievements": [
        "Designed a modular React multi-lender platform for retail partners, enabling independent deployments across finance providers."
      ]
    },
    {
      "title": "Jefferies International (London, UK)",
      "from": "2019 May",
      "to": "2019 Oct.",
      "role": "Consultant, Lead Developer (Contract)",
      "details": {
        "company": "Jefferies",
        "description": "Investment bank"
      },
      "responsibilities": [
        {
          "text": "Led technical strategy and delivery, and mentored developers."
        },
        {
          "text": "Stack: React, React Hooks, OpenFin, CI/CD, TeamCity"
        }
      ],
      "achievements": [
        "Prototyped and delivered new trading platform interfaces with React and OpenFin, improving workflows for financial traders."
      ]
    },
    {
      "title": "Photobox (London, UK)",
      "from": "2018 Jul.",
      "to": "2019 Apr.",
      "role": "Full Stack Developer",
      "details": {
        "company": "Photobox",
        "description": "Personalised print products"
      },
      "responsibilities": [
        {
          "text": "Built the product editor; integrated ML analytics and predictions across frontend and backend."
        },
        {
          "text": "Stack: React, Redux, Node.js, GraphQL, AWS S3, SQS, SNS, Auth0, Serverless"
        }
      ],
      "achievements": [
        "Architected serverless asynchronous workflows on AWS S3, SQS and SNS for photobook processing and notifications."
      ]
    },
    {
      "title": "Caplin Systems (London, UK)",
      "from": "2017 Jun.",
      "to": "2018 Jul.",
      "role": "Software Engineer",
      "details": {
        "company": "Caplin Systems",
        "description": "Financial trading software"
      },
      "responsibilities": [
        {
          "text": "Stack: React, Electron, JavaScript (ES6+), SCSS, Java, Kotlin"
        }
      ],
      "achievements": [
        "Migrated legacy financial client applications to modular React desktop and web apps with high-performance UI components."
      ]
    },
    {
      "title": "Mobile 5 Media (London, UK)",
      "from": "2017 Mar.",
      "to": "2017 Jun.",
      "role": "Senior Full-Stack Developer",
      "details": {
        "company": "Mobile 5",
        "description": "Software agency"
      },
      "responsibilities": [
        {
          "text": "Developed the frontend and backend of client sites, with some DevOps."
        },
        {
          "text": "Stack: React, Redux, PHP, Symfony, MySQL, AWS API Gateway, Jenkins"
        }
      ],
      "achievements": []
    },
    {
      "title": "MullenLowe Group (London, UK)",
      "from": "2016 Jun.",
      "to": "2017 Mar.",
      "role": "Senior Full-Stack Developer",
      "details": {
        "company": "MLG",
        "description": "Advertising agency network"
      },
      "responsibilities": [
        {
          "text": "Stack: Node.js, TypeScript, Angular, PHP, Symfony, AWS, Docker, HAProxy, Nginx"
        }
      ],
      "achievements": [
        "Led the creation and AWS cloud migration of multiple agency-wide platforms and internal tools."
      ]
    }
  ],
  "earlierExperiences": [
    {
      "title": "Apex IT Services",
      "role": "Senior PHP Developer",
      "from": "2015 Aug.",
      "to": "2016 Jun."
    },
    {
      "title": "Hewlett-Packard",
      "role": "Web Developer",
      "from": "2014 Nov.",
      "to": "2015 Jun."
    },
    {
      "title": "Systemax Business Services",
      "role": "Web Designer and Developer",
      "from": "2013 Dec.",
      "to": "2014 Nov."
    },
    {
      "title": "Pentatrade",
      "role": "Software Developer",
      "from": "2012 Feb.",
      "to": "2013 Oct."
    },
    {
      "title": "Codra",
      "role": "Web Designer and Developer",
      "from": "2009 Aug.",
      "to": "2011 Dec."
    }
  ],
  "studies": [
    {
      "title": "Kalmár László IT Secondary School (Budapest, HU)",
      "from": "",
      "to": "2007",
      "details": [
        {
          "title": "Matura",
          "points": ["Professional Programmer Degree"]
        }
      ]
    },
    {
      "title": "SZIE – Ybl Miklós Faculty of Architecture (Budapest, HU)",
      "from": "2007",
      "to": "2011",
      "details": [
        {
          "title": "BSc Education",
          "points": ["Architect Engineer"]
        }
      ]
    }
  ],
  "interests": [],
  "favorites": [
    {
      "url": "https://koeroesi86.github.io/tunelle/",
      "name": "Tunelle",
      "description": "(my open-source audio player, built end to end with Claude AI)"
    },
    {
      "url": "https://github.com/Koeroesi86/react-cv",
      "name": "react-cv",
      "description": "(this CV, generated as a PDF from code)"
    }
  ],
  "information": []
};
