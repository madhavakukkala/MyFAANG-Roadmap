import { useState, useEffect } from "react";

const tabs = ["Overview", "Monthly Plan", "Daily Schedule", "Timetable", "DSA Tracker", "Projects", "Resources", "Content Calendar", "Checklist"];

const newTimetable = [
  { time: "1:30 AM", duration: "7 hrs", activity: "Sleep", desc: "Non-negotiable. Tired brains can't do DSA." },
  { time: "8:30 AM", duration: "1.5 hrs", activity: "Morning Routine", desc: "Wake up, breakfast with Amma. No phone. Protect this block." },
  { time: "10:00 AM", duration: "3 hrs", activity: "SESSION 1", desc: "1.5h: learn concept. 1.5h: solve 3–5 problems on that topic completely." },
  { time: "1:00 PM", duration: "1 hr", activity: "Lunch Break", desc: "No screens. Fully disconnect. Eat well." },
  { time: "2:00 PM", duration: "2 hrs", activity: "SESSION 2", desc: "No new learning. 25-min timer per problem. Pure pattern recognition training." },
  { time: "4:00 PM", duration: "1 hr", activity: "Break + Script Video", desc: "Rest for 40 min. Use 20 min to script what you'll post tonight." },
  { time: "5:00 PM", duration: "2 hrs", activity: "SESSION 3", desc: "Open editor and write project code. (Months 1–2: revision + 2 easy problems)." },
  { time: "7:00 PM", duration: "2 hrs", activity: "Gym + Eat + Decompress", desc: "Physical health = mental clarity. Don't skip this to study more." },
  { time: "9:00 PM", duration: "1 hr", activity: "Time with Amma", desc: "No exceptions. Your support system keeps you going for 7 months." },
  { time: "10:00 PM", duration: "1 hr", activity: "Content Creation", desc: "Record -> Edit -> Upload. Do this FIRST or you'll skip it." },
  { time: "11:00 PM", duration: "1.5 hrs", activity: "Personal Time", desc: "Protected. No studying bleeds into this." },
  { time: "12:30 AM", duration: "30 min", activity: "Wind Down + Plan Next Day", desc: "Read a blog. Write tomorrow's 3 goals. No intense DSA." }
];

const COLOR = {
  white: "#FFFFFF",
  grayLight: "#FAFAFA",
  grayBorder: "#F5F5F5",
  accent: "#D2042D",
  textMain: "#111111",
  textMuted: "#333333"
};

const Tag = ({ children, filled = false }) => (
  <span style={{
    background: filled ? COLOR.textMain : COLOR.grayLight,
    color: filled ? COLOR.white : COLOR.textMain,
    border: `1px solid ${filled ? COLOR.textMain : COLOR.grayBorder}`,
    borderRadius: 24,
    padding: "6px 16px",
    fontSize: 12,
    fontWeight: 500,
    letterSpacing: "0.5px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center"
  }}>{children}</span>
);

const Card = ({ children, style = {} }) => (
  <div style={{
    background: COLOR.white,
    border: `1px solid ${COLOR.grayBorder}`,
    borderRadius: 16,
    padding: 32,
    marginBottom: 24,
    boxShadow: "0 4px 24px rgba(17,17,17,0.02)",
    ...style
  }}>{children}</div>
);

const SectionTitle = ({ children, style = {} }) => (
  <h2 style={{
    color: COLOR.textMain,
    fontSize: 28,
    fontWeight: 700,
    marginBottom: 32,
    paddingBottom: 16,
    borderBottom: `1px dotted ${COLOR.grayBorder}`,
    letterSpacing: "-1px",
    fontFamily: "'Google Sans', Inter, sans-serif",
    ...style
  }}>{children}</h2>
);

