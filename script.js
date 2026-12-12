(() => {
'use strict';
/* ---------- Seed catalogue: 6 degrees, 36 tracks ---------- */
const SEED = [
  {
    id: 'BCA',
    fullName: 'Bachelor of Computer Applications',
    blurb: 'Application development, databases and the cloud basics that service companies hire for.',
    sectors: [
      {
        id: 'bca-fullstack',
        name: 'Full-Stack & Web Apps',
        blurb: 'Build and deploy web apps with a real backend, auth and a database.',
        outcomes: ['Deployed portfolio app', 'REST API with auth', 'Git workflow'],
        mentor: {
          name: 'Karthik Raman',
          role: 'Senior Full-Stack Engineer',
          city: 'Chennai',
          background: 'Builds booking flows for a travel platform used across South India. Has mentored over a hundred BCA interns into first jobs.',
          record: { cohortsLed: 10, alumni: 268, completionRate: 87, rating: 4.7, since: 2022 },
        },
        courses: [
          {
            id: 'KEN-111',
            title: 'JavaScript, React & Responsive Interfaces',
            degrees: ['BCA', 'B.Tech', 'MCA'],
            hours: 5,
            seats: [9, 30],
            start: 'Jan 12, 2027',
            summary: 'Go from plain JavaScript to a React app that works on a ₹8,000 phone as well as a laptop.',
            prerequisites: ['HTML and CSS basics', 'Any programming language', 'A laptop with Node.js'],
            weeks: [
              ['Modern JavaScript', 'Functions, arrays, async and fetch.'],
              ['React fundamentals', 'Components, state and props.'],
              ['Responsive layouts', 'Flexbox, grid and mobile-first CSS.'],
              ['Ship it', 'Deploy and get a code review.'],
            ],
          },
          {
            id: 'KEN-112',
            title: 'Node.js APIs with Express & MongoDB',
            degrees: ['BCA', 'MCA'],
            hours: 4.5,
            seats: [2, 25],
            start: 'Jan 19, 2027',
            summary: 'Design a REST API for a college canteen ordering app, with login, roles and validation.',
            prerequisites: ['JavaScript basics', 'JSON and HTTP concepts', 'MongoDB Atlas free account'],
            weeks: [
              ['Express routing', 'Requests, responses and middleware.'],
              ['Data modelling', 'Schemas, relations and indexes in MongoDB.'],
              ['Auth & roles', 'Sessions, hashing and access rules.'],
              ['Testing & deploy', 'API tests and a live endpoint.'],
            ],
          },
        ],
      },
      {
        id: 'bca-data',
        name: 'Data & SQL Analytics',
        blurb: 'Query, clean and present data the way analyst roles expect.',
        outcomes: ['SQL interview readiness', 'Dashboard project', 'Excel to SQL fluency'],
        mentor: {
          name: 'Sneha Iyer',
          role: 'Analytics Lead',
          city: 'Pune',
          background: 'Runs reporting for a quick-commerce company. Writes the SQL screening tests her team uses for freshers.',
          record: { cohortsLed: 8, alumni: 214, completionRate: 90, rating: 4.8, since: 2022 },
        },
        courses: [
          {
            id: 'KEN-121',
            title: 'SQL for Analysts: Joins, Windows & Reporting',
            degrees: ['BCA', 'B.Com', 'BBA'],
            hours: 4,
            seats: [12, 30],
            start: 'Jan 12, 2027',
            summary: 'Answer real business questions over a retail dataset, from basic SELECTs to window functions.',
            prerequisites: ['Comfort with Excel', 'No prior SQL needed', 'Browser access to a free Postgres sandbox'],
            weeks: [
              ['Querying basics', 'SELECT, WHERE, GROUP BY.'],
              ['Joins', 'Combining tables without duplicating rows.'],
              ['Window functions', 'Rankings, running totals and cohorts.'],
              ['Reporting', 'Turn queries into a weekly business report.'],
            ],
          },
          {
            id: 'KEN-122',
            title: 'Power BI Dashboards for Business Teams',
            degrees: ['BCA', 'BBA', 'B.Com'],
            hours: 3.5,
            seats: [0, 20],
            start: 'Feb 02, 2027',
            summary: 'Model data and build a sales dashboard a regional manager would actually open every Monday.',
            prerequisites: ['Basic SQL or Excel', 'Windows laptop for Power BI Desktop', 'A sample dataset (provided)'],
            weeks: [
              ['Data modelling', 'Star schemas and relationships.'],
              ['DAX measures', 'Calculations that stay correct under filters.'],
              ['Visual design', 'Choosing charts people can read.'],
              ['Stakeholder review', 'Present and revise with feedback.'],
            ],
          },
        ],
      },
      {
        id: 'bca-cloud',
        name: 'Cloud & DevOps Basics',
        blurb: 'Linux, containers and deployment pipelines for entry-level cloud roles.',
        outcomes: ['Linux command fluency', 'Dockerised app', 'CI pipeline'],
        mentor: {
          name: 'Arjun Bhatia',
          role: 'DevOps Engineer',
          city: 'Gurugram',
          background: 'Keeps payment services running for a fintech handling festive-season traffic spikes. AWS certified, ex-support engineer.',
          record: { cohortsLed: 7, alumni: 162, completionRate: 86, rating: 4.6, since: 2023 },
        },
        courses: [
          {
            id: 'KEN-131',
            title: 'Linux, Git & Docker Foundations',
            degrees: ['BCA', 'B.Tech', 'MCA'],
            hours: 4,
            seats: [14, 30],
            start: 'Jan 12, 2027',
            summary: 'Get comfortable in a terminal, version your work properly and package an app in a container.',
            prerequisites: ['Any programming language', 'Laptop with 8 GB RAM', 'Willingness to use the command line'],
            weeks: [
              ['Linux essentials', 'Files, permissions, processes.'],
              ['Git in teams', 'Branches, pull requests and conflicts.'],
              ['Docker', 'Images, containers and compose.'],
              ['Capstone', 'Containerise and document a project.'],
            ],
          },
          {
            id: 'KEN-132',
            title: 'CI/CD Pipelines on AWS',
            degrees: ['BCA', 'MCA'],
            hours: 5,
            seats: [3, 25],
            start: 'Feb 02, 2027',
            summary: 'Automate tests and deployments so every merge reaches a live server without manual steps.',
            prerequisites: ['Linux and Git basics', 'Docker basics', 'AWS free-tier account'],
            weeks: [
              ['AWS basics', 'EC2, IAM and security groups.'],
              ['GitHub Actions', 'Build and test on every push.'],
              ['Deploy stages', 'Staging, production and rollbacks.'],
              ['Monitoring', 'Logs, alerts and cost checks.'],
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'B.Tech',
    fullName: 'Bachelor of Technology',
    blurb: 'Placement-round problem solving, applied ML and core engineering electives.',
    sectors: [
      {
        id: 'btech-dsa',
        name: 'DSA & Competitive Coding',
        blurb: 'The patterns on-campus coding rounds test, practised under time pressure.',
        outcomes: ['Weekly timed contests', 'Mock placement round', 'Clean C++ habits'],
        mentor: {
          name: 'Rohan Kulkarni',
          role: 'SDE-2',
          city: 'Bengaluru',
          background: 'Has run campus interview loops for three product companies. Reviews every submission against the patterns placement rounds test.',
          record: { cohortsLed: 11, alumni: 312, completionRate: 88, rating: 4.8, since: 2022 },
        },
        courses: [
          {
            id: 'KEN-204',
            title: 'Data Structures & Algorithmic Problem Solving in C++',
            degrees: ['B.Tech', 'BCA', 'MCA'],
            hours: 6,
            seats: [5, 30],
            start: 'Jan 12, 2027',
            summary: 'Arrays to graphs, with a weekly timed contest and line-by-line review of your C++.',
            prerequisites: ['Basic C or C++ syntax', 'Loops, functions and pointers', 'A laptop with g++ installed'],
            weeks: [
              ['Arrays & two pointers', 'Complexity analysis and sliding windows.'],
              ['Stacks, queues & hashing', 'STL containers and when to use each.'],
              ['Trees & graphs', 'BFS, DFS, shortest paths.'],
              ['Dynamic programming', 'Memoisation, tabulation and a mock round.'],
            ],
          },
          {
            id: 'KEN-205',
            title: 'Contest Strategy for Codeforces & CodeChef',
            degrees: ['B.Tech', 'BCA'],
            hours: 5,
            seats: [2, 25],
            start: 'Jan 26, 2027',
            summary: 'Raise your contest rating with upsolving routines, greedy proofs and number theory you will actually use.',
            prerequisites: ['Comfort with basic DSA', 'An active Codeforces handle', 'C++ or Java'],
            weeks: [
              ['Greedy & sorting', 'When local choices are safe.'],
              ['Number theory', 'Modular arithmetic, sieves, GCD.'],
              ['Binary search on answers', 'Turning optimisation into checks.'],
              ['Live contest', 'Compete, then upsolve together.'],
            ],
          },
        ],
      },
      {
        id: 'btech-ai',
        name: 'AI, ML & Data Science',
        blurb: 'Models trained on Indian datasets, evaluated honestly and shipped as demos.',
        outcomes: ['End-to-end ML project', 'RAG prototype', 'Evaluation report'],
        mentor: {
          name: 'Ananya Deshmukh',
          role: 'Applied AI Lead',
          city: 'Hyderabad',
          background: 'Ships retrieval systems for a fintech support team handling queries in six Indian languages. Previously a research intern at IISc.',
          record: { cohortsLed: 6, alumni: 141, completionRate: 91, rating: 4.9, since: 2023 },
        },
        courses: [
          {
            id: 'KEN-309',
            title: 'Applied Machine Learning & RAG Pipelines with Python',
            degrees: ['B.Tech', 'BCA', 'MCA'],
            hours: 5.5,
            seats: [2, 25],
            start: 'Jan 19, 2027',
            summary: 'Train classical models, then build a retrieval-augmented assistant over your own college notes.',
            prerequisites: ['Python basics and pandas', 'Class 12 statistics', 'A free Google Colab account'],
            weeks: [
              ['Supervised learning', 'Regression, classification, honest splits.'],
              ['Embeddings & vector search', 'Chunking and retrieval quality.'],
              ['RAG pipeline', 'Prompting, citations and refusals.'],
              ['Evaluation & demo', 'Test sets and a recorded walkthrough.'],
            ],
          },
          {
            id: 'KEN-310',
            title: 'Data Science with Python on Indian Public Data',
            degrees: ['B.Tech', 'BA Economics', 'BCA'],
            hours: 4.5,
            seats: [11, 30],
            start: 'Feb 02, 2027',
            summary: 'Clean and analyse census, rainfall and crop data, then publish a reproducible notebook.',
            prerequisites: ['Python basics', 'High-school statistics', 'Jupyter or Colab'],
            weeks: [
              ['Pandas wrangling', 'Messy columns, missing values, merges.'],
              ['Exploratory analysis', 'Questions before charts.'],
              ['Statistical tests', 'What a p-value does and does not say.'],
              ['Publish', 'A notebook someone else can rerun.'],
            ],
          },
        ],
      },
      {
        id: 'btech-core',
        name: 'Core Systems & Embedded',
        blurb: 'Microcontrollers, operating systems and the electronics behind them.',
        outcomes: ['Working hardware prototype', 'Firmware in C', 'OS concepts for GATE'],
        mentor: {
          name: 'Vikram Sethi',
          role: 'Embedded Firmware Lead',
          city: 'Noida',
          background: 'Writes firmware for smart energy meters deployed by state electricity boards. Holds two patents in low-power sensing.',
          record: { cohortsLed: 5, alumni: 104, completionRate: 89, rating: 4.7, since: 2023 },
        },
        courses: [
          {
            id: 'KEN-221',
            title: 'Embedded C on ESP32 & Arduino',
            degrees: ['B.Tech'],
            hours: 5,
            seats: [7, 20],
            start: 'Jan 19, 2027',
            summary: 'Read sensors, drive actuators and send data to the cloud from a ₹400 microcontroller.',
            prerequisites: ['C programming basics', 'Basic electronics', 'ESP32 kit (list shared on enrolment)'],
            weeks: [
              ['GPIO & timers', 'Blink, debounce and PWM.'],
              ['Sensors & protocols', 'I2C, SPI and UART.'],
              ['Connectivity', 'Wi-Fi and MQTT.'],
              ['Prototype', 'A working IoT device with a demo video.'],
            ],
          },
          {
            id: 'KEN-222',
            title: 'Operating Systems Internals in Practice',
            degrees: ['B.Tech', 'MCA'],
            hours: 4,
            seats: [0, 25],
            start: 'Feb 02, 2027',
            summary: 'Processes, memory and file systems, learned by modifying a small teaching kernel.',
            prerequisites: ['C programming', 'Linux command line', 'Computer organisation basics'],
            weeks: [
              ['Processes', 'Scheduling and context switches.'],
              ['Memory', 'Paging and virtual memory.'],
              ['Concurrency', 'Locks, deadlocks and race conditions.'],
              ['File systems', 'Inodes, journaling and a final patch.'],
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'MCA',
    fullName: 'Master of Computer Applications',
    blurb: 'Backend depth, applied ML and architecture for experienced developers.',
    sectors: [
      {
        id: 'mca-backend',
        name: 'Distributed Backend Systems',
        blurb: 'Services that stay correct under load, failures and retries.',
        outcomes: ['Microservice project', 'Load-test report', 'System design practice'],
        mentor: {
          name: 'Elena Fernandes',
          role: 'Staff Engineer',
          city: 'Bengaluru',
          background: 'Led the order service rewrite for a food-delivery platform during IPL-final peaks. Interviews senior backend candidates weekly.',
          record: { cohortsLed: 9, alumni: 196, completionRate: 91, rating: 4.8, since: 2022 },
        },
        courses: [
          {
            id: 'KEN-408',
            title: 'Microservices with Spring Boot & Kafka',
            degrees: ['MCA', 'B.Tech'],
            hours: 6,
            seats: [4, 24],
            start: 'Jan 12, 2027',
            summary: 'Split a monolith into services that communicate through events without losing orders.',
            prerequisites: ['Java and OOP', 'REST API experience', 'Docker installed'],
            weeks: [
              ['Service boundaries', 'Where to split and why.'],
              ['Kafka events', 'Producers, consumers and ordering.'],
              ['Resilience', 'Retries, idempotency and timeouts.'],
              ['Load testing', 'Find the bottleneck, fix it, measure again.'],
            ],
          },
          {
            id: 'KEN-409',
            title: 'System Design for Backend Interviews',
            degrees: ['MCA', 'B.Tech'],
            hours: 3.5,
            seats: [13, 30],
            start: 'Jan 26, 2027',
            summary: 'Design UPI-scale payments, a URL shortener and a chat app, with feedback on your trade-offs.',
            prerequisites: ['One year of coding experience', 'Database basics', 'Familiarity with HTTP'],
            weeks: [
              ['Building blocks', 'Caches, queues, load balancers.'],
              ['Data at scale', 'Sharding, replication, consistency.'],
              ['Case studies', 'Payments and messaging systems.'],
              ['Mock interviews', 'Two recorded rounds with written feedback.'],
            ],
          },
        ],
      },
      {
        id: 'mca-ml',
        name: 'Applied Machine Learning',
        blurb: 'Production ML: features, deployment, monitoring and cost.',
        outcomes: ['Deployed model API', 'Monitoring dashboard', 'MLOps vocabulary'],
        mentor: {
          name: 'Farhan Qureshi',
          role: 'ML Engineer',
          city: 'Hyderabad',
          background: 'Maintains fraud-detection models for a lending app with 20M users. Previously taught at a Hyderabad engineering college.',
          record: { cohortsLed: 6, alumni: 128, completionRate: 88, rating: 4.7, since: 2023 },
        },
        courses: [
          {
            id: 'KEN-421',
            title: 'MLOps: Deploying & Monitoring Models',
            degrees: ['MCA', 'B.Tech'],
            hours: 5,
            seats: [6, 25],
            start: 'Jan 19, 2027',
            summary: 'Take a trained model to a versioned API and watch it for drift once it goes live.',
            prerequisites: ['Python and scikit-learn', 'Docker basics', 'Git'],
            weeks: [
              ['Packaging models', 'Versioning data and artefacts.'],
              ['Serving', 'FastAPI endpoints and batching.'],
              ['Monitoring', 'Drift, latency and alerts.'],
              ['Retraining', 'Pipelines that run on a schedule.'],
            ],
          },
          {
            id: 'KEN-422',
            title: 'NLP for Indian Languages',
            degrees: ['MCA', 'B.Tech', 'BA Linguistics'],
            hours: 4.5,
            seats: [2, 20],
            start: 'Feb 02, 2027',
            summary: 'Tokenise, classify and translate Hindi, Tamil and Marathi text with open multilingual models.',
            prerequisites: ['Python', 'Basic ML concepts', 'GPU access via Colab'],
            weeks: [
              ['Text in Indic scripts', 'Unicode, normalisation, transliteration.'],
              ['Classification', 'Fine-tuning a multilingual encoder.'],
              ['Translation', 'Evaluating with real speakers.'],
              ['Project', 'A small tool for a local use case.'],
            ],
          },
        ],
      },
      {
        id: 'mca-cloud',
        name: 'Enterprise Cloud Architecture',
        blurb: 'Designing secure, cost-aware cloud systems for large organisations.',
        outcomes: ['Reference architecture', 'Terraform modules', 'Cost review'],
        mentor: {
          name: 'Lakshmi Narayanan',
          role: 'Principal Cloud Architect',
          city: 'Chennai',
          background: 'Moved a public-sector bank\u2019s core reporting to the cloud. Holds AWS and Azure architect certifications.',
          record: { cohortsLed: 7, alumni: 151, completionRate: 92, rating: 4.8, since: 2022 },
        },
        courses: [
          {
            id: 'KEN-431',
            title: 'Infrastructure as Code with Terraform',
            degrees: ['MCA', 'B.Tech', 'BCA'],
            hours: 4,
            seats: [10, 25],
            start: 'Jan 12, 2027',
            summary: 'Describe networks, compute and databases in code so environments can be rebuilt in minutes.',
            prerequisites: ['Linux basics', 'One cloud provider account', 'Git'],
            weeks: [
              ['Terraform basics', 'Providers, state and plans.'],
              ['Modules', 'Reusable, reviewed building blocks.'],
              ['Environments', 'Dev, staging, production.'],
              ['Policy & cost', 'Guardrails and budget alerts.'],
            ],
          },
          {
            id: 'KEN-432',
            title: 'Cloud Security & Compliance for Indian Enterprises',
            degrees: ['MCA', 'B.Tech'],
            hours: 3.5,
            seats: [1, 20],
            start: 'Feb 02, 2027',
            summary: 'Apply IAM, encryption and logging to meet RBI and DPDP Act expectations.',
            prerequisites: ['Cloud fundamentals', 'Networking basics', 'Interest in security'],
            weeks: [
              ['Identity', 'Least privilege and role design.'],
              ['Data protection', 'Encryption and key management.'],
              ['Logging & audit', 'Evidence auditors ask for.'],
              ['Regulation', 'RBI guidelines and the DPDP Act in practice.'],
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'BBA',
    fullName: 'Bachelor of Business Administration',
    blurb: 'Product, marketing and operations skills for startup and management-trainee roles.',
    sectors: [
      {
        id: 'bba-product',
        name: 'Product & Growth Strategy',
        blurb: 'Decide what to build, measure whether it worked and explain why.',
        outcomes: ['Product teardown', 'Growth experiment plan', 'PM case practice'],
        mentor: {
          name: 'Ishita Malhotra',
          role: 'Product Manager',
          city: 'Bengaluru',
          background: 'Leads growth for a vernacular content app with users in tier-2 and tier-3 cities. Former management consultant.',
          record: { cohortsLed: 8, alumni: 203, completionRate: 90, rating: 4.8, since: 2022 },
        },
        courses: [
          {
            id: 'KEN-511',
            title: 'Product Management Foundations',
            degrees: ['BBA', 'B.Com', 'BCA'],
            hours: 4,
            seats: [8, 30],
            start: 'Jan 19, 2027',
            summary: 'Write a problem statement, prioritise a roadmap and present a feature pitch to a mock leadership panel.',
            prerequisites: ['Curiosity about apps you use', 'Spreadsheet basics', 'No coding required'],
            weeks: [
              ['User problems', 'Interviews and problem statements.'],
              ['Prioritisation', 'RICE, trade-offs and saying no.'],
              ['Specs', 'Writing a PRD engineers can build from.'],
              ['Pitch', 'Present and defend your roadmap.'],
            ],
          },
          {
            id: 'KEN-512',
            title: 'Growth Metrics & Experimentation',
            degrees: ['BBA', 'B.Com'],
            hours: 3.5,
            seats: [2, 25],
            start: 'Feb 02, 2027',
            summary: 'Define activation and retention for a consumer app and design A/B tests that can actually reach a conclusion.',
            prerequisites: ['Basic statistics', 'Excel or Google Sheets', 'Product Foundations or equivalent'],
            weeks: [
              ['North-star metrics', 'Choosing what to measure.'],
              ['Funnels & cohorts', 'Finding where users drop.'],
              ['Experiments', 'Hypotheses, sample size, results.'],
              ['Readout', 'A growth memo with a recommendation.'],
            ],
          },
        ],
      },
      {
        id: 'bba-marketing',
        name: 'Brand & Performance Marketing',
        blurb: 'Campaigns that build a brand and paid channels that can be measured.',
        outcomes: ['Live campaign brief', 'Ads account practice', 'Brand audit'],
        mentor: {
          name: 'Kavya Reddy',
          role: 'Head of Performance Marketing',
          city: 'Mumbai',
          background: 'Manages festive-season ad budgets for a D2C apparel brand. Previously at a Mumbai creative agency.',
          record: { cohortsLed: 7, alumni: 176, completionRate: 87, rating: 4.6, since: 2023 },
        },
        courses: [
          {
            id: 'KEN-521',
            title: 'Performance Marketing: Meta & Google Ads',
            degrees: ['BBA', 'B.Com', 'BA'],
            hours: 4,
            seats: [5, 30],
            start: 'Jan 12, 2027',
            summary: 'Plan, launch and optimise campaigns with a small real budget, then report return on ad spend.',
            prerequisites: ['Basic marketing concepts', 'Spreadsheet basics', 'Meta Business account'],
            weeks: [
              ['Audiences', 'Targeting and creative testing.'],
              ['Search ads', 'Keywords, bids and quality score.'],
              ['Measurement', 'Pixels, UTMs and attribution.'],
              ['Optimise', 'Cut, scale and report.'],
            ],
          },
          {
            id: 'KEN-522',
            title: 'Brand Strategy for Indian Consumer Markets',
            degrees: ['BBA', 'BA'],
            hours: 3,
            seats: [0, 20],
            start: 'Jan 26, 2027',
            summary: 'Position a regional brand for national growth without losing what made it local.',
            prerequisites: ['Interest in consumer brands', 'Presentation skills', 'No tools required'],
            weeks: [
              ['Positioning', 'Who it is for and why it wins.'],
              ['Consumer research', 'Tier-2 and rural insight.'],
              ['Brand identity', 'Voice, visuals and consistency.'],
              ['Campaign', 'An integrated launch plan.'],
            ],
          },
        ],
      },
      {
        id: 'bba-ops',
        name: 'Operations & Startup Finance',
        blurb: 'Unit economics, supply chains and the numbers founders get asked about.',
        outcomes: ['Unit-economics model', 'Ops process map', 'Investor deck'],
        mentor: {
          name: 'Aditya Joshi',
          role: 'Founder & COO',
          city: 'Ahmedabad',
          background: 'Co-founded a cold-chain logistics startup serving dairy co-operatives in Gujarat. Raised two rounds of funding.',
          record: { cohortsLed: 5, alumni: 117, completionRate: 93, rating: 4.9, since: 2023 },
        },
        courses: [
          {
            id: 'KEN-531',
            title: 'Unit Economics & Startup Financial Planning',
            degrees: ['BBA', 'B.Com'],
            hours: 3.5,
            seats: [9, 25],
            start: 'Jan 19, 2027',
            summary: 'Model CAC, LTV and burn for an early-stage startup and build the plan investors ask for.',
            prerequisites: ['Accounting basics', 'Excel formulas', 'Interest in startups'],
            weeks: [
              ['Unit economics', 'CAC, contribution margin, LTV.'],
              ['Revenue models', 'Subscriptions, marketplaces, D2C.'],
              ['Planning', 'Burn, runway and hiring plans.'],
              ['Pitch', 'Present your numbers to a mock investor.'],
            ],
          },
          {
            id: 'KEN-532',
            title: 'Supply Chain & Operations Management',
            degrees: ['BBA', 'B.Com', 'B.Tech'],
            hours: 4,
            seats: [3, 30],
            start: 'Feb 02, 2027',
            summary: 'Map, measure and improve the operations of a kirana-to-warehouse supply chain.',
            prerequisites: ['Business studies basics', 'Spreadsheet skills', 'No prior ops experience'],
            weeks: [
              ['Process mapping', 'Where time and money go.'],
              ['Inventory', 'Reorder points and safety stock.'],
              ['Logistics', 'Routing and last-mile costs.'],
              ['Improvement', 'A recommendation backed by data.'],
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'B.Com',
    fullName: 'Bachelor of Commerce',
    blurb: 'Accounting practice, valuation and markets for finance and CA-track careers.',
    sectors: [
      {
        id: 'bcom-modeling',
        name: 'Financial Modeling & Valuation',
        blurb: 'Three-statement models and valuations built from real annual reports.',
        outcomes: ['Excel model', 'Valuation memo', 'Analyst interview prep'],
        mentor: {
          name: 'Siddharth Menon',
          role: 'CA & AVP Valuation',
          city: 'Mumbai',
          background: 'Chartered Accountant with nine years in transaction advisory. Has built valuation models for mid-cap listings on NSE and BSE.',
          record: { cohortsLed: 9, alumni: 254, completionRate: 93, rating: 4.7, since: 2022 },
        },
        courses: [
          {
            id: 'KEN-118',
            title: 'Financial Modeling, Tally Prime & Equity Valuation',
            degrees: ['B.Com', 'BBA', 'BA Economics'],
            hours: 4,
            seats: [8, 30],
            start: 'Feb 02, 2027',
            summary: 'Build a three-statement model in Excel and value a listed Indian company from its annual report.',
            prerequisites: ['First-year accounting', 'Excel basics', 'Tally Prime educational licence'],
            weeks: [
              ['Bookkeeping in Tally Prime', 'Ledgers, vouchers and GST entries.'],
              ['Three-statement model', 'Linking P&L, balance sheet, cash flow.'],
              ['Valuation methods', 'DCF, comparables and assumptions.'],
              ['Research note', 'Write and defend a buy, hold or sell call.'],
            ],
          },
          {
            id: 'KEN-119',
            title: 'Advanced Excel for Finance Roles',
            degrees: ['B.Com', 'BBA'],
            hours: 3,
            seats: [16, 30],
            start: 'Jan 12, 2027',
            summary: 'Lookups, pivot tables and scenario analysis at the speed finance teams expect in their first week.',
            prerequisites: ['Excel basics', 'Windows or Mac with Excel', 'No finance background needed'],
            weeks: [
              ['Formulas', 'XLOOKUP, INDEX-MATCH, dynamic arrays.'],
              ['Pivot tables', 'Summaries managers ask for.'],
              ['Scenarios', 'Sensitivity tables and goal seek.'],
              ['Speed test', 'A timed case like a real assessment.'],
            ],
          },
        ],
      },
      {
        id: 'bcom-gst',
        name: 'GST, Tally & Audit Practice',
        blurb: 'Hands-on compliance work that CA firms and accounts teams hire for.',
        outcomes: ['GST return filing practice', 'Audit working papers', 'Articleship readiness'],
        mentor: {
          name: 'Pooja Agarwal',
          role: 'Chartered Accountant, Audit Partner',
          city: 'Kolkata',
          background: 'Runs statutory and GST audits for manufacturing clients in eastern India. Trains articled assistants every year.',
          record: { cohortsLed: 10, alumni: 289, completionRate: 94, rating: 4.8, since: 2021 },
        },
        courses: [
          {
            id: 'KEN-141',
            title: 'GST Returns & Compliance in Practice',
            degrees: ['B.Com', 'BBA'],
            hours: 3.5,
            seats: [6, 30],
            start: 'Jan 19, 2027',
            summary: 'Prepare GSTR-1 and GSTR-3B for sample businesses, reconcile input tax credit and handle notices.',
            prerequisites: ['Basic indirect tax knowledge', 'Tally or Excel', 'GST portal test login (guided)'],
            weeks: [
              ['GST structure', 'Supplies, rates and place of supply.'],
              ['Returns', 'GSTR-1, GSTR-3B and timelines.'],
              ['ITC reconciliation', 'Matching against GSTR-2B.'],
              ['Notices', 'Replying to common department queries.'],
            ],
          },
          {
            id: 'KEN-142',
            title: 'Statutory Audit Fundamentals',
            degrees: ['B.Com'],
            hours: 4,
            seats: [0, 20],
            start: 'Feb 02, 2027',
            summary: 'Plan an audit, test controls and draft working papers the way an articleship team does.',
            prerequisites: ['Financial accounting', 'Companies Act basics', 'Interest in the CA track'],
            weeks: [
              ['Audit planning', 'Materiality and risk.'],
              ['Internal controls', 'Walkthroughs and testing.'],
              ['Substantive testing', 'Vouching and verification.'],
              ['Reporting', 'Drafting observations and the report.'],
            ],
          },
        ],
      },
      {
        id: 'bcom-equity',
        name: 'Equity & Investment Analysis',
        blurb: 'Read markets, analyse stocks and build portfolios with discipline.',
        outcomes: ['Stock pitch', 'Portfolio tracker', 'NISM exam familiarity'],
        mentor: {
          name: 'Rahul Ghosh',
          role: 'Equity Research Analyst',
          city: 'Mumbai',
          background: 'Covers Indian banking and NBFC stocks for an institutional broker. CFA charterholder.',
          record: { cohortsLed: 6, alumni: 158, completionRate: 89, rating: 4.7, since: 2023 },
        },
        courses: [
          {
            id: 'KEN-151',
            title: 'Equity Research on Indian Listed Companies',
            degrees: ['B.Com', 'BBA', 'BA Economics'],
            hours: 4,
            seats: [2, 25],
            start: 'Jan 26, 2027',
            summary: 'Analyse a sector, compare peers and present a stock pitch with a clear target price.',
            prerequisites: ['Financial statements basics', 'Excel', 'Interest in markets'],
            weeks: [
              ['Industry analysis', 'Porter, cycles and regulation.'],
              ['Company analysis', 'Ratios and management quality.'],
              ['Valuation', 'Multiples and target prices.'],
              ['Stock pitch', 'Present to a panel of analysts.'],
            ],
          },
          {
            id: 'KEN-152',
            title: 'Personal Finance & Portfolio Construction',
            degrees: ['B.Com', 'BA', 'All Streams'],
            hours: 2.5,
            seats: [18, 30],
            start: 'Jan 12, 2027',
            summary: 'Understand mutual funds, SIPs, tax-saving instruments and risk before investing your first salary.',
            prerequisites: ['No prior knowledge', 'A spreadsheet tool', 'Curiosity about money'],
            weeks: [
              ['Basics', 'Inflation, compounding, risk.'],
              ['Instruments', 'Equity, debt, gold and mutual funds.'],
              ['Tax', 'ELSS, PPF and the new regime.'],
              ['Your plan', 'A simple, written portfolio policy.'],
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'BA',
    fullName: 'Bachelor of Arts',
    blurb: 'Research, writing and data skills for policy, media and content roles.',
    sectors: [
      {
        id: 'ba-policy',
        name: 'Public Policy & Research',
        blurb: 'Read government documents critically and write briefs decision-makers use.',
        outcomes: ['Policy brief', 'Field research plan', 'Fellowship application review'],
        mentor: {
          name: 'Meera Krishnan',
          role: 'Policy Fellow',
          city: 'New Delhi',
          background: 'Researches state welfare schemes and writes for a national data desk. Advises two state governments on scheme evaluation.',
          record: { cohortsLed: 5, alumni: 98, completionRate: 95, rating: 4.9, since: 2023 },
        },
        courses: [
          {
            id: 'KEN-402',
            title: 'Public Policy Research, Data Journalism & UX Writing',
            degrees: ['BA', 'B.Com', 'All Streams'],
            hours: 3.5,
            seats: [0, 20],
            start: 'Jan 26, 2027',
            summary: 'Read a policy brief critically, turn public data into a reported story and rewrite a government form.',
            prerequisites: ['Comfortable writing in English', 'Spreadsheet basics', 'Interest in public affairs'],
            weeks: [
              ['Policy research', 'Budgets, gazette notifications and briefs.'],
              ['Public data', 'data.gov.in, NSSO and messy tables.'],
              ['Data journalism', 'Charts, sourcing and the story.'],
              ['UX writing', 'Plain-language rewrites tested with users.'],
            ],
          },
          {
            id: 'KEN-403',
            title: 'Writing Policy Briefs for Government & NGOs',
            degrees: ['BA', 'BA Economics'],
            hours: 3,
            seats: [7, 25],
            start: 'Feb 02, 2027',
            summary: 'Turn research into a four-page brief with a clear recommendation and evidence a minister\u2019s office can use.',
            prerequisites: ['Strong English writing', 'Interest in governance', 'No tools required'],
            weeks: [
              ['Framing', 'The problem, the audience, the ask.'],
              ['Evidence', 'Using data and case studies well.'],
              ['Options', 'Costs, trade-offs and feasibility.'],
              ['Final brief', 'Edited and reviewed by a practitioner.'],
            ],
          },
        ],
      },
      {
        id: 'ba-editorial',
        name: 'Editorial & UX Content',
        blurb: 'Writing for newsrooms, brands and product interfaces.',
        outcomes: ['Published clips', 'UX writing portfolio', 'Editing tests'],
        mentor: {
          name: 'Nandini Rao',
          role: 'Content Design Lead',
          city: 'Bengaluru',
          background: 'Writes interface copy for a banking app in English, Hindi and Kannada. Former features editor at a national daily.',
          record: { cohortsLed: 7, alumni: 183, completionRate: 91, rating: 4.8, since: 2022 },
        },
        courses: [
          {
            id: 'KEN-611',
            title: 'UX Writing & Content Design',
            degrees: ['BA', 'BBA', 'All Streams'],
            hours: 3.5,
            seats: [2, 25],
            start: 'Jan 19, 2027',
            summary: 'Write buttons, errors and onboarding flows that people understand on the first read, in more than one language.',
            prerequisites: ['Clear writing in English', 'Figma free account', 'No design experience needed'],
            weeks: [
              ['Principles', 'Clarity, tone and accessibility.'],
              ['Microcopy', 'Buttons, errors and empty states.'],
              ['Flows', 'Onboarding and forms.'],
              ['Portfolio', 'Three case studies with before and after.'],
            ],
          },
          {
            id: 'KEN-612',
            title: 'Feature Writing & Editing for Digital Media',
            degrees: ['BA', 'All Streams'],
            hours: 3,
            seats: [10, 25],
            start: 'Feb 02, 2027',
            summary: 'Pitch, report and edit a long-form feature, with a real editor marking up every draft.',
            prerequisites: ['Strong reading habit', 'English writing', 'A topic you care about'],
            weeks: [
              ['Pitching', 'Finding a story editors want.'],
              ['Reporting', 'Interviews and fact-checking.'],
              ['Structure', 'Ledes, nut grafs and endings.'],
              ['Editing', 'Revising to publication standard.'],
            ],
          },
        ],
      },
      {
        id: 'ba-behavioral',
        name: 'Behavioral & Economic Data',
        blurb: 'Surveys, experiments and economic data for research and consulting roles.',
        outcomes: ['Survey design', 'Analysis in R or Python', 'Research presentation'],
        mentor: {
          name: 'Tanvi Shah',
          role: 'Research Economist',
          city: 'New Delhi',
          background: 'Designs field experiments on financial inclusion in rural Rajasthan and Bihar for a development research lab.',
          record: { cohortsLed: 4, alumni: 86, completionRate: 94, rating: 4.9, since: 2024 },
        },
        courses: [
          {
            id: 'KEN-621',
            title: 'Survey Design & Field Research Methods',
            degrees: ['BA', 'BA Economics', 'All Streams'],
            hours: 3.5,
            seats: [8, 25],
            start: 'Jan 12, 2027',
            summary: 'Design a survey, sample respondents fairly and collect clean data with KoboToolbox.',
            prerequisites: ['Basic statistics', 'Interest in social research', 'Android phone or laptop'],
            weeks: [
              ['Research questions', 'From curiosity to a testable question.'],
              ['Questionnaire design', 'Wording, bias and translation.'],
              ['Sampling', 'Who to ask and how many.'],
              ['Fieldwork', 'Collect, clean and report.'],
            ],
          },
          {
            id: 'KEN-622',
            title: 'Behavioral Economics with R',
            degrees: ['BA Economics', 'BA', 'B.Com'],
            hours: 4,
            seats: [1, 20],
            start: 'Feb 02, 2027',
            summary: 'Analyse experimental data on nudges and decision-making, and present findings to non-specialists.',
            prerequisites: ['Intermediate statistics', 'RStudio installed', 'Microeconomics basics'],
            weeks: [
              ['Biases & heuristics', 'What the evidence shows.'],
              ['Experiments', 'Randomisation and treatment effects.'],
              ['Analysis in R', 'Regressions and visualisation.'],
              ['Presentation', 'Findings for a policy audience.'],
            ],
          },
        ],
      },
    ],
  },
];

/* ---------- Data model ---------- */
const DEG=SEED.map(d=>({...d,sectors:d.sectors.map(s=>({...s,courses:s.courses.map(c=>({
  id:c.id,title:c.title,degrees:c.degrees,hours:c.hours,left:c.seats[0],total:c.seats[1],start:c.start,summary:c.summary,
  prereq:c.prerequisites,weeks:c.weeks.map(([t,d])=>({t,d})),category:s.name,sec:s.id,deg:d.id,m:s.mentor}))}))}));
const COURSES=DEG.flatMap(d=>d.sectors.flatMap(s=>s.courses));
const KEY='kenneth:v4',MAXH=30;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ic=n=>`<svg class="ic" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const fmt=t=>new Intl.DateTimeFormat('en-IN',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'}).format(t);
const smooth=()=>matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth';
const keepFocus=fn=>{const id=document.activeElement&&document.activeElement.id;fn();if(id){const e=document.getElementById(id);if(e)e.focus({preventScroll:true})}};

/* ---------- State + localStorage ---------- */
function seedState(){
  const n=Date.now(),P={name:'Ananya Sharma',email:'ananya.sharma@jaipurcollege.edu.in',sid:'21BCOM0457',phone:'9829012345'};
  return{budget:14,seq:422,profile:P,records:[
    {ref:'ENR-27-00412',courseId:'KEN-111',...P,at:n-9*864e5,updated:n-8.9*864e5,status:'confirmed',stage:3,mods:[true,true,false,false]},
    {ref:'ENR-27-00415',courseId:'KEN-121',...P,at:n-2*60e3,updated:n-60e3,status:'processing',stage:1,mods:[false,false,false,false]},
    {ref:'ENR-27-00418',courseId:'KEN-131',...P,sid:'21BCOM0475',at:n-26*36e5,updated:n-25*36e5,status:'action',stage:1,mods:[false,false,false,false],
      note:'Student ID 21BCOM0475 could not be matched to your college directory. Re-enter it to continue.'},
    {ref:'ENR-27-00421',courseId:'KEN-122',...P,at:n-5*864e5,updated:n-5*864e5,status:'waitlist',stage:0,pos:3,mods:[false,false,false,false]}]};
}
function load(){try{const r=JSON.parse(localStorage.getItem(KEY));if(r&&Array.isArray(r.records)&&typeof r.budget==='number')return r}catch(e){}return seedState()}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
let S=load();save();

/* ---------- Helpers ---------- */
const byId=id=>COURSES.find(c=>c.id===id),get=ref=>S.records.find(r=>r.ref===ref),recOf=id=>S.records.find(r=>r.courseId===id);
const left=c=>c.left-S.records.filter(r=>r.courseId===c.id&&r.status!=='waitlist').length;
const status=c=>{const l=left(c);return l<=0?['Waitlist Full','full']:l/c.total<=.1?['Filling Fast','fast']:['Open','']};
const active=()=>S.records.filter(r=>r.status!=='waitlist');
const committed=()=>active().reduce((s,r)=>s+byId(r.courseId).hours,0);
const sm=(el)=>el&&el.scrollIntoView({behavior:smooth(),block:'start'});
let locks=0;
const lock=()=>{if(!locks++){document.documentElement.classList.add('locked');document.body.style.overflow='hidden'}};
const unlock=()=>{if(locks>0&&!--locks){document.documentElement.classList.remove('locked');document.body.style.overflow=''}};
const show=d=>{if(!d.open){lock();d.showModal()}};

/* ---------- Toasts + clipboard ---------- */
function toast(msg,type='ok',ms=3800,act){
  const box=$('#toasts'),el=document.createElement('div');
  el.className='toast'+(type==='ok'?'':' '+type);
  el.innerHTML=`${ic(type==='ok'?'check':'alert')}<p>${esc(msg)}</p>${act?`<button type="button" class="tact">${esc(act.label)}</button>`:''}<button type="button" aria-label="Dismiss notification">${ic('x')}</button>`;
  const kill=()=>{el.classList.add('out');setTimeout(()=>el.remove(),250)};
  $('[aria-label^=Dismiss]',el).onclick=kill;const ab=$('.tact',el);if(ab)ab.onclick=()=>{act.fn();kill()};box.append(el);
  while(box.children.length>4)box.firstChild.remove();
  setTimeout(kill,ms);
}
async function copy(text){
  try{await navigator.clipboard.writeText(text);return true}catch(e){}
  try{const t=document.createElement('textarea');t.value=text;t.setAttribute('readonly','');t.style.cssText='position:fixed;opacity:0';document.body.append(t);t.select();const ok=document.execCommand('copy');t.remove();return ok}catch(e){return false}
}

/* ---------- Theme, scroll bar, beam ---------- */
function setTheme(t,persist){
  document.documentElement.dataset.theme=t;
  $('#theme').innerHTML=ic(t==='dark'?'sun':'moon');
  $('#theme').setAttribute('aria-pressed',String(t==='light'));
  const m=$('meta[name=theme-color]');if(m)m.content=t==='dark'?'#0d1110':'#f7f5f0';
  if(persist)try{localStorage.setItem('kenneth:theme',t)}catch(e){}
}
setTheme(document.documentElement.dataset.theme==='light'?'light':'dark');
$('#theme').onclick=()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark',true);

const bar=$('#bar');let tick=0;
const prog=()=>{tick=0;const h=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${h>0?Math.min(1,scrollY/h):0})`};
addEventListener('scroll',()=>{tick||(tick=requestAnimationFrame(prog))},{passive:true});addEventListener('resize',prog);prog();

$$('[data-beam]').forEach(el=>{let f=0;
  el.addEventListener('pointermove',e=>{if(f)return;f=requestAnimationFrame(()=>{f=0;const r=el.getBoundingClientRect();
    el.style.setProperty('--mx',e.clientX-r.left+'px');el.style.setProperty('--my',e.clientY-r.top+'px')})},{passive:true})});

/* ---------- Mobile drawer ---------- */
const dw=$('#drawer-wrap'),dr=$('#drawer');
function menu(open){
  if(open===dw.classList.contains('open'))return;
  dw.classList.toggle('open',open);dw.setAttribute('aria-hidden',String(!open));dr.inert=!open;
  $('#menu-open').setAttribute('aria-expanded',String(open));
  if(open){lock();$('#menu-close').focus()}else{unlock();$('#menu-open').focus({preventScroll:true})}
}
$('#menu-open').onclick=()=>menu(true);$('#menu-close').onclick=()=>menu(false);
dr.addEventListener('keydown',e=>{if(e.key!=='Tab')return;const f=$$('button,a[href]',dr),a=f[0],z=f[f.length-1];
  if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}});
addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
matchMedia('(min-width:768px)').addEventListener('change',e=>{if(e.matches)menu(false)});

/* ---------- Study bandwidth planner ---------- */
const pin=$('#pl-in'),perr=$('#pl-err');
function validateHours(raw){
  raw=raw.trim();
  if(!raw)return'Enter your weekly hours.';
  if(!/^\d+(\.\d+)?$/.test(raw))return'Use a number, for example 10.';
  const n=Number(raw);
  if(n<1)return'Set at least 1 hour per week.';
  if(n>MAXH)return`Keep it at ${MAXH} hours or fewer.`;
  if(Math.round(n*2)!==n*2)return'Use half-hour steps, e.g. 7.5.';
  return'';
}
function showHoursErr(e){pin.setAttribute('aria-invalid',String(!!e));perr.className='msg'+(e?' bad':'');perr.textContent=e||`Between 1 and ${MAXH} hours, in half-hour steps.`;if(e)perr.setAttribute('role','alert');else perr.removeAttribute('role')}
function renderPlanner(){
  const u=committed(),b=S.budget,over=u>b;
  $('#pl-state').textContent=over?'Over capacity':'Within capacity';$('#pl-state').classList.toggle('over',over);
  $('#pl-nums').innerHTML=`${u.toFixed(1)} <span class="muted">/ ${b.toFixed(1)} hrs</span>`;
  const m=$('#pl-meter');m.setAttribute('aria-valuemax',b);m.setAttribute('aria-valuenow',u);
  $('#pl-fill').style.width=Math.min(100,u/b*100)+'%';
  $('#pl-note').textContent=over?`${(u-b).toFixed(1)} hrs over budget. Consider dropping a track or raising your budget.`:`${(b-u).toFixed(1)} hrs free this week.`;
  $('#pl-list').innerHTML=active().length?active().map(r=>{const c=byId(r.courseId);return`<li><span><span class="muted num">${c.id}</span> &nbsp;${esc(c.title)}</span><span class="muted num">${c.hours.toFixed(1)} h</span></li>`}).join(''):'<li class="muted">No tracks yet. Your load appears here.</li>';
}
pin.addEventListener('input',()=>{const e=validateHours(pin.value);showHoursErr(e);if(!e){S.budget=Number(pin.value);save();renderPlanner()}});
pin.addEventListener('blur',()=>{if(validateHours(pin.value)){pin.value=S.budget;showHoursErr('')}});
pin.addEventListener('keydown',e=>{if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();stepHours(e.key==='ArrowUp'?.5:-.5)}});
function stepHours(d){S.budget=Math.min(MAXH,Math.max(1,S.budget+d));pin.value=S.budget;showHoursErr('');save();renderPlanner()}

/* ---------- Before / After ---------- */
const ba=$('#ba'),rng=$('#ba-range');let anim=0;
function setP(v){ba.style.setProperty('--p',v+'%');rng.value=v;
  $$('[data-act=ba]').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.v==='before'&&v>=99)||(b.dataset.v==='after'&&v<=1))))}
function tween(to){cancelAnimationFrame(anim);const from=Number(rng.value);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){setP(to);return}
  const t0=performance.now(),dur=480;
  const f=t=>{const k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3);setP(from+(to-from)*e);if(k<1)anim=requestAnimationFrame(f)};anim=requestAnimationFrame(f)}
rng.addEventListener('input',()=>{cancelAnimationFrame(anim);setP(Number(rng.value))});
setP(50);

/* ---------- Degree explorer ---------- */
const X={deg:null,sec:null,q:'',st:''};
const mentorHTML=(c,full)=>{const m=c.m,ini=m.name.split(' ').map(p=>p[0]).join('').slice(0,2);
  return`<figure class="mentor" aria-label="Mentor: ${esc(m.name)}"><div class="who"><span class="avatar" aria-hidden="true">${ini}</span><figcaption><b>${esc(m.name)}</b><br><span class="muted small">${esc(m.role)} · ${esc(m.city)}</span></figcaption></div>
  <p class="${full?'':'clamp'}">${esc(m.background)}</p>
  <dl><div><dt>Cohorts led</dt><dd>${m.record.cohortsLed}</dd></div><div><dt>Batch rating</dt><dd>${m.record.rating.toFixed(1)} / 5</dd></div><div><dt>Completion</dt><dd>${m.record.completionRate}%</dd></div></dl>
  ${full?`<p class="small">On Kenneth since ${m.record.since} · ${m.record.alumni} alumni</p>`:''}</figure>`};
function courseHTML(c){
  const l=left(c),[sl,sc]=status(c),r=recOf(c.id),full=l<=0;
  const btn=r?`<button type="button" class="btn btn-primary" disabled>${r.status==='waitlist'?'On waitlist':ic('check')+' Enrolled'}</button>`
    :`<button type="button" class="btn btn-primary" data-act="enroll" data-id="${c.id}">${full?'Join Waitlist':'Enroll in Track'}</button>`;
  return`<article class="card lift course" aria-labelledby="t-${c.id}">
  <div class="row between wrap-r gap"><span class="row gap"><span class="muted small num">${c.id}</span><span class="chip">${esc(c.category)}</span></span><span class="status ${sc}">${sl}</span></div>
  <div class="field" style="gap:12px"><h3 id="t-${c.id}">${esc(c.title)}</h3><ul class="tags" aria-label="Eligible degrees">${c.degrees.map(d=>`<li>${esc(d)}</li>`).join('')}</ul><p class="muted small">${esc(c.summary)}</p></div>
  ${mentorHTML(c,false)}
  <dl class="kv"><div><dt>Commitment</dt><dd class="num">${c.hours.toFixed(1)} hrs/wk</dd></div><div><dt>Seats</dt><dd class="num">${Math.max(0,l)} of ${c.total} left</dd><div class="bar-s" aria-hidden="true"><i style="width:${(c.total-Math.max(0,l))/c.total*100}%"></i></div></div></dl>
  <div class="btns"><button type="button" class="btn btn-ghost" data-act="inspect" data-id="${c.id}">Inspect Syllabus</button>${btn}</div></article>`}
function renderEx(){
  const d=DEG.find(x=>x.id===X.deg),s=d&&d.sectors.find(x=>x.id===X.sec);
  let h=`<nav class="crumb" aria-label="Breadcrumb"><button type="button" data-act="deg-clear" ${d?'':'aria-current="page"'}>All degrees</button>`;
  if(d)h+=`${ic('chev')}<button type="button" data-act="sec-clear" ${s?'':'aria-current="page"'}>${esc(d.id)}</button>`;
  if(s)h+=`${ic('chev')}<span aria-current="page">${esc(s.name)}</span>`;
  h+=`</nav><div class="block"><p class="step"><b>Step 1</b> · Pick your degree</p><div class="degs" role="group" aria-label="Degree streams">`+DEG.map(x=>{
    const n=x.sectors.reduce((a,z)=>a+z.courses.length,0);
    return`<button type="button" class="tile" data-act="deg" data-id="${esc(x.id)}" aria-pressed="${x.id===X.deg}"><span class="big-s">${esc(x.id)}</span><small>${esc(x.fullName)}</small><span class="meta num">${x.sectors.length} sectors · ${n} tracks</span></button>`}).join('')+`</div></div>`;
  if(!d)h+=`<div class="empty"><p>Start with your degree.</p><p class="muted small">Its sectors appear here, and each sector opens the tracks mapped to it.</p></div>`;
  else{
    h+=`<div class="block"><p class="step"><b>Step 2</b> · Open a sector</p><h3 id="h-sec" tabindex="-1" class="serif h-md" style="outline:0">Sectors in ${esc(d.id)}</h3><p class="muted small">${esc(d.blurb)}</p>
    <div class="sectors mt" role="group" aria-label="Sectors in ${esc(d.id)}">`+d.sectors.map((z,i)=>{
      const hs=z.courses.map(c=>c.hours),open=z.courses.reduce((a,c)=>a+Math.max(0,left(c)),0);
      return`<button type="button" class="tile${i===0?' lead':''}" data-act="sec" data-id="${z.id}" aria-pressed="${z.id===X.sec}"><span class="big-s">${esc(z.name)}</span><span class="muted small">${esc(z.blurb)}</span>${i===0?`<ul>${z.outcomes.map(o=>`<li>${esc(o)}</li>`).join('')}</ul>`:''}
      <span class="foot"><span class="num">${z.courses.length} tracks · ${Math.min(...hs).toFixed(1)}–${Math.max(...hs).toFixed(1)} hrs/wk · ${open} seats open</span><span class="row" style="gap:4px;color:var(--fg);font-weight:500">${z.id===X.sec?'Open':'View tracks'}${ic('chev')}</span></span></button>`}).join('')+`</div></div>`}
  if(s){
    h+=`<div class="block"><p class="step"><b>Step 3</b> · Choose a track</p><div class="toolbar" style="margin-top:0"><div><h3 id="h-trk" tabindex="-1" class="serif h-md" style="outline:0">${esc(s.name)}</h3>
    <p class="muted small">Mentored by ${esc(s.courses[0].m.name)}, ${esc(s.courses[0].m.city)}.</p></div>
    <div class="search"><label for="sq" class="sr">Search tracks in this sector</label>${ic('search')}<input id="sq" class="input" type="search" placeholder="Title, ID or skill" autocomplete="off" value="${esc(X.q)}"></div></div><div id="res"></div></div>`}
  $('#ex').innerHTML=h;renderRes();
}
function renderRes(){
  const box=$('#res');if(!box)return;
  const d=DEG.find(x=>x.id===X.deg),s=d&&d.sectors.find(x=>x.id===X.sec);if(!s)return;
  const q=X.q.trim().toLowerCase();
  const list=s.courses.filter(c=>(!X.st||status(c)[0]===X.st)&&(!q||[c.title,c.id,c.m.name,c.summary,...c.degrees].some(f=>f.toLowerCase().includes(q))));
  keepFocus(()=>{
    box.innerHTML=`<div class="row between wrap-r gap" style="margin-bottom:16px"><div class="seg wide" role="group" aria-label="Filter by availability">`+
      [['','All'],['Open','Open'],['Filling Fast','Filling fast'],['Waitlist Full','Full']].map(([v,l])=>`<button type="button" id="st-${v.replace(' ','')||'all'}" data-act="st" data-v="${v}" aria-pressed="${X.st===v}">${l}</button>`).join('')+
      `</div><span class="muted small" aria-live="polite">Showing ${list.length} of ${s.courses.length} tracks</span></div>`+
      (list.length?`<div class="tracks">${list.map(courseHTML).join('')}</div>`:
      `<div class="empty"><p>Nothing in this sector matches.</p><p class="muted small">Try a different keyword or availability filter.</p><button type="button" class="link" data-act="clear">Clear search and filters</button></div>`)})
}

/* ---------- Syllabus dialog ---------- */
function openSyllabus(id){
  const c=byId(id),l=left(c),[sl,sc]=status(c),r=recOf(id);
  $('#syl-body').innerHTML=`<div class="syl"><div class="row between top gap"><div class="field" style="gap:8px"><span class="row gap wrap-r"><span class="muted small num">${c.id}</span><span class="chip">${esc(c.category)}</span><span class="status ${sc}">${sl}</span></span>
    <h2 id="syl-t" class="serif h-md">${esc(c.title)}</h2></div><button type="button" class="icon-btn" data-act="close-dlg" aria-label="Close syllabus">${ic('x')}</button></div>
    <p class="muted small">${esc(c.summary)}</p>
    <dl class="grid3"><div><dt>Starts</dt><dd class="num">${esc(c.start)}</dd></div><div><dt>Load</dt><dd class="num">${c.hours.toFixed(1)} hrs/wk</dd></div><div><dt>Seats</dt><dd class="num">${Math.max(0,l)} of ${c.total}</dd></div></dl>
    <div><h4>Your mentor</h4>${mentorHTML(c,true)}</div>
    <div><h4>Curriculum</h4><ol>${c.weeks.map((w,i)=>`<li><span>Week ${i+1}</span><span><b>${esc(w.t)}</b><small>${esc(w.d)}</small></span></li>`).join('')}</ol></div>
    <div><h4>Prerequisites</h4><ul class="pre">${c.prereq.map(p=>`<li>${ic('check')}${esc(p)}</li>`).join('')}</ul></div>
    <div class="row between wrap-r gap" style="border-top:1px solid var(--line);padding-top:20px"><p class="muted small">${r?(r.status==='waitlist'?`You are #${r.pos} on the waitlist.`:'You hold a seat in this track.'):l>0?`${l} seats remain for the ${esc(c.start)} start.`:'This track is full. Join the waitlist for seat alerts.'}</p>
    <button type="button" class="btn btn-primary" ${r?'disabled':`data-act="enroll" data-id="${c.id}"`}>${r?(r.status==='waitlist'?'On waitlist':'Enrolled'):l>0?'Enroll in Track':'Join Waitlist'}</button></div></div>`;
  show($('#syl'));
}

/* ---------- Enrollment form (enroll / waitlist / fix) ---------- */
const FORM=$('#enr-form'),F=['name','email','sid','phone'];
const RULES={
  name:v=>/^[A-Za-z][A-Za-z .'-]{1,59}$/.test(v.trim())?'':'Enter your full name using letters only.',
  email:v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())?'':'Enter a valid email, like name@college.edu.in.',
  sid:v=>/^[A-Za-z0-9][A-Za-z0-9\/-]{5,15}$/.test(v.trim())?'':'Student ID must be 6 to 16 characters: letters, numbers, / or -.',
  phone:v=>/^[6-9]\d{9}$/.test(v.replace(/[\s-]/g,''))?'':'Enter a 10-digit Indian mobile number starting with 6 to 9.'};
let E=null;
function fieldErr(k,msg){const i=$('#f-'+k),m=$('#e-'+k);if(!i||!m)return;if(i.type!=='checkbox')i.setAttribute('aria-invalid',String(!!msg));m.textContent=msg;m.className='msg'+(msg?' bad':'')}
function openForm(mode,c,rec){
  E={mode,c,rec};
  const P=rec||S.profile||{};
  $('#enr-t').textContent=mode==='fix'?'Fix your details':mode==='waitlist'?'Join the waitlist':'Enroll in track';
  $('#enr-sub').textContent=`${c.id} · ${c.title}`;
  $('#enr-go').textContent=mode==='fix'?'Resubmit for verification':mode==='waitlist'?'Join waitlist':'Submit application';
  F.forEach(k=>{$('#f-'+k).value=P[k]||'';fieldErr(k,'')});
  $('#f-ok').checked=mode==='fix';fieldErr('ok','');
  $$('[data-full]').forEach(el=>el.hidden=mode==='waitlist');
  show($('#enr'));$('#f-'+(mode==='fix'?'sid':'name')).focus();
}
F.forEach(k=>{$('#f-'+k).addEventListener('blur',e=>{if(E&&e.target.value!==''||e.target.getAttribute('aria-invalid')==='true')fieldErr(k,RULES[k](e.target.value))});
  $('#f-'+k).addEventListener('input',e=>{if(e.target.getAttribute('aria-invalid')==='true')fieldErr(k,RULES[k](e.target.value))})});
FORM.addEventListener('submit',e=>{
  e.preventDefault();if(!E)return;
  const keys=E.mode==='waitlist'?['name','email']:F;let first=null;
  keys.forEach(k=>{const m=RULES[k]($('#f-'+k).value);fieldErr(k,m);if(m&&!first)first=k});
  if(!$('#f-ok').checked){fieldErr('ok','Please confirm to continue.');first=first||'ok'}else fieldErr('ok','');
  if(first){$('#f-'+first).focus();return}
  const v={};F.forEach(k=>v[k]=$('#f-'+k).value.trim());v.phone=v.phone.replace(/[\s-]/g,'');
  const {mode,c,rec}=E;
  if(mode!=='fix'&&recOf(c.id)){toast(`You already have a record for ${c.id}.`,'err');return}
  if(mode==='enroll'&&left(c)<=0){toast(`${c.id} just filled up. Join the waitlist instead.`,'err');return}
  if(mode==='fix'){Object.assign(rec,v,{status:'processing',stage:1,note:'',updated:Date.now()});toast(`${rec.ref} resubmitted. Verifying your student ID…`,'info')}
  else{
    const r={ref:'ENR-27-'+String(S.seq++).padStart(5,'0'),courseId:c.id,...v,at:Date.now(),updated:Date.now(),mods:[false,false,false,false],
      status:mode==='waitlist'?'waitlist':'processing',stage:mode==='waitlist'?0:1,pos:mode==='waitlist'?2+S.records.filter(x=>x.status==='waitlist').length:undefined};
    if(mode==='waitlist'){r.sid=r.sid||'';r.phone=r.phone||''}
    S.records.unshift(r);
    toast(mode==='waitlist'?`You are #${r.pos} on the ${c.id} waitlist. Reference ${r.ref}.`:`Application ${r.ref} submitted. Verifying your student ID…`);
    if(mode==='enroll'&&committed()>S.budget)setTimeout(()=>toast(`This puts you ${(committed()-S.budget).toFixed(1)} hrs over your weekly budget.`,'info',5000),500);
  }
  S.profile={name:v.name,email:v.email,sid:v.sid||S.profile.sid,phone:v.phone||S.profile.phone};
  save();E=null;$('#enr').close();renderAll();
  S.records.forEach(schedule);
  sm($('#my-learning'));
});

/* ---------- Verification simulation ---------- */
const running=new Set();
function schedule(r){
  if(r.status!=='processing'||running.has(r.ref))return;running.add(r.ref);
  const tickOnce=()=>setTimeout(()=>{
    const y=get(r.ref);if(!y||y.status!=='processing'){running.delete(r.ref);return}
    if(y.stage===1&&/000$/.test(y.sid)){y.status='action';y.note=`Student ID ${y.sid} could not be matched to your college directory. Re-enter it to continue.`;y.updated=Date.now();running.delete(r.ref);toast(`${y.ref}: ID check failed. Open My Learning to fix it.`,'err',5000);save();renderAll();return}
    y.stage++;y.updated=Date.now();
    if(y.stage>=3){y.stage=3;y.status='confirmed';running.delete(r.ref);toast(`${y.ref} verified. Your seat in ${y.courseId} is confirmed.`)}
    else toast(`${y.ref}: student ID verified. Locking your seat…`,'info');
    save();renderAll();if(y.status==='processing')tickOnce()},2200);
  tickOnce();
}

/* ---------- My Learning records ---------- */
let TAB='all',RQ='';
const STEPS=['Received','ID check','Seat locked','Confirmed'];
const LBL={confirmed:['Verified · confirmed','ok'],processing:['Verifying','proc'],action:['Action needed','action'],waitlist:['Waitlisted','full']};
function recHTML(r){
  const c=byId(r.courseId),[sl,sc]=LBL[r.status],done=r.mods.filter(Boolean).length,pct=Math.round(done/4*100);
  const steps=r.status==='waitlist'?'':`<ol class="steps" aria-label="Verification progress">${STEPS.map((s,i)=>{
    const k=r.status==='confirmed'||i<r.stage?'done':i===r.stage?(r.status==='action'?'bad':'now'):'';return`<li class="${k}">${s}</li>`}).join('')}</ol>`;
  let body='';
  if(r.status==='confirmed')body=`<div class="meter" style="margin:0" role="progressbar" aria-label="${esc(c.title)} progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></div>
    <fieldset class="mods" style="border:0;padding:0;margin:0"><legend class="sr">Modules for ${esc(c.title)}</legend>${c.weeks.map((w,i)=>`<label for="m-${r.ref}-${i}"><input type="checkbox" id="m-${r.ref}-${i}" data-mod="${r.ref}" data-i="${i}" ${r.mods[i]?'checked':''}><span class="w">Module ${i+1}</span><span class="${r.mods[i]?'done':''}">${esc(w.t)}</span></label>`).join('')}</fieldset>`;
  else if(r.status==='processing')body=`<div class="skel" aria-hidden="true"><i></i><i></i><i></i></div><p class="muted small" role="status">Checking ${esc(r.sid)} against your college directory…</p>`;
  else if(r.status==='action')body=`<div class="note" role="alert">${ic('alert')}<span>${esc(r.note||'We need to re-check your details.')}</span></div><div><button type="button" class="btn btn-primary sm" data-act="fix" data-ref="${r.ref}">Fix details</button></div>`;
  else body=`<div class="note">${ic('alert')}<span>You are #${r.pos} on the waitlist. We will email ${esc(r.email)} if a seat opens.</span></div>`;
  return`<li class="card lift rec"><div class="row between wrap-r gap"><button type="button" class="ref" data-act="copy" data-ref="${r.ref}" aria-label="Copy reference ${r.ref}">${r.ref} ${ic('copy')}</button><span class="status ${sc}">${sl}</span></div>
  <div class="row between top gap"><div class="field" style="gap:6px"><span class="muted small">${c.id} · Starts ${esc(c.start)} · Mentor ${esc(c.m.name)}</span><h3>${esc(c.title)}</h3></div>${r.status==='confirmed'?`<span class="pct">${pct}%</span>`:''}</div>
  ${steps}${body}
  <div class="rfoot"><span>${esc(r.name)} · applied ${fmt(r.at)} · updated ${fmt(r.updated)}</span><button type="button" class="link mute" data-act="drop" data-ref="${r.ref}">${r.status==='waitlist'?'Leave waitlist':'Drop Track'}</button></div></li>`}
function renderRecords(){
  const q=RQ.trim().toLowerCase();
  const list=S.records.filter(r=>(TAB==='all'||r.status===TAB)&&(!q||[r.ref,r.name,r.courseId,byId(r.courseId).title,byId(r.courseId).m.name].some(f=>f.toLowerCase().includes(q))));
  const cnt=k=>k==='all'?S.records.length:S.records.filter(r=>r.status===k).length;
  keepFocus(()=>{
    $('#rec-tabs').innerHTML=[['all','All'],['confirmed','Verified'],['processing','Verifying'],['action','Action needed'],['waitlist','Waitlisted']].map(([k,l])=>`<button type="button" id="tab-${k}" data-act="tab" data-v="${k}" aria-pressed="${TAB===k}">${l} (${cnt(k)})</button>`).join('');
    $('#records').innerHTML=list.length?list.map(recHTML).join(''):
      `<li class="empty" style="grid-column:1/-1">${S.records.length?`<p>No records match.</p><p class="muted small">Check the spelling, or try another status tab.</p><button type="button" class="link" data-act="rec-clear">Clear search and filters</button>`
      :`<p>You have not joined a track yet.</p><p class="muted small">Pick one from Degree Streams. It will appear here with verification status and a module checklist.</p><a href="#streams" class="link">Go to Degree Streams</a>`}</li>`});
  $('#ml-count').textContent=`${active().length} ${active().length===1?'track':'tracks'} active`;
}
function renderAll(){
  $$('[data-count]').forEach(e=>e.textContent=active().length);
  renderPlanner();renderRecords();renderEx2();renderFinder();
}
function renderEx2(){keepFocus(()=>{const q=$('#sq');const pos=q&&document.activeElement===q?q.selectionStart:null;renderEx();if(pos!==null){const n=$('#sq');if(n){n.focus();n.setSelectionRange(pos,pos)}}})}

/* ---------- Interest finder (all tracks) ---------- */
const INT=[['Land a developer job',['bca-fullstack','btech-dsa','mca-backend','bca-cloud','mca-cloud']],
  ['Work with data and AI',['bca-data','btech-ai','mca-ml','ba-behavioral']],
  ['Finance and accounts',['bcom-modeling','bcom-gst','bcom-equity','bba-ops']],
  ['Research and policy',['ba-policy','ba-behavioral','ba-editorial']],
  ['Marketing and content',['bba-marketing','ba-editorial','bba-product']]];
const G={q:'',i:-1};
function renderFinder(){
  const box=$('#gres'),on=G.q.trim()||G.i>=0;
  keepFocus(()=>{
    $('#interests').innerHTML=INT.map(([l],i)=>`<button type="button" id="int-${i}" data-act="int" data-i="${i}" aria-pressed="${G.i===i}">${l}</button>`).join('');
    if(!on){box.innerHTML='';return}
    const q=G.q.trim().toLowerCase(),set=G.i>=0?INT[G.i][1]:null;
    const list=COURSES.filter(c=>(!set||set.includes(c.sec))&&(!q||[c.title,c.id,c.m.name,c.summary,c.category,...c.degrees].some(f=>f.toLowerCase().includes(q))));
    box.innerHTML=`<div class="row between wrap-r gap" style="margin-bottom:16px"><span class="muted small" aria-live="polite">Showing ${list.length} of ${COURSES.length} tracks across all degrees</span><button type="button" class="link" data-act="gclear" id="gclear">Clear search and filters</button></div>`+
      (list.length?`<div class="tracks">${list.map(courseHTML).join('')}</div>`:`<div class="empty"><p>No track matches that.</p><p class="muted small">Try a broader keyword, or pick a different interest.</p><button type="button" class="link" data-act="gclear">Clear search and filters</button></div>`);
  });
}

/* ---------- Before / After personas (follow the chosen degree) ---------- */
const PERS={
 'B.Com':['Ananya S., Jaipur',['Ledger entries from a practical file','Tally basics, MS Office','No model or dashboard to show','Rejected at the aptitude round'],0,['Three-statement model for a listed FMCG company','Excel modelling, SQL reports','Live dashboard link, 4 reviewed submissions','Mentor note: "Assumptions clearly sourced"'],3],
 'BCA':['Rohit M., Jodhpur',['Static portfolio page copied from a tutorial','HTML, CSS, basic Java','2 repositories, nothing deployed','Rejected at the first technical round'],0,['Canteen ordering app with login and roles','React, Node.js, MongoDB','Live URL and 14 reviewed commits','Mentor note: "Clean API structure"'],3],
 'B.Tech':['Sana K., Pune',['40 practice problems solved, never timed','C++ syntax, no patterns','No contest rating','Timed out in the coding round'],0,['12 problems solved under contest time','Sliding window, graphs, DP','Contest rating 1480, mock round cleared','Mentor note: "Edge cases handled early"'],2],
 'MCA':['Vikram P., Nagpur',['CRUD app with no tests','Spring basics, local MySQL','No deployment or load test','Could not answer a scaling question'],0,['Order service with a queue and retries','Docker, Redis, PostgreSQL','Load test report at 800 requests per second','Mentor note: "Failure cases documented"'],3],
 'BBA':['Meera D., Indore',['Case study slides from class','PowerPoint, basic Excel','No metrics or user data','Rejected at the group discussion'],0,['Growth plan for a local D2C brand','Funnel sheets, A/B test plan','Plan reviewed by a working marketer','Mentor note: "Numbers back each claim"'],2],
 'BA':['Farhan A., Lucknow',['Two essays with no data behind them','Word, basic web search','No survey or dataset','Not shortlisted for a research internship'],0,['Survey of 120 students on bus pass costs','R, questionnaire design, charts','Cleaned dataset and a 4-page brief','Mentor note: "Sampling explained clearly"'],2]};
const PL=['Projects','Tools','Evidence','Feedback'];
function setPersona(d){
  const p=PERS[d];if(!p)return;
  const li=a=>a.map((t,i)=>`<li><b>${PL[i]}</b> ${esc(t)}</li>`).join('');
  $('#ba-who').textContent=`${p[0]} \u00b7 ${d}`;
  $('#ba-b').innerHTML=li(p[1]);$('#ba-a').innerHTML=li(p[3]);
  $('#ba-bn').textContent=p[2];$('#ba-an').textContent=p[4];
}

/* ---------- Events ---------- */
const recSearch=$('#rec-q');
recSearch.addEventListener('input',()=>{RQ=recSearch.value;renderRecords()});
document.addEventListener('input',e=>{if(e.target.id==='sq'){X.q=e.target.value;renderRes()}else if(e.target.id==='gq'){G.q=e.target.value;renderFinder()}});
document.addEventListener('change',e=>{
  const t=e.target;if(!t.dataset||!t.dataset.mod)return;
  const r=get(t.dataset.mod);if(!r)return;
  r.mods[Number(t.dataset.i)]=t.checked;r.updated=Date.now();save();renderRecords();
  const n=r.mods.filter(Boolean).length;
  toast(n===4?`${r.courseId} complete. Well done!`:`Module ${Number(t.dataset.i)+1} ${t.checked?'completed':'reopened'} (${n} of 4 done).`)});
document.addEventListener('click',async e=>{
  const el=e.target.closest('[data-act]');if(!el)return;
  const a=el.dataset.act,id=el.dataset.id,ref=el.dataset.ref;
  switch(a){
    case'step':stepHours(Number(el.dataset.d));break;
    case'ba':tween(el.dataset.v==='before'?100:0);break;
    case'deg':setPersona(id);X.deg=id;X.sec=null;X.q='';X.st='';renderEx();{const h=$('#h-sec');if(h){h.focus({preventScroll:true});sm(h)}}break;
    case'sec':X.sec=id;X.q='';X.st='';renderEx();{const h=$('#h-trk');if(h){h.focus({preventScroll:true});sm(h)}}break;
    case'deg-clear':X.deg=X.sec=null;X.q=X.st='';renderEx();break;
    case'sec-clear':X.sec=null;X.q=X.st='';renderEx();break;
    case'st':X.st=el.dataset.v;renderRes();break;
    case'int':G.i=G.i===Number(el.dataset.i)?-1:Number(el.dataset.i);renderFinder();break;
    case'gclear':G.q='';G.i=-1;$('#gq').value='';renderFinder();break;
    case'clear':X.q='';X.st='';{const q=$('#sq');if(q)q.value=''}renderRes();break;
    case'inspect':openSyllabus(id);break;
    case'enroll':{const c=byId(id);$('#syl').open&&$('#syl').close();openForm(left(c)<=0?'waitlist':'enroll',c);break}
    case'fix':{const r=get(ref);if(r)openForm('fix',byId(r.courseId),r);break}
    case'close-dlg':{const d=el.closest('dialog');if(d)d.close();E=null;break}
    case'copy':{const ok=await copy(ref);toast(ok?`Copied ${ref} to clipboard.`:'Copy failed. Select the ID and copy it manually.',ok?'ok':'err');break}
    case'tab':TAB=el.dataset.v;renderRecords();break;
    case'rec-clear':TAB='all';RQ='';recSearch.value='';renderRecords();break;
    case'drop':{const r=get(ref);if(!r)break;const ix=S.records.indexOf(r);S.records.splice(ix,1);save();renderAll();
      toast(r.status==='waitlist'?`Left the ${r.courseId} waitlist.`:`Dropped ${r.courseId}. Your seat was released.`,'info',6500,{label:'Undo',fn:()=>{if(recOf(r.courseId))return;S.records.splice(Math.min(ix,S.records.length),0,r);save();renderAll();schedule(r);toast(`Restored ${r.ref}.`)}});break}
    case'menu-close':menu(false);break;
    case'reset-ask':show($('#rst'));break;
    case'reset-do':running.clear();S=seedState();save();TAB='all';RQ='';recSearch.value='';X.deg=X.sec=null;X.q=X.st='';
      pin.value=S.budget;showHoursErr('');G.q='';G.i=-1;$('#gq').value='';setPersona('B.Com');$('#rst').close();renderAll();S.records.forEach(schedule);toast('Demo data restored. 4 sample records loaded.','info');break;
  }
});
$$('dialog').forEach(d=>{d.addEventListener('close',unlock);d.addEventListener('click',e=>{if(e.target===d)d.close()})});

/* ---------- Init ---------- */
pin.value=S.budget;showHoursErr('');
renderAll();
setPersona('B.Com');
S.records.forEach(schedule);
})();