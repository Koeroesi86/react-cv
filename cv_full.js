
const { env } = require("./env");

/** @type import("./src/types").CV */
module.exports = {
  "name": "Krisztián Kőrösi",
  "nick": "Krisz",
  "role": "Senior Full-Stack Engineer · TypeScript, React, Node.js · Payments & FinTech",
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
        "HSM",
        "MQTT",
        "OAuth/Authentication"
      ]
    },
    {
      "title": "Frontend",
      "list": [
        "XHTML 1.0 / HTML5",
        "CSS 2-3",
        "SCSS/CSS Modules",
        "AngularJS/Angular 2+"
      ]
    },
    {
      "title": "Backend & Database",
      "list": [
        "PHP",
        "SQL",
        "PostgreSQL (Prisma ORM)",
        "MongoDB",
        "WebSockets",
        "Third-party APIs (ex. Facebook, Twitter, Google)"
      ]
    },
    {
      "title": "Cloud & DevOps",
      "list": [
        "AWS (EC2, ECR, ECS, RDS, IAM, S3, CloudWatch, Lambda)",
        "Docker",
        "CI/CD (GitHub Actions, Jenkins)",
        "Git",
        "Apache",
        "Nginx"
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
        "Mocha",
        "Sinon",
        "Jasmine",
        "Karma",
        "PHPUnit",
        "Enzyme",
        "Selenium"
      ]
    },
    {
      "title": "Tools",
      "list": [
        "AI-assisted development (Claude AI)",
        "Storybook",
        "IntelliJ",
        "VS Code",
        "Sublime"
      ]
    },
    {
      "title": "Design & Operating Systems",
      "list": [
        "Photoshop",
        "Illustrator",
        "InDesign",
        "Linux",
        "Windows",
        "macOS"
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
        "link": "https://fizetesipont.hu",
        "company": "Fizetésipont",
        "description": "is a payment service provider company",
      },
      "responsibilities": [
        {
          "text": "Established security compliance with HSM and AWS Cryptography, integrated MQTT messaging and built backoffice management tools."
        },
        {
          "text": "Stack: NestJS, React, Next.js, Docker, PostgreSQL, GitHub Actions, AWS, MQTT, HSM",
        }
      ],
      "achievements": [
        "Architected and deployed a greenfield payment engine and its core RESTful APIs, with integrated transaction management and automated compliance controls.",
        "Introduced AI-assisted development workflows (Claude AI) to accelerate feature delivery and test coverage, and to improve system reliability.",
        "Skills earned: Payment systems, AWS Cryptography, MQTT, HSM"
      ],
    },
    {
      "title": "Spreadmonitor (Budapest, HU)",
      "from": "2024 Sep.",
      "to": "2025 Nov.",
      "role": "Full Stack Software Developer",
      "details": {
        "link": "https://spreadmonitor.com",
        "company": "Spreadmonitor",
        "description": "is an IT outsourcing company for energy providers",
      },
      "responsibilities": [
        {
          "text": "Refactored key platform components to increase system stability, testability and developer throughput."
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
          "text": "Stack: Angular, Node.js, NestJS, Routing Controller, Docker, PostgreSQL, GitHub Actions",
        }
      ],
      "achievements": [
        "Migrated core services to a strictly typed architecture, decreasing manual QA.",
        "Skills earned: Routing Controller"
      ],
    },
    {
      "title": "Fizz.hu (Budapest, HU)",
      "from": "2023 Jun.",
      "to": "2024 Aug.",
      "role": "Lead / Full Stack Software Developer",
      "details": {
        "link": "https://fizz.hu",
        "company": "Fizz",
        "description": "is an ecommerce marketplace",
      },
      "responsibilities": [
        {
          "text": "Led and mentored the engineering team through the full lifecycle to bring the marketplace live."
        },
        {
          "text": "Projects done: ",
          "links": [
            {
              "text": "fizz.hu",
              "url": "https://fizz.hu"
            }
          ]
        },
        {
          "text": "Stack: React, Node.js, NestJS, Next.js, Docker, PostgreSQL, MongoDB, GitHub Actions",
        }
      ],
      "achievements": [
        "Scaled the application architecture to support growth from ~200 to over 4,000,000 users.",
        "Established architectural patterns in Next.js and NestJS that improved release reliability and reduced production incidents.",
        "Skills earned: NextJS, NestJS"
      ],
    },
    {
      "title": "Shares S.A.S (Remote)",
      "from": "2022 Jan.",
      "to": "2023 Jun.",
      "role": "Full Stack Software Engineer",
      "details": {
        "link": "https://shares.io",
        "company": "Shares",
        "description": "is an investment app company",
      },
      "responsibilities": [
        {
          "text": "Engineered and optimized applications powering critical internal operations."
        },
        {
          "text": "Stack: React, Node.js, Docker, PostgreSQL, GitHub Actions",
        }
      ],
      "achievements": [
        "Re-engineered the backoffice web application in React and Node.js, significantly reducing load times through optimized data fetching and a component-driven architecture.",
        "Implemented a more data-driven and better typed approach, reducing the need for testing."
      ],
    },
    {
      "title": "EPAM (Budapest, HU)",
      "from": "2021 Jun.",
      "to": "2022 Jan.",
      "role": "Senior Software Engineer",
      "details": {
        "link": "https://www.epam.com",
        "company": "EPAM",
        "description": "is an IT outsourcing company",
      },
      "responsibilities": [
        {
          "text": "Mentored engineers and helped leadership organize sprint objectives and release schedules."
        },
        {
          "text": "Stack: React, SCSS, Docker, Jenkins",
        }
      ],
      "achievements": [
        "Streamlined client deployment processes by introducing automated CI/CD release controls."
      ],
    },
    {
      "title": "Deko (London, UK)",
      "from": "2020 Mar.",
      "to": "2021 May",
      "role": "Senior / Lead Developer",
      "details": {
        "link": "https://www.dekopay.com/",
        "company": "Deko",
        "description": "is a point of sales finance company"
      },
      "responsibilities": [
        {
          "text": "Mentored the engineering team, aligned technical deliverables and clarified business expectations."
        },
        {
          "text": "Stack: React, Node.js, Docker, PostgreSQL, AWS, Jenkins, Datadog"
        }
      ],
      "achievements": [
        "Designed a modular React multi-lender platform (Deko Plugin) for retail partners, enabling independent deployments across finance providers.",
        "Skills earned: Styled Components"
      ]
    },
    {
      "title": "Jefferies International (London, UK)",
      "from": "2019 May",
      "to": "2019 Oct.",
      "role": "Consultant, Lead Developer (Contract)",
      "details": {
        "link": "https://www.jefferies.com",
        "company": "Jefferies",
        "description": "is an investment bank."
      },
      "responsibilities": [
        {
          "text": "Led technical strategy and delivery for new and existing financial trading platforms."
        },
        {
          "text": "Mentored developers and clarified business expectations."
        },
        {
          "text": "Stack: React, React Hooks, OpenFin, CI/CD, IntelliJ, TeamCity"
        }
      ],
      "achievements": [
        "Prototyped and delivered new trading platform interfaces with React and OpenFin, improving workflows for financial traders.",
        "Skills earned: OpenFin"
      ]
    },
    {
      "title": "Photobox (London, UK)",
      "from": "2018 Jul.",
      "to": "2019 Apr.",
      "role": "Full Stack Developer",
      "details": {
        "link": "https://www.photobox.co.uk/",
        "company": "Photobox",
        "description": "is a digital platform to shop and create personalised print products."
      },
      "responsibilities": [
        {
          "text": "Developed the new customer-facing product editor."
        },
        {
          "text": "Projects done: ",
          "links": [
            {
              "text": "Editor",
              "url": "https://www.photobox.co.uk/range/editor"
            }
          ]
        },
        {
          "text": "Stack: HTML, JavaScript, SCSS, ES, React, Redux, Node.js, GraphQL, AWS S3, SQS, SNS, Auth0, Serverless"
        }
      ],
      "achievements": [
        "Architected serverless asynchronous workflows on AWS S3, SQS and SNS for photobook processing and notifications.",
        "Skills earned: Serverless, SQS, SNS, GraphQL, Auth0"
      ]
    },
    {
      "title": "Caplin Systems (London, UK)",
      "from": "2017 Jun.",
      "to": "2018 Jul.",
      "role": "Software Engineer",
      "details": {
        "link": "https://www.caplin.com",
        "company": "Caplin Systems",
        "description": "is a financial software development company. Most of their focus is on implementing online exchange applications for their customers"
      },
      "responsibilities": [
        {
          "text": "Worked on the frontend of existing financial exchange products."
        },
        {
          "text": "Projects done: ",
          "links": [
            {
              "text": "FX Sales",
              "url": "https://www.caplin.com/#SolutionsMenu"
            },
            {
              "text": "FX Professional",
              "url": "https://www.caplin.com/#SolutionsMenu"
            },
            {
              "text": "FX Mobile",
              "url": "https://www.caplin.com/#SolutionsMenu"
            }
          ]
        },
        {
          "text": "Stack: HTML, JavaScript (ES6+), SCSS, React, Electron, Java, Kotlin"
        }
      ],
      "achievements": [
        "Migrated legacy financial client applications to modular React desktop and web apps with high-performance UI components.",
        "Skills earned: Electron, Java, Kotlin"
      ]
    },
    {
      "title": "Mobile 5 Media (London, UK)",
      "from": "2017 Mar.",
      "to": "2017 Jun.",
      "role": "Senior Full-Stack Developer",
      "details": {
        "link": "http://www.mobile-5.com/",
        "company": "Mobile 5",
        "description": "is a mid-sized software agency, formerly advertisement agency."
      },
      "responsibilities": [
        {
          "text": "Developed the frontend and backend of client sites, with some DevOps."
        },
        {
          "text": "Projects done: ",
          "links": [
            {
              "text": "Penhaligon’s profiler",
              "url": "https://profiling.penhaligons.com/"
            },
            {
              "text": "Alumnet",
              "url": "https://alumnet.social"
            },
            {
              "text": "Travelhero",
              "url": "https://www.travelheroapp.com"
            }
          ]
        },
        {
          "text": "Stack: HTML, JavaScript, SCSS, ES, React, PHP, MySQL, Symfony, Redux, AWS API Gateway, Jenkins"
        }
      ],
      "achievements": [
        "Skills earned: AWS API Gateway, ReactJS, Redux, Documentation, Jenkins"
      ]
    },
    {
      "title": "MullenLowe Group (London, UK)",
      "from": "2016 Jun.",
      "to": "2017 Mar.",
      "role": "Senior Full-Stack Developer",
      "details": {
        "link": "https://www.mullenlowegroup.com",
        "company": "MLG",
        "description": "is the bond between many MullenLowe agencies around the world. They are maintaining (mainly) all the other agencies daily and operational needs."
      },
      "responsibilities": [
        {
          "text": "Developed web apps and many company sites, including some DevOps."
        },
        {
          "text": "Projects done: ",
          "links": [
            {
              "text": "Ink (Wordpress, ElasticSearch)",
              "url": "https://ink.mullenlowegroup.com"
            },
            {
              "text": "Holiday tracker (Angular1, Symfony2)",
              "url": "https://www.mullenlowegroup.com"
            },
            {
              "text": "Kudos (Angular2, Symfony3)",
              "url": "https://kudos.mullenlowegroup.com"
            },
            {
              "text": "Vote456 (Symfony)",
              "url": "https://www.mullenlowegroup.com"
            }
          ]
        },
        {
          "text": "Stack: HTML, JavaScript, SCSS, TypeScript, ES, Node.js, Angular, PHP, Symfony, MySQL, AWS, Docker, HAProxy, Nginx"
        }
      ],
      "achievements": [
        "Led the creation and AWS cloud migration of multiple agency-wide platforms and internal tools.",
        "Skills earned: Docker, AWS, TypeScript, ES 3-6, Node.js, HAProxy, Angular 1-2, Symfony 3, Nginx"
      ]
    },
    {
      "title": "Apex IT Services (Budapest, HU)",
      "from": "2015 Aug.",
      "to": "2016 Jun.",
      "role": "Senior PHP Developer",
      "details": {
        "link": "https://xmodels.ch",
        "company": "Apex",
        "description": "is the Hungarian subsidiary of DNX Corporation, which is an adult-content company, running ex. xcams.com, and xmodels.ch"
      },
      "responsibilities": [
        {
          "text": "Development of various sites of Xmodels"
        },
        {
          "text": "Projects done: ",
          "links": [
            {
              "text": "Xmodels",
              "url": "https://www.xmodels.com/"
            },
            {
              "text": "Xmodels wiki",
              "url": "https://wiki.xmodels.com"
            }
          ]
        },
        {
          "text": "Stack: JavaScript, SASS, HTML, PHP, MySQL, Symfony 2"
        }
      ],
      "achievements": ["Skills earned: Symfony 2, PHPStorm, Git"]
    },
    {
      "title": "Hewlett-Packard (Budapest, HU)",
      "from": "2014 Nov.",
      "to": "2015 Jun.",
      "role": "Web Developer",
      "details": {
        "link": "https://www8.hp.com",
        "company": "Hewlett-Packard",
        "description": "is one of the biggest IT manufacturers."
      },
      "responsibilities": [
        {
          "text": "Creating campaign pages and localizations"
        },
        {
          "text": "Frontend UI development"
        },
        {
          "text": "Projects done: ",
          "links": [
            {
              "text": "MEC",
              "url": "https://www8.hp.com/au/en/campaigns/melbexpcentre/about.html"
            },
            {
              "text": "Mobility",
              "url": "https://www8.hp.com/us/en/solutions/business-solutions.html"
            },
            {
              "text": "Tasso Zero",
              "url": "https://ssl.www8.hp.com/it/it/campaigns/tassozero-designjet/overview.html"
            },
            {
              "text": "Spectre x360",
              "url": "https://www8.hp.com/emea_middle_east/en/campaigns/spectre-x360/overview.html"
            },
            {
              "text": "Services",
              "url": "https://www8.hp.com/us/en/services/consumer/services-overview.html"
            }
          ]
        },
        {
          "text": "Stack: JavaScript, HTML, CSS"
        }
      ],
      "achievements": ["Skills earned: Laravel, Tridion"]
    },
    {
      "title": "Systemax Business Services Kft. (Budapest, HU)",
      "from": "2013 Dec.",
      "to": "2014 Nov.",
      "role": "Web Designer and Developer",
      "details": {
        "link": "https://www.systemax.com",
        "company": "Systemax (or Misco)",
        "description": "is a multinational company in over 10 countries."
      },
      "responsibilities": [
        {
          "text": "Designing newsletters, banners, landing pages and microsites"
        },
        {
          "text": "Development of microsites, uniform brief, and online briefing system"
        },
        {
          "text": "Projects done: Uniform brief for all European countries (VBA newsletter generator), Online briefing system"
        },
        {
          "text": "Campaigns: ",
          "links": [
            {
              "text": "Misco Expo",
              "url": "https://www.inmac-wstore.com/imagesportal/fr/localisation/200100/expo2015/index.html"
            },
            {
              "text": "Enterprise Solutions",
              "url": "https://web.archive.org/web/20160908204554/https://www.misco.co.uk/enterprise-solutions"
            }
          ]
        }
      ],
      "achievements": ["Skills earned: VBA"]
    },
    {
      "title": "Pentatrade Kft. (Győr, HU)",
      "from": "2012 Feb.",
      "to": "2013 Oct.",
      "role": "Software Developer",
      "details": {
        "link": "https://pentatrade.hu",
        "company": "Pentatrade",
        "description": "is a software development and financial advisor company."
      },
      "responsibilities": [
        {
          "text": "Frontend UI development"
        },
        {
          "text": "Projects done: ",
          "links": [
            {
              "text": "Seneca Controlling Software",
              "url": "https://www.saas.seneca-control.com/"
            }
          ]
        },
        {
          "text": "Stack: JavaScript, HTML, CSS"
        }
      ],
      "achievements": [
        "Skills earned: Component development, OOP, Scrum, .NET, MS SQL"
      ]
    },
    {
      "title": "Codra Kft. (Budapest, HU)",
      "from": "2009 Aug.",
      "to": "2011 Dec.",
      "role": "Web Designer and Developer",
      "details": {
        "link": "https://web.archive.org/web/20110227030706/http://codra.hu/webaruhaz/",
        "company": "Codra",
        "description": "was a distributor company for over 50 manufacturers (12 of them exclusively). For some time I’ve been a product manager too."
      },
      "responsibilities": [
        {
          "text": "Site maintenance, editing newsletters"
        },
        {
          "text": "Design and development"
        },
        {
          "text": "Projects done: Webshop (osCommerce), blog"
        },
        {
          "text": "Stack: Photoshop, Illustrator, PHP, MySQL, JavaScript, HTML, CSS"
        }
      ],
      "achievements": ["Created the whole company’s brand (web and print)"]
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
        },
        {
          "title": "Achievements",
          "points": ["Additional technical skills: AutoCAD, ArchiCAD"]
        }
      ]
    }
  ],
  "interests": [
    "Photography",
    "Arts (drawing, sculpture, architecture)",
    "Music (guitar, harp, drums)"
  ],
  "favorites": [
    {
      "url": "https://koeroesi86.github.io/tunelle/",
      "name": "Tunelle",
      "description": "(my open-source lossless audio player, built with Electron, React and TypeScript)"
    },
    {
      "url": "https://github.com/Koeroesi86/react-cv",
      "name": "react-cv",
      "description": "(this CV, generated as a PDF from code)"
    },
    {
      "url": "http://magyartop.hu/",
      "name": "magyartop.hu",
      "description": "(Own toplist for Hungarian websites)"
    },
    {
      "url": "https://seneca-control.com/en/",
      "name": "seneca-control.com",
      "description": "(controlling software)"
    },
    {
      "url": "http://chris.koro.si/",
      "name": "chris.koro.si",
      "description": "(Personal website)"
    },
    {
      "url": "https://www.caplin.com/solutions/post-trade",
      "name": "FXCorporate",
      "description": "(ReactJS FX settlement app with WebSockets)"
    },
    {
      "url": "https://xcams-models.com/",
      "name": "xcams-models.com",
      "description": "(Symfony site with 100,000+ active users)"
    },
    {
      "url": "https://kudos.mullenlowegroup.com/",
      "name": "Kudos",
      "description": "(Symfony site to upload award events and results)"
    }
  ],
  "information": [
    "Over 17 years of experience building scalable, mission-critical systems across payment processing, e-commerce, and financial services using modern JavaScript stacks (React/NextJS + Node/NestJS).",
    "A seasoned mentor and lead developer who excels at transforming raw requirements into robust technical designs. Experienced in leading cross-functional teams and streamlining complex release processes.",
    "Expertise in adopting best practices (TDD, BDD) within Agile (Scrum, Kanban) environments to enhance system resilience and maintainability throughout the application lifecycle.",
    "Excellent communication and stakeholder management skills; acted as key technical liaison in Hungary for ACD Systems, CyberLink, Pinnacle, and AVID.",
    "I have made digital newsletters for 200-300K readers",
    "I’ve translated most of the Deluge torrent client and some of Ubuntu to Hungarian.",
    "I was awarded the best ArchiCAD and AutoCAD in my year at university. Now I’m using these programmes as a hobby"
  ]
};