const months = [
  {
    num: 1, title: "Python Foundations + Mindset Setup", tag: "FOUNDATION",
    goal: "Go from zero to writing clean Python code. Build the habit loop: learn → code → post.",
    weeks: [
      { week: 1, focus: "Python Basics I", topics: ["Variables, data types, type casting", "Input/output, comments", "Operators (arithmetic, logical, comparison)", "Conditional statements (if/elif/else)"], dailyTarget: "1 concept + 3 basic exercises", leetcode: "0 (too early)", content: "Post: 'Day 1 of my FAANG journey — here's what I learned today'" },
      { week: 2, focus: "Python Basics II", topics: ["Loops (for, while, nested)", "Break, continue, pass", "Functions (def, return, args)", "Scope, recursion basics"], dailyTarget: "1 concept + 5 exercises", leetcode: "0", content: "Post: Explain loops with a real-life analogy" },
      { week: 3, focus: "Data Structures in Python", topics: ["Lists, tuples, sets", "Dictionaries", "String methods", "List comprehensions"], dailyTarget: "1 topic + 5 exercises", leetcode: "5 (Easy, arrays/strings)", content: "Post: 'Python lists vs arrays — what I discovered'" },
      { week: 4, focus: "OOP + File Handling + Review", topics: ["Classes, objects, inheritance", "File I/O basics", "Exception handling", "Month 1 revision + mini quiz"], dailyTarget: "Revise all topics, solve 10 easy problems", leetcode: "10 Easy total", content: "Post: Month 1 recap thread" },
    ],
    checkpoint: "Can you write a Python program that reads input, processes it with loops/functions, and handles errors? Can you solve 10 Easy LeetCode problems?",
    resources: ["CS50P (Harvard, free)", "Python.org docs", "Programiz.com", "LeetCode Easy - Arrays section"]
  },
  {
    num: 2, title: "DSA Basics — Arrays, Strings, Linked Lists", tag: "DSA START",
    goal: "Learn the most fundamental data structures. Solve 60+ problems. Build problem-solving intuition.",
    weeks: [
      { week: 1, focus: "Arrays + Two Pointers", topics: ["Array traversal patterns", "Sliding window intro", "Two pointer technique", "Prefix sums"], dailyTarget: "2 hrs theory + 5 problems/day", leetcode: "35 Easy/Medium arrays", content: "Post: 'What is the Two Pointer technique? (with diagram)'" },
      { week: 2, focus: "Strings", topics: ["String manipulation", "Palindrome, anagram problems", "Hashing with strings", "Substring problems"], dailyTarget: "5 problems/day", leetcode: "30 string problems", content: "Post: 'I solved 30 string problems — here's the pattern I found'" },
      { week: 3, focus: "Linked Lists", topics: ["Singly/doubly linked list", "Reversal, cycle detection", "Merge two sorted lists", "Fast & slow pointers"], dailyTarget: "5 problems/day", leetcode: "25 linked list problems", content: "Post: 'Floyd's cycle detection — explained like I'm 10'" },
      { week: 4, focus: "Stacks + Queues + Review", topics: ["Stack: push/pop, valid parentheses", "Queue: BFS intro", "Monotonic stack intro", "Revision + timed practice"], dailyTarget: "5 problems/day + 30-min timed set", leetcode: "20 stack/queue problems", content: "Post: Month 2 stats — problems solved, patterns learned" },
    ],
    checkpoint: "Can you solve 70% of Easy array/string/linked list problems in under 20 mins? Can you explain Two Pointers, Sliding Window, and Fast/Slow pointers?",
    resources: ["Neetcode.io (FREE)", "LeetCode Explore cards", "Abdul Bari YouTube (DSA)", "Striver's A2Z Sheet"]
  },
  {
    num: 3, title: "DSA Intermediate — Trees, Graphs, Recursion, DP Intro", tag: "DSA CORE",
    goal: "Master the most important topics for FAANG interviews. 100+ problems solved total.",
    weeks: [
      { week: 1, focus: "Recursion + Backtracking", topics: ["Recursion tree thinking", "Subsets, permutations", "N-queens, Sudoku solver intro", "Memoization intro"], dailyTarget: "4-5 problems/day", leetcode: "25 recursion/backtracking", content: "Post: 'How I think about recursion (the mental model that helped me)'" },
      { week: 2, focus: "Binary Trees + BST", topics: ["Tree traversal (in/pre/post/level)", "Height, depth, diameter", "BST insert/search/delete", "LCA, path sum problems"], dailyTarget: "5 problems/day", leetcode: "30 tree problems", content: "Post: 'DFS vs BFS on trees — when to use which'" },
      { week: 3, focus: "Graphs", topics: ["Graph representation (adj list/matrix)", "BFS, DFS on graphs", "Cycle detection", "Topological sort, Union-Find intro"], dailyTarget: "4 problems/day", leetcode: "20 graph problems", content: "Post: 'Graph problems terrified me. Here's how I cracked them'" },
      { week: 4, focus: "Dynamic Programming Intro", topics: ["DP mindset: overlapping subproblems", "0/1 Knapsack, coin change", "LCS, LIS", "DP on grids"], dailyTarget: "3-4 DP problems/day", leetcode: "20 DP problems", content: "Post: 'DP in simple words — my first DP problem explained step by step'" },
    ],
    checkpoint: "Can you solve Medium tree/graph problems? Can you identify when to use BFS vs DFS? Can you solve at least 5 DP problems independently?",
    resources: ["Neetcode.io roadmap", "Striver's Tree/Graph playlist (YouTube)", "Dynamic Programming - Aditya Verma YouTube", "LeetCode Blind 75 list"]
  },
  {
    num: 4, title: "DSA Advanced + CS Fundamentals", tag: "DSA ADVANCED",
    goal: "Complete DSA. Learn OS, DBMS, CN — only interview-relevant topics. 200+ problems total.",
    weeks: [
      { week: 1, focus: "Heaps + Greedy + Intervals", topics: ["Min/max heap, priority queue", "Top K problems", "Interval merge, meeting rooms", "Greedy strategies"], dailyTarget: "5 problems/day", leetcode: "25 problems", content: "Post: 'Top K problems — one template to solve them all'" },
      { week: 2, focus: "Advanced DP + Tries", topics: ["DP on strings (edit distance, regex)", "Trie insert/search/prefix", "Word search problems", "Revisit weak DP areas"], dailyTarget: "4 problems/day", leetcode: "20 problems", content: "Post: 'What is a Trie? (and why interviews love it)'" },
      { week: 3, focus: "OS + DBMS (Interview-Focused)", topics: ["Processes vs threads, deadlocks, scheduling", "Memory management (paging, segmentation)", "DBMS: normalization, indexing, transactions, ACID", "SQL: joins, subqueries, GROUP BY, window functions"], dailyTarget: "2 hrs CS theory + 3 DSA revision", leetcode: "15 revision problems", content: "Post: 'ACID properties explained with a bank transfer example'" },
      { week: 4, focus: "Computer Networks + System Design Intro", topics: ["OSI model, TCP/IP, DNS, HTTP/HTTPS", "REST APIs, status codes", "System design basics: scalability, load balancing, caching", "Mock interview: 1 DSA + 1 CS theory session"], dailyTarget: "2 hrs CN + 2 hrs mock practice", leetcode: "10 revision", content: "Post: 'What happens when you type google.com — explained simply'" },
    ],
    checkpoint: "200+ LeetCode problems solved. Can explain OS/DBMS/CN concepts confidently. Ready to start development.",
    resources: ["Gate Smashers YouTube (OS, DBMS, CN)", "Striver's SDE Sheet", "Neetcode 150", "SQLZoo.net for SQL practice", "Grokking System Design (paid) or free blog alternatives"]
  },
  {
    num: 5, title: "Backend Development + Project 1 & 2", tag: "BUILD",
    goal: "Learn backend web dev. Build two real projects. Show you can ship code, not just solve puzzles.",
    weeks: [
      { week: 1, focus: "Web + Backend Fundamentals", topics: ["How the internet works (HTTP, REST, JSON)", "Node.js OR Python FastAPI — pick one", "Express.js basics (routes, middleware)", "Postman for testing APIs"], dailyTarget: "3 hrs learning + build small APIs", leetcode: "5/week (maintenance)", content: "Post: 'I built my first API today — here's how it works'" },
      { week: 2, focus: "Databases + Authentication", topics: ["PostgreSQL or MongoDB basics", "CRUD operations", "JWT authentication", "Password hashing (bcrypt)"], dailyTarget: "Code along + build auth system", leetcode: "5/week", content: "Post: 'What is JWT? Here's a visual explanation'" },
      { week: 3, focus: "Project 1: URL Shortener", topics: ["Full CRUD backend", "Database integration", "Deploy on Railway/Render (free)", "Write README + add to GitHub"], dailyTarget: "5 hrs project work", leetcode: "5/week", content: "Post: 'I built my first full project — here's the GitHub link + what I learned'" },
      { week: 4, focus: "Project 2: Task Manager API", topics: ["User auth + protected routes", "Task CRUD with due dates, priorities", "Filter/sort functionality", "Frontend with React (basic UI only)"], dailyTarget: "5 hrs project work", leetcode: "5/week", content: "Post: Project walkthrough video/thread — features, challenges, code snippets" },
    ],
    checkpoint: "Two deployed projects on GitHub with README. Can build and deploy a REST API independently.",
    resources: ["Traversy Media YouTube (Node/Express)", "FastAPI official docs", "The Odin Project (free full-stack)", "Railway.app or Render for free deployment"]
  },
  {
    num: 6, title: "Projects 3-4 + Resume + LinkedIn + System Design", tag: "PORTFOLIO",
    goal: "Build portfolio-worthy projects. Get resume + LinkedIn to recruiter-ready state.",
    weeks: [
      { week: 1, focus: "Project 3: Full-Stack App", topics: ["React frontend + Node/FastAPI backend", "Real-time feature (notifications OR live data)", "Deployed and working", "Clean code + comments"], dailyTarget: "6 hrs project", leetcode: "5/week", content: "Post: 'Building a full-stack app from scratch — day-by-day updates'" },
      { week: 2, focus: "Project 4: Clone / Capstone", topics: ["Clone a real product (Twitter feed, Netflix UI, Notion clone)", "Focus on functionality, not design", "Add a unique twist", "Write a detailed README"], dailyTarget: "6 hrs project", leetcode: "5/week", content: "Post: 'I cloned [X] — here's what I learned about real-world code structure'" },
      { week: 3, focus: "Resume + LinkedIn", topics: ["ATS-friendly resume template (Jake's resume)", "Write strong bullet points (STAR format)", "GitHub cleanup: pin best 4 repos", "LinkedIn: headline, about, skills, projects"], dailyTarget: "Resume draft + 2 hrs DSA revision", leetcode: "10/week (medium focus)", content: "Post: 'My resume before vs after — what changed and why'" },
      { week: 4, focus: "System Design Basics", topics: ["Design URL shortener, Pastebin", "Load balancer, CDN, caching concepts", "Database sharding + replication basics", "Practice designing 2-3 systems out loud"], dailyTarget: "2 hrs system design + 2 hrs DSA", leetcode: "10/week", content: "Post: 'Designing a URL shortener from scratch — system design for beginners'" },
    ],
    checkpoint: "4 projects deployed. Resume reviewed by peers. LinkedIn profile complete. Can talk through basic system design.",
    resources: ["Jake's Resume template (overleaf.com)", "Neetcode System Design playlist", "ByteByteGo blog (free content)", "Enhancv or Resumake for formatting"]
  },
  {
    num: 7, title: "Full Interview Prep + Applying", tag: "GET HIRED",
    goal: "Simulate real interviews daily. Apply to 10+ companies/week. Get your first offer.",
    weeks: [
      { week: 1, focus: "Mock Interviews + Weak Areas", topics: ["Daily 45-min timed LeetCode sessions", "Identify and fix weak DSA topics", "Practice explaining solutions out loud", "Record yourself solving problems"], dailyTarget: "2 mock sessions/day", leetcode: "15/week (Mixed difficulty)", content: "Post: 'I did a mock interview. Here's what I failed and what I fixed'" },
      { week: 2, focus: "Behavioral + HR Prep", topics: ["STAR method for behavioral questions", "Top 20 HR questions prepared", "Company research: culture, values, recent news", "Craft your 'Tell me about yourself' (2 min, scripted)"], dailyTarget: "1 hr behavioral + 2 hr DSA", leetcode: "10/week", content: "Post: 'The STAR method — how to answer ANY behavioral question'" },
      { week: 3, focus: "Applying Aggressively", topics: ["Apply to 10-15 companies this week", "Referral outreach on LinkedIn", "Cold email HR/engineers at target companies", "Track all applications in a spreadsheet"], dailyTarget: "Apply + 2 hr DSA + 1 hr review", leetcode: "10/week", content: "Post: 'My job search strategy — applying to FAANG as a self-taught dev'" },
      { week: 4, focus: "Interview Week + Negotiation", topics: ["Final revision of all DSA patterns", "System design revision", "Offer negotiation basics", "Keep applying until signed offer"], dailyTarget: "Mock interview daily", leetcode: "10/week", content: "Post: Journey recap — 7 months, X problems, Y applications, Z offers" },
    ],
    checkpoint: "Applied to 30+ companies. Completed 20+ mock interviews. Ready for live interviews.",
    resources: ["Pramp.com (free mock interviews)", "Interviewing.io", "Blind app (company reviews, salaries)", "LinkedIn for referrals", "levels.fyi for salary data"]
  }
];

const dailySchedule = [
  { time: "5:30 AM", duration: "30 min", activity: "Wake up + morning routine", type: "personal" },
  { time: "6:00 AM", duration: "1.5 hrs", activity: "Gym", type: "personal" },
  { time: "7:30 AM", duration: "30 min", activity: "Breakfast + quick review of yesterday's notes", type: "study" },
  { time: "8:00 AM", duration: "2 hrs", activity: "DEEP LEARNING BLOCK — New concept/topic", type: "study" },
  { time: "10:00 AM", duration: "15 min", activity: "Break + hydrate", type: "break" },
  { time: "10:15 AM", duration: "1.75 hrs", activity: "CODING BLOCK — LeetCode problems (focused)", type: "study" },
  { time: "12:00 PM", duration: "1 hr", activity: "Lunch + rest (no screens)", type: "break" },
  { time: "1:00 PM", duration: "2 hrs", activity: "Freelance graphic design work", type: "work" },
  { time: "3:00 PM", duration: "2.5 hrs", activity: "PROJECT / DEV WORK or CS Fundamentals", type: "study" },
  { time: "5:30 PM", duration: "1 hr", activity: "CONTENT CREATION — Write post/record reel", type: "content" },
  { time: "6:30 PM", duration: "1 hr", activity: "Revision block — flashcards, notes review, weak topics", type: "study" },
  { time: "7:30 PM", duration: "1 hr", activity: "Dinner + free time / walk", type: "personal" },
  { time: "8:30 PM", duration: "1 hr", activity: "Family + Relationship time (FIXED)", type: "personal" },
  { time: "9:30 PM", duration: "1 hr", activity: "Reading / Wind down (NO SCREENS)", type: "personal" },
  { time: "10:30 PM", duration: "7 hrs", activity: "Sleep (NON-NEGOTIABLE)", type: "personal" },
];

const dsaTopics = [
  { topic: "Arrays", easy: 20, medium: 15, hard: 3, month: 2, pattern: "Two pointers, sliding window, prefix sum" },
  { topic: "Strings", easy: 15, medium: 12, hard: 2, month: 2, pattern: "Hashing, two pointers, sliding window" },
  { topic: "Linked Lists", easy: 10, medium: 10, hard: 2, month: 2, pattern: "Fast/slow pointer, dummy node, reversal" },
  { topic: "Stacks & Queues", easy: 8, medium: 10, hard: 2, month: 2, pattern: "Monotonic stack, BFS with queue" },
  { topic: "Recursion & Backtracking", easy: 5, medium: 12, hard: 3, month: 3, pattern: "Decision tree, pruning" },
  { topic: "Binary Trees", easy: 10, medium: 15, hard: 3, month: 3, pattern: "DFS, BFS, recursion" },
  { topic: "Graphs", easy: 5, medium: 12, hard: 3, month: 3, pattern: "BFS/DFS, topological sort, Union-Find" },
  { topic: "Dynamic Programming", easy: 5, medium: 15, hard: 5, month: 3, pattern: "Memoization, tabulation, state design" },
  { topic: "Heaps & Priority Queue", easy: 5, medium: 10, hard: 2, month: 4, pattern: "Top K, merge K lists" },
  { topic: "Greedy & Intervals", easy: 5, medium: 10, hard: 2, month: 4, pattern: "Sort + greedy choice" },
  { topic: "Advanced DP & Tries", easy: 3, medium: 10, hard: 3, month: 4, pattern: "DP on strings, prefix trees" },
  { topic: "Revision & Mock", easy: 0, medium: 20, hard: 10, month: 7, pattern: "Mixed patterns" },
];

const projects = [
  {
    num: 1, title: "URL Shortener", month: 5, difficulty: "Beginner",
    stack: "Node.js + Express + PostgreSQL",
    whatToBuild: "A backend service that takes a long URL and returns a short code. Tracks click counts.",
    skillsProved: ["REST API design", "Database CRUD", "Deployment on Render/Railway"],
    uniqueTwist: "Add expiry dates for links + analytics dashboard",
    estimatedTime: "5-7 days"
  },
  {
    num: 2, title: "Task Manager API", month: 5, difficulty: "Beginner+",
    stack: "Node.js + JWT + MongoDB",
    whatToBuild: "Full CRUD API for tasks with user authentication. Tasks have priorities, due dates, and status.",
    skillsProved: ["Auth (JWT)", "Protected routes", "Filtering/sorting data", "Clean API design"],
    uniqueTwist: "Add reminder email feature using a cron job",
    estimatedTime: "7-10 days"
  },
  {
    num: 3, title: "Real-Time Chat App", month: 6, difficulty: "Intermediate",
    stack: "React + Node.js + Socket.io + MongoDB",
    whatToBuild: "A full-stack chat app with rooms, real-time messaging, online status indicators.",
    skillsProved: ["WebSockets", "React state management", "Full-stack integration", "Real-time systems"],
    uniqueTwist: "Add message reactions + read receipts",
    estimatedTime: "10-14 days"
  },
  {
    num: 4, title: "Developer Blog Platform (Clone)", month: 6, difficulty: "Intermediate+",
    stack: "React + Node.js + PostgreSQL + Cloudinary",
    whatToBuild: "A Medium-style blog platform. Users can create accounts, write posts (markdown), follow others, and like/comment.",
    skillsProved: ["Complex relational DB design", "File uploads", "Rich text handling", "Pagination"],
    uniqueTwist: "Add reading time estimate + bookmarks feature",
    estimatedTime: "14-18 days"
  },
];

const resources = [
  {
    category: "Python", items: [
      { name: "CS50P — Harvard Python Course", url: "cs50.harvard.edu/python", type: "FREE" },
      { name: "Programiz Python Tutorial", url: "programiz.com/python", type: "FREE" },
      { name: "Automate the Boring Stuff", url: "automatetheboringstuff.com", type: "FREE" },
    ]
  },
  {
    category: "DSA", items: [
      { name: "Neetcode.io Roadmap + Solutions", url: "neetcode.io", type: "FREE" },
      { name: "Striver's A2Z DSA Sheet", url: "takeuforward.org", type: "FREE" },
      { name: "Abdul Bari — Algorithms (YouTube)", url: "youtube.com/@abdul_bari", type: "FREE" },
      { name: "Aditya Verma — DP Series (YouTube)", url: "youtube.com/@adityaverma", type: "FREE" },
      { name: "LeetCode Blind 75 List", url: "leetcode.com", type: "FREE" },
    ]
  },
  {
    category: "CS Fundamentals", items: [
      { name: "Gate Smashers — OS, DBMS, CN", url: "youtube.com/@GateSmashers", type: "FREE" },
      { name: "SQLZoo — SQL Practice", url: "sqlzoo.net", type: "FREE" },
      { name: "InterviewBit CS Fundamentals", url: "interviewbit.com", type: "FREE" },
    ]
  },
  {
    category: "Backend Dev", items: [
      { name: "Traversy Media — Node.js (YouTube)", url: "youtube.com/@TraversyMedia", type: "FREE" },
      { name: "The Odin Project", url: "theodinproject.com", type: "FREE" },
      { name: "FastAPI Official Docs", url: "fastapi.tiangolo.com", type: "FREE" },
      { name: "Railway.app (Free Deployment)", url: "railway.app", type: "FREE" },
    ]
  },
  {
    category: "Interview Prep", items: [
      { name: "Pramp — Free Mock Interviews", url: "pramp.com", type: "FREE" },
      { name: "Interviewing.io", url: "interviewing.io", type: "FREE/PAID" },
      { name: "Neetcode System Design (YouTube)", url: "youtube.com/@NeetCode", type: "FREE" },
      { name: "ByteByteGo Blog", url: "blog.bytebytego.com", type: "FREE" },
    ]
  },
  {
    category: "Resume & Job Search", items: [
      { name: "Jake's Resume (Overleaf Template)", url: "overleaf.com", type: "FREE" },
      { name: "Levels.fyi — Salary Data", url: "levels.fyi", type: "FREE" },
      { name: "Blind App — Company Reviews", url: "teamblind.com", type: "FREE" },
      { name: "LinkedIn Premium (Month 6-7 only)", url: "linkedin.com", type: "PAID" },
    ]
  },
];

const contentCalendar = [
  { day: "Monday", theme: "Concept Explainer", format: "Twitter thread or LinkedIn post", example: "'What is [DSA topic]? Here's the simplest explanation + code'", platform: "LinkedIn" },
  { day: "Tuesday", format: "Screenshot + caption", example: "Screenshot of LeetCode problem you solved with your approach", theme: "Problem of the Day", platform: "Twitter/X" },
  { day: "Wednesday", theme: "Progress Update", format: "Short post (3-5 lines)", example: "'Week X update: X problems solved, Y new topics learned, Z hours coded'", platform: "LinkedIn" },
  { day: "Thursday", theme: "Visual/Diagram", format: "Image post or reel", example: "Draw a BST, recursion tree, or system design diagram on paper, photograph it", platform: "Instagram/LinkedIn" },
  { day: "Friday", theme: "What I Struggled With", format: "Story-style thread", example: "'I couldn't understand [topic] for 3 days. Here's what finally made it click'", platform: "Twitter/X" },
  { day: "Saturday", theme: "Project Update", format: "Demo video (60 sec) or GitHub link", example: "Show your project running — even if basic. People love to see progress", platform: "LinkedIn/YouTube Shorts" },
  { day: "Sunday", theme: "Weekly Recap", format: "Carousel (5 slides) or numbered thread", example: "7 things I learned this week. Problems solved, hours logged, next week's goal.", platform: "LinkedIn" },
];

const mistakes = [
  { mistake: "Tutorial Hell", fix: "Max 1 hour of watching tutorials. 3+ hours must be WRITING CODE. If you watch something, code it immediately." },
  { mistake: "Skipping hard problems immediately", fix: "Spend 20-30 minutes genuinely stuck before looking at solutions. Pain = learning." },
  { mistake: "LeetCode without understanding patterns", fix: "Always categorize every problem: 'This is sliding window.' 'This is DFS.' Build a pattern notebook." },
  { mistake: "Building projects without deploying", fix: "Every project MUST be live on the internet. localhost is invisible to recruiters." },
  { mistake: "Ignoring GitHub", fix: "Commit code DAILY. Your GitHub green graph is proof of work. Recruiters check it." },
  { mistake: "Studying without posting", fix: "Content creation isn't optional. It solidifies your learning and builds network." },
  { mistake: "Applying too early", fix: "Don't apply to top companies until Month 7. One bad interview can blacklist you for 6-12 months." },
  { mistake: "Underestimating CS fundamentals", fix: "OS/DBMS/CN questions appear in 70% of Indian product company interviews. Don't skip." },
  { mistake: "Comparing with CS graduates", fix: "They have a 4-year head start. Your leverage is hunger, projects, and online presence." },
  { mistake: "Zero mock interviews before real ones", fix: "Do 15+ mock interviews on Pramp before your first real interview." },
];

const finalChecklist = [
  { category: "DSA", items: ["250+ LeetCode problems solved", "60%+ problems are Medium", "All major patterns mastered: 2-pointer, sliding window, BFS/DFS, DP, backtracking", "Can solve Easy in <15 min, Medium in <30 min"] },
  { category: "CS Fundamentals", items: ["OS: processes, threads, deadlocks, scheduling, memory management", "DBMS: normalization, indexing, transactions, SQL joins/subqueries", "CN: OSI model, TCP/IP, DNS, HTTP/HTTPS, REST"] },
  { category: "Development", items: ["4 projects deployed and publicly accessible", "All projects have clean README with screenshots", "GitHub profile with 4 pinned repos", "Daily commits visible for 6+ months"] },
  { category: "Resume", items: ["ATS-friendly format (Jake's template)", "No more than 1 page", "Strong bullet points: metric-driven, STAR format", "All projects linked to GitHub/live demo"] },
  { category: "LinkedIn", items: ["Professional headshot", "Headline: 'Software Engineer | Python | DSA | [Stack]'", "About section tells your journey story", "All projects listed", "500+ connections targeted"] },
  { category: "Interview Readiness", items: ["15+ mock interviews on Pramp/Interviewing.io", "Top 20 behavioral questions answered in STAR format", "'Tell me about yourself' scripted and practiced", "System design: can design URL shortener, Instagram, Twitter feed"] },
  { category: "Job Search", items: ["Applied to 30+ companies", "5+ referrals sought on LinkedIn", "Cold emailed engineers at 5+ target companies", "All applications tracked in spreadsheet"] },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [expandedMonth, setExpandedMonth] = useState(null);
  const [activeCalendarMonth, setActiveCalendarMonth] = useState(1);

  const [checkedItems, setCheckedItems] = useState(() => {
    try {
      const saved = localStorage.getItem("dsaChecklist");
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem("dsaChecklist", JSON.stringify(checkedItems));
  }, [checkedItems]);

  const toggleCheck = (id) => {
    setCheckedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div style={{ background: COLOR.white, minHeight: "100vh", color: COLOR.textMain, fontFamily: "'Google Sans', Inter, sans-serif", paddingBottom: 120 }}>

      {/* HEADER HERO */}
      <div style={{ background: COLOR.grayLight, padding: "80px 24px 64px", borderBottom: `1px solid ${COLOR.grayBorder}` }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
            <div>
              <div style={{ fontSize: 13, letterSpacing: "1px", color: COLOR.textMuted, fontWeight: 700, textTransform: "uppercase", marginBottom: 16 }}>FAANG ROADMAP</div>
              <h1 style={{ margin: 0, fontSize: 56, fontWeight: 700, color: COLOR.textMain, lineHeight: 1.1, letterSpacing: "-2px" }}>
                Zero to Job-Ready<br />
                <span style={{ fontFamily: "'Victor Serif', serif", fontStyle: "italic", fontWeight: 400, color: COLOR.accent }}>in 7 Months</span>
              </h1>
            </div>
          </div>
          <p style={{ color: COLOR.textMuted, margin: "24px 0 0", fontSize: 18, lineHeight: 1.6, maxWidth: 640 }}>
            Structured for a complete beginner studying full-time. No fluff. No motivation reliance. Only clear, actionable steps toward a FAANG-tier software engineering role.
          </p>
          <div style={{ display: "flex", gap: 12, marginTop: 40, flexWrap: "wrap" }}>
            <Tag filled>Python Base</Tag>
            <Tag>DSA Priority</Tag>
            <Tag>250+ Problems</Tag>
            <Tag>4 Deep Projects</Tag>
          </div>
        </div>
      </div>

      {/* TABS NAVIGATION */}
      <div style={{ background: COLOR.white, borderBottom: `1px solid ${COLOR.grayBorder}`, position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 960, margin: "0 auto", display: "flex", overflowX: "auto", gap: 32, padding: "0 24px" }}>
          {tabs.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{
              background: "none", border: "none", color: activeTab === tab ? COLOR.textMain : COLOR.textMuted,
              padding: "24px 0", cursor: "pointer", fontSize: 15, fontWeight: activeTab === tab ? 600 : 400,
              borderBottom: activeTab === tab ? `2px solid ${COLOR.textMain}` : "2px solid transparent",
              whiteSpace: "nowrap", transition: "all 0.2s", letterSpacing: "0.5px", fontFamily: "'Google Sans', Inter, sans-serif"
            }}>{tab}</button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 960, margin: "0 auto", padding: "64px 24px" }}>

        {/* OVERVIEW */}
        {activeTab === "Overview" && (
          <div>
            <SectionTitle>The Brutal Truth</SectionTitle>
            <Card style={{ border: `2px solid ${COLOR.grayBorder}`, background: COLOR.grayLight }}>
              <p style={{ margin: 0, lineHeight: 1.8, fontSize: 16, color: COLOR.textMuted }}>
                <strong style={{ color: COLOR.textMain }}>FAANG in 7 months as a complete beginner?</strong> Here is the honest breakdown:<br /><br />
                <strong style={{ color: COLOR.textMain }}>Realistic targets:</strong> Tier-2 product companies (Atlassian, Swiggy, Zepto, Meesho, CRED, Groww, Razorpay) — <span style={{ fontFamily: "'Victor Serif', serif", fontStyle: "italic", color: COLOR.accent }}>High probability</span> if you execute this plan consistently.<br /><br />
                <strong style={{ color: COLOR.textMain }}>FAANG (Google, Meta, Amazon, Microsoft, Apple):</strong> Amazon or Microsoft — <strong style={{ color: COLOR.textMain }}>possible</strong> with extreme dedication. Google, Meta, Apple usually require 12-18 months. <span style={{ textDecoration: "underline", textUnderlineOffset: 4, color: COLOR.textMain }}>Apply anyway. The experience is necessary.</span><br /><br />
                A premium software engineering role in top product companies within 7 months is <strong style={{ color: COLOR.textMain }}>highly achievable</strong>. That is the objective.
              </p>
            </Card>

            <SectionTitle style={{ marginTop: 64 }}>The Master Plan</SectionTitle>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
              {months.map(m => (
                <div key={m.num} style={{ background: COLOR.white, border: `1px solid ${COLOR.grayBorder}`, borderRadius: 12, padding: 32, transition: "transform 0.2s" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                    <span style={{ fontSize: 13, fontWeight: 700, color: COLOR.textMain }}>Month 0{m.num}</span>
                    <span style={{ width: 32, borderTop: `1px dotted ${COLOR.textMuted}` }}></span>
                    <span style={{ fontSize: 11, letterSpacing: "0.5px", textTransform: "uppercase", color: COLOR.textMuted, fontWeight: 600 }}>{m.tag}</span>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: 20, color: COLOR.textMain, lineHeight: 1.4, letterSpacing: "-1px" }}>{m.title}</div>
                </div>
              ))}
            </div>

            <SectionTitle style={{ marginTop: 64 }}>Language Choice</SectionTitle>
            <Card>
              <p style={{ margin: 0, fontSize: 16, lineHeight: 1.8, color: COLOR.textMuted }}>
                <strong style={{ color: COLOR.textMain }}>Why Python?</strong><br /><br />
                — Clean, minimal syntax. Zero time wasted on boilerplate.<br />
                — Fully accepted at FAANG for coding interviews.<br />
                — Ideal for DSA practice (concise logic means higher speed in interviews).<br />
                — Strong backend utility (FastAPI/Django) and data compatibility.<br /><br />
                <span style={{ fontFamily: "'Victor Serif', serif", fontStyle: "italic", color: COLOR.accent }}>Pick one language and commit for all 7 months. No exceptions.</span>
              </p>
            </Card>

            <SectionTitle style={{ marginTop: 64 }}>The Core Directives</SectionTitle>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {["Code over Content. For every 1 hour of tutorial, write 3 hours of code.",
                "Maintain external visibility. Missing 1 day makes missing 2 easier.",
                "Protect sleep. 7 hours minimum. Tired brains cannot map complex algorithms.",
                "Endure the struggle. Spend 20 minutes failing before checking solutions.",
                "Ship constantly. Undeployed projects are invisible."
              ].map((rule, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 24, padding: "24px 0", borderBottom: `1px dotted ${COLOR.grayBorder}` }}>
                  <span style={{ color: COLOR.textMuted, fontSize: 14, fontWeight: 700, letterSpacing: "1px" }}>0{i + 1}</span>
                  <span style={{ fontSize: 16, lineHeight: 1.6, color: COLOR.textMain, fontWeight: 500 }}>{rule}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MONTHLY PLAN */}
        {activeTab === "Monthly Plan" && (
          <div>
            <SectionTitle>Monthly Breakdown</SectionTitle>
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              {months.map(m => (
                <div key={m.num} style={{ background: COLOR.white, border: `1px solid ${COLOR.grayBorder}`, borderRadius: 16, overflow: "hidden", boxShadow: expandedMonth === m.num ? "0 8px 32px rgba(17,17,17,0.04)" : "none", transition: "all 0.3s" }}>

                  <button onClick={() => setExpandedMonth(expandedMonth === m.num ? null : m.num)}
                    style={{ width: "100%", background: expandedMonth === m.num ? COLOR.grayLight : COLOR.white, border: "none", padding: "32px 32px", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", textAlign: "left", fontFamily: "inherit" }}>
                    <div>
                      <div style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 12 }}>
                        <span style={{ fontSize: 14, fontWeight: 700, color: COLOR.textMain }}>Month 0{m.num}</span>
                        <span style={{ width: 4, height: 4, borderRadius: 2, background: COLOR.textMuted }}></span>
                        <span style={{ fontSize: 12, letterSpacing: "1px", color: COLOR.textMuted, textTransform: "uppercase", fontWeight: 600 }}>{m.tag}</span>
                      </div>
                      <div style={{ fontWeight: 700, fontSize: 24, color: COLOR.textMain, letterSpacing: "-1px", marginBottom: 8 }}>{m.title}</div>
                      <div style={{ color: COLOR.textMuted, fontSize: 16, lineHeight: 1.5 }}>{m.goal}</div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 40, height: 40, borderRadius: 20, border: `1px solid ${COLOR.grayBorder}`, color: COLOR.textMain, fontSize: 20, background: COLOR.white, flexShrink: 0, marginLeft: 24 }}>
                      {expandedMonth === m.num ? "−" : "＋"}
                    </div>
                  </button>

                  {expandedMonth === m.num && (
                    <div style={{ borderTop: `1px solid ${COLOR.grayBorder}`, padding: 40, background: COLOR.white }}>
                      {m.weeks.map(w => (
                        <div key={w.week} style={{ marginBottom: 40, paddingBottom: 40, borderBottom: `1px dotted ${COLOR.grayBorder}` }}>
                          <div style={{ fontWeight: 700, color: COLOR.textMain, marginBottom: 24, fontSize: 18, letterSpacing: "-0.5px" }}>
                            Week {w.week} <span style={{ fontFamily: "'Victor Serif', serif", fontStyle: "italic", fontWeight: 400, color: COLOR.textMuted, marginLeft: 8 }}>—  {w.focus}</span>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 32 }}>
                            <div>
                              <div style={{ fontSize: 11, color: COLOR.textMuted, fontWeight: 700, letterSpacing: "1px", marginBottom: 16, textTransform: "uppercase" }}>Topics</div>
                              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                                {w.topics.map((t, i) => <div key={i} style={{ fontSize: 15, color: COLOR.textMain, display: "flex", gap: 12, lineHeight: 1.5 }}><span style={{ color: COLOR.grayBorder }}>—</span> {t}</div>)}
                              </div>
                            </div>
                            <div>
                              <div style={{ fontSize: 11, color: COLOR.textMuted, fontWeight: 700, letterSpacing: "1px", marginBottom: 12, textTransform: "uppercase" }}>Daily Target</div>
                              <div style={{ fontSize: 15, marginBottom: 24, color: COLOR.textMain, fontWeight: 500 }}>{w.dailyTarget}</div>

                              <div style={{ fontSize: 11, color: COLOR.textMuted, fontWeight: 700, letterSpacing: "1px", marginBottom: 12, textTransform: "uppercase" }}>LeetCode</div>
                              <div style={{ fontSize: 15, color: COLOR.textMain, marginBottom: 24, fontWeight: 500 }}>{w.leetcode}</div>

                              <div style={{ fontSize: 11, color: COLOR.textMuted, fontWeight: 700, letterSpacing: "1px", marginBottom: 12, textTransform: "uppercase" }}>Content to Post</div>
                              <div style={{ fontSize: 15, fontFamily: "'Victor Serif', serif", fontStyle: "italic", color: COLOR.accent }}>"{w.content}"</div>
                            </div>
                          </div>
                        </div>
                      ))}
                      <div style={{ background: COLOR.grayLight, border: `1px solid ${COLOR.grayBorder}`, borderRadius: 12, padding: 32 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                          <span style={{ fontSize: 12, color: COLOR.textMain, fontWeight: 700, letterSpacing: "1px", textTransform: "uppercase" }}>Checkpoint target</span>
                        </div>
                        <div style={{ fontSize: 16, color: COLOR.textMuted, lineHeight: 1.6 }}>{m.checkpoint}</div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* DAILY SCHEDULE */}
        {activeTab === "Daily Schedule" && (
          <div>
            <SectionTitle>Daily Routine</SectionTitle>
            <Card style={{ padding: 24, background: COLOR.grayLight }}>
              <div style={{ fontSize: 15, color: COLOR.textMuted, fontWeight: 500 }}>7.5 hours deep work · 2 hours freelance · 1.5 hours physical · 7 hours recovery</div>
            </Card>

            <div style={{ marginTop: 40, borderLeft: `1px solid ${COLOR.grayBorder}`, marginLeft: 24, paddingLeft: 40 }}>
              {dailySchedule.map((slot, i) => (
                <div key={i} style={{ display: "flex", gap: 32, marginBottom: 24, alignItems: "flex-start", position: "relative" }}>
                  <div style={{ position: "absolute", left: -45, top: 4, width: 9, height: 9, borderRadius: 5, background: COLOR.white, border: `2px solid ${COLOR.textMuted}` }}></div>
                  <div style={{ minWidth: 80, fontWeight: 600, color: COLOR.textMuted, fontSize: 14, paddingTop: 0 }}>{slot.time}</div>
                  <div style={{ flex: 1, paddingBottom: 24, borderBottom: i !== dailySchedule.length - 1 ? `1px dotted ${COLOR.grayBorder}` : "none" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16, flexWrap: "wrap" }}>
                      <span style={{ fontSize: 16, color: COLOR.textMain, fontWeight: 500 }}>{slot.activity}</span>
                      <span style={{ fontSize: 13, color: COLOR.textMuted, fontWeight: 600, background: COLOR.grayLight, padding: "4px 12px", borderRadius: 20, letterSpacing: "0.5px" }}>{slot.duration}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <Card style={{ marginTop: 40, borderTop: `4px solid ${COLOR.textMuted}` }}>
              <div style={{ fontWeight: 700, color: COLOR.textMain, marginBottom: 16, fontSize: 16 }}>Strict Constants</div>
              <div style={{ fontSize: 15, lineHeight: 1.8, color: COLOR.textMuted }}>
                — Family / Relationship Time: Protect connection<br />
                — Rest (7h): Deprivation destroys algorithmic retention<br />
                — Physical Training: Health fuels mental clarity
              </div>
            </Card>
          </div>
        )}

        {/* TIMETABLE (NEW) */}
        {activeTab === "Timetable" && (
          <div>
            <SectionTitle>Corrected Protocol</SectionTitle>
            <Card style={{ padding: 24, background: COLOR.grayLight }}>
              <div style={{ fontSize: 14, color: COLOR.textMuted, fontWeight: 500, letterSpacing: "0.5px" }}>7h Study · 1h Content · 2h Gym · 1h Amma · 1.5h Personal · 7h Sleep</div>
            </Card>

            <div style={{ marginTop: 40, borderLeft: `1px solid ${COLOR.grayBorder}`, marginLeft: 24, paddingLeft: 40 }}>
              {newTimetable.map((slot, i) => (
                <div key={i} style={{ display: "flex", gap: 32, marginBottom: 32, alignItems: "flex-start", position: "relative" }}>
                  <div style={{ position: "absolute", left: -45, top: 4, width: 9, height: 9, borderRadius: 5, background: COLOR.white, border: `2px solid ${COLOR.textMuted}` }}></div>
                  <div style={{ minWidth: 80, fontWeight: 600, color: COLOR.textMuted, fontSize: 14, paddingTop: 0 }}>{slot.time}</div>
                  <div style={{ flex: 1, paddingBottom: 32, borderBottom: i !== newTimetable.length - 1 ? `1px dotted ${COLOR.grayBorder}` : "none" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
                        <span style={{ fontSize: 17, color: COLOR.textMain, fontWeight: 600 }}>{slot.activity}</span>
                        <span style={{ fontSize: 12, color: COLOR.textMuted, fontWeight: 700, background: COLOR.grayLight, padding: "4px 12px", borderRadius: 20, letterSpacing: "1px" }}>{slot.duration}</span>
                      </div>
                      <div style={{ fontSize: 15, color: COLOR.textMuted, lineHeight: 1.5 }}>{slot.desc}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <Card style={{ marginTop: 40, borderTop: `4px solid ${COLOR.accent}` }}>
              <div style={{ fontWeight: 700, color: COLOR.textMain, marginBottom: 16, fontSize: 16 }}>Execution Warning</div>
              <div style={{ fontSize: 15, lineHeight: 1.8, color: COLOR.textMuted }}>
                — <strong style={{ color: COLOR.textMain }}>7 Hours of study</strong> is the absolute limit before diminishing returns hit.<br />
                — <strong style={{ color: COLOR.textMain }}>Time with Amma</strong> is strictly blocked at 9:00 PM. Protect it fiercely.<br />
                — <strong style={{ color: COLOR.textMain }}>No Doomscrolling.</strong> 1:00 AM Lights Out is an immutable rule.
              </div>
            </Card>
          </div>
        )}

        {/* DSA TRACKER */}
        {activeTab === "DSA Tracker" && (
          <div>
            <SectionTitle>DSA Master Plan</SectionTitle>
            <div style={{ overflowX: "auto", border: `1px solid ${COLOR.grayBorder}`, borderRadius: 16, background: COLOR.white }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 15, textAlign: "left" }}>
                <thead>
                  <tr style={{ background: COLOR.grayLight }}>
                    {["Topic", "Easy", "Medium", "Hard", "Total", "Month", "Core Pattern"].map(h => (
                      <th key={h} style={{ padding: "20px 24px", color: COLOR.textMuted, fontWeight: 600, borderBottom: `1px solid ${COLOR.grayBorder}`, fontSize: 13, textTransform: "uppercase", letterSpacing: "1px" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {dsaTopics.map((row, i) => {
                    const total = row.easy + row.medium + row.hard;
                    return (
                      <tr key={i} style={{ borderBottom: `1px solid ${COLOR.grayBorder}` }}>
                        <td style={{ padding: "20px 24px", fontWeight: 600, color: COLOR.textMain }}>{row.topic}</td>
                        <td style={{ padding: "20px 24px", color: COLOR.textMuted }}>{row.easy}</td>
                        <td style={{ padding: "20px 24px", color: COLOR.textMain, fontWeight: 500 }}>{row.medium}</td>
                        <td style={{ padding: "20px 24px", color: COLOR.accent, fontWeight: 600 }}>{row.hard}</td>
                        <td style={{ padding: "20px 24px", color: COLOR.textMain, fontWeight: 700 }}>{total}</td>
                        <td style={{ padding: "20px 24px", color: COLOR.textMuted }}>0{row.month}</td>
                        <td style={{ padding: "20px 24px", color: COLOR.textMuted, fontSize: 14 }}>{row.pattern}</td>
                      </tr>
                    );
                  })}
                  <tr style={{ background: COLOR.grayLight }}>
                    <td style={{ padding: "24px", color: COLOR.textMain, fontWeight: 700, fontSize: 16 }}>TOTAL</td>
                    <td style={{ padding: "24px", color: COLOR.textMuted, fontWeight: 700 }}>{dsaTopics.reduce((a, b) => a + b.easy, 0)}</td>
                    <td style={{ padding: "24px", color: COLOR.textMain, fontWeight: 700 }}>{dsaTopics.reduce((a, b) => a + b.medium, 0)}</td>
                    <td style={{ padding: "24px", color: COLOR.accent, fontWeight: 700 }}>{dsaTopics.reduce((a, b) => a + b.hard, 0)}</td>
                    <td style={{ padding: "24px", color: COLOR.textMain, fontWeight: 700, fontSize: 18 }}>{dsaTopics.reduce((a, b) => a + b.easy + b.medium + b.hard, 0)}</td>
                    <td colSpan={2}></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <Card style={{ marginTop: 40 }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 32 }}>
                <div>
                  <div style={{ color: COLOR.textMain, fontWeight: 700, marginBottom: 16, fontSize: 16 }}>Priority Lists</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 12, color: COLOR.textMuted, fontSize: 15 }}>
                    <div>— Neetcode 150</div>
                    <div>— Blind 75</div>
                    <div>— Striver's A2Z Sheet</div>
                  </div>
                </div>
                <div>
                  <div style={{ color: COLOR.textMain, fontWeight: 700, marginBottom: 16, fontSize: 16 }}>Difficulty Progression</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 12, color: COLOR.textMuted, fontSize: 15 }}>
                    <div><strong style={{ color: COLOR.textMain }}>Month 2:</strong> 70% Easy / 30% Medium</div>
                    <div><strong style={{ color: COLOR.textMain }}>Month 3:</strong> 40% Easy / 60% Medium</div>
                    <div><strong style={{ color: COLOR.textMain }}>Month 4:</strong> 20% Easy / 70% Medium / 10% Hard</div>
                    <div><strong style={{ color: COLOR.textMain }}>Month 7:</strong> Focus on Weaknesses & Mocks</div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* PROJECTS */}
        {activeTab === "Projects" && (
          <div>
            <SectionTitle>Portfolio Architecture</SectionTitle>
            <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 32 }}>
              {projects.map(p => (
                <div key={p.num} style={{ background: COLOR.white, border: `1px solid ${COLOR.grayBorder}`, borderRadius: 16, padding: 40, boxShadow: "0 4px 24px rgba(17,17,17,0.02)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 16, marginBottom: 32 }}>
                    <div>
                      <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
                        <Tag filled>Project 0{p.num}</Tag>
                        <Tag>{p.difficulty}</Tag>
                      </div>
                      <h3 style={{ margin: "0 0 8px", fontSize: 24, fontWeight: 700, color: COLOR.textMain, letterSpacing: "-1px" }}>{p.title}</h3>
                      <div style={{ color: COLOR.textMuted, fontSize: 15 }}>{p.stack} <span style={{ margin: "0 8px" }}>·</span> {p.estimatedTime}</div>
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 40, paddingTop: 32, borderTop: `1px dotted ${COLOR.grayBorder}` }}>
                    <div>
                      <div style={{ fontSize: 12, color: COLOR.textMuted, fontWeight: 700, textTransform: "uppercase", marginBottom: 16, letterSpacing: "1px" }}>Architecture</div>
                      <div style={{ fontSize: 15, lineHeight: 1.6, color: COLOR.textMain, marginBottom: 24 }}>{p.whatToBuild}</div>

                      <div style={{ fontSize: 12, color: COLOR.accent, fontWeight: 700, textTransform: "uppercase", marginBottom: 12, letterSpacing: "1px" }}>Unique Differentiator</div>
                      <div style={{ fontSize: 15, color: COLOR.textMain, fontFamily: "'Victor Serif', serif", fontStyle: "italic" }}>{p.uniqueTwist}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: 12, color: COLOR.textMuted, fontWeight: 700, textTransform: "uppercase", marginBottom: 16, letterSpacing: "1px" }}>Demonstrated Skills</div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                        {p.skillsProved.map((s, i) => (
                          <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 15, color: COLOR.textMain }}>
                            <span style={{ color: COLOR.textMuted }}>—</span> {s}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <Card style={{ marginTop: 40, background: COLOR.grayLight, border: "none" }}>
              <div style={{ fontWeight: 700, color: COLOR.textMain, marginBottom: 16, fontSize: 16 }}>Deployment Protocol</div>
              <div style={{ fontSize: 15, lineHeight: 1.8, color: COLOR.textMuted }}>
                — Repositories without a detailed README are ignored by recruiters.<br />
                — Every project must be accessible via public URL.<br />
                — Pin your top 4 projects to your GitHub profile and add to LinkedIn Featured.
              </div>
            </Card>
          </div>
        )}

        {/* RESOURCES */}
        {activeTab === "Resources" && (
          <div>
            <SectionTitle>Minimal Resource Stack</SectionTitle>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))", gap: 32 }}>
              {resources.map((cat, i) => (
                <div key={i} style={{ background: COLOR.white, border: `1px solid ${COLOR.grayBorder}`, borderRadius: 16, padding: 32 }}>
                  <div style={{ fontWeight: 700, color: COLOR.textMain, marginBottom: 24, fontSize: 18, letterSpacing: "-0.5px" }}>{cat.category}</div>
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    {cat.items.map((item, j) => (
                      <div key={j} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 0", borderBottom: j < cat.items.length - 1 ? `1px dotted ${COLOR.grayBorder}` : "none", gap: 16 }}>
                        <div>
                          <div style={{ fontWeight: 500, fontSize: 15, color: COLOR.textMain, marginBottom: 4 }}>{item.name}</div>
                          <div style={{ color: COLOR.textMuted, fontSize: 13 }}>
                            <a href={item.url.startsWith("http") ? item.url : "https://" + item.url} target="_blank" rel="noreferrer" style={{ color: COLOR.textMain, textDecoration: "underline", textUnderlineOffset: 4 }}>
                              {item.url}
                            </a>
                          </div>
                        </div>
                        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "1px", background: COLOR.grayLight, padding: "4px 12px", borderRadius: 16, color: COLOR.textMuted }}>
                          {item.type}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CONTENT CALENDAR */}
        {activeTab === "Content Calendar" && (
          <div>
            <SectionTitle>7-Month Visibility Matrix</SectionTitle>
            <Card style={{ borderTop: `4px solid ${COLOR.textMain}` }}>
              <div style={{ fontSize: 16, lineHeight: 1.6, color: COLOR.textMuted }}>
                <strong style={{ color: COLOR.textMain }}>Execute the Feynman Method publicly.</strong> Pick the current month below to see daily content prompts mapped accurately to your weekly topics.
              </div>
            </Card>

            <div style={{ display: 'flex', gap: 12, marginTop: 40, overflowX: 'auto', paddingBottom: 16 }}>
              {months.map(m => (
                <button key={m.num} onClick={() => setActiveCalendarMonth(m.num)} style={{ padding: '12px 24px', borderRadius: 32, border: `1px solid ${COLOR.grayBorder}`, background: activeCalendarMonth === m.num ? COLOR.textMain : COLOR.white, color: activeCalendarMonth === m.num ? COLOR.white : COLOR.textMain, cursor: 'pointer', whiteSpace: 'nowrap', fontWeight: 600, fontSize: 14, fontFamily: 'inherit', transition: 'all 0.2s', outline: 'none' }}>Month {m.num}</button>
              ))}
            </div>

            <div style={{ marginTop: 24 }}>
              {months.find(m => m.num === activeCalendarMonth)?.weeks.map(w => (
                <div key={w.week} style={{ marginBottom: 64 }}>
                  <div style={{ fontSize: 20, fontWeight: 700, color: COLOR.textMain, marginBottom: 24, paddingBottom: 16, borderBottom: `1px dotted ${COLOR.grayBorder}`, letterSpacing: "-1px" }}>Week {w.week} <span style={{ fontFamily: "'Victor Serif', serif", fontStyle: "italic", fontWeight: 400, color: COLOR.textMuted, marginLeft: 8 }}>— {w.focus}</span></div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 16 }}>
                    {contentCalendar.map((d, i) => {
                      const topicToMention = w.topics[i % w.topics.length];
                      return (
                        <div key={i} style={{ display: "flex", alignItems: "stretch", background: COLOR.white, border: `1px solid ${COLOR.grayBorder}`, borderRadius: 12, overflow: "hidden" }}>
                          <div style={{ width: 120, background: COLOR.grayLight, padding: "24px", display: "flex", alignItems: "center", justifyContent: "center", borderRight: `1px solid ${COLOR.grayBorder}` }}>
                            <span style={{ fontWeight: 700, fontSize: 16, color: COLOR.textMain }}>{d.day}</span>
                          </div>
                          <div style={{ padding: "24px 32px", flex: 1, display: "flex", flexDirection: "column", gap: 8, justifyContent: "center" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                              <span style={{ fontSize: 18, fontWeight: 600, color: COLOR.textMain, letterSpacing: "-0.5px" }}>{d.theme}</span>
                              <span style={{ fontSize: 11, fontWeight: 700, background: COLOR.grayLight, padding: "4px 12px", borderRadius: 16, color: COLOR.textMuted, letterSpacing: "1px", textTransform: 'uppercase' }}>{d.platform}</span>
                            </div>
                            <div style={{ fontSize: 14, color: COLOR.textMuted }}>Format: {d.format}</div>
                            <div style={{ fontSize: 15, fontFamily: "'Victor Serif', serif", fontStyle: "italic", color: COLOR.accent, marginTop: 4 }}>
                              "{d.day === 'Monday' || d.day === 'Friday' ? `Reflecting on ${topicToMention}. ` : ''}{d.example}"
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CHECKLIST */}
        {activeTab === "Checklist" && (
          <div>
            <SectionTitle>7-Month Progression Protocol</SectionTitle>
            <Card style={{ background: COLOR.grayLight, border: "none", padding: 24, marginBottom: 40 }}>
              <div style={{ fontSize: 15, color: COLOR.textMuted, lineHeight: 1.6 }}>Your progress checks are <strong style={{ color: COLOR.textMain }}>saved securely in your browser's local state.</strong> Verify everything before moving to the next month to ensure continuous systemic growth.</div>
            </Card>

            {months.map(m => (
              <div key={m.num} style={{ background: COLOR.white, border: `1px solid ${COLOR.grayBorder}`, borderRadius: 16, padding: 32, marginBottom: 32, boxShadow: "0 4px 24px rgba(17,17,17,0.02)" }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
                  <div style={{ fontWeight: 700, color: COLOR.textMain, fontSize: 22, letterSpacing: "-0.5px" }}>Month 0{m.num}</div>
                  <div style={{ fontSize: 14, fontFamily: "'Victor Serif', serif", fontStyle: "italic", color: COLOR.accent }}>{m.title}</div>
                </div>

                {m.weeks.map(w => (
                  <div key={w.week} style={{ marginTop: 24, paddingLeft: 16, borderLeft: `1px dotted ${COLOR.grayBorder}` }}>
                    <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "1px", color: COLOR.textMuted, textTransform: "uppercase", marginBottom: 16 }}>Week {w.week} — {w.focus}</div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                      {w.topics.map((t, i) => {
                        const id = `m${m.num}-w${w.week}-t${i}`;
                        const isChecked = checkedItems[id];
                        return (
                          <label key={id} style={{ display: 'flex', alignItems: 'flex-start', gap: 16, cursor: 'pointer', transition: 'all 0.2s', opacity: isChecked ? 0.5 : 1 }}>
                            <div style={{ marginTop: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', width: 22, height: 22, border: `2px solid ${isChecked ? COLOR.textMain : COLOR.textMuted}`, background: isChecked ? COLOR.textMain : 'transparent', borderRadius: 4, transition: 'all 0.2s', flexShrink: 0 }}>
                              <input type="checkbox" checked={!!isChecked} onChange={() => toggleCheck(id)} style={{ position: 'absolute', opacity: 0, cursor: 'pointer' }} />
                              {isChecked && <span style={{ color: COLOR.white, fontSize: 14, fontWeight: 'bold' }}>✓</span>}
                            </div>
                            <span style={{ fontSize: 16, color: COLOR.textMain, textDecoration: isChecked ? 'line-through' : 'none', paddingTop: 1 }}>{t}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            ))}

            <SectionTitle style={{ marginTop: 64 }}>Final Job Readiness Criteria</SectionTitle>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 32, marginBottom: 64 }}>
              {finalChecklist.map((section, i) => (
                <div key={i} style={{ background: COLOR.white, border: `1px solid ${COLOR.grayBorder}`, borderRadius: 16, padding: 32 }}>
                  <div style={{ fontWeight: 700, color: COLOR.textMain, marginBottom: 24, fontSize: 18, letterSpacing: "-0.5px" }}>{section.category}</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    {section.items.map((item, j) => {
                      const id = `final-${i}-${j}`;
                      const isChecked = checkedItems[id];
                      return (
                        <label key={id} style={{ display: 'flex', alignItems: 'flex-start', gap: 16, cursor: 'pointer', transition: 'all 0.2s', opacity: isChecked ? 0.5 : 1 }}>
                          <div style={{ marginTop: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', width: 20, height: 20, border: `2px solid ${isChecked ? COLOR.textMain : COLOR.textMuted}`, background: isChecked ? COLOR.textMain : 'transparent', borderRadius: 4, transition: 'all 0.2s', flexShrink: 0 }}>
                            <input type="checkbox" checked={!!isChecked} onChange={() => toggleCheck(id)} style={{ position: 'absolute', opacity: 0, cursor: 'pointer' }} />
                            {isChecked && <span style={{ color: COLOR.white, fontSize: 12, fontWeight: 'bold' }}>✓</span>}
                          </div>
                          <span style={{ fontSize: 15, lineHeight: 1.5, color: COLOR.textMuted, textDecoration: isChecked ? 'line-through' : 'none', flex: 1 }}>{item}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <SectionTitle>Failure Vectors</SectionTitle>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {mistakes.map((m, i) => (
                <div key={i} style={{ background: COLOR.white, border: `1px solid ${COLOR.grayBorder}`, borderRadius: 12, padding: 24, display: "flex", flexDirection: "column", gap: 12 }}>
                  <div style={{ fontWeight: 700, color: COLOR.accent, fontSize: 15 }}>Risk: {m.mistake}</div>
                  <div style={{ fontSize: 15, color: COLOR.textMain, lineHeight: 1.5 }}>Correction: {m.fix}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
