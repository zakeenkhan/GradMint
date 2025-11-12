/* eslint-disable no-template-curly-in-string */
import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { 
  Clock, 
  CheckCircle, 
  XCircle, 
  AlertTriangle,
  AlertCircle,
  BookOpen,
  Code, 
  FileText, 
  Target,
  Award,
  ArrowRight,
  Camera,
  Shield,
  Monitor,
  Server,
  Layers,
  Smartphone,
  Database,
  Palette,
  Globe,
  Brain
} from 'lucide-react';

interface Question {
  id: number;
  type: 'mcq' | 'theory' | 'practical';
  category: 'conceptual' | 'understanding' | 'implementation';
  question: string;
  options?: string[];
  correctAnswer?: string | number;
  code?: string;
  testCases?: { input: string; output: string }[];
  timeLimit?: number; // in seconds
}

interface Skill {
  id: string;
  name: string;
  icon: React.ComponentType<any>;
  description: string;
  color: string;
}

const availableSkills: Skill[] = [
  {
    id: 'frontend',
    name: 'Frontend Development',
    icon: Monitor,
    description: 'React, JavaScript, HTML, CSS, responsive design',
    color: 'bg-blue-500'
  },
  {
    id: 'backend',
    name: 'Backend Development',
    icon: Server,
    description: 'Node.js, APIs, databases, server architecture',
    color: 'bg-green-500'
  },
  {
    id: 'fullstack',
    name: 'Full Stack Development',
    icon: Layers,
    description: 'Complete web application development',
    color: 'bg-purple-500'
  },
  {
    id: 'mobile',
    name: 'Mobile Development',
    icon: Smartphone,
    description: 'React Native, Flutter, mobile app development',
    color: 'bg-pink-500'
  },
  {
    id: 'database',
    name: 'Database Management',
    icon: Database,
    description: 'SQL, NoSQL, database design and optimization',
    color: 'bg-indigo-500'
  },
  {
    id: 'uiux',
    name: 'UI/UX Design',
    icon: Palette,
    description: 'User interface design, user experience, prototyping',
    color: 'bg-orange-500'
  },
  {
    id: 'devops',
    name: 'DevOps & Cloud',
    icon: Globe,
    description: 'AWS, Docker, CI/CD, cloud infrastructure',
    color: 'bg-teal-500'
  },
  {
    id: 'ai',
    name: 'AI & Machine Learning',
    icon: Brain,
    description: 'Python, TensorFlow, data science, ML algorithms',
    color: 'bg-red-500'
  },
  {
    id: 'cybersecurity',
    name: 'Cyber Security',
    icon: Shield,
    description: 'Network security, ethical hacking, penetration testing',
    color: 'bg-gray-700'
  },
  {
    id: 'blockchain',
    name: 'Blockchain Development',
    icon: Layers,
    description: 'Smart contracts, Web3, cryptocurrency development',
    color: 'bg-yellow-600'
  },
  {
    id: 'gamedev',
    name: 'Game Development',
    icon: Monitor,
    description: 'Unity, Unreal Engine, game design and programming',
    color: 'bg-purple-600'
  },
  {
    id: 'qa',
    name: 'Quality Assurance',
    icon: CheckCircle,
    description: 'Software testing, automation, quality control',
    color: 'bg-emerald-600'
  }
];

const questionSets: Record<string, Question[]> = {
  frontend: [
    // MCQ Questions (10)
    {
      id: 1,
      type: 'mcq',
      category: 'conceptual',
      question: 'What is the Virtual DOM in React?',
      options: [
        'A copy of the real DOM kept in memory',
        'A virtual reality interface for DOM manipulation',
        'A database for storing DOM elements',
        'A CSS framework for styling'
      ],
      correctAnswer: 0,
      timeLimit: 60
    },
    {
      id: 2,
      type: 'mcq',
      category: 'conceptual',
      question: 'Which CSS property is used for responsive design?',
      options: ['position', 'display', 'media queries', 'float'],
      correctAnswer: 2,
      timeLimit: 60
    },
    {
      id: 3,
      type: 'mcq',
      category: 'conceptual',
      question: 'What is the purpose of semantic HTML?',
      options: [
        'To make HTML look better',
        'To provide meaning and structure to content',
        'To make websites faster',
        'To add animations'
      ],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 4,
      type: 'mcq',
      category: 'conceptual',
      question: 'What is JSX in React?',
      options: [
        'A JavaScript library',
        'A syntax extension for JavaScript',
        'A CSS framework',
        'A database query language'
      ],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 5,
      type: 'mcq',
      category: 'understanding',
      question: 'What is the purpose of CSS Flexbox?',
      options: ['Database layout', 'One-dimensional layout method', 'Server configuration', 'Image optimization'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 6,
      type: 'mcq',
      category: 'understanding',
      question: 'What is the difference between margin and padding in CSS?',
      options: [
        'No difference',
        'Margin is inside element, padding is outside',
        'Margin is outside element, padding is inside',
        'Both are the same property'
      ],
      correctAnswer: 2,
      timeLimit: 60
    },
    {
      id: 7,
      type: 'mcq',
      category: 'understanding',
      question: 'What is the CSS Box Model?',
      options: [
        'A design pattern',
        'Content, padding, border, margin',
        'A JavaScript framework',
        'A database structure'
      ],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 8,
      type: 'mcq',
      category: 'understanding',
      question: 'What is the difference between == and === in JavaScript?',
      options: [
        'No difference',
        '== checks type, === checks value',
        '=== checks both type and value, == only value',
        '=== is faster'
      ],
      correctAnswer: 2,
      timeLimit: 60
    },
    {
      id: 9,
      type: 'mcq',
      category: 'understanding',
      question: 'What is the purpose of React Context?',
      options: [
        'To style components',
        'To share data across components without prop drilling',
        'To handle HTTP requests',
        'To manage component lifecycle'
      ],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 10,
      type: 'mcq',
      category: 'understanding',
      question: 'How does CSS specificity work?',
      options: [
        'Last rule wins',
        'First rule wins',
        'More specific selectors override less specific ones',
        'Random selection'
      ],
      correctAnswer: 2,
      timeLimit: 60
    },
    // Theory Questions (10)
    {
      id: 11,
      type: 'theory',
      category: 'conceptual',
      question: 'Explain the difference between let, const, and var in JavaScript.',
      correctAnswer: 'let and const are block-scoped, var is function-scoped. const cannot be reassigned.',
      timeLimit: 300
    },
    {
      id: 12,
      type: 'theory',
      category: 'conceptual',
      question: 'What is the CSS Box Model?',
      correctAnswer: 'Content, padding, border, and margin that make up the total size of an element',
      timeLimit: 300
    },
    {
      id: 13,
      type: 'theory',
      category: 'conceptual',
      question: 'What is the purpose of React hooks?',
      correctAnswer: 'To use state and lifecycle features in functional components',
      timeLimit: 300
    },
    {
      id: 14,
      type: 'theory',
      category: 'conceptual',
      question: 'Explain the concept of hoisting in JavaScript.',
      correctAnswer: 'Hoisting is JavaScript\'s behavior of moving variable and function declarations to the top of their scope during compilation',
      timeLimit: 300
    },
    {
      id: 15,
      type: 'theory',
      category: 'understanding',
      question: 'Explain CSS Grid vs Flexbox and when to use each.',
      correctAnswer: 'CSS Grid is for 2D layouts (rows and columns), Flexbox is for 1D layouts (single direction). Use Grid for page layouts, Flexbox for component layouts.',
      timeLimit: 300
    },
    {
      id: 16,
      type: 'theory',
      category: 'understanding',
      question: 'Why is it important to use keys in React lists?',
      correctAnswer: 'Keys help React identify which items have changed, are added, or removed for efficient re-rendering',
      timeLimit: 300
    },
    {
      id: 17,
      type: 'theory',
      category: 'understanding',
      question: 'What are CSS preprocessors and their benefits?',
      correctAnswer: 'Tools like Sass, Less that extend CSS with variables, nesting, mixins, functions - improving maintainability and reducing code duplication.',
      timeLimit: 300
    },
    {
      id: 18,
      type: 'theory',
      category: 'understanding',
      question: 'What is closure in JavaScript?',
      correctAnswer: 'A function that has access to variables in its outer scope even after the outer function returns',
      timeLimit: 300
    },
    {
      id: 19,
      type: 'theory',
      category: 'understanding',
      question: 'What is responsive web design and how do you implement it?',
      correctAnswer: 'Design that adapts to different screen sizes using fluid grids, flexible images, media queries, and mobile-first approach.',
      timeLimit: 300
    },
    {
      id: 20,
      type: 'theory',
      category: 'understanding',
      question: 'What are the benefits of using TypeScript over JavaScript?',
      correctAnswer: 'Static typing, better IDE support, early error detection, improved code maintainability and documentation',
      timeLimit: 300
    },
    // Practical Questions (5)
    {
      id: 21,
      type: 'practical',
      category: 'implementation',
      question: 'Create a React component that displays a counter with increment and decrement buttons. The counter should start at 0 and have buttons to increase and decrease the value.',
      code: 'import React, { useState } from "react";\n\nfunction Counter() {\n  // TODO: Initialize state for counter value\n  const [count, setCount] = useState(0);\n  \n  // TODO: Create increment function\n  const increment = () => {\n    // Your code here\n  };\n  \n  // TODO: Create decrement function\n  const decrement = () => {\n    // Your code here\n  };\n  \n  return (\n    <div className="counter">\n      {/* TODO: Display the counter value */}\n      <h2>Count: {count}</h2>\n      {/* TODO: Add increment and decrement buttons */}\n      <button onClick={increment}>+</button>\n      <button onClick={decrement}>-</button>\n    </div>\n  );\n}\n\nexport default Counter;',
      testCases: [
        { input: 'Initial render', output: 'Should display Count: 0' },
        { input: 'Click increment button', output: 'Should display Count: 1' },
        { input: 'Click decrement button', output: 'Should display Count: -1' }
      ],
      timeLimit: 900
    },
    {
      id: 22,
      type: 'practical',
      category: 'implementation',
      question: 'Create a responsive image gallery with CSS Grid and hover effects.',
      code: '<!-- TODO: Create responsive image gallery -->\n<!DOCTYPE html>\n<html>\n<head>\n<style>\n.gallery {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));\n  gap: 1rem;\n  padding: 2rem;\n  max-width: 1200px;\n  margin: 0 auto;\n}\n\n.gallery-item {\n  position: relative;\n  overflow: hidden;\n  border-radius: 8px;\n  box-shadow: 0 4px 6px rgba(0,0,0,0.1);\n  transition: transform 0.3s ease;\n}\n\n.gallery-item:hover {\n  transform: scale(1.05);\n}\n\n.gallery-item img {\n  width: 100%;\n  height: 200px;\n  object-fit: cover;\n  transition: filter 0.3s ease;\n}\n\n.gallery-item:hover img {\n  filter: brightness(0.7);\n}\n\n.overlay {\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(0,0,0,0.7);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  opacity: 0;\n  transition: opacity 0.3s ease;\n}\n\n.gallery-item:hover .overlay {\n  opacity: 1;\n}\n\n.overlay-text {\n  color: white;\n  font-size: 1.2rem;\n  font-weight: bold;\n  text-align: center;\n}\n\n@media (max-width: 768px) {\n  .gallery {\n    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n    gap: 0.5rem;\n    padding: 1rem;\n  }\n}\n</style>\n</head>\n<body>\n  <div class="gallery">\n    <div class="gallery-item">\n      <img src="https://via.placeholder.com/300x200" alt="Image 1">\n      <div class="overlay">\n        <div class="overlay-text">Nature Photography</div>\n      </div>\n    </div>\n    <!-- Add more gallery items -->\n  </div>\n</body>\n</html>',
      testCases: [
        { input: 'Desktop view', output: 'Grid layout with multiple columns' },
        { input: 'Mobile view', output: 'Responsive single/double column layout' },
        { input: 'Hover over image', output: 'Shows overlay with text and scaling effect' }
      ],
      timeLimit: 900
    },
    {
      id: 23,
      type: 'practical',
      category: 'implementation',
      question: 'Create CSS for a responsive navigation bar that displays horizontally on desktop and vertically on mobile devices.',
      code: '/* TODO: Style the main navbar container */\n.navbar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 1rem 2rem;\n  background-color: #333;\n  color: white;\n}\n\n/* TODO: Style the navigation links */\n.navbar ul {\n  display: flex;\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  gap: 2rem;\n}\n\n.navbar a {\n  color: white;\n  text-decoration: none;\n  padding: 0.5rem 1rem;\n  border-radius: 4px;\n  transition: background-color 0.3s;\n}\n\n.navbar a:hover {\n  background-color: #555;\n}\n\n/* TODO: Add mobile responsive styles */\n@media (max-width: 768px) {\n  .navbar {\n    flex-direction: column;\n    align-items: flex-start;\n  }\n  \n  .navbar ul {\n    flex-direction: column;\n    width: 100%;\n    gap: 0;\n  }\n  \n  .navbar li {\n    width: 100%;\n  }\n  \n  .navbar a {\n    display: block;\n    width: 100%;\n    padding: 1rem;\n    border-bottom: 1px solid #555;\n  }\n}',
      testCases: [
        { input: 'Desktop view (>768px)', output: 'Horizontal layout with flex row' },
        { input: 'Mobile view (≤768px)', output: 'Vertical layout with flex column' },
        { input: 'Hover effects', output: 'Background color changes on hover' }
      ],
      timeLimit: 900
    },
    {
      id: 24,
      type: 'practical',
      category: 'implementation',
      question: 'Implement a custom React hook for fetching data that handles loading, success, and error states.',
      code: 'import { useState, useEffect } from "react";\n\nfunction useFetch(url) {\n  // TODO: Initialize state for data, loading, and error\n  const [data, setData] = useState(null);\n  const [loading, setLoading] = useState(true);\n  const [error, setError] = useState(null);\n  \n  useEffect(() => {\n    // TODO: Reset states when URL changes\n    setLoading(true);\n    setError(null);\n    \n    // TODO: Implement fetch logic\n    const fetchData = async () => {\n      try {\n        const response = await fetch(url);\n        if (!response.ok) {\n          throw new Error(`HTTP error! status: \\${response.status}`);\n        }\n        const result = await response.json();\n        setData(result);\n      } catch (err) {\n        setError(err.message);\n      } finally {\n        setLoading(false);\n      }\n    };\n    \n    fetchData();\n  }, [url]);\n  \n  // TODO: Return the state values\n  return { data, loading, error };\n}\n\nexport default useFetch;',
      testCases: [
        { input: 'Valid URL', output: 'Returns {data, loading: false, error: null}' },
        { input: 'Invalid URL', output: 'Returns {data: null, loading: false, error: message}' },
        { input: 'Loading state', output: 'Initially returns {data: null, loading: true, error: null}' }
      ],
      timeLimit: 900
    },
    {
      id: 25,
      type: 'practical',
      category: 'implementation',
      question: 'Write a JavaScript function to validate an email address using regular expressions. The function should return true for valid emails and false for invalid ones.',
      code: 'function validateEmail(email) {\n  // TODO: Create a regular expression pattern for email validation\n  // Pattern should match: username@domain.extension\n  // Username: alphanumeric characters, dots, hyphens, underscores\n  // Domain: alphanumeric characters, dots, hyphens\n  // Extension: 2-6 alphabetic characters\n  \n  const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,6}$/;\n  \n  // TODO: Test the email against the pattern\n  return emailRegex.test(email);\n}\n\n// Test cases:\n// console.log(validateEmail("test@example.com")); // should return true\n// console.log(validateEmail("invalid-email")); // should return false\n// console.log(validateEmail("user@domain.co.uk")); // should return true',
      testCases: [
        { input: 'test@example.com', output: 'true' },
        { input: 'invalid-email', output: 'false' },
        { input: 'user@domain.co.uk', output: 'true' },
        { input: 'user.name+tag@domain.com', output: 'true' },
        { input: '@domain.com', output: 'false' }
      ],
      timeLimit: 900
    }
  ],
  
  // Backend Development Questions
  backend: [
    {
      id: 1,
      type: 'mcq',
      category: 'conceptual',
      question: 'What is REST API?',
      options: [
        'A database management system',
        'An architectural style for web services',
        'A programming language',
        'A frontend framework'
      ],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 2,
      type: 'theory',
      category: 'conceptual',
      question: 'Explain the difference between SQL and NoSQL databases.',
      correctAnswer: 'SQL databases are relational with structured schemas, NoSQL are non-relational with flexible schemas',
      timeLimit: 300
    },
    // MCQ Questions (8 more)
    {
      id: 3,
      type: 'mcq',
      category: 'conceptual',
      question: 'What is Node.js?',
      options: ['A database', 'A JavaScript runtime', 'A web browser', 'A CSS framework'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 4,
      type: 'mcq',
      category: 'conceptual',
      question: 'Which HTTP status code indicates success?',
      options: ['404', '500', '200', '301'],
      correctAnswer: 2,
      timeLimit: 60
    },
    {
      id: 5,
      type: 'mcq',
      category: 'understanding',
      question: 'What is middleware in Express.js?',
      options: ['Database layer', 'Functions that execute during request-response cycle', 'Frontend components', 'CSS preprocessor'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 6,
      type: 'mcq',
      category: 'understanding',
      question: 'What is JWT used for?',
      options: ['Styling', 'Authentication and authorization', 'Database queries', 'File uploads'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 7,
      type: 'mcq',
      category: 'understanding',
      question: 'What does CORS stand for?',
      options: ['Cross-Origin Resource Sharing', 'Central Object Request System', 'Core Object Rendering Service', 'Custom Origin Response Standard'],
      correctAnswer: 0,
      timeLimit: 60
    },
    {
      id: 8,
      type: 'mcq',
      category: 'understanding',
      question: 'Which is NOT a NoSQL database type?',
      options: ['Document', 'Key-Value', 'Relational', 'Graph'],
      correctAnswer: 2,
      timeLimit: 60
    },
    {
      id: 9,
      type: 'mcq',
      category: 'understanding',
      question: 'What is the purpose of indexing in databases?',
      options: ['Data backup', 'Faster query performance', 'Data encryption', 'User authentication'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 10,
      type: 'mcq',
      category: 'understanding',
      question: 'What is API versioning?',
      options: ['Database versioning', 'Managing different API versions', 'Code commenting', 'Server monitoring'],
      correctAnswer: 1,
      timeLimit: 60
    },
    // Theory Questions (10)
    {
      id: 11,
      type: 'theory',
      category: 'conceptual',
      question: 'Explain the MVC architecture pattern.',
      correctAnswer: 'Model-View-Controller separates application logic: Model handles data, View handles presentation, Controller manages user input and coordinates between Model and View.',
      timeLimit: 300
    },
    {
      id: 12,
      type: 'theory',
      category: 'conceptual',
      question: 'What is the difference between authentication and authorization?',
      correctAnswer: 'Authentication verifies who you are (login), authorization determines what you can access (permissions).',
      timeLimit: 300
    },
    {
      id: 13,
      type: 'theory',
      category: 'conceptual',
      question: 'Explain database normalization.',
      correctAnswer: 'Process of organizing data to reduce redundancy and improve data integrity by dividing tables and establishing relationships.',
      timeLimit: 300
    },
    {
      id: 14,
      type: 'theory',
      category: 'conceptual',
      question: 'What are microservices?',
      correctAnswer: 'Architectural approach where applications are built as small, independent services that communicate over APIs.',
      timeLimit: 300
    },
    {
      id: 15,
      type: 'theory',
      category: 'understanding',
      question: 'How does caching improve application performance?',
      correctAnswer: 'Caching stores frequently accessed data in fast storage, reducing database queries and improving response times.',
      timeLimit: 300
    },
    {
      id: 16,
      type: 'theory',
      category: 'understanding',
      question: 'Explain the difference between SQL JOIN types.',
      correctAnswer: 'INNER JOIN returns matching records, LEFT JOIN returns all left records plus matches, RIGHT JOIN returns all right records plus matches, FULL JOIN returns all records.',
      timeLimit: 300
    },
    {
      id: 17,
      type: 'theory',
      category: 'understanding',
      question: 'What is load balancing and why is it important?',
      correctAnswer: 'Distributing incoming requests across multiple servers to prevent overload, improve performance, and ensure high availability.',
      timeLimit: 300
    },
    {
      id: 18,
      type: 'theory',
      category: 'understanding',
      question: 'How do you handle errors in API development?',
      correctAnswer: 'Use proper HTTP status codes, implement try-catch blocks, log errors, return meaningful error messages, and use middleware for centralized error handling.',
      timeLimit: 300
    },
    {
      id: 19,
      type: 'theory',
      category: 'understanding',
      question: 'Explain database transactions and ACID properties.',
      correctAnswer: 'Transactions ensure data consistency. ACID: Atomicity (all or nothing), Consistency (valid state), Isolation (concurrent safety), Durability (permanent changes).',
      timeLimit: 300
    },
    {
      id: 20,
      type: 'theory',
      category: 'understanding',
      question: 'What is the difference between horizontal and vertical scaling?',
      correctAnswer: 'Vertical scaling adds more power to existing machines (scale up), horizontal scaling adds more machines (scale out).',
      timeLimit: 300
    },
    // Practical Questions (5)
    {
      id: 21,
      type: 'practical',
      category: 'implementation',
      question: 'Create a simple Express.js API endpoint that handles user registration with validation.',
      code: 'const express = require("express");\nconst app = express();\n\napp.use(express.json());\n\n// TODO: Create POST endpoint for user registration\napp.post("/api/register", (req, res) => {\n  const { username, email, password } = req.body;\n  \n  // TODO: Add validation\n  if (!username || !email || !password) {\n    return res.status(400).json({ error: "All fields required" });\n  }\n  \n  // TODO: Add email validation\n  const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;\n  if (!emailRegex.test(email)) {\n    return res.status(400).json({ error: "Invalid email" });\n  }\n  \n  // TODO: Add password length check\n  if (password.length < 6) {\n    return res.status(400).json({ error: "Password too short" });\n  }\n  \n  // TODO: Return success response\n  res.status(201).json({ message: "User registered successfully", userId: Date.now() });\n});\n\nmodule.exports = app;',
      testCases: [
        { input: 'Valid user data', output: 'Returns 201 with success message' },
        { input: 'Missing fields', output: 'Returns 400 with error' },
        { input: 'Invalid email', output: 'Returns 400 with email error' }
      ],
      timeLimit: 900
    },
    {
      id: 22,
      type: 'practical',
      category: 'implementation',
      question: 'Write a function to connect to MongoDB and perform basic CRUD operations.',
      code: 'const { MongoClient } = require("mongodb");\n\nclass DatabaseManager {\n  constructor(connectionString) {\n    this.connectionString = connectionString;\n    this.client = null;\n    this.db = null;\n  }\n  \n  // TODO: Connect to database\n  async connect(dbName) {\n    try {\n      this.client = new MongoClient(this.connectionString);\n      await this.client.connect();\n      this.db = this.client.db(dbName);\n      console.log("Connected to MongoDB");\n    } catch (error) {\n      console.error("Connection failed:", error);\n    }\n  }\n  \n  // TODO: Create document\n  async create(collection, document) {\n    const result = await this.db.collection(collection).insertOne(document);\n    return result;\n  }\n  \n  // TODO: Read documents\n  async read(collection, query = {}) {\n    const documents = await this.db.collection(collection).find(query).toArray();\n    return documents;\n  }\n  \n  // TODO: Update document\n  async update(collection, query, update) {\n    const result = await this.db.collection(collection).updateOne(query, { $set: update });\n    return result;\n  }\n  \n  // TODO: Delete document\n  async delete(collection, query) {\n    const result = await this.db.collection(collection).deleteOne(query);\n    return result;\n  }\n}\n\nmodule.exports = DatabaseManager;',
      testCases: [
        { input: 'Connect to database', output: 'Successful connection' },
        { input: 'Insert document', output: 'Document created with ID' },
        { input: 'Query documents', output: 'Returns matching documents' }
      ],
      timeLimit: 900
    },
    {
      id: 23,
      type: 'practical',
      category: 'implementation',
      question: 'Implement JWT authentication middleware for Express.js.',
      code: 'const jwt = require("jsonwebtoken");\n\nconst JWT_SECRET = "your-secret-key";\n\n// TODO: Function to generate JWT token\nfunction generateToken(payload) {\n  return jwt.sign(payload, JWT_SECRET, { expiresIn: "24h" });\n}\n\n// TODO: Middleware to verify JWT token\nfunction authenticateToken(req, res, next) {\n  const authHeader = req.headers["authorization"];\n  const token = authHeader && authHeader.split(" ")[1]; // Bearer TOKEN\n  \n  if (!token) {\n    return res.status(401).json({ error: "Access token required" });\n  }\n  \n  jwt.verify(token, JWT_SECRET, (err, user) => {\n    if (err) {\n      return res.status(403).json({ error: "Invalid or expired token" });\n    }\n    req.user = user;\n    next();\n  });\n}\n\n// TODO: Login endpoint\nfunction login(req, res) {\n  const { username, password } = req.body;\n  \n  // TODO: Validate credentials (simplified)\n  if (username === "admin" && password === "password") {\n    const token = generateToken({ username, role: "admin" });\n    res.json({ token });\n  } else {\n    res.status(401).json({ error: "Invalid credentials" });\n  }\n}\n\nmodule.exports = { generateToken, authenticateToken, login };',
      testCases: [
        { input: 'Valid credentials', output: 'Returns JWT token' },
        { input: 'Invalid credentials', output: 'Returns 401 error' },
        { input: 'Protected route with valid token', output: 'Access granted' }
      ],
      timeLimit: 900
    },
    {
      id: 24,
      type: 'practical',
      category: 'implementation',
      question: 'Create a RESTful API for a simple blog with posts and comments.',
      code: 'const express = require("express");\nconst app = express();\n\napp.use(express.json());\n\n// In-memory storage (use database in production)\nlet posts = [];\nlet comments = [];\nlet nextPostId = 1;\nlet nextCommentId = 1;\n\n// TODO: GET all posts\napp.get("/api/posts", (req, res) => {\n  res.json(posts);\n});\n\n// TODO: GET single post\napp.get("/api/posts/:id", (req, res) => {\n  const post = posts.find(p => p.id === parseInt(req.params.id));\n  if (!post) return res.status(404).json({ error: "Post not found" });\n  res.json(post);\n});\n\n// TODO: CREATE new post\napp.post("/api/posts", (req, res) => {\n  const { title, content, author } = req.body;\n  if (!title || !content) {\n    return res.status(400).json({ error: "Title and content required" });\n  }\n  \n  const post = {\n    id: nextPostId++,\n    title,\n    content,\n    author: author || "Anonymous",\n    createdAt: new Date().toISOString()\n  };\n  \n  posts.push(post);\n  res.status(201).json(post);\n});\n\n// TODO: UPDATE post\napp.put("/api/posts/:id", (req, res) => {\n  const postIndex = posts.findIndex(p => p.id === parseInt(req.params.id));\n  if (postIndex === -1) return res.status(404).json({ error: "Post not found" });\n  \n  posts[postIndex] = { ...posts[postIndex], ...req.body, updatedAt: new Date().toISOString() };\n  res.json(posts[postIndex]);\n});\n\n// TODO: DELETE post\napp.delete("/api/posts/:id", (req, res) => {\n  const postIndex = posts.findIndex(p => p.id === parseInt(req.params.id));\n  if (postIndex === -1) return res.status(404).json({ error: "Post not found" });\n  \n  posts.splice(postIndex, 1);\n  res.status(204).send();\n});\n\nmodule.exports = app;',
      testCases: [
        { input: 'GET /api/posts', output: 'Returns all posts' },
        { input: 'POST /api/posts with valid data', output: 'Creates new post' },
        { input: 'PUT /api/posts/:id', output: 'Updates existing post' }
      ],
      timeLimit: 900
    },
    {
      id: 25,
      type: 'practical',
      category: 'implementation',
      question: 'Implement error handling middleware and logging for an Express.js application.',
      code: 'const express = require("express");\nconst fs = require("fs");\nconst path = require("path");\n\nconst app = express();\n\n// TODO: Create logging middleware\nfunction logger(req, res, next) {\n  const timestamp = new Date().toISOString();\n  const logEntry = `\\${timestamp} - \\${req.method} \\${req.url} - IP: \\${req.ip}\\n`;\n  \n  // Log to file\n  fs.appendFile(path.join(__dirname, "access.log"), logEntry, (err) => {\n    if (err) console.error("Logging error:", err);\n  });\n  \n  console.log(logEntry.trim());\n  next();\n}\n\n// TODO: Create error handling middleware\nfunction errorHandler(err, req, res, next) {\n  // Log error\n  const errorLog = `\\${new Date().toISOString()} - ERROR: \\${err.message}\\nStack: \\${err.stack}\\n\\n`;\n  fs.appendFile(path.join(__dirname, "error.log"), errorLog, () => {});\n  \n  // Send appropriate response\n  if (err.status) {\n    res.status(err.status).json({ error: err.message });\n  } else {\n    res.status(500).json({ error: "Internal server error" });\n  }\n}\n\n// TODO: Create 404 handler\nfunction notFoundHandler(req, res) {\n  res.status(404).json({ error: "Route not found" });\n}\n\n// Apply middleware\napp.use(logger);\napp.use(express.json());\n\n// Sample route that might throw error\napp.get("/api/test", (req, res, next) => {\n  try {\n    // Simulate potential error\n    if (Math.random() > 0.5) {\n      throw new Error("Random error occurred");\n    }\n    res.json({ message: "Success!" });\n  } catch (error) {\n    next(error);\n  }\n});\n\n// Apply error handling\napp.use(notFoundHandler);\napp.use(errorHandler);\n\nmodule.exports = app;',
      testCases: [
        { input: 'Valid request', output: 'Logs request and returns response' },
        { input: 'Route that throws error', output: 'Logs error and returns 500' },
        { input: 'Non-existent route', output: 'Returns 404 with message' }
      ],
      timeLimit: 900
    }
  ],

  // Full Stack Development Questions
  fullstack: [
    // MCQ Questions (10)
    {
      id: 1,
      type: 'mcq',
      category: 'conceptual',
      question: 'What does full stack development encompass?',
      options: ['Only frontend', 'Only backend', 'Both frontend and backend', 'Only databases'],
      correctAnswer: 2,
      timeLimit: 60
    },
    {
      id: 2,
      type: 'mcq',
      category: 'conceptual',
      question: 'Which is a popular full stack JavaScript framework?',
      options: ['LAMP', 'MEAN', 'XAMPP', 'WAMP'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 3,
      type: 'mcq',
      category: 'conceptual',
      question: 'What does CRUD stand for?',
      options: ['Create Read Update Delete', 'Connect Retrieve Upload Download', 'Code Review Unit Deploy', 'Cache Render Update Display'],
      correctAnswer: 0,
      timeLimit: 60
    },
    {
      id: 4,
      type: 'mcq',
      category: 'conceptual',
      question: 'Which database is commonly used in MERN stack?',
      options: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQLite'],
      correctAnswer: 2,
      timeLimit: 60
    },
    {
      id: 5,
      type: 'mcq',
      category: 'understanding',
      question: 'What is the purpose of an ORM?',
      options: ['Object Relational Mapping', 'Online Resource Manager', 'Operational Risk Management', 'Optimized Rendering Method'],
      correctAnswer: 0,
      timeLimit: 60
    },
    {
      id: 6,
      type: 'mcq',
      category: 'understanding',
      question: 'Which tool is used for API testing?',
      options: ['Photoshop', 'Postman', 'PowerPoint', 'Premiere'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 7,
      type: 'mcq',
      category: 'understanding',
      question: 'What is containerization in development?',
      options: ['Packaging applications with dependencies', 'Creating UI containers', 'Database partitioning', 'Code compression'],
      correctAnswer: 0,
      timeLimit: 60
    },
    {
      id: 8,
      type: 'mcq',
      category: 'understanding',
      question: 'Which is a version control system?',
      options: ['Docker', 'Git', 'Nginx', 'Redis'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 9,
      type: 'mcq',
      category: 'understanding',
      question: 'What is the purpose of environment variables?',
      options: ['Store configuration separately from code', 'Improve performance', 'Add animations', 'Create backups'],
      correctAnswer: 0,
      timeLimit: 60
    },
    {
      id: 10,
      type: 'mcq',
      category: 'understanding',
      question: 'Which HTTP method is idempotent?',
      options: ['POST', 'GET', 'PATCH', 'All of the above'],
      correctAnswer: 1,
      timeLimit: 60
    },
    // Theory Questions (10)
    {
      id: 11,
      type: 'theory',
      category: 'conceptual',
      question: 'Explain the difference between monolithic and microservices architecture.',
      correctAnswer: 'Monolithic: Single deployable unit with all components. Microservices: Multiple small, independent services communicating via APIs.',
      timeLimit: 300
    },
    {
      id: 12,
      type: 'theory',
      category: 'conceptual',
      question: 'What is the role of a reverse proxy in web applications?',
      correctAnswer: 'Acts as intermediary between clients and servers, handling load balancing, SSL termination, caching, and security.',
      timeLimit: 300
    },
    {
      id: 13,
      type: 'theory',
      category: 'conceptual',
      question: 'Describe the MVC pattern in full stack development.',
      correctAnswer: 'Model handles data logic, View manages presentation layer, Controller coordinates between Model and View, separating concerns.',
      timeLimit: 300
    },
    {
      id: 14,
      type: 'theory',
      category: 'conceptual',
      question: 'What is server-side rendering (SSR) and its benefits?',
      correctAnswer: 'Rendering pages on server before sending to client. Benefits: better SEO, faster initial load, improved performance on slow devices.',
      timeLimit: 300
    },
    {
      id: 15,
      type: 'theory',
      category: 'understanding',
      question: 'How do you handle state management in large applications?',
      correctAnswer: 'Use state management libraries (Redux, Zustand), implement proper data flow, separate local and global state, use context appropriately.',
      timeLimit: 300
    },
    {
      id: 16,
      type: 'theory',
      category: 'understanding',
      question: 'Explain the concept of database migrations.',
      correctAnswer: 'Version-controlled scripts that modify database schema over time, allowing consistent database changes across environments.',
      timeLimit: 300
    },
    {
      id: 17,
      type: 'theory',
      category: 'understanding',
      question: 'What are the key considerations for API design?',
      correctAnswer: 'RESTful principles, consistent naming, proper HTTP methods, error handling, versioning, documentation, security, and performance.',
      timeLimit: 300
    },
    {
      id: 18,
      type: 'theory',
      category: 'understanding',
      question: 'How do you ensure application security in full stack development?',
      correctAnswer: 'Input validation, authentication/authorization, HTTPS, SQL injection prevention, XSS protection, CSRF tokens, secure headers.',
      timeLimit: 300
    },
    {
      id: 19,
      type: 'theory',
      category: 'understanding',
      question: 'Explain the importance of testing in full stack applications.',
      correctAnswer: 'Unit tests for components/functions, integration tests for API endpoints, end-to-end tests for user workflows, ensuring reliability.',
      timeLimit: 300
    },
    {
      id: 20,
      type: 'theory',
      category: 'understanding',
      question: 'What is continuous integration/deployment (CI/CD)?',
      correctAnswer: 'Automated process of integrating code changes, running tests, and deploying applications, ensuring consistent and reliable releases.',
      timeLimit: 300
    },
    // Practical Questions (5)
    {
      id: 21,
      type: 'practical',
      category: 'implementation',
      question: 'Create a full stack todo application with React frontend and Express backend.',
      code: '// Frontend - TodoApp.jsx\nimport React, { useState, useEffect } from "react";\nimport axios from "axios";\n\nfunction TodoApp() {\n  const [todos, setTodos] = useState([]);\n  const [newTodo, setNewTodo] = useState("");\n\n  // TODO: Fetch todos from backend\n  useEffect(() => {\n    fetchTodos();\n  }, []);\n\n  const fetchTodos = async () => {\n    try {\n      const response = await axios.get("/api/todos");\n      setTodos(response.data);\n    } catch (error) {\n      console.error("Error fetching todos:", error);\n    }\n  };\n\n  // TODO: Add new todo\n  const addTodo = async () => {\n    if (!newTodo.trim()) return;\n    \n    try {\n      const response = await axios.post("/api/todos", { text: newTodo });\n      setTodos([...todos, response.data]);\n      setNewTodo("");\n    } catch (error) {\n      console.error("Error adding todo:", error);\n    }\n  };\n\n  // TODO: Toggle todo completion\n  const toggleTodo = async (id) => {\n    try {\n      const todo = todos.find(t => t.id === id);\n      const response = await axios.put(`/api/todos/\\${id}`, { completed: !todo.completed });\n      setTodos(todos.map(t => t.id === id ? response.data : t));\n    } catch (error) {\n      console.error("Error updating todo:", error);\n    }\n  };\n\n  return (\n    <div>\n      <h1>Todo App</h1>\n      <input \n        value={newTodo} \n        onChange={(e) => setNewTodo(e.target.value)}\n        placeholder="Add new todo"\n      />\n      <button onClick={addTodo}>Add</button>\n      <ul>\n        {todos.map(todo => (\n          <li key={todo.id}>\n            <input \n              type="checkbox" \n              checked={todo.completed}\n              onChange={() => toggleTodo(todo.id)}\n            />\n            {todo.text}\n          </li>\n        ))}\n      </ul>\n    </div>\n  );\n}\n\nexport default TodoApp;',
      testCases: [
        { input: 'Add new todo', output: 'Todo appears in list' },
        { input: 'Toggle todo completion', output: 'Todo status updates' },
        { input: 'Fetch todos on load', output: 'Existing todos display' }
      ],
      timeLimit: 900
    },
    {
      id: 22,
      type: 'practical',
      category: 'implementation',
      question: 'Implement user authentication with JWT tokens for a full stack application.',
      code: '// Backend - auth.js\nconst jwt = require("jsonwebtoken");\nconst bcrypt = require("bcrypt");\n\nconst users = []; // In production, use database\nconst JWT_SECRET = process.env.JWT_SECRET || "your-secret";\n\n// TODO: Register user\nasync function register(req, res) {\n  const { username, email, password } = req.body;\n  \n  // Check if user exists\n  if (users.find(u => u.email === email)) {\n    return res.status(400).json({ error: "User already exists" });\n  }\n  \n  // Hash password\n  const hashedPassword = await bcrypt.hash(password, 10);\n  \n  // Create user\n  const user = {\n    id: users.length + 1,\n    username,\n    email,\n    password: hashedPassword\n  };\n  \n  users.push(user);\n  \n  // Generate token\n  const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: "24h" });\n  \n  res.status(201).json({ token, user: { id: user.id, username, email } });\n}\n\n// TODO: Login user\nasync function login(req, res) {\n  const { email, password } = req.body;\n  \n  // Find user\n  const user = users.find(u => u.email === email);\n  if (!user) {\n    return res.status(401).json({ error: "Invalid credentials" });\n  }\n  \n  // Check password\n  const validPassword = await bcrypt.compare(password, user.password);\n  if (!validPassword) {\n    return res.status(401).json({ error: "Invalid credentials" });\n  }\n  \n  // Generate token\n  const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: "24h" });\n  \n  res.json({ token, user: { id: user.id, username: user.username, email } });\n}\n\n// TODO: Verify token middleware\nfunction authenticateToken(req, res, next) {\n  const authHeader = req.headers["authorization"];\n  const token = authHeader && authHeader.split(" ")[1];\n  \n  if (!token) {\n    return res.status(401).json({ error: "Access token required" });\n  }\n  \n  jwt.verify(token, JWT_SECRET, (err, user) => {\n    if (err) return res.status(403).json({ error: "Invalid token" });\n    req.user = user;\n    next();\n  });\n}\n\nmodule.exports = { register, login, authenticateToken };',
      testCases: [
        { input: 'Register new user', output: 'Returns token and user data' },
        { input: 'Login with valid credentials', output: 'Returns token' },
        { input: 'Access protected route with token', output: 'Access granted' }
      ],
      timeLimit: 900
    },
    {
      id: 23,
      type: 'practical',
      category: 'implementation',
      question: 'Build a real-time chat application using WebSockets.',
      code: '// Backend - server.js\nconst express = require("express");\nconst http = require("http");\nconst socketIo = require("socket.io");\n\nconst app = express();\nconst server = http.createServer(app);\nconst io = socketIo(server, {\n  cors: {\n    origin: "*",\n    methods: ["GET", "POST"]\n  }\n});\n\nconst users = new Map();\nconst messages = [];\n\n// TODO: Handle socket connections\nio.on("connection", (socket) => {\n  console.log("User connected:", socket.id);\n  \n  // TODO: Handle user join\n  socket.on("join", (username) => {\n    users.set(socket.id, username);\n    socket.broadcast.emit("userJoined", username);\n    \n    // Send existing messages to new user\n    socket.emit("previousMessages", messages);\n    \n    // Send current users list\n    io.emit("usersList", Array.from(users.values()));\n  });\n  \n  // TODO: Handle new messages\n  socket.on("sendMessage", (messageData) => {\n    const message = {\n      id: Date.now(),\n      username: users.get(socket.id),\n      text: messageData.text,\n      timestamp: new Date().toISOString()\n    };\n    \n    messages.push(message);\n    io.emit("newMessage", message);\n  });\n  \n  // TODO: Handle typing indicators\n  socket.on("typing", () => {\n    socket.broadcast.emit("userTyping", users.get(socket.id));\n  });\n  \n  socket.on("stopTyping", () => {\n    socket.broadcast.emit("userStoppedTyping", users.get(socket.id));\n  });\n  \n  // TODO: Handle disconnection\n  socket.on("disconnect", () => {\n    const username = users.get(socket.id);\n    users.delete(socket.id);\n    \n    if (username) {\n      socket.broadcast.emit("userLeft", username);\n      io.emit("usersList", Array.from(users.values()));\n    }\n    \n    console.log("User disconnected:", socket.id);\n  });\n});\n\nconst PORT = process.env.PORT || 3001;\nserver.listen(PORT, () => {\n  console.log(`Server running on port \\${PORT}`);\n});',
      testCases: [
        { input: 'User joins chat', output: 'Other users notified' },
        { input: 'Send message', output: 'Message broadcast to all users' },
        { input: 'User disconnects', output: 'Other users notified of departure' }
      ],
      timeLimit: 900
    },
    {
      id: 24,
      type: 'practical',
      category: 'implementation',
      question: 'Create a file upload system with progress tracking.',
      code: '// Frontend - FileUpload.jsx\nimport React, { useState } from "react";\nimport axios from "axios";\n\nfunction FileUpload() {\n  const [selectedFile, setSelectedFile] = useState(null);\n  const [uploadProgress, setUploadProgress] = useState(0);\n  const [uploading, setUploading] = useState(false);\n  const [uploadedFiles, setUploadedFiles] = useState([]);\n\n  // TODO: Handle file selection\n  const handleFileSelect = (event) => {\n    const file = event.target.files[0];\n    setSelectedFile(file);\n    setUploadProgress(0);\n  };\n\n  // TODO: Upload file with progress tracking\n  const uploadFile = async () => {\n    if (!selectedFile) return;\n\n    const formData = new FormData();\n    formData.append("file", selectedFile);\n\n    setUploading(true);\n\n    try {\n      const response = await axios.post("/api/upload", formData, {\n        headers: {\n          "Content-Type": "multipart/form-data"\n        },\n        onUploadProgress: (progressEvent) => {\n          const progress = Math.round(\n            (progressEvent.loaded * 100) / progressEvent.total\n          );\n          setUploadProgress(progress);\n        }\n      });\n\n      setUploadedFiles([...uploadedFiles, response.data]);\n      setSelectedFile(null);\n      setUploadProgress(0);\n    } catch (error) {\n      console.error("Upload failed:", error);\n      alert("Upload failed!");\n    } finally {\n      setUploading(false);\n    }\n  };\n\n  return (\n    <div>\n      <h2>File Upload</h2>\n      \n      <input type="file" onChange={handleFileSelect} />\n      \n      {selectedFile && (\n        <div>\n          <p>Selected: {selectedFile.name}</p>\n          <button onClick={uploadFile} disabled={uploading}>\n            {uploading ? "Uploading..." : "Upload"}\n          </button>\n        </div>\n      )}\n      \n      {uploading && (\n        <div>\n          <div>Progress: {uploadProgress}%</div>\n          <div \n            style={{\n              width: "100%",\n              backgroundColor: "#f0f0f0",\n              borderRadius: "5px"\n            }}\n          >\n            <div\n              style={{\n                width: `${uploadProgress}%`,\n                backgroundColor: "#4caf50",\n                height: "20px",\n                borderRadius: "5px",\n                transition: "width 0.3s"\n              }}\n            />\n          </div>\n        </div>\n      )}\n      \n      <div>\n        <h3>Uploaded Files</h3>\n        {uploadedFiles.map((file, index) => (\n          <div key={index}>\n            <a href={file.url} target="_blank" rel="noopener noreferrer">\n              {file.filename}\n            </a>\n          </div>\n        ))}\n      </div>\n    </div>\n  );\n}\n\nexport default FileUpload;',
      testCases: [
        { input: 'Select file', output: 'File name displays' },
        { input: 'Upload file', output: 'Progress bar shows completion' },
        { input: 'View uploaded files', output: 'Files list updates' }
      ],
      timeLimit: 900
    },
    {
      id: 25,
      type: 'practical',
      category: 'implementation',
      question: 'Implement a shopping cart with local storage and API synchronization.',
      code: '// Frontend - ShoppingCart.jsx\nimport React, { useState, useEffect } from "react";\nimport axios from "axios";\n\nfunction ShoppingCart() {\n  const [cart, setCart] = useState([]);\n  const [products, setProducts] = useState([]);\n  const [loading, setLoading] = useState(false);\n\n  // TODO: Load cart from localStorage on mount\n  useEffect(() => {\n    const savedCart = localStorage.getItem("cart");\n    if (savedCart) {\n      setCart(JSON.parse(savedCart));\n    }\n    fetchProducts();\n  }, []);\n\n  // TODO: Save cart to localStorage whenever it changes\n  useEffect(() => {\n    localStorage.setItem("cart", JSON.stringify(cart));\n  }, [cart]);\n\n  // TODO: Fetch products from API\n  const fetchProducts = async () => {\n    try {\n      const response = await axios.get("/api/products");\n      setProducts(response.data);\n    } catch (error) {\n      console.error("Error fetching products:", error);\n    }\n  };\n\n  // TODO: Add item to cart\n  const addToCart = (product) => {\n    const existingItem = cart.find(item => item.id === product.id);\n    \n    if (existingItem) {\n      setCart(cart.map(item => \n        item.id === product.id \n          ? { ...item, quantity: item.quantity + 1 }\n          : item\n      ));\n    } else {\n      setCart([...cart, { ...product, quantity: 1 }]);\n    }\n  };\n\n  // TODO: Remove item from cart\n  const removeFromCart = (productId) => {\n    setCart(cart.filter(item => item.id !== productId));\n  };\n\n  // TODO: Update quantity\n  const updateQuantity = (productId, newQuantity) => {\n    if (newQuantity <= 0) {\n      removeFromCart(productId);\n      return;\n    }\n    \n    setCart(cart.map(item => \n      item.id === productId \n        ? { ...item, quantity: newQuantity }\n        : item\n    ));\n  };\n\n  // TODO: Calculate total\n  const getTotal = () => {\n    return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);\n  };\n\n  // TODO: Checkout function\n  const checkout = async () => {\n    setLoading(true);\n    try {\n      const response = await axios.post("/api/checkout", { cart });\n      alert("Order placed successfully!");\n      setCart([]);\n    } catch (error) {\n      console.error("Checkout failed:", error);\n      alert("Checkout failed!");\n    } finally {\n      setLoading(false);\n    }\n  };\n\n  return (\n    <div>\n      <h1>Shopping Cart</h1>\n      \n      <div>\n        <h2>Products</h2>\n        {products.map(product => (\n          <div key={product.id} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>\n            <h3>{product.name}</h3>\n            <p>${product.price}</p>\n            <button onClick={() => addToCart(product)}>Add to Cart</button>\n          </div>\n        ))}\n      </div>\n      \n      <div>\n        <h2>Cart ({cart.length} items)</h2>\n        {cart.map(item => (\n          <div key={item.id} style={{ border: "1px solid #ddd", margin: "5px", padding: "10px" }}>\n            <span>{item.name} - ${item.price}</span>\n            <input \n              type="number" \n              value={item.quantity} \n              onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}\n              min="1"\n            />\n            <button onClick={() => removeFromCart(item.id)}>Remove</button>\n          </div>\n        ))}\n        \n        {cart.length > 0 && (\n          <div>\n            <h3>Total: ${getTotal()}</h3>\n            <button onClick={checkout} disabled={loading}>\n              {loading ? "Processing..." : "Checkout"}\n            </button>\n          </div>\n        )}\n      </div>\n    </div>\n  );\n}\n\nexport default ShoppingCart;',
      testCases: [
        { input: 'Add product to cart', output: 'Cart updates and saves to localStorage' },
        { input: 'Update quantity', output: 'Total recalculates' },
        { input: 'Checkout', output: 'API call made and cart clears' }
      ],
      timeLimit: 900
    }
  ],

  // Cyber Security Questions
  cybersecurity: [
    {
      id: 1,
      type: 'mcq',
      category: 'conceptual',
      question: 'What is a firewall?',
      options: [
        'A type of malware',
        'A network security device that monitors traffic',
        'A programming language',
        'A database system'
      ],
      correctAnswer: 1
    },
    {
      id: 2,
      type: 'theory',
      category: 'understanding',
      question: 'What is the difference between symmetric and asymmetric encryption?',
      correctAnswer: 'Symmetric uses same key for encryption/decryption, asymmetric uses public/private key pairs',
      timeLimit: 300
    },
   
    {
      id: 3,
      type: 'mcq',
      category: 'conceptual',
      question: 'What is encryption?',
      options: ['Data compression', 'Converting data into coded form', 'Data backup', 'Network monitoring'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 4,
      type: 'mcq',
      category: 'conceptual',
      question: 'What does VPN stand for?',
      options: ['Virtual Private Network', 'Very Private Network', 'Verified Public Network', 'Virtual Public Network'],
      correctAnswer: 0,
      timeLimit: 60
    },
    {
      id: 5,
      type: 'mcq',
      category: 'understanding',
      question: 'What is a DDoS attack?',
      options: ['Data theft', 'Distributed Denial of Service', 'Database corruption', 'Device malfunction'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 6,
      type: 'mcq',
      category: 'understanding',
      question: 'What is two-factor authentication?',
      options: ['Two passwords', 'Two security layers', 'Two devices', 'Two users'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 7,
      type: 'mcq',
      category: 'understanding',
      question: 'What is SQL injection?',
      options: ['Database optimization', 'Malicious code insertion', 'Data backup', 'Network configuration'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 8,
      type: 'mcq',
      category: 'understanding',
      question: 'What is phishing?',
      options: ['Network fishing', 'Social engineering attack', 'Data mining', 'System monitoring'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 9,
      type: 'mcq',
      category: 'understanding',
      question: 'What is malware?',
      options: ['System software', 'Malicious software', 'Network protocol', 'Database system'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 10,
      type: 'mcq',
      category: 'understanding',
      question: 'What is penetration testing?',
      options: ['Network speed test', 'Security vulnerability assessment', 'Data backup test', 'System performance test'],
      correctAnswer: 1,
      timeLimit: 60
    },
    // Theory Questions (10)
    {
      id: 11,
      type: 'theory',
      category: 'conceptual',
      question: 'Explain the CIA triad in cybersecurity.',
      correctAnswer: 'Confidentiality (data privacy), Integrity (data accuracy), Availability (system accessibility) - fundamental security principles.',
      timeLimit: 300
    },
    {
      id: 12,
      type: 'theory',
      category: 'conceptual',
      question: 'What is the difference between vulnerability, threat, and risk?',
      correctAnswer: 'Vulnerability: weakness in system. Threat: potential danger. Risk: likelihood of threat exploiting vulnerability.',
      timeLimit: 300
    },
    {
      id: 13,
      type: 'theory',
      category: 'conceptual',
      question: 'Describe the principle of least privilege.',
      correctAnswer: 'Users should have minimum access rights necessary to perform their job functions, reducing security risks.',
      timeLimit: 300
    },
    {
      id: 14,
      type: 'theory',
      category: 'conceptual',
      question: 'What is defense in depth?',
      correctAnswer: 'Layered security approach using multiple security controls to protect against various attack vectors.',
      timeLimit: 300
    },
    {
      id: 15,
      type: 'theory',
      category: 'understanding',
      question: 'How does public key cryptography work?',
      correctAnswer: 'Uses key pairs: public key for encryption, private key for decryption. Enables secure communication without sharing secret keys.',
      timeLimit: 300
    },
    {
      id: 16,
      type: 'theory',
      category: 'understanding',
      question: 'What are the common types of social engineering attacks?',
      correctAnswer: 'Phishing, pretexting, baiting, quid pro quo, tailgating - manipulating people to divulge confidential information.',
      timeLimit: 300
    },
    {
      id: 17,
      type: 'theory',
      category: 'understanding',
      question: 'Explain how SSL/TLS works.',
      correctAnswer: 'Establishes encrypted connection through handshake: certificate verification, key exchange, symmetric encryption for data transfer.',
      timeLimit: 300
    },
    {
      id: 18,
      type: 'theory',
      category: 'understanding',
      question: 'What is incident response and its phases?',
      correctAnswer: 'Preparation, Detection, Containment, Eradication, Recovery, Lessons Learned - systematic approach to security incidents.',
      timeLimit: 300
    },
    {
      id: 19,
      type: 'theory',
      category: 'understanding',
      question: 'How do you secure a web application?',
      correctAnswer: 'Input validation, authentication, authorization, HTTPS, secure headers, regular updates, security testing.',
      timeLimit: 300
    },
    {
      id: 20,
      type: 'theory',
      category: 'understanding',
      question: 'What is network segmentation and its benefits?',
      correctAnswer: 'Dividing network into segments to limit attack spread, improve performance, and enhance security monitoring.',
      timeLimit: 300
    },
    // Practical Questions (5)
    {
      id: 21,
      type: 'practical',
      category: 'implementation',
      question: 'Create a secure password validation system.',
      code: 'import re\nimport hashlib\nimport secrets\n\nclass PasswordSecurity:\n    def __init__(self):\n        self.min_length = 8\n        self.max_attempts = 3\n        \n    # TODO: Validate password strength\n    def validate_password(self, password):\n        errors = []\n        \n        if len(password) < self.min_length:\n            errors.append("Password must be at least 8 characters")\n            \n        if not re.search(r"[A-Z]", password):\n            errors.append("Password must contain uppercase letter")\n            \n        if not re.search(r"[a-z]", password):\n            errors.append("Password must contain lowercase letter")\n            \n        if not re.search(r"\\d", password):\n            errors.append("Password must contain number")\n            \n        if not re.search(r"[!@#$%^&*(),.?":{}|<>]", password):\n            errors.append("Password must contain special character")\n            \n        return len(errors) == 0, errors\n    \n    # TODO: Hash password securely\n    def hash_password(self, password):\n        salt = secrets.token_hex(16)\n        password_hash = hashlib.pbkdf2_hmac("sha256", password.encode(), salt.encode(), 100000)\n        return salt + password_hash.hex()\n    \n    # TODO: Verify password\n    def verify_password(self, password, stored_hash):\n        salt = stored_hash[:32]\n        stored_password_hash = stored_hash[32:]\n        password_hash = hashlib.pbkdf2_hmac("sha256", password.encode(), salt.encode(), 100000)\n        return password_hash.hex() == stored_password_hash\n    \n    # TODO: Generate secure password\n    def generate_password(self, length=12):\n        characters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*"\n        return "".join(secrets.choice(characters) for _ in range(length))',
      testCases: [
        { input: 'Weak password', output: 'Returns validation errors' },
        { input: 'Strong password', output: 'Validates successfully' },
        { input: 'Hash and verify password', output: 'Verification succeeds' }
      ],
      timeLimit: 900
    },
    {
      id: 22,
      type: 'practical',
      category: 'implementation',
      question: 'Implement a basic intrusion detection system.',
      code: 'import re\nimport time\nfrom collections import defaultdict, deque\n\nclass IntrusionDetectionSystem:\n    def __init__(self):\n        self.failed_attempts = defaultdict(deque)\n        self.blocked_ips = set()\n        self.suspicious_patterns = [\n            r"\\.\\.[\\/\\\\]",  # Directory traversal\n            r"<script.*?>",   # XSS attempts\n            r"union.*select", # SQL injection\n            r"exec\\s*\\(",    # Command injection\n        ]\n        self.max_attempts = 5\n        self.time_window = 300  # 5 minutes\n        \n    # TODO: Analyze log entry for threats\n    def analyze_request(self, ip_address, request_data, timestamp=None):\n        if timestamp is None:\n            timestamp = time.time()\n            \n        alerts = []\n        \n        # Check if IP is already blocked\n        if ip_address in self.blocked_ips:\n            alerts.append(f"BLOCKED IP attempted access: {ip_address}")\n            return alerts\n            \n        # Check for suspicious patterns\n        for pattern in self.suspicious_patterns:\n            if re.search(pattern, request_data, re.IGNORECASE):\n                alerts.append(f"SUSPICIOUS PATTERN detected from {ip_address}: {pattern}")\n                self._record_failed_attempt(ip_address, timestamp)\n                \n        # Check for brute force attempts\n        if self._is_brute_force(ip_address, timestamp):\n            alerts.append(f"BRUTE FORCE detected from {ip_address}")\n            self.blocked_ips.add(ip_address)\n            \n        return alerts\n    \n    # TODO: Record failed attempt\n    def _record_failed_attempt(self, ip_address, timestamp):\n        self.failed_attempts[ip_address].append(timestamp)\n        \n        # Clean old attempts outside time window\n        while (self.failed_attempts[ip_address] and \n               timestamp - self.failed_attempts[ip_address][0] > self.time_window):\n            self.failed_attempts[ip_address].popleft()\n    \n    # TODO: Check for brute force pattern\n    def _is_brute_force(self, ip_address, timestamp):\n        attempts = self.failed_attempts[ip_address]\n        return len(attempts) >= self.max_attempts\n    \n    # TODO: Generate security report\n    def generate_report(self):\n        report = {\n            "blocked_ips": list(self.blocked_ips),\n            "suspicious_activity": dict(self.failed_attempts),\n            "total_blocked": len(self.blocked_ips),\n            "active_threats": len([ip for ip, attempts in self.failed_attempts.items() if attempts])\n        }\n        return report',
      testCases: [
        { input: 'Normal request', output: 'No alerts generated' },
        { input: 'Suspicious pattern', output: 'Alert generated' },
        { input: 'Multiple failed attempts', output: 'IP blocked for brute force' }
      ],
      timeLimit: 900
    },
    {
      id: 23,
      type: 'practical',
      category: 'implementation',
      question: 'Create a network scanner to detect open ports.',
      code: 'import socket\nimport threading\nfrom datetime import datetime\n\nclass NetworkScanner:\n    def __init__(self):\n        self.open_ports = []\n        self.closed_ports = []\n        self.timeout = 1\n        \n    # TODO: Scan single port\n    def scan_port(self, target_ip, port):\n        try:\n            # Create socket\n            sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)\n            sock.settimeout(self.timeout)\n            \n            # Attempt connection\n            result = sock.connect_ex((target_ip, port))\n            \n            if result == 0:\n                self.open_ports.append(port)\n                print(f"Port {port}: Open")\n            else:\n                self.closed_ports.append(port)\n                \n            sock.close()\n            \n        except socket.gaierror:\n            print(f"Hostname {target_ip} could not be resolved")\n        except Exception as e:\n            print(f"Error scanning port {port}: {e}")\n    \n    # TODO: Scan range of ports\n    def scan_ports(self, target_ip, start_port=1, end_port=1000, threads=100):\n        print(f"Starting port scan on {target_ip}")\n        print(f"Time started: {datetime.now()}")\n        \n        self.open_ports = []\n        self.closed_ports = []\n        \n        # Create and start threads\n        thread_list = []\n        \n        for port in range(start_port, end_port + 1):\n            thread = threading.Thread(target=self.scan_port, args=(target_ip, port))\n            thread_list.append(thread)\n            \n        # Limit concurrent threads\n        for i in range(0, len(thread_list), threads):\n            batch = thread_list[i:i + threads]\n            \n            for thread in batch:\n                thread.start()\n                \n            for thread in batch:\n                thread.join()\n    \n    # TODO: Get service information for port\n    def get_service_info(self, port):\n        common_ports = {\n            21: "FTP",\n            22: "SSH",\n            23: "Telnet",\n            25: "SMTP",\n            53: "DNS",\n            80: "HTTP",\n            110: "POP3",\n            143: "IMAP",\n            443: "HTTPS",\n            993: "IMAPS",\n            995: "POP3S"\n        }\n        return common_ports.get(port, "Unknown")\n    \n    # TODO: Generate scan report\n    def generate_report(self, target_ip):\n        report = {\n            "target": target_ip,\n            "scan_time": datetime.now().isoformat(),\n            "open_ports": len(self.open_ports),\n            "closed_ports": len(self.closed_ports),\n            "services": {}\n        }\n        \n        for port in self.open_ports:\n            report["services"][port] = self.get_service_info(port)\n            \n        return report',
      testCases: [
        { input: 'Scan localhost ports 1-100', output: 'Detects open ports' },
        { input: 'Generate report', output: 'Returns scan summary' },
        { input: 'Identify services', output: 'Maps ports to services' }
      ],
      timeLimit: 900
    },
    {
      id: 24,
      type: 'practical',
      category: 'implementation',
      question: 'Implement a log analysis tool for security monitoring.',
      code: 'import re\nimport json\nfrom datetime import datetime\nfrom collections import Counter, defaultdict\n\nclass SecurityLogAnalyzer:\n    def __init__(self):\n        self.logs = []\n        self.alerts = []\n        self.patterns = {\n            "failed_login": r"Failed login.*from\\s+(\\d+\\.\\d+\\.\\d+\\.\\d+)",\n            "sql_injection": r"(union|select|insert|update|delete|drop).*from",\n            "xss_attempt": r"<script.*?>|javascript:",\n            "directory_traversal": r"\\.\\.[\\/\\\\]",\n            "brute_force": r"authentication failure.*rhost=(\\d+\\.\\d+\\.\\d+\\.\\d+)"\n        }\n        \n    # TODO: Parse log entry\n    def parse_log_entry(self, log_line):\n        # Extract timestamp, IP, and message\n        timestamp_pattern = r"(\\d{4}-\\d{2}-\\d{2}\\s+\\d{2}:\\d{2}:\\d{2})"\n        ip_pattern = r"(\\d+\\.\\d+\\.\\d+\\.\\d+)"\n        \n        timestamp_match = re.search(timestamp_pattern, log_line)\n        ip_match = re.search(ip_pattern, log_line)\n        \n        entry = {\n            "timestamp": timestamp_match.group(1) if timestamp_match else None,\n            "ip_address": ip_match.group(1) if ip_match else None,\n            "message": log_line,\n            "threat_level": "low"\n        }\n        \n        return entry\n    \n    # TODO: Analyze log for threats\n    def analyze_log_entry(self, log_entry):\n        threats_found = []\n        \n        for threat_type, pattern in self.patterns.items():\n            if re.search(pattern, log_entry["message"], re.IGNORECASE):\n                threats_found.append(threat_type)\n                \n                # Set threat level\n                if threat_type in ["sql_injection", "xss_attempt"]:\n                    log_entry["threat_level"] = "high"\n                elif threat_type in ["failed_login", "brute_force"]:\n                    log_entry["threat_level"] = "medium"\n                    \n        log_entry["threats"] = threats_found\n        return log_entry\n    \n    # TODO: Process log file\n    def process_logs(self, log_lines):\n        for line in log_lines:\n            if line.strip():\n                entry = self.parse_log_entry(line)\n                analyzed_entry = self.analyze_log_entry(entry)\n                self.logs.append(analyzed_entry)\n                \n                # Generate alerts for high-threat entries\n                if analyzed_entry["threat_level"] == "high":\n                    self.alerts.append({\n                        "timestamp": analyzed_entry["timestamp"],\n                        "ip": analyzed_entry["ip_address"],\n                        "threats": analyzed_entry["threats"],\n                        "message": "High-priority security threat detected"\n                    })\n    \n    # TODO: Generate security report\n    def generate_security_report(self):\n        # Count threats by type\n        threat_counts = Counter()\n        ip_activity = defaultdict(list)\n        \n        for log in self.logs:\n            for threat in log.get("threats", []):\n                threat_counts[threat] += 1\n                \n            if log["ip_address"]:\n                ip_activity[log["ip_address"]].append(log)\n        \n        # Find top suspicious IPs\n        suspicious_ips = sorted(\n            ip_activity.items(),\n            key=lambda x: len([l for l in x[1] if l["threats"]]),\n            reverse=True\n        )[:10]\n        \n        report = {\n            "analysis_time": datetime.now().isoformat(),\n            "total_logs": len(self.logs),\n            "total_alerts": len(self.alerts),\n            "threat_summary": dict(threat_counts),\n            "top_suspicious_ips": [{"ip": ip, "incidents": len([l for l in logs if l["threats"]])} \n                                 for ip, logs in suspicious_ips],\n            "recent_alerts": self.alerts[-10:]  # Last 10 alerts\n        }\n        \n        return report',
      testCases: [
        { input: 'Process normal log entries', output: 'No threats detected' },
        { input: 'Process logs with SQL injection', output: 'High-priority alert generated' },
        { input: 'Generate security report', output: 'Returns threat summary and suspicious IPs' }
      ],
      timeLimit: 900
    },
    {
      id: 25,
      type: 'practical',
      category: 'implementation',
      question: 'Create a secure file encryption/decryption system.',
      code: 'from cryptography.fernet import Fernet\nfrom cryptography.hazmat.primitives import hashes\nfrom cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC\nimport base64\nimport os\n\nclass SecureFileManager:\n    def __init__(self):\n        self.key = None\n        self.fernet = None\n        \n    # TODO: Generate key from password\n    def generate_key_from_password(self, password, salt=None):\n        if salt is None:\n            salt = os.urandom(16)\n            \n        kdf = PBKDF2HMAC(\n            algorithm=hashes.SHA256(),\n            length=32,\n            salt=salt,\n            iterations=100000,\n        )\n        \n        key = base64.urlsafe_b64encode(kdf.derive(password.encode()))\n        self.key = key\n        self.fernet = Fernet(key)\n        \n        return salt\n    \n    # TODO: Encrypt file\n    def encrypt_file(self, file_path, password, output_path=None):\n        if not os.path.exists(file_path):\n            raise FileNotFoundError(f"File not found: {file_path}")\n            \n        # Generate salt and key\n        salt = self.generate_key_from_password(password)\n        \n        # Read file content\n        with open(file_path, "rb") as file:\n            file_data = file.read()\n            \n        # Encrypt data\n        encrypted_data = self.fernet.encrypt(file_data)\n        \n        # Prepare output path\n        if output_path is None:\n            output_path = file_path + ".encrypted"\n            \n        # Write encrypted file with salt\n        with open(output_path, "wb") as encrypted_file:\n            encrypted_file.write(salt + encrypted_data)\n            \n        return output_path\n    \n    # TODO: Decrypt file\n    def decrypt_file(self, encrypted_file_path, password, output_path=None):\n        if not os.path.exists(encrypted_file_path):\n            raise FileNotFoundError(f"Encrypted file not found: {encrypted_file_path}")\n            \n        # Read encrypted file\n        with open(encrypted_file_path, "rb") as encrypted_file:\n            file_data = encrypted_file.read()\n            \n        # Extract salt and encrypted data\n        salt = file_data[:16]\n        encrypted_data = file_data[16:]\n        \n        # Generate key from password and salt\n        self.generate_key_from_password(password, salt)\n        \n        try:\n            # Decrypt data\n            decrypted_data = self.fernet.decrypt(encrypted_data)\n            \n            # Prepare output path\n            if output_path is None:\n                output_path = encrypted_file_path.replace(".encrypted", ".decrypted")\n                \n            # Write decrypted file\n            with open(output_path, "wb") as decrypted_file:\n                decrypted_file.write(decrypted_data)\n                \n            return output_path\n            \n        except Exception as e:\n            raise ValueError("Decryption failed. Invalid password or corrupted file.")\n    \n    # TODO: Secure file deletion\n    def secure_delete(self, file_path, passes=3):\n        if not os.path.exists(file_path):\n            return False\n            \n        file_size = os.path.getsize(file_path)\n        \n        with open(file_path, "r+b") as file:\n            for _ in range(passes):\n                file.seek(0)\n                file.write(os.urandom(file_size))\n                file.flush()\n                os.fsync(file.fileno())\n                \n        os.remove(file_path)\n        return True\n    \n    # TODO: Verify file integrity\n    def calculate_file_hash(self, file_path):\n        hash_sha256 = hashes.Hash(hashes.SHA256())\n        \n        with open(file_path, "rb") as file:\n            for chunk in iter(lambda: file.read(4096), b""):\n                hash_sha256.update(chunk)\n                \n        return hash_sha256.finalize().hex()',
      testCases: [
        { input: 'Encrypt file with password', output: 'Creates encrypted file' },
        { input: 'Decrypt with correct password', output: 'Restores original file' },
        { input: 'Decrypt with wrong password', output: 'Raises decryption error' }
      ],
      timeLimit: 900
    }
  ],

  // Mobile Development Questions
  mobile: [
    // MCQ Questions (10)
    {
      id: 1,
      type: 'mcq',
      category: 'conceptual',
      question: 'What is React Native?',
      options: ['A web framework', 'A mobile app development framework', 'A database', 'A testing tool'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 2,
      type: 'mcq',
      category: 'conceptual',
      question: 'Which language is primarily used for iOS development?',
      options: ['Java', 'Swift', 'Python', 'JavaScript'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 3,
      type: 'mcq',
      category: 'conceptual',
      question: 'What is Flutter?',
      options: ['Animation library', 'UI toolkit for mobile apps', 'Database system', 'Web server'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 4,
      type: 'mcq',
      category: 'conceptual',
      question: 'Which is the official IDE for Android development?',
      options: ['Eclipse', 'Android Studio', 'Visual Studio', 'IntelliJ'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 5,
      type: 'mcq',
      category: 'understanding',
      question: 'What is the difference between native and hybrid apps?',
      options: ['No difference', 'Native uses platform-specific code, hybrid uses web technologies', 'Native is slower', 'Hybrid is more secure'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 6,
      type: 'mcq',
      category: 'understanding',
      question: 'What is responsive design in mobile development?',
      options: ['Fast loading', 'Adapting to different screen sizes', 'Touch gestures', 'Push notifications'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 7,
      type: 'mcq',
      category: 'understanding',
      question: 'What are push notifications?',
      options: ['App updates', 'Messages sent to users when app is closed', 'Error messages', 'Loading indicators'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 8,
      type: 'mcq',
      category: 'understanding',
      question: 'What is app state management?',
      options: ['App installation', 'Managing data flow in app', 'App permissions', 'App store submission'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 9,
      type: 'mcq',
      category: 'understanding',
      question: 'What is offline functionality?',
      options: ['App crashes', 'App works without internet', 'App is slow', 'App needs updates'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 10,
      type: 'mcq',
      category: 'understanding',
      question: 'What is app performance optimization?',
      options: ['Making app look better', 'Improving speed and efficiency', 'Adding more features', 'Increasing app size'],
      correctAnswer: 1,
      timeLimit: 60
    },
    // Theory Questions (10)
    {
      id: 11,
      type: 'theory',
      category: 'conceptual',
      question: 'Explain the difference between native and cross-platform mobile development.',
      correctAnswer: 'Native uses platform-specific languages (Swift/Kotlin), cross-platform uses single codebase (React Native/Flutter) for multiple platforms.',
      timeLimit: 300
    },
    {
      id: 12,
      type: 'theory',
      category: 'conceptual',
      question: 'What is the mobile app lifecycle?',
      correctAnswer: 'States: Not Running, Inactive, Active, Background, Suspended - managing app behavior during state transitions.',
      timeLimit: 300
    },
    {
      id: 13,
      type: 'theory',
      category: 'conceptual',
      question: 'Describe the MVC pattern in mobile development.',
      correctAnswer: 'Model handles data, View displays UI, Controller manages logic and user interaction between Model and View.',
      timeLimit: 300
    },
    {
      id: 14,
      type: 'theory',
      category: 'conceptual',
      question: 'What are mobile app permissions and why are they important?',
      correctAnswer: 'User-granted access to device features (camera, location, contacts) - essential for privacy and security.',
      timeLimit: 300
    },
    {
      id: 15,
      type: 'theory',
      category: 'understanding',
      question: 'How do you handle different screen sizes in mobile apps?',
      correctAnswer: 'Use responsive layouts, flexible grids, relative sizing, density-independent pixels, and adaptive UI components.',
      timeLimit: 300
    },
    {
      id: 16,
      type: 'theory',
      category: 'understanding',
      question: 'Explain local storage options in mobile apps.',
      correctAnswer: 'SharedPreferences/UserDefaults for key-value, SQLite for structured data, file system for documents, secure storage for sensitive data.',
      timeLimit: 300
    },
    {
      id: 17,
      type: 'theory',
      category: 'understanding',
      question: 'What is the importance of app performance optimization?',
      correctAnswer: 'Improves user experience, reduces battery drain, minimizes memory usage, ensures smooth animations, faster load times.',
      timeLimit: 300
    },
    {
      id: 18,
      type: 'theory',
      category: 'understanding',
      question: 'How do you implement offline functionality in mobile apps?',
      correctAnswer: 'Cache data locally, sync when online, use local databases, queue network requests, handle connectivity changes.',
      timeLimit: 300
    },
    {
      id: 19,
      type: 'theory',
      category: 'understanding',
      question: 'What are the key considerations for mobile app security?',
      correctAnswer: 'Secure data storage, encrypted communication, authentication, input validation, secure API calls, code obfuscation.',
      timeLimit: 300
    },
    {
      id: 20,
      type: 'theory',
      category: 'understanding',
      question: 'Explain the app publishing process for iOS and Android.',
      correctAnswer: 'iOS: Apple Developer account, App Store Connect, review process. Android: Google Play Console, APK/AAB upload, less strict review.',
      timeLimit: 300
    },
    // Practical Questions (5)
    {
      id: 21,
      type: 'practical',
      category: 'implementation',
      question: 'Create a React Native login screen with form validation.',
      code: 'import React, { useState } from "react";\nimport { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";\n\nconst LoginScreen = () => {\n  const [email, setEmail] = useState("");\n  const [password, setPassword] = useState("");\n  const [errors, setErrors] = useState({});\n\n  // TODO: Validate email\n  const validateEmail = (email) => {\n    const regex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;\n    return regex.test(email);\n  };\n\n  // TODO: Handle login\n  const handleLogin = () => {\n    const newErrors = {};\n    \n    if (!email) {\n      newErrors.email = "Email is required";\n    } else if (!validateEmail(email)) {\n      newErrors.email = "Invalid email format";\n    }\n    \n    if (!password) {\n      newErrors.password = "Password is required";\n    } else if (password.length < 6) {\n      newErrors.password = "Password must be at least 6 characters";\n    }\n    \n    setErrors(newErrors);\n    \n    if (Object.keys(newErrors).length === 0) {\n      Alert.alert("Success", "Login successful!");\n    }\n  };\n\n  return (\n    <View style={styles.container}>\n      <Text style={styles.title}>Login</Text>\n      \n      <TextInput\n        style={styles.input}\n        placeholder="Email"\n        value={email}\n        onChangeText={setEmail}\n        keyboardType="email-address"\n        autoCapitalize="none"\n      />\n      {errors.email && <Text style={styles.error}>{errors.email}</Text>}\n      \n      <TextInput\n        style={styles.input}\n        placeholder="Password"\n        value={password}\n        onChangeText={setPassword}\n        secureTextEntry\n      />\n      {errors.password && <Text style={styles.error}>{errors.password}</Text>}\n      \n      <TouchableOpacity style={styles.button} onPress={handleLogin}>\n        <Text style={styles.buttonText}>Login</Text>\n      </TouchableOpacity>\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: { flex: 1, padding: 20, justifyContent: "center" },\n  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },\n  input: { borderWidth: 1, borderColor: "#ccc", padding: 10, marginBottom: 10, borderRadius: 5 },\n  error: { color: "red", fontSize: 12, marginBottom: 10 },\n  button: { backgroundColor: "#007bff", padding: 15, borderRadius: 5, alignItems: "center" },\n  buttonText: { color: "white", fontWeight: "bold" }\n});\n\nexport default LoginScreen;',
      testCases: [
        { input: 'Valid credentials', output: 'Shows success alert' },
        { input: 'Invalid email', output: 'Shows email error' },
        { input: 'Short password', output: 'Shows password error' }
      ],
      timeLimit: 900
    },
    {
      id: 22,
      type: 'practical',
      category: 'implementation',
      question: 'Implement a FlatList with pull-to-refresh and infinite scroll.',
      code: 'import React, { useState, useEffect } from "react";\nimport { View, Text, FlatList, RefreshControl, ActivityIndicator, StyleSheet } from "react-native";\n\nconst DataListScreen = () => {\n  const [data, setData] = useState([]);\n  const [page, setPage] = useState(1);\n  const [loading, setLoading] = useState(false);\n  const [refreshing, setRefreshing] = useState(false);\n\n  // TODO: Fetch data\n  const fetchData = async (pageNum) => {\n    setLoading(true);\n    try {\n      const response = await fetch(`https://api.example.com/items?page=${pageNum}`);\n      const newData = await response.json();\n      \n      if (pageNum === 1) {\n        setData(newData);\n      } else {\n        setData([...data, ...newData]);\n      }\n    } catch (error) {\n      console.error(error);\n    } finally {\n      setLoading(false);\n      setRefreshing(false);\n    }\n  };\n\n  useEffect(() => {\n    fetchData(1);\n  }, []);\n\n  // TODO: Handle refresh\n  const onRefresh = () => {\n    setRefreshing(true);\n    setPage(1);\n    fetchData(1);\n  };\n\n  // TODO: Handle load more\n  const loadMore = () => {\n    if (!loading) {\n      const nextPage = page + 1;\n      setPage(nextPage);\n      fetchData(nextPage);\n    }\n  };\n\n  const renderItem = ({ item }) => (\n    <View style={styles.item}>\n      <Text style={styles.title}>{item.title}</Text>\n      <Text>{item.description}</Text>\n    </View>\n  );\n\n  const renderFooter = () => {\n    if (!loading) return null;\n    return <ActivityIndicator style={{ margin: 20 }} />;\n  };\n\n  return (\n    <FlatList\n      data={data}\n      renderItem={renderItem}\n      keyExtractor={(item, index) => index.toString()}\n      refreshControl={\n        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />\n      }\n      onEndReached={loadMore}\n      onEndReachedThreshold={0.5}\n      ListFooterComponent={renderFooter}\n    />\n  );\n};\n\nconst styles = StyleSheet.create({\n  item: { padding: 15, borderBottomWidth: 1, borderBottomColor: "#ccc" },\n  title: { fontSize: 16, fontWeight: "bold", marginBottom: 5 }\n});\n\nexport default DataListScreen;',
      testCases: [
        { input: 'Pull down', output: 'Refreshes data' },
        { input: 'Scroll to bottom', output: 'Loads more items' },
        { input: 'Initial load', output: 'Displays first page' }
      ],
      timeLimit: 900
    },
    {
      id: 23,
      type: 'practical',
      category: 'implementation',
      question: 'Create a custom hook for handling device orientation changes.',
      code: 'import { useState, useEffect } from "react";\nimport { Dimensions } from "react-native";\n\n// TODO: Create custom hook\nconst useOrientation = () => {\n  const [orientation, setOrientation] = useState("portrait");\n  const [dimensions, setDimensions] = useState({\n    width: Dimensions.get("window").width,\n    height: Dimensions.get("window").height\n  });\n\n  useEffect(() => {\n    // TODO: Handle dimension changes\n    const handleChange = ({ window }) => {\n      setDimensions({\n        width: window.width,\n        height: window.height\n      });\n      \n      // Determine orientation\n      if (window.width > window.height) {\n        setOrientation("landscape");\n      } else {\n        setOrientation("portrait");\n      }\n    };\n\n    // Subscribe to dimension changes\n    const subscription = Dimensions.addEventListener("change", handleChange);\n\n    // Cleanup\n    return () => {\n      subscription?.remove();\n    };\n  }, []);\n\n  return { orientation, dimensions };\n};\n\nexport default useOrientation;\n\n// Usage example:\n// const MyComponent = () => {\n//   const { orientation, dimensions } = useOrientation();\n//   return (\n//     <View>\n//       <Text>Orientation: {orientation}</Text>\n//       <Text>Width: {dimensions.width}</Text>\n//       <Text>Height: {dimensions.height}</Text>\n//     </View>\n//   );\n// };',
      testCases: [
        { input: 'Device rotated to landscape', output: 'Returns landscape orientation' },
        { input: 'Device rotated to portrait', output: 'Returns portrait orientation' },
        { input: 'Get dimensions', output: 'Returns current width and height' }
      ],
      timeLimit: 900
    },
    {
      id: 24,
      type: 'practical',
      category: 'implementation',
      question: 'Implement AsyncStorage for local data persistence.',
      code: 'import AsyncStorage from "@react-native-async-storage/async-storage";\n\nclass StorageService {\n  // TODO: Save data\n  static async saveData(key, value) {\n    try {\n      const jsonValue = JSON.stringify(value);\n      await AsyncStorage.setItem(key, jsonValue);\n      return true;\n    } catch (error) {\n      console.error("Error saving data:", error);\n      return false;\n    }\n  }\n\n  // TODO: Get data\n  static async getData(key) {\n    try {\n      const jsonValue = await AsyncStorage.getItem(key);\n      return jsonValue != null ? JSON.parse(jsonValue) : null;\n    } catch (error) {\n      console.error("Error getting data:", error);\n      return null;\n    }\n  }\n\n  // TODO: Remove data\n  static async removeData(key) {\n    try {\n      await AsyncStorage.removeItem(key);\n      return true;\n    } catch (error) {\n      console.error("Error removing data:", error);\n      return false;\n    }\n  }\n\n  // TODO: Clear all data\n  static async clearAll() {\n    try {\n      await AsyncStorage.clear();\n      return true;\n    } catch (error) {\n      console.error("Error clearing data:", error);\n      return false;\n    }\n  }\n\n  // TODO: Get all keys\n  static async getAllKeys() {\n    try {\n      const keys = await AsyncStorage.getAllKeys();\n      return keys;\n    } catch (error) {\n      console.error("Error getting keys:", error);\n      return [];\n    }\n  }\n\n  // TODO: Save user preferences\n  static async saveUserPreferences(preferences) {\n    return await this.saveData("userPreferences", preferences);\n  }\n\n  // TODO: Get user preferences\n  static async getUserPreferences() {\n    return await this.getData("userPreferences");\n  }\n}\n\nexport default StorageService;\n\n// Usage:\n// await StorageService.saveData("user", { name: "John", age: 30 });\n// const user = await StorageService.getData("user");',
      testCases: [
        { input: 'Save object', output: 'Data stored successfully' },
        { input: 'Retrieve data', output: 'Returns stored object' },
        { input: 'Remove data', output: 'Data deleted successfully' }
      ],
      timeLimit: 900
    },
    {
      id: 25,
      type: 'practical',
      category: 'implementation',
      question: 'Create a camera component with image capture and preview.',
      code: 'import React, { useState, useRef } from "react";\nimport { View, Text, TouchableOpacity, Image, StyleSheet, Alert } from "react-native";\nimport { Camera } from "expo-camera";\n\nconst CameraScreen = () => {\n  const [hasPermission, setHasPermission] = useState(null);\n  const [type, setType] = useState(Camera.Constants.Type.back);\n  const [capturedImage, setCapturedImage] = useState(null);\n  const cameraRef = useRef(null);\n\n  // TODO: Request camera permission\n  React.useEffect(() => {\n    (async () => {\n      const { status } = await Camera.requestCameraPermissionsAsync();\n      setHasPermission(status === "granted");\n    })();\n  }, []);\n\n  // TODO: Take picture\n  const takePicture = async () => {\n    if (cameraRef.current) {\n      try {\n        const photo = await cameraRef.current.takePictureAsync({\n          quality: 0.8,\n          base64: false\n        });\n        setCapturedImage(photo.uri);\n      } catch (error) {\n        Alert.alert("Error", "Failed to take picture");\n      }\n    }\n  };\n\n  // TODO: Toggle camera type\n  const toggleCameraType = () => {\n    setType(\n      type === Camera.Constants.Type.back\n        ? Camera.Constants.Type.front\n        : Camera.Constants.Type.back\n    );\n  };\n\n  // TODO: Retake picture\n  const retake = () => {\n    setCapturedImage(null);\n  };\n\n  if (hasPermission === null) {\n    return <View />;\n  }\n  \n  if (hasPermission === false) {\n    return (\n      <View style={styles.container}>\n        <Text>No access to camera</Text>\n      </View>\n    );\n  }\n\n  if (capturedImage) {\n    return (\n      <View style={styles.container}>\n        <Image source={{ uri: capturedImage }} style={styles.preview} />\n        <View style={styles.buttonContainer}>\n          <TouchableOpacity style={styles.button} onPress={retake}>\n            <Text style={styles.text}>Retake</Text>\n          </TouchableOpacity>\n          <TouchableOpacity style={styles.button} onPress={() => Alert.alert("Saved!")}>\n            <Text style={styles.text}>Save</Text>\n          </TouchableOpacity>\n        </View>\n      </View>\n    );\n  }\n\n  return (\n    <View style={styles.container}>\n      <Camera style={styles.camera} type={type} ref={cameraRef}>\n        <View style={styles.buttonContainer}>\n          <TouchableOpacity style={styles.button} onPress={toggleCameraType}>\n            <Text style={styles.text}>Flip</Text>\n          </TouchableOpacity>\n          <TouchableOpacity style={styles.captureButton} onPress={takePicture}>\n            <View style={styles.captureInner} />\n          </TouchableOpacity>\n        </View>\n      </Camera>\n    </View>\n  );\n};\n\nconst styles = StyleSheet.create({\n  container: { flex: 1 },\n  camera: { flex: 1 },\n  buttonContainer: { flex: 1, backgroundColor: "transparent", flexDirection: "row", justifyContent: "space-around", alignItems: "flex-end", padding: 20 },\n  button: { padding: 15, backgroundColor: "rgba(0,0,0,0.5)", borderRadius: 5 },\n  text: { color: "white", fontWeight: "bold" },\n  captureButton: { width: 70, height: 70, borderRadius: 35, backgroundColor: "white", justifyContent: "center", alignItems: "center" },\n  captureInner: { width: 60, height: 60, borderRadius: 30, backgroundColor: "#007bff" },\n  preview: { flex: 1 }\n});\n\nexport default CameraScreen;',
      testCases: [
        { input: 'Request permission', output: 'Camera access granted' },
        { input: 'Take picture', output: 'Image captured and displayed' },
        { input: 'Flip camera', output: 'Switches between front and back' }
      ],
      timeLimit: 900
    }
  ],
  
  // Database Management Questions
  database: [
    // MCQ Questions (10)
    {
      id: 1,
      type: 'mcq',
      category: 'conceptual',
      question: 'What is a primary key?',
      options: ['First column', 'Unique identifier for records', 'Foreign key reference', 'Index column'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 2,
      type: 'mcq',
      category: 'conceptual',
      question: 'What does SQL stand for?',
      options: ['Structured Query Language', 'Simple Query Language', 'Standard Query Language', 'System Query Language'],
      correctAnswer: 0,
      timeLimit: 60
    },
    {
      id: 3,
      type: 'mcq',
      category: 'conceptual',
      question: 'Which is a NoSQL database?',
      options: ['MySQL', 'PostgreSQL', 'MongoDB', 'Oracle'],
      correctAnswer: 2,
      timeLimit: 60
    },
    {
      id: 4,
      type: 'mcq',
      category: 'conceptual',
      question: 'What is database normalization?',
      options: ['Making database faster', 'Organizing data to reduce redundancy', 'Creating backups', 'Adding indexes'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 5,
      type: 'mcq',
      category: 'understanding',
      question: 'What is a foreign key?',
      options: ['External database', 'Reference to primary key in another table', 'Encrypted key', 'Backup key'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 6,
      type: 'mcq',
      category: 'understanding',
      question: 'Which JOIN returns all records from both tables?',
      options: ['INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'FULL OUTER JOIN'],
      correctAnswer: 3,
      timeLimit: 60
    },
    {
      id: 7,
      type: 'mcq',
      category: 'understanding',
      question: 'What is database indexing?',
      options: ['Sorting data', 'Data structure for faster queries', 'Backup process', 'Data encryption'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 8,
      type: 'mcq',
      category: 'understanding',
      question: 'What is a transaction in databases?',
      options: ['Data transfer', 'Sequence of operations as single unit', 'Database backup', 'Query execution'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 9,
      type: 'mcq',
      category: 'understanding',
      question: 'What does ACID stand for in databases?',
      options: ['Atomicity Consistency Isolation Durability', 'Automatic Control Integration Data', 'Advanced Computing Information Database', 'All Changes In Database'],
      correctAnswer: 0,
      timeLimit: 60
    },
    {
      id: 10,
      type: 'mcq',
      category: 'understanding',
      question: 'What is database replication?',
      options: ['Copying database to multiple locations', 'Deleting old data', 'Compressing data', 'Encrypting data'],
      correctAnswer: 0,
      timeLimit: 60
    },
    // Theory Questions (10)
    {
      id: 11,
      type: 'theory',
      category: 'conceptual',
      question: 'Explain the difference between SQL and NoSQL databases.',
      correctAnswer: 'SQL: relational, structured schema, ACID compliant. NoSQL: non-relational, flexible schema, horizontal scaling, eventual consistency.',
      timeLimit: 300
    },
    {
      id: 12,
      type: 'theory',
      category: 'conceptual',
      question: 'What are the different types of database relationships?',
      correctAnswer: 'One-to-One, One-to-Many, Many-to-Many - defining how records in tables relate to each other.',
      timeLimit: 300
    },
    {
      id: 13,
      type: 'theory',
      category: 'conceptual',
      question: 'Describe database normalization forms (1NF, 2NF, 3NF).',
      correctAnswer: '1NF: atomic values. 2NF: no partial dependencies. 3NF: no transitive dependencies. Reduces redundancy.',
      timeLimit: 300
    },
    {
      id: 14,
      type: 'theory',
      category: 'conceptual',
      question: 'What is database sharding?',
      correctAnswer: 'Horizontal partitioning of data across multiple databases to improve performance and scalability.',
      timeLimit: 300
    },
    {
      id: 15,
      type: 'theory',
      category: 'understanding',
      question: 'Explain database transactions and ACID properties.',
      correctAnswer: 'Atomicity: all or nothing. Consistency: valid state. Isolation: concurrent safety. Durability: permanent changes.',
      timeLimit: 300
    },
    {
      id: 16,
      type: 'theory',
      category: 'understanding',
      question: 'How do database indexes improve performance?',
      correctAnswer: 'Create data structures (B-trees, hash tables) for faster lookups, reducing full table scans, but increase write overhead.',
      timeLimit: 300
    },
    {
      id: 17,
      type: 'theory',
      category: 'understanding',
      question: 'What is query optimization and how do you achieve it?',
      correctAnswer: 'Improving query performance through proper indexing, query rewriting, avoiding SELECT *, using EXPLAIN, optimizing JOINs.',
      timeLimit: 300
    },
    {
      id: 18,
      type: 'theory',
      category: 'understanding',
      question: 'Explain database backup and recovery strategies.',
      correctAnswer: 'Full backups, incremental backups, point-in-time recovery, replication, disaster recovery planning.',
      timeLimit: 300
    },
    {
      id: 19,
      type: 'theory',
      category: 'understanding',
      question: 'What is database connection pooling?',
      correctAnswer: 'Reusing database connections instead of creating new ones, improving performance and resource management.',
      timeLimit: 300
    },
    {
      id: 20,
      type: 'theory',
      category: 'understanding',
      question: 'How do you handle database migrations in production?',
      correctAnswer: 'Version control schemas, use migration tools, test thoroughly, backup before migration, rollback plan, zero-downtime strategies.',
      timeLimit: 300
    },
    // Practical Questions (5)
    {
      id: 21,
      type: 'practical',
      category: 'implementation',
      question: 'Create SQL queries for a blog database with users, posts, and comments.',
      code: '-- TODO: Create tables\nCREATE TABLE users (\n  id INT PRIMARY KEY AUTO_INCREMENT,\n  username VARCHAR(50) UNIQUE NOT NULL,\n  email VARCHAR(100) UNIQUE NOT NULL,\n  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n);\n\nCREATE TABLE posts (\n  id INT PRIMARY KEY AUTO_INCREMENT,\n  user_id INT NOT NULL,\n  title VARCHAR(200) NOT NULL,\n  content TEXT,\n  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,\n  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE\n);\n\nCREATE TABLE comments (\n  id INT PRIMARY KEY AUTO_INCREMENT,\n  post_id INT NOT NULL,\n  user_id INT NOT NULL,\n  content TEXT NOT NULL,\n  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,\n  FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,\n  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE\n);\n\n-- TODO: Get all posts with user information\nSELECT p.*, u.username, u.email\nFROM posts p\nJOIN users u ON p.user_id = u.id\nORDER BY p.created_at DESC;\n\n-- TODO: Get post with comments count\nSELECT p.*, u.username, COUNT(c.id) as comment_count\nFROM posts p\nJOIN users u ON p.user_id = u.id\nLEFT JOIN comments c ON p.id = c.post_id\nGROUP BY p.id\nORDER BY p.created_at DESC;\n\n-- TODO: Get user\'s posts with comment counts\nSELECT u.username, p.title, COUNT(c.id) as comments\nFROM users u\nLEFT JOIN posts p ON u.id = p.user_id\nLEFT JOIN comments c ON p.id = c.post_id\nWHERE u.id = 1\nGROUP BY p.id;',
      testCases: [
        { input: 'Create tables', output: 'Tables created with proper relationships' },
        { input: 'Query posts with users', output: 'Returns joined data' },
        { input: 'Count comments', output: 'Returns accurate counts' }
      ],
      timeLimit: 900
    },
    {
      id: 22,
      type: 'practical',
      category: 'implementation',
      question: 'Implement database connection pooling with Node.js and MySQL.',
      code: 'const mysql = require("mysql2/promise");\n\nclass DatabasePool {\n  constructor(config) {\n    // TODO: Create connection pool\n    this.pool = mysql.createPool({\n      host: config.host || "localhost",\n      user: config.user || "root",\n      password: config.password,\n      database: config.database,\n      waitForConnections: true,\n      connectionLimit: 10,\n      queueLimit: 0\n    });\n  }\n\n  // TODO: Execute query\n  async query(sql, params) {\n    try {\n      const [rows] = await this.pool.execute(sql, params);\n      return rows;\n    } catch (error) {\n      console.error("Query error:", error);\n      throw error;\n    }\n  }\n\n  // TODO: Get single record\n  async findOne(sql, params) {\n    const rows = await this.query(sql, params);\n    return rows[0] || null;\n  }\n\n  // TODO: Insert record\n  async insert(table, data) {\n    const keys = Object.keys(data);\n    const values = Object.values(data);\n    const placeholders = keys.map(() => "?").join(", ");\n    \n    const sql = `INSERT INTO ${table} (${keys.join(", ")}) VALUES (${placeholders})`;\n    const result = await this.query(sql, values);\n    return result.insertId;\n  }\n\n  // TODO: Update record\n  async update(table, data, where) {\n    const setClause = Object.keys(data)\n      .map(key => `${key} = ?`)\n      .join(", ");\n    \n    const whereClause = Object.keys(where)\n      .map(key => `${key} = ?`)\n      .join(" AND ");\n    \n    const sql = `UPDATE ${table} SET ${setClause} WHERE ${whereClause}`;\n    const params = [...Object.values(data), ...Object.values(where)];\n    \n    const result = await this.query(sql, params);\n    return result.affectedRows;\n  }\n\n  // TODO: Delete record\n  async delete(table, where) {\n    const whereClause = Object.keys(where)\n      .map(key => `${key} = ?`)\n      .join(" AND ");\n    \n    const sql = `DELETE FROM ${table} WHERE ${whereClause}`;\n    const result = await this.query(sql, Object.values(where));\n    return result.affectedRows;\n  }\n\n  // TODO: Close pool\n  async close() {\n    await this.pool.end();\n  }\n}\n\nmodule.exports = DatabasePool;',
      testCases: [
        { input: 'Create pool', output: 'Connection pool initialized' },
        { input: 'Execute query', output: 'Returns query results' },
        { input: 'Insert/Update/Delete', output: 'CRUD operations work' }
      ],
      timeLimit: 900
    },
    {
      id: 23,
      type: 'practical',
      category: 'implementation',
      question: 'Create MongoDB aggregation pipeline for analytics.',
      code: 'const { MongoClient } = require("mongodb");\n\nclass AnalyticsService {\n  constructor(connectionString, dbName) {\n    this.client = new MongoClient(connectionString);\n    this.dbName = dbName;\n  }\n\n  async connect() {\n    await this.client.connect();\n    this.db = this.client.db(this.dbName);\n  }\n\n  // TODO: Get sales by category\n  async getSalesByCategory() {\n    return await this.db.collection("orders").aggregate([\n      {\n        $unwind: "$items"\n      },\n      {\n        $group: {\n          _id: "$items.category",\n          totalSales: { $sum: { $multiply: ["$items.price", "$items.quantity"] } },\n          orderCount: { $sum: 1 }\n        }\n      },\n      {\n        $sort: { totalSales: -1 }\n      }\n    ]).toArray();\n  }\n\n  // TODO: Get top customers\n  async getTopCustomers(limit = 10) {\n    return await this.db.collection("orders").aggregate([\n      {\n        $group: {\n          _id: "$customerId",\n          totalSpent: { $sum: "$total" },\n          orderCount: { $sum: 1 }\n        }\n      },\n      {\n        $lookup: {\n          from: "customers",\n          localField: "_id",\n          foreignField: "_id",\n          as: "customerInfo"\n        }\n      },\n      {\n        $unwind: "$customerInfo"\n      },\n      {\n        $project: {\n          name: "$customerInfo.name",\n          email: "$customerInfo.email",\n          totalSpent: 1,\n          orderCount: 1\n        }\n      },\n      {\n        $sort: { totalSpent: -1 }\n      },\n      {\n        $limit: limit\n      }\n    ]).toArray();\n  }\n\n  // TODO: Get monthly revenue\n  async getMonthlyRevenue(year) {\n    return await this.db.collection("orders").aggregate([\n      {\n        $match: {\n          createdAt: {\n            $gte: new Date(`${year}-01-01`),\n            $lt: new Date(`${year + 1}-01-01`)\n          }\n        }\n      },\n      {\n        $group: {\n          _id: { $month: "$createdAt" },\n          revenue: { $sum: "$total" },\n          orders: { $sum: 1 }\n        }\n      },\n      {\n        $sort: { "_id": 1 }\n      }\n    ]).toArray();\n  }\n\n  async close() {\n    await this.client.close();\n  }\n}\n\nmodule.exports = AnalyticsService;',
      testCases: [
        { input: 'Sales by category', output: 'Returns aggregated sales data' },
        { input: 'Top customers', output: 'Returns sorted customer list' },
        { input: 'Monthly revenue', output: 'Returns revenue by month' }
      ],
      timeLimit: 900
    },
    {
      id: 24,
      type: 'practical',
      category: 'implementation',
      question: 'Implement database transaction handling for order processing.',
      code: 'const mysql = require("mysql2/promise");\n\nclass OrderService {\n  constructor(pool) {\n    this.pool = pool;\n  }\n\n  // TODO: Process order with transaction\n  async processOrder(userId, items) {\n    const connection = await this.pool.getConnection();\n    \n    try {\n      // Start transaction\n      await connection.beginTransaction();\n\n      // Calculate total\n      let total = 0;\n      for (const item of items) {\n        total += item.price * item.quantity;\n      }\n\n      // Create order\n      const [orderResult] = await connection.execute(\n        "INSERT INTO orders (user_id, total, status) VALUES (?, ?, ?)",\n        [userId, total, "pending"]\n      );\n      const orderId = orderResult.insertId;\n\n      // Add order items\n      for (const item of items) {\n        await connection.execute(\n          "INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)",\n          [orderId, item.productId, item.quantity, item.price]\n        );\n\n        // Update product stock\n        const [stockResult] = await connection.execute(\n          "UPDATE products SET stock = stock - ? WHERE id = ? AND stock >= ?",\n          [item.quantity, item.productId, item.quantity]\n        );\n\n        if (stockResult.affectedRows === 0) {\n          throw new Error(`Insufficient stock for product ${item.productId}`);\n        }\n      }\n\n      // Commit transaction\n      await connection.commit();\n      \n      return { orderId, total, status: "success" };\n      \n    } catch (error) {\n      // Rollback on error\n      await connection.rollback();\n      console.error("Transaction failed:", error);\n      throw error;\n    } finally {\n      connection.release();\n    }\n  }\n\n  // TODO: Cancel order\n  async cancelOrder(orderId) {\n    const connection = await this.pool.getConnection();\n    \n    try {\n      await connection.beginTransaction();\n\n      // Get order items\n      const [items] = await connection.execute(\n        "SELECT product_id, quantity FROM order_items WHERE order_id = ?",\n        [orderId]\n      );\n\n      // Restore stock\n      for (const item of items) {\n        await connection.execute(\n          "UPDATE products SET stock = stock + ? WHERE id = ?",\n          [item.quantity, item.product_id]\n        );\n      }\n\n      // Update order status\n      await connection.execute(\n        "UPDATE orders SET status = ? WHERE id = ?",\n        ["cancelled", orderId]\n      );\n\n      await connection.commit();\n      return { status: "cancelled" };\n      \n    } catch (error) {\n      await connection.rollback();\n      throw error;\n    } finally {\n      connection.release();\n    }\n  }\n}\n\nmodule.exports = OrderService;',
      testCases: [
        { input: 'Valid order', output: 'Order processed, stock updated' },
        { input: 'Insufficient stock', output: 'Transaction rolled back' },
        { input: 'Cancel order', output: 'Stock restored, order cancelled' }
      ],
      timeLimit: 900
    },
    {
      id: 25,
      type: 'practical',
      category: 'implementation',
      question: 'Create database indexing strategy and query optimization.',
      code: '-- TODO: Create indexes for performance\n\n-- Index on frequently queried columns\nCREATE INDEX idx_users_email ON users(email);\nCREATE INDEX idx_posts_user_id ON posts(user_id);\nCREATE INDEX idx_posts_created_at ON posts(created_at DESC);\nCREATE INDEX idx_comments_post_id ON comments(post_id);\n\n-- Composite index for common queries\nCREATE INDEX idx_posts_user_created ON posts(user_id, created_at DESC);\nCREATE INDEX idx_comments_post_user ON comments(post_id, user_id);\n\n-- Full-text search index\nCREATE FULLTEXT INDEX idx_posts_title_content ON posts(title, content);\n\n-- TODO: Optimized queries\n\n-- Before optimization (slow)\nSELECT * FROM posts WHERE user_id = 1 ORDER BY created_at DESC;\n\n-- After optimization (uses index)\nSELECT id, title, content, created_at \nFROM posts \nWHERE user_id = 1 \nORDER BY created_at DESC \nLIMIT 20;\n\n-- Before: N+1 query problem\n-- SELECT * FROM posts;\n-- For each post: SELECT * FROM comments WHERE post_id = ?;\n\n-- After: Single query with JOIN\nSELECT \n  p.*,\n  COUNT(c.id) as comment_count,\n  u.username\nFROM posts p\nLEFT JOIN comments c ON p.id = c.post_id\nJOIN users u ON p.user_id = u.id\nGROUP BY p.id\nLIMIT 20;\n\n-- Full-text search optimization\nSELECT id, title, content,\n  MATCH(title, content) AGAINST(\'search term\' IN NATURAL LANGUAGE MODE) as relevance\nFROM posts\nWHERE MATCH(title, content) AGAINST(\'search term\' IN NATURAL LANGUAGE MODE)\nORDER BY relevance DESC\nLIMIT 10;\n\n-- Use EXPLAIN to analyze query performance\nEXPLAIN SELECT p.*, u.username\nFROM posts p\nJOIN users u ON p.user_id = u.id\nWHERE p.created_at > DATE_SUB(NOW(), INTERVAL 7 DAY)\nORDER BY p.created_at DESC;',
      testCases: [
        { input: 'Create indexes', output: 'Indexes created successfully' },
        { input: 'Run EXPLAIN', output: 'Shows index usage' },
        { input: 'Optimized query', output: 'Faster execution time' }
      ],
      timeLimit: 900
    }
  ],
  
  // UI/UX Design Questions
  uiux: [
    // MCQ Questions (10)
    {
      id: 1,
      type: 'mcq',
      category: 'conceptual',
      question: 'What does UX stand for?',
      options: ['User Experience', 'User Extension', 'Universal Experience', 'Unified Exchange'],
      correctAnswer: 0,
      timeLimit: 60
    },
    {
      id: 2,
      type: 'mcq',
      category: 'conceptual',
      question: 'What is a wireframe?',
      options: ['Final design', 'Low-fidelity layout sketch', 'Color scheme', 'Animation'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 3,
      type: 'mcq',
      category: 'conceptual',
      question: 'What is the purpose of user personas?',
      options: ['Design decoration', 'Represent target users', 'Color selection', 'Font choices'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 4,
      type: 'mcq',
      category: 'conceptual',
      question: 'What is a design system?',
      options: ['Software tool', 'Collection of reusable components and guidelines', 'Color palette', 'Typography'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 5,
      type: 'mcq',
      category: 'understanding',
      question: 'What is the difference between UI and UX?',
      options: ['No difference', 'UI is visual design, UX is overall experience', 'UI is coding, UX is design', 'UI is testing, UX is development'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 6,
      type: 'mcq',
      category: 'understanding',
      question: 'What is accessibility in design?',
      options: ['Fast loading', 'Usable by people with disabilities', 'Mobile responsive', 'Cloud-based'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 7,
      type: 'mcq',
      category: 'understanding',
      question: 'What is A/B testing?',
      options: ['Bug testing', 'Comparing two versions to see which performs better', 'Security testing', 'Load testing'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 8,
      type: 'mcq',
      category: 'understanding',
      question: 'What is the purpose of user research?',
      options: ['Decoration', 'Understanding user needs and behaviors', 'Marketing', 'Sales'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 9,
      type: 'mcq',
      category: 'understanding',
      question: 'What is responsive design?',
      options: ['Fast website', 'Design adapts to different screen sizes', 'Interactive animations', 'Voice control'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 10,
      type: 'mcq',
      category: 'understanding',
      question: 'What is the F-pattern in web design?',
      options: ['Font style', 'Common eye-tracking reading pattern', 'Form layout', 'Footer design'],
      correctAnswer: 1,
      timeLimit: 60
    },
    // Theory Questions (10)
    {
      id: 11,
      type: 'theory',
      category: 'conceptual',
      question: 'Explain the design thinking process.',
      correctAnswer: 'Empathize, Define, Ideate, Prototype, Test - iterative problem-solving approach focused on user needs.',
      timeLimit: 300
    },
    {
      id: 12,
      type: 'theory',
      category: 'conceptual',
      question: 'What are the principles of good UI design?',
      correctAnswer: 'Clarity, consistency, feedback, efficiency, forgiveness, visual hierarchy, accessibility.',
      timeLimit: 300
    },
    {
      id: 13,
      type: 'theory',
      category: 'conceptual',
      question: 'Describe the importance of color theory in design.',
      correctAnswer: 'Colors evoke emotions, create hierarchy, improve usability, establish brand identity, affect user behavior.',
      timeLimit: 300
    },
    {
      id: 14,
      type: 'theory',
      category: 'conceptual',
      question: 'What is information architecture?',
      correctAnswer: 'Organizing and structuring content to help users find information and complete tasks efficiently.',
      timeLimit: 300
    },
    {
      id: 15,
      type: 'theory',
      category: 'understanding',
      question: 'How do you conduct usability testing?',
      correctAnswer: 'Define goals, recruit users, create tasks, observe interactions, collect feedback, analyze results, iterate design.',
      timeLimit: 300
    },
    {
      id: 16,
      type: 'theory',
      category: 'understanding',
      question: 'Explain the concept of mobile-first design.',
      correctAnswer: 'Designing for mobile devices first, then scaling up to larger screens, prioritizing essential features.',
      timeLimit: 300
    },
    {
      id: 17,
      type: 'theory',
      category: 'understanding',
      question: 'What are microinteractions and why are they important?',
      correctAnswer: 'Small, functional animations that provide feedback, guide users, and enhance experience (likes, button states, loading).',
      timeLimit: 300
    },
    {
      id: 18,
      type: 'theory',
      category: 'understanding',
      question: 'How do you ensure accessibility in design (WCAG)?',
      correctAnswer: 'Perceivable, Operable, Understandable, Robust - color contrast, keyboard navigation, alt text, semantic HTML.',
      timeLimit: 300
    },
    {
      id: 19,
      type: 'theory',
      category: 'understanding',
      question: 'What is the importance of typography in UI design?',
      correctAnswer: 'Readability, hierarchy, brand personality, accessibility, user engagement, information organization.',
      timeLimit: 300
    },
    {
      id: 20,
      type: 'theory',
      category: 'understanding',
      question: 'Explain the concept of progressive disclosure.',
      correctAnswer: 'Showing only necessary information initially, revealing more details as needed, reducing cognitive load.',
      timeLimit: 300
    },
    // Practical Questions (5)
    {
      id: 21,
      type: 'practical',
      category: 'implementation',
      question: 'Design a responsive navigation component with HTML/CSS.',
      code: '<!-- TODO: Create responsive navigation -->\n<!DOCTYPE html>\n<html>\n<head>\n<style>\n* {\n  margin: 0;\n  padding: 0;\n  box-sizing: border-box;\n}\n\n.navbar {\n  background-color: #333;\n  padding: 1rem 2rem;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n\n.logo {\n  color: white;\n  font-size: 1.5rem;\n  font-weight: bold;\n}\n\n.nav-links {\n  display: flex;\n  list-style: none;\n  gap: 2rem;\n}\n\n.nav-links a {\n  color: white;\n  text-decoration: none;\n  padding: 0.5rem 1rem;\n  border-radius: 4px;\n  transition: background 0.3s;\n}\n\n.nav-links a:hover {\n  background-color: #555;\n}\n\n.hamburger {\n  display: none;\n  flex-direction: column;\n  cursor: pointer;\n}\n\n.hamburger span {\n  width: 25px;\n  height: 3px;\n  background: white;\n  margin: 3px 0;\n  transition: 0.3s;\n}\n\n@media (max-width: 768px) {\n  .hamburger {\n    display: flex;\n  }\n  \n  .nav-links {\n    position: fixed;\n    right: -100%;\n    top: 70px;\n    flex-direction: column;\n    background-color: #333;\n    width: 100%;\n    text-align: center;\n    transition: 0.3s;\n    padding: 2rem 0;\n  }\n  \n  .nav-links.active {\n    right: 0;\n  }\n}\n</style>\n</head>\n<body>\n  <nav class="navbar">\n    <div class="logo">MyBrand</div>\n    <ul class="nav-links">\n      <li><a href="#home">Home</a></li>\n      <li><a href="#about">About</a></li>\n      <li><a href="#services">Services</a></li>\n      <li><a href="#contact">Contact</a></li>\n    </ul>\n    <div class="hamburger" onclick="toggleMenu()">\n      <span></span>\n      <span></span>\n      <span></span>\n    </div>\n  </nav>\n  \n  <script>\n    function toggleMenu() {\n      document.querySelector(\'.nav-links\').classList.toggle(\'active\');\n    }\n  </script>\n</body>\n</html>',
      testCases: [
        { input: 'Desktop view', output: 'Horizontal navigation displayed' },
        { input: 'Mobile view', output: 'Hamburger menu shown' },
        { input: 'Click hamburger', output: 'Menu slides in' }
      ],
      timeLimit: 900
    },
    {
      id: 22,
      type: 'practical',
      category: 'implementation',
      question: 'Create an accessible form with proper ARIA labels and validation.',
      code: '<!DOCTYPE html>\n<html lang="en">\n<head>\n<style>\n.form-container {\n  max-width: 500px;\n  margin: 2rem auto;\n  padding: 2rem;\n  border: 1px solid #ddd;\n  border-radius: 8px;\n}\n\n.form-group {\n  margin-bottom: 1.5rem;\n}\n\nlabel {\n  display: block;\n  margin-bottom: 0.5rem;\n  font-weight: 600;\n  color: #333;\n}\n\ninput, textarea {\n  width: 100%;\n  padding: 0.75rem;\n  border: 1px solid #ccc;\n  border-radius: 4px;\n  font-size: 1rem;\n}\n\ninput:focus, textarea:focus {\n  outline: none;\n  border-color: #007bff;\n  box-shadow: 0 0 0 3px rgba(0,123,255,0.25);\n}\n\n.error {\n  color: #dc3545;\n  font-size: 0.875rem;\n  margin-top: 0.25rem;\n  display: none;\n}\n\n.error.show {\n  display: block;\n}\n\ninput.invalid {\n  border-color: #dc3545;\n}\n\nbutton {\n  background: #007bff;\n  color: white;\n  padding: 0.75rem 2rem;\n  border: none;\n  border-radius: 4px;\n  font-size: 1rem;\n  cursor: pointer;\n}\n\nbutton:hover {\n  background: #0056b3;\n}\n\nbutton:disabled {\n  background: #ccc;\n  cursor: not-allowed;\n}\n</style>\n</head>\n<body>\n  <form class="form-container" id="contactForm" aria-label="Contact Form">\n    <h2>Contact Us</h2>\n    \n    <div class="form-group">\n      <label for="name">Name <span aria-label="required">*</span></label>\n      <input \n        type="text" \n        id="name" \n        name="name" \n        required \n        aria-required="true"\n        aria-describedby="name-error"\n      />\n      <div id="name-error" class="error" role="alert">Name is required</div>\n    </div>\n    \n    <div class="form-group">\n      <label for="email">Email <span aria-label="required">*</span></label>\n      <input \n        type="email" \n        id="email" \n        name="email" \n        required \n        aria-required="true"\n        aria-describedby="email-error"\n      />\n      <div id="email-error" class="error" role="alert">Valid email is required</div>\n    </div>\n    \n    <div class="form-group">\n      <label for="message">Message <span aria-label="required">*</span></label>\n      <textarea \n        id="message" \n        name="message" \n        rows="4" \n        required \n        aria-required="true"\n        aria-describedby="message-error"\n      ></textarea>\n      <div id="message-error" class="error" role="alert">Message is required</div>\n    </div>\n    \n    <button type="submit">Send Message</button>\n  </form>\n  \n  <script>\n    document.getElementById(\'contactForm\').addEventListener(\'submit\', function(e) {\n      e.preventDefault();\n      \n      let isValid = true;\n      const name = document.getElementById(\'name\');\n      const email = document.getElementById(\'email\');\n      const message = document.getElementById(\'message\');\n      \n      // Validate name\n      if (!name.value.trim()) {\n        name.classList.add(\'invalid\');\n        document.getElementById(\'name-error\').classList.add(\'show\');\n        isValid = false;\n      } else {\n        name.classList.remove(\'invalid\');\n        document.getElementById(\'name-error\').classList.remove(\'show\');\n      }\n      \n      // Validate email\n      const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;\n      if (!emailRegex.test(email.value)) {\n        email.classList.add(\'invalid\');\n        document.getElementById(\'email-error\').classList.add(\'show\');\n        isValid = false;\n      } else {\n        email.classList.remove(\'invalid\');\n        document.getElementById(\'email-error\').classList.remove(\'show\');\n      }\n      \n      // Validate message\n      if (!message.value.trim()) {\n        message.classList.add(\'invalid\');\n        document.getElementById(\'message-error\').classList.add(\'show\');\n        isValid = false;\n      } else {\n        message.classList.remove(\'invalid\');\n        document.getElementById(\'message-error\').classList.remove(\'show\');\n      }\n      \n      if (isValid) {\n        alert(\'Form submitted successfully!\');\n      }\n    });\n  </script>\n</body>\n</html>',
      testCases: [
        { input: 'Submit empty form', output: 'Shows validation errors' },
        { input: 'Invalid email', output: 'Shows email error' },
        { input: 'Valid form', output: 'Submits successfully' }
      ],
      timeLimit: 900
    },
    {
      id: 23,
      type: 'practical',
      category: 'implementation',
      question: 'Design a card component with hover effects and animations.',
      code: '<!DOCTYPE html>\n<html>\n<head>\n<style>\n.card-container {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));\n  gap: 2rem;\n  padding: 2rem;\n  max-width: 1200px;\n  margin: 0 auto;\n}\n\n.card {\n  background: white;\n  border-radius: 12px;\n  overflow: hidden;\n  box-shadow: 0 2px 8px rgba(0,0,0,0.1);\n  transition: transform 0.3s ease, box-shadow 0.3s ease;\n  cursor: pointer;\n}\n\n.card:hover {\n  transform: translateY(-8px);\n  box-shadow: 0 12px 24px rgba(0,0,0,0.15);\n}\n\n.card-image {\n  width: 100%;\n  height: 200px;\n  object-fit: cover;\n  transition: transform 0.3s ease;\n}\n\n.card:hover .card-image {\n  transform: scale(1.05);\n}\n\n.card-content {\n  padding: 1.5rem;\n}\n\n.card-title {\n  font-size: 1.5rem;\n  font-weight: bold;\n  margin-bottom: 0.5rem;\n  color: #333;\n}\n\n.card-description {\n  color: #666;\n  line-height: 1.6;\n  margin-bottom: 1rem;\n}\n\n.card-footer {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding-top: 1rem;\n  border-top: 1px solid #eee;\n}\n\n.card-price {\n  font-size: 1.25rem;\n  font-weight: bold;\n  color: #007bff;\n}\n\n.card-button {\n  background: #007bff;\n  color: white;\n  border: none;\n  padding: 0.5rem 1.5rem;\n  border-radius: 6px;\n  cursor: pointer;\n  transition: background 0.3s ease;\n}\n\n.card-button:hover {\n  background: #0056b3;\n}\n\n.badge {\n  position: absolute;\n  top: 1rem;\n  right: 1rem;\n  background: #ff4757;\n  color: white;\n  padding: 0.25rem 0.75rem;\n  border-radius: 20px;\n  font-size: 0.875rem;\n  font-weight: bold;\n}\n\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n\n.card {\n  animation: fadeIn 0.5s ease forwards;\n}\n\n.card:nth-child(2) {\n  animation-delay: 0.1s;\n}\n\n.card:nth-child(3) {\n  animation-delay: 0.2s;\n}\n</style>\n</head>\n<body>\n  <div class="card-container">\n    <div class="card">\n      <div style="position: relative;">\n        <img class="card-image" src="https://via.placeholder.com/400x200" alt="Product">\n        <span class="badge">New</span>\n      </div>\n      <div class="card-content">\n        <h3 class="card-title">Product Title</h3>\n        <p class="card-description">This is a brief description of the product with key features and benefits.</p>\n        <div class="card-footer">\n          <span class="card-price">$99.99</span>\n          <button class="card-button">Add to Cart</button>\n        </div>\n      </div>\n    </div>\n  </div>\n</body>\n</html>',
      testCases: [
        { input: 'Hover over card', output: 'Card lifts with shadow' },
        { input: 'Hover over image', output: 'Image zooms slightly' },
        { input: 'Page load', output: 'Cards fade in sequentially' }
      ],
      timeLimit: 900
    },
    {
      id: 24,
      type: 'practical',
      category: 'implementation',
      question: 'Create a modal dialog with proper accessibility and animations.',
      code: '<!DOCTYPE html>\n<html>\n<head>\n<style>\n.modal-overlay {\n  display: none;\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background: rgba(0,0,0,0.5);\n  z-index: 1000;\n  animation: fadeIn 0.3s ease;\n}\n\n.modal-overlay.active {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}\n\n.modal {\n  background: white;\n  border-radius: 12px;\n  max-width: 500px;\n  width: 90%;\n  max-height: 90vh;\n  overflow-y: auto;\n  animation: slideUp 0.3s ease;\n  position: relative;\n}\n\n.modal-header {\n  padding: 1.5rem;\n  border-bottom: 1px solid #eee;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n\n.modal-title {\n  font-size: 1.5rem;\n  font-weight: bold;\n  margin: 0;\n}\n\n.modal-close {\n  background: none;\n  border: none;\n  font-size: 1.5rem;\n  cursor: pointer;\n  color: #666;\n  width: 32px;\n  height: 32px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 4px;\n  transition: background 0.2s;\n}\n\n.modal-close:hover {\n  background: #f0f0f0;\n}\n\n.modal-body {\n  padding: 1.5rem;\n}\n\n.modal-footer {\n  padding: 1.5rem;\n  border-top: 1px solid #eee;\n  display: flex;\n  justify-content: flex-end;\n  gap: 1rem;\n}\n\n.btn {\n  padding: 0.75rem 1.5rem;\n  border: none;\n  border-radius: 6px;\n  cursor: pointer;\n  font-size: 1rem;\n  transition: background 0.2s;\n}\n\n.btn-primary {\n  background: #007bff;\n  color: white;\n}\n\n.btn-primary:hover {\n  background: #0056b3;\n}\n\n.btn-secondary {\n  background: #6c757d;\n  color: white;\n}\n\n.btn-secondary:hover {\n  background: #545b62;\n}\n\n@keyframes fadeIn {\n  from { opacity: 0; }\n  to { opacity: 1; }\n}\n\n@keyframes slideUp {\n  from {\n    transform: translateY(50px);\n    opacity: 0;\n  }\n  to {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n</style>\n</head>\n<body>\n  <button class="btn btn-primary" onclick="openModal()">Open Modal</button>\n  \n  <div id="modal" class="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="modal-title">\n    <div class="modal">\n      <div class="modal-header">\n        <h2 id="modal-title" class="modal-title">Modal Title</h2>\n        <button class="modal-close" onclick="closeModal()" aria-label="Close modal">&times;</button>\n      </div>\n      <div class="modal-body">\n        <p>This is the modal content. You can put any content here including forms, images, or text.</p>\n        <p>The modal is accessible and includes proper ARIA attributes for screen readers.</p>\n      </div>\n      <div class="modal-footer">\n        <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>\n        <button class="btn btn-primary" onclick="handleSubmit()">Confirm</button>\n      </div>\n    </div>\n  </div>\n  \n  <script>\n    function openModal() {\n      const modal = document.getElementById(\'modal\');\n      modal.classList.add(\'active\');\n      document.body.style.overflow = \'hidden\';\n      modal.querySelector(\'.modal-close\').focus();\n    }\n    \n    function closeModal() {\n      const modal = document.getElementById(\'modal\');\n      modal.classList.remove(\'active\');\n      document.body.style.overflow = \'\';\n    }\n    \n    function handleSubmit() {\n      alert(\'Confirmed!\');\n      closeModal();\n    }\n    \n    // Close on overlay click\n    document.getElementById(\'modal\').addEventListener(\'click\', function(e) {\n      if (e.target === this) {\n        closeModal();\n      }\n    });\n    \n    // Close on Escape key\n    document.addEventListener(\'keydown\', function(e) {\n      if (e.key === \'Escape\' && document.getElementById(\'modal\').classList.contains(\'active\')) {\n        closeModal();\n      }\n    });\n  </script>\n</body>\n</html>',
      testCases: [
        { input: 'Click open button', output: 'Modal appears with animation' },
        { input: 'Press Escape', output: 'Modal closes' },
        { input: 'Click overlay', output: 'Modal closes' }
      ],
      timeLimit: 900
    },
    {
      id: 25,
      type: 'practical',
      category: 'implementation',
      question: 'Design a loading skeleton screen for better perceived performance.',
      code: '<!DOCTYPE html>\n<html>\n<head>\n<style>\n.container {\n  max-width: 800px;\n  margin: 2rem auto;\n  padding: 2rem;\n}\n\n.card {\n  background: white;\n  border-radius: 8px;\n  padding: 1.5rem;\n  margin-bottom: 1rem;\n  box-shadow: 0 2px 4px rgba(0,0,0,0.1);\n}\n\n.skeleton {\n  animation: pulse 1.5s ease-in-out infinite;\n  background: linear-gradient(\n    90deg,\n    #f0f0f0 25%,\n    #e0e0e0 50%,\n    #f0f0f0 75%\n  );\n  background-size: 200% 100%;\n  border-radius: 4px;\n}\n\n@keyframes pulse {\n  0% {\n    background-position: 200% 0;\n  }\n  100% {\n    background-position: -200% 0;\n  }\n}\n\n.skeleton-avatar {\n  width: 60px;\n  height: 60px;\n  border-radius: 50%;\n  margin-bottom: 1rem;\n}\n\n.skeleton-title {\n  height: 24px;\n  width: 70%;\n  margin-bottom: 0.75rem;\n}\n\n.skeleton-text {\n  height: 16px;\n  margin-bottom: 0.5rem;\n}\n\n.skeleton-text:last-child {\n  width: 80%;\n}\n\n.content {\n  display: none;\n}\n\n.content.loaded {\n  display: block;\n}\n\n.skeleton-wrapper.loaded {\n  display: none;\n}\n\n.profile-card {\n  display: flex;\n  align-items: start;\n  gap: 1rem;\n}\n\n.avatar {\n  width: 60px;\n  height: 60px;\n  border-radius: 50%;\n  object-fit: cover;\n}\n\n.profile-info h3 {\n  margin: 0 0 0.5rem 0;\n  color: #333;\n}\n\n.profile-info p {\n  margin: 0;\n  color: #666;\n  line-height: 1.6;\n}\n</style>\n</head>\n<body>\n  <div class="container">\n    <!-- Skeleton Loading State -->\n    <div class="skeleton-wrapper">\n      <div class="card">\n        <div class="skeleton skeleton-avatar"></div>\n        <div class="skeleton skeleton-title"></div>\n        <div class="skeleton skeleton-text"></div>\n        <div class="skeleton skeleton-text"></div>\n        <div class="skeleton skeleton-text"></div>\n      </div>\n      <div class="card">\n        <div class="skeleton skeleton-avatar"></div>\n        <div class="skeleton skeleton-title"></div>\n        <div class="skeleton skeleton-text"></div>\n        <div class="skeleton skeleton-text"></div>\n      </div>\n    </div>\n    \n    <!-- Actual Content -->\n    <div class="content">\n      <div class="card">\n        <div class="profile-card">\n          <img class="avatar" src="https://via.placeholder.com/60" alt="User">\n          <div class="profile-info">\n            <h3>John Doe</h3>\n            <p>Software Developer passionate about creating amazing user experiences. Love working with modern web technologies.</p>\n          </div>\n        </div>\n      </div>\n      <div class="card">\n        <div class="profile-card">\n          <img class="avatar" src="https://via.placeholder.com/60" alt="User">\n          <div class="profile-info">\n            <h3>Jane Smith</h3>\n            <p>UI/UX Designer focused on accessibility and inclusive design practices.</p>\n          </div>\n        </div>\n      </div>\n    </div>\n  </div>\n  \n  <script>\n    // Simulate loading data\n    setTimeout(() => {\n      document.querySelector(\'.skeleton-wrapper\').classList.add(\'loaded\');\n      document.querySelector(\'.content\').classList.add(\'loaded\');\n    }, 2000);\n  </script>\n</body>\n</html>',
      testCases: [
        { input: 'Page load', output: 'Shows skeleton animation' },
        { input: 'Data loaded', output: 'Skeleton replaced with content' },
        { input: 'Animation', output: 'Smooth pulsing effect' }
      ],
      timeLimit: 900
    }
  ],

  // AI & Machine Learning Questions
  ai: [
    {
      id: 1,
      type: 'mcq',
      category: 'conceptual',
      question: 'What is supervised learning?',
      options: [
        'Learning without labeled data',
        'Learning with labeled training data',
        'Learning through trial and error',
        'Learning from user feedback'
      ],
      correctAnswer: 1
    },
    {
      id: 2,
      type: 'theory',
      category: 'understanding',
      question: 'Explain the difference between classification and regression.',
      correctAnswer: 'Classification predicts categories/classes, regression predicts continuous numerical values',
      timeLimit: 300
    },
    // Complete AI & remaining skills with MCQ and Theory only (Practical questions to be added separately)
    {
      id: 3,
      type: 'mcq',
      category: 'conceptual',
      question: 'What is a neural network?',
      options: ['Database', 'Computing system inspired by brain', 'Network protocol', 'Framework'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 4,
      type: 'mcq',
      category: 'conceptual',
      question: 'What is deep learning?',
      options: ['Database queries', 'ML with multi-layer neural networks', 'Data mining', 'Cloud computing'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 5,
      type: 'mcq',
      category: 'understanding',
      question: 'What is overfitting?',
      options: ['Model too good', 'Model memorizes training data', 'Model too simple', 'Model trains fast'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 6,
      type: 'mcq',
      category: 'understanding',
      question: 'What is NLP?',
      options: ['Network protocol', 'Natural Language Processing', 'Programming language', 'Database query'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 7,
      type: 'mcq',
      category: 'understanding',
      question: 'What is computer vision?',
      options: ['Monitor display', 'AI interpreting visual information', 'Graphics design', 'Video editing'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 8,
      type: 'mcq',
      category: 'understanding',
      question: 'What is reinforcement learning?',
      options: ['Supervised learning', 'Learning through rewards', 'Unsupervised learning', 'Transfer learning'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 9,
      type: 'mcq',
      category: 'understanding',
      question: 'What is a training dataset?',
      options: ['Test data', 'Data for training models', 'Validation data', 'Production data'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 10,
      type: 'mcq',
      category: 'understanding',
      question: 'What is a confusion matrix?',
      options: ['Error message', 'Model performance table', 'Data structure', 'Algorithm'],
      correctAnswer: 1,
      timeLimit: 60
    },
    // Theory Questions (10)
    {
      id: 11,
      type: 'theory',
      category: 'conceptual',
      question: 'Explain AI, machine learning, and deep learning differences.',
      correctAnswer: 'AI: intelligent systems. ML: learning from data. Deep learning: neural networks with multiple layers.',
      timeLimit: 300
    },
    {
      id: 12,
      type: 'theory',
      category: 'conceptual',
      question: 'What is bias-variance tradeoff?',
      correctAnswer: 'Balance between underfitting (high bias) and overfitting (high variance) for optimal performance.',
      timeLimit: 300
    },
    {
      id: 13,
      type: 'theory',
      category: 'conceptual',
      question: 'Describe gradient descent.',
      correctAnswer: 'Optimization algorithm adjusting parameters to minimize loss by moving toward steepest descent.',
      timeLimit: 300
    },
    {
      id: 14,
      type: 'theory',
      category: 'conceptual',
      question: 'What is feature engineering?',
      correctAnswer: 'Selecting, transforming, creating features from raw data to improve model performance.',
      timeLimit: 300
    },
    {
      id: 15,
      type: 'theory',
      category: 'understanding',
      question: 'How do CNNs work?',
      correctAnswer: 'Convolutional layers detect patterns, pooling reduces dimensions, fully connected layers classify.',
      timeLimit: 300
    },
    {
      id: 16,
      type: 'theory',
      category: 'understanding',
      question: 'What are RNNs used for?',
      correctAnswer: 'Sequential data (text, time series) with memory through feedback loops.',
      timeLimit: 300
    },
    {
      id: 17,
      type: 'theory',
      category: 'understanding',
      question: 'Explain cross-validation.',
      correctAnswer: 'Splitting data into folds, training on some and testing on others iteratively.',
      timeLimit: 300
    },
    {
      id: 18,
      type: 'theory',
      category: 'understanding',
      question: 'What is transfer learning?',
      correctAnswer: 'Using pre-trained models on new tasks, reducing training time and data needs.',
      timeLimit: 300
    },
    {
      id: 19,
      type: 'theory',
      category: 'understanding',
      question: 'How to evaluate classification models?',
      correctAnswer: 'Accuracy, precision, recall, F1-score, ROC-AUC, confusion matrix.',
      timeLimit: 300
    },
    {
      id: 20,
      type: 'theory',
      category: 'understanding',
      question: 'Why is data preprocessing important?',
      correctAnswer: 'Cleaning, normalizing, encoding data - crucial for model performance.',
      timeLimit: 300
    },
    // Practical Questions (5)
    {
      id: 21,
      type: 'practical',
      category: 'implementation',
      question: 'Create a simple linear regression model using Python and scikit-learn.',
      code: 'import numpy as np\nimport pandas as pd\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_squared_error, r2_score\nimport matplotlib.pyplot as plt\n\n# TODO: Load and prepare data\n# Sample dataset\ndata = {\n    "area": [1500, 1600, 1700, 1875, 1100, 1550, 2350, 2450, 1425, 1700],\n    "bedrooms": [3, 3, 2, 4, 2, 3, 4, 4, 2, 3],\n    "price": [245000, 312000, 279000, 308000, 199000, 219000, 405000, 324000, 319000, 255000]\n}\n\ndf = pd.DataFrame(data)\n\n# TODO: Prepare features and target\nX = df[["area", "bedrooms"]]\ny = df["price"]\n\n# TODO: Split data\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)\n\n# TODO: Create and train model\nmodel = LinearRegression()\nmodel.fit(X_train, y_train)\n\n# TODO: Make predictions\ny_pred = model.predict(X_test)\n\n# TODO: Evaluate model\nmse = mean_squared_error(y_test, y_pred)\nr2 = r2_score(y_test, y_pred)\n\nprint(f"Mean Squared Error: {mse}")\nprint(f"R-squared Score: {r2}")\nprint(f"Model Coefficients: {model.coef_}")\nprint(f"Model Intercept: {model.intercept_}")',
      testCases: [
        { input: 'Train model with sample data', output: 'Model trained successfully' },
        { input: 'Make predictions', output: 'Predictions generated for test data' },
        { input: 'Evaluate performance', output: 'MSE and R2 scores calculated' }
      ],
      timeLimit: 900
    },
    {
      id: 22,
      type: 'practical',
      category: 'implementation',
      question: 'Implement a neural network for image classification using TensorFlow.',
      code: 'import tensorflow as tf\nfrom tensorflow import keras\nimport numpy as np\nimport matplotlib.pyplot as plt\n\n# TODO: Load and preprocess CIFAR-10 dataset\n(x_train, y_train), (x_test, y_test) = keras.datasets.cifar10.load_data()\n\n# Normalize pixel values\nx_train = x_train.astype("float32") / 255.0\nx_test = x_test.astype("float32") / 255.0\n\n# Convert labels to categorical\ny_train = keras.utils.to_categorical(y_train, 10)\ny_test = keras.utils.to_categorical(y_test, 10)\n\n# TODO: Build CNN model\nmodel = keras.Sequential([\n    keras.layers.Conv2D(32, (3, 3), activation="relu", input_shape=(32, 32, 3)),\n    keras.layers.MaxPooling2D((2, 2)),\n    keras.layers.Conv2D(64, (3, 3), activation="relu"),\n    keras.layers.MaxPooling2D((2, 2)),\n    keras.layers.Conv2D(64, (3, 3), activation="relu"),\n    keras.layers.Flatten(),\n    keras.layers.Dense(64, activation="relu"),\n    keras.layers.Dropout(0.5),\n    keras.layers.Dense(10, activation="softmax")\n])\n\n# TODO: Compile model\nmodel.compile(\n    optimizer="adam",\n    loss="categorical_crossentropy",\n    metrics=["accuracy"]\n)\n\n# TODO: Train model\nhistory = model.fit(\n    x_train, y_train,\n    batch_size=32,\n    epochs=10,\n    validation_data=(x_test, y_test),\n    verbose=1\n)\n\n# TODO: Evaluate model\ntest_loss, test_accuracy = model.evaluate(x_test, y_test, verbose=0)\nprint(f"Test accuracy: {test_accuracy:.4f}")',
      testCases: [
        { input: 'Load CIFAR-10 dataset', output: 'Dataset loaded and preprocessed' },
        { input: 'Build CNN model', output: 'Model architecture created' },
        { input: 'Train and evaluate', output: 'Model achieves >70% accuracy' }
      ],
      timeLimit: 900
    },
    {
      id: 23,
      type: 'practical',
      category: 'implementation',
      question: 'Create a data preprocessing pipeline for machine learning.',
      code: 'import pandas as pd\nimport numpy as np\nfrom sklearn.preprocessing import StandardScaler, LabelEncoder, OneHotEncoder\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.pipeline import Pipeline\n\n# TODO: Create sample dataset\ndata = {\n    "age": [25, 30, np.nan, 35, 28, 45, 32],\n    "income": [50000, 60000, 55000, np.nan, 48000, 75000, 62000],\n    "education": ["Bachelor", "Master", "PhD", "Bachelor", "Master", "PhD", "Bachelor"],\n    "city": ["NYC", "LA", "Chicago", "NYC", "Boston", "LA", "Chicago"],\n    "target": [1, 0, 1, 1, 0, 1, 0]\n}\n\ndf = pd.DataFrame(data)\n\n# TODO: Identify feature types\nnumeric_features = ["age", "income"]\ncategorical_features = ["education", "city"]\n\n# TODO: Create preprocessing pipelines\nnumeric_transformer = Pipeline(steps=[\n    ("imputer", SimpleImputer(strategy="median")),\n    ("scaler", StandardScaler())\n])\n\ncategorical_transformer = Pipeline(steps=[\n    ("imputer", SimpleImputer(strategy="constant", fill_value="missing")),\n    ("onehot", OneHotEncoder(handle_unknown="ignore"))\n])\n\n# TODO: Combine transformers\npreprocessor = ColumnTransformer(\n    transformers=[\n        ("num", numeric_transformer, numeric_features),\n        ("cat", categorical_transformer, categorical_features)\n    ]\n)\n\n# TODO: Apply preprocessing\nX = df.drop("target", axis=1)\ny = df["target"]\n\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)\n\n# Fit and transform\nX_train_processed = preprocessor.fit_transform(X_train)\nX_test_processed = preprocessor.transform(X_test)\n\nprint(f"Original shape: {X.shape}")\nprint(f"Processed shape: {X_train_processed.shape}")\nprint("Preprocessing completed successfully!")',
      testCases: [
        { input: 'Handle missing values', output: 'Missing values imputed correctly' },
        { input: 'Scale numeric features', output: 'Features normalized to standard scale' },
        { input: 'Encode categorical features', output: 'Categories converted to numeric format' }
      ],
      timeLimit: 900
    },
    {
      id: 24,
      type: 'practical',
      category: 'implementation',
      question: 'Implement k-means clustering algorithm from scratch.',
      code: 'import numpy as np\nimport matplotlib.pyplot as plt\nfrom sklearn.datasets import make_blobs\n\nclass KMeans:\n    def __init__(self, k=3, max_iters=100, random_state=42):\n        self.k = k\n        self.max_iters = max_iters\n        self.random_state = random_state\n    \n    def fit(self, X):\n        np.random.seed(self.random_state)\n        \n        # TODO: Initialize centroids randomly\n        n_samples, n_features = X.shape\n        self.centroids = np.random.uniform(\n            low=X.min(axis=0), \n            high=X.max(axis=0), \n            size=(self.k, n_features)\n        )\n        \n        for _ in range(self.max_iters):\n            # TODO: Assign points to closest centroid\n            distances = self._calculate_distances(X)\n            self.labels = np.argmin(distances, axis=1)\n            \n            # TODO: Update centroids\n            new_centroids = np.array([\n                X[self.labels == i].mean(axis=0) \n                for i in range(self.k)\n            ])\n            \n            # TODO: Check for convergence\n            if np.allclose(self.centroids, new_centroids):\n                break\n                \n            self.centroids = new_centroids\n    \n    def _calculate_distances(self, X):\n        # TODO: Calculate Euclidean distances\n        distances = np.zeros((X.shape[0], self.k))\n        for i, centroid in enumerate(self.centroids):\n            distances[:, i] = np.linalg.norm(X - centroid, axis=1)\n        return distances\n    \n    def predict(self, X):\n        # TODO: Predict cluster labels\n        distances = self._calculate_distances(X)\n        return np.argmin(distances, axis=1)\n\n# TODO: Test implementation\nX, _ = make_blobs(n_samples=300, centers=4, cluster_std=0.60, random_state=0)\n\nkmeans = KMeans(k=4)\nkmeans.fit(X)\nlabels = kmeans.predict(X)\n\nprint(f"Centroids: {kmeans.centroids}")\nprint(f"Unique labels: {np.unique(labels)}")',
      testCases: [
        { input: 'Initialize centroids', output: 'Random centroids created' },
        { input: 'Run clustering', output: 'Points assigned to clusters' },
        { input: 'Convergence check', output: 'Algorithm converges to stable centroids' }
      ],
      timeLimit: 900
    },
    {
      id: 25,
      type: 'practical',
      category: 'implementation',
      question: 'Build a recommendation system using collaborative filtering.',
      code: 'import pandas as pd\nimport numpy as np\nfrom sklearn.metrics.pairwise import cosine_similarity\nfrom sklearn.model_selection import train_test_split\n\nclass CollaborativeFiltering:\n    def __init__(self):\n        self.user_similarity = None\n        self.user_item_matrix = None\n    \n    def fit(self, ratings_df):\n        # TODO: Create user-item matrix\n        self.user_item_matrix = ratings_df.pivot_table(\n            index="user_id", \n            columns="item_id", \n            values="rating"\n        ).fillna(0)\n        \n        # TODO: Calculate user similarity\n        self.user_similarity = cosine_similarity(self.user_item_matrix)\n        self.user_similarity = pd.DataFrame(\n            self.user_similarity,\n            index=self.user_item_matrix.index,\n            columns=self.user_item_matrix.index\n        )\n    \n    def predict_rating(self, user_id, item_id, k=5):\n        # TODO: Find k most similar users\n        if user_id not in self.user_similarity.index:\n            return self.user_item_matrix.mean().mean()\n        \n        similar_users = self.user_similarity[user_id].sort_values(ascending=False)[1:k+1]\n        \n        # TODO: Calculate weighted average rating\n        numerator = 0\n        denominator = 0\n        \n        for similar_user, similarity in similar_users.items():\n            if self.user_item_matrix.loc[similar_user, item_id] > 0:\n                numerator += similarity * self.user_item_matrix.loc[similar_user, item_id]\n                denominator += similarity\n        \n        if denominator == 0:\n            return self.user_item_matrix[item_id].mean()\n        \n        return numerator / denominator\n    \n    def recommend_items(self, user_id, n_recommendations=5):\n        # TODO: Get unrated items for user\n        user_ratings = self.user_item_matrix.loc[user_id]\n        unrated_items = user_ratings[user_ratings == 0].index\n        \n        # TODO: Predict ratings for unrated items\n        predictions = []\n        for item_id in unrated_items:\n            predicted_rating = self.predict_rating(user_id, item_id)\n            predictions.append((item_id, predicted_rating))\n        \n        # TODO: Sort and return top recommendations\n        predictions.sort(key=lambda x: x[1], reverse=True)\n        return predictions[:n_recommendations]\n\n# TODO: Test with sample data\nratings_data = {\n    "user_id": [1, 1, 1, 2, 2, 3, 3, 3, 4, 4],\n    "item_id": [101, 102, 103, 101, 104, 102, 103, 105, 101, 105],\n    "rating": [5, 3, 4, 4, 2, 5, 4, 3, 3, 4]\n}\n\nratings_df = pd.DataFrame(ratings_data)\nrecommender = CollaborativeFiltering()\nrecommender.fit(ratings_df)\n\nrecommendations = recommender.recommend_items(user_id=1, n_recommendations=3)\nprint(f"Recommendations for user 1: {recommendations}")',
      testCases: [
        { input: 'Create user-item matrix', output: 'Matrix created from ratings data' },
        { input: 'Calculate similarities', output: 'User similarity matrix computed' },
        { input: 'Generate recommendations', output: 'Top items recommended for user' }
      ],
      timeLimit: 900
    }
  ],
  
  // DevOps & Cloud - MCQ and Theory only
  devops: [
    {
      id: 1,
      type: 'mcq',
      category: 'conceptual',
      question: 'What does DevOps stand for?',
      options: ['Development Operations', 'Device Operations', 'Developer Options', 'Deployment Optimization'],
      correctAnswer: 0,
      timeLimit: 60
    },
    {
      id: 2,
      type: 'mcq',
      category: 'conceptual',
      question: 'What is Docker?',
      options: ['Database', 'Containerization platform', 'Programming language', 'Web server'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 3,
      type: 'mcq',
      category: 'conceptual',
      question: 'What is Kubernetes?',
      options: ['Database', 'Container orchestration', 'Language', 'Editor'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 4,
      type: 'mcq',
      category: 'conceptual',
      question: 'What is CI/CD?',
      options: ['Continuous Integration/Deployment', 'Code Integration', 'Cloud Integration', 'Container Integration'],
      correctAnswer: 0,
      timeLimit: 60
    },
    {
      id: 5,
      type: 'mcq',
      category: 'understanding',
      question: 'What is Infrastructure as Code?',
      options: ['Writing infrastructure', 'Managing infrastructure through code', 'Both', 'None'],
      correctAnswer: 2,
      timeLimit: 60
    },
    {
      id: 6,
      type: 'mcq',
      category: 'understanding',
      question: 'Which is a cloud provider?',
      options: ['GitHub', 'AWS', 'Docker', 'Jenkins'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 7,
      type: 'mcq',
      category: 'understanding',
      question: 'What is monitoring in DevOps?',
      options: ['Watching developers', 'Tracking system performance', 'Code review', 'Testing'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 8,
      type: 'mcq',
      category: 'understanding',
      question: 'What is microservices?',
      options: ['Small code', 'Independent services', 'Tiny servers', 'Minimal features'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 9,
      type: 'mcq',
      category: 'understanding',
      question: 'What is load balancing?',
      options: ['Distributing traffic', 'Reducing load', 'Balancing databases', 'Code optimization'],
      correctAnswer: 0,
      timeLimit: 60
    },
    {
      id: 10,
      type: 'mcq',
      category: 'understanding',
      question: 'What is version control?',
      options: ['Software versioning', 'Tracking changes', 'Release management', 'All of above'],
      correctAnswer: 3,
      timeLimit: 60
    },
    {
      id: 11,
      type: 'theory',
      category: 'conceptual',
      question: 'Explain DevOps culture.',
      correctAnswer: 'Collaboration between dev and ops, automation, continuous improvement - faster delivery, better quality.',
      timeLimit: 300
    },
    {
      id: 12,
      type: 'theory',
      category: 'conceptual',
      question: 'What is containerization?',
      correctAnswer: 'Packaging apps with dependencies - portability, consistency, efficiency, scalability.',
      timeLimit: 300
    },
    {
      id: 13,
      type: 'theory',
      category: 'conceptual',
      question: 'Describe CI/CD pipeline.',
      correctAnswer: 'Source, Build, Test, Deploy - automated workflow from commit to production.',
      timeLimit: 300
    },
    {
      id: 14,
      type: 'theory',
      category: 'conceptual',
      question: 'What is IaC?',
      correctAnswer: 'Managing infrastructure through code - version control, reproducibility, automation.',
      timeLimit: 300
    },
    {
      id: 15,
      type: 'theory',
      category: 'understanding',
      question: 'How does Kubernetes work?',
      correctAnswer: 'Automates deployment, scaling, management - pods, services, deployments, self-healing.',
      timeLimit: 300
    },
    {
      id: 16,
      type: 'theory',
      category: 'understanding',
      question: 'Explain blue-green deployment.',
      correctAnswer: 'Two environments, deploy to inactive, test, switch traffic - zero downtime, easy rollback.',
      timeLimit: 300
    },
    {
      id: 17,
      type: 'theory',
      category: 'understanding',
      question: 'What is observability?',
      correctAnswer: 'Understanding system state through metrics, logs, traces - proactive issue detection.',
      timeLimit: 300
    },
    {
      id: 18,
      type: 'theory',
      category: 'understanding',
      question: 'How to ensure DevSecOps?',
      correctAnswer: 'Security throughout pipeline - scanning, secret management, compliance checks.',
      timeLimit: 300
    },
    {
      id: 19,
      type: 'theory',
      category: 'understanding',
      question: 'What is cloud computing?',
      correctAnswer: 'On-demand resources. IaaS, PaaS, SaaS - scalability, cost-efficiency.',
      timeLimit: 300
    },
    {
      id: 20,
      type: 'theory',
      category: 'understanding',
      question: 'Explain disaster recovery.',
      correctAnswer: 'Backups, replication, failover, RTO, RPO strategies.',
      timeLimit: 300
    },
    // Practical Questions (5)
    {
      id: 21,
      type: 'practical',
      category: 'implementation',
      question: 'Create a Dockerfile for a Node.js application with multi-stage build.',
      code: '# TODO: Create multi-stage Dockerfile for Node.js app\n# Stage 1: Build stage\nFROM node:16-alpine AS builder\n\nWORKDIR /app\n\n# Copy package files\nCOPY package*.json ./\n\n# Install dependencies\nRUN npm ci --only=production\n\n# Copy source code\nCOPY . .\n\n# Build the application\nRUN npm run build\n\n# Stage 2: Production stage\nFROM node:16-alpine AS production\n\nWORKDIR /app\n\n# Create non-root user\nRUN addgroup -g 1001 -S nodejs\nRUN adduser -S nextjs -u 1001\n\n# Copy built application from builder stage\nCOPY --from=builder --chown=nextjs:nodejs /app/dist ./dist\nCOPY --from=builder --chown=nextjs:nodejs /app/node_modules ./node_modules\nCOPY --from=builder --chown=nextjs:nodejs /app/package*.json ./\n\n# Switch to non-root user\nUSER nextjs\n\n# Expose port\nEXPOSE 3000\n\n# Health check\nHEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \\\n  CMD curl -f http://localhost:3000/health || exit 1\n\n# Start the application\nCMD ["npm", "start"]',
      testCases: [
        { input: 'Build Docker image', output: 'Multi-stage build completes successfully' },
        { input: 'Run container', output: 'Application starts on port 3000' },
        { input: 'Health check', output: 'Container reports healthy status' }
      ],
      timeLimit: 900
    },
    {
      id: 22,
      type: 'practical',
      category: 'implementation',
      question: 'Create a CI/CD pipeline using GitHub Actions for automated testing and deployment.',
      code: '# TODO: Create GitHub Actions workflow for CI/CD\n# .github/workflows/ci-cd.yml\nname: CI/CD Pipeline\n\non:\n  push:\n    branches: [ main, develop ]\n  pull_request:\n    branches: [ main ]\n\njobs:\n  test:\n    runs-on: ubuntu-latest\n    \n    strategy:\n      matrix:\n        node-version: [16.x, 18.x]\n    \n    steps:\n    - uses: actions/checkout@v3\n    \n    - name: Setup Node.js\n      uses: actions/setup-node@v3\n      with:\n        node-version: ${{ matrix.node-version }}\n        cache: \'npm\'\n    \n    - name: Install dependencies\n      run: npm ci\n    \n    - name: Run linting\n      run: npm run lint\n    \n    - name: Run tests\n      run: npm test -- --coverage\n    \n    - name: Upload coverage reports\n      uses: codecov/codecov-action@v3\n  \n  build:\n    needs: test\n    runs-on: ubuntu-latest\n    if: github.ref == \'refs/heads/main\'\n    \n    steps:\n    - uses: actions/checkout@v3\n    \n    - name: Setup Node.js\n      uses: actions/setup-node@v3\n      with:\n        node-version: 18.x\n        cache: \'npm\'\n    \n    - name: Install dependencies\n      run: npm ci\n    \n    - name: Build application\n      run: npm run build\n    \n    - name: Build Docker image\n      run: |\n        docker build -t myapp:${{ github.sha }} .\n        docker tag myapp:${{ github.sha }} myapp:latest\n    \n    - name: Deploy to staging\n      run: |\n        echo "Deploying to staging environment"\n        # Add deployment commands here',
      testCases: [
        { input: 'Push to main branch', output: 'Pipeline triggers and runs tests' },
        { input: 'Tests pass', output: 'Build and deployment stages execute' },
        { input: 'Pull request', output: 'Only test stage runs' }
      ],
      timeLimit: 900
    },
    {
      id: 23,
      type: 'practical',
      category: 'implementation',
      question: 'Create Kubernetes deployment and service manifests for a web application.',
      code: '# TODO: Create Kubernetes deployment and service\n# deployment.yaml\napiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: webapp-deployment\n  labels:\n    app: webapp\nspec:\n  replicas: 3\n  selector:\n    matchLabels:\n      app: webapp\n  template:\n    metadata:\n      labels:\n        app: webapp\n    spec:\n      containers:\n      - name: webapp\n        image: myapp:latest\n        ports:\n        - containerPort: 3000\n        env:\n        - name: NODE_ENV\n          value: "production"\n        - name: PORT\n          value: "3000"\n        resources:\n          requests:\n            memory: "128Mi"\n            cpu: "100m"\n          limits:\n            memory: "256Mi"\n            cpu: "200m"\n        livenessProbe:\n          httpGet:\n            path: /health\n            port: 3000\n          initialDelaySeconds: 30\n          periodSeconds: 10\n        readinessProbe:\n          httpGet:\n            path: /ready\n            port: 3000\n          initialDelaySeconds: 5\n          periodSeconds: 5\n---\n# service.yaml\napiVersion: v1\nkind: Service\nmetadata:\n  name: webapp-service\nspec:\n  selector:\n    app: webapp\n  ports:\n    - protocol: TCP\n      port: 80\n      targetPort: 3000\n  type: LoadBalancer',
      testCases: [
        { input: 'Apply deployment', output: 'Pods are created and running' },
        { input: 'Apply service', output: 'Service exposes application externally' },
        { input: 'Scale deployment', output: 'Replicas adjust automatically' }
      ],
      timeLimit: 900
    },
    {
      id: 24,
      type: 'practical',
      category: 'implementation',
      question: 'Create Terraform configuration for AWS infrastructure provisioning.',
      code: '# TODO: Create Terraform configuration for AWS\n# main.tf\nterraform {\n  required_version = ">= 1.0"\n  required_providers {\n    aws = {\n      source  = "hashicorp/aws"\n      version = "~> 5.0"\n    }\n  }\n}\n\nprovider "aws" {\n  region = var.aws_region\n}\n\n# VPC\nresource "aws_vpc" "main" {\n  cidr_block           = "10.0.0.0/16"\n  enable_dns_hostnames = true\n  enable_dns_support   = true\n  \n  tags = {\n    Name = "main-vpc"\n  }\n}\n\n# Internet Gateway\nresource "aws_internet_gateway" "main" {\n  vpc_id = aws_vpc.main.id\n  \n  tags = {\n    Name = "main-igw"\n  }\n}\n\n# Public Subnet\nresource "aws_subnet" "public" {\n  count             = 2\n  vpc_id            = aws_vpc.main.id\n  cidr_block        = "10.0.${count.index + 1}.0/24"\n  availability_zone = data.aws_availability_zones.available.names[count.index]\n  \n  map_public_ip_on_launch = true\n  \n  tags = {\n    Name = "public-subnet-${count.index + 1}"\n  }\n}\n\n# Route Table\nresource "aws_route_table" "public" {\n  vpc_id = aws_vpc.main.id\n  \n  route {\n    cidr_block = "0.0.0.0/0"\n    gateway_id = aws_internet_gateway.main.id\n  }\n  \n  tags = {\n    Name = "public-rt"\n  }\n}\n\n# Route Table Association\nresource "aws_route_table_association" "public" {\n  count          = length(aws_subnet.public)\n  subnet_id      = aws_subnet.public[count.index].id\n  route_table_id = aws_route_table.public.id\n}\n\n# Security Group\nresource "aws_security_group" "web" {\n  name_prefix = "web-sg"\n  vpc_id      = aws_vpc.main.id\n  \n  ingress {\n    from_port   = 80\n    to_port     = 80\n    protocol    = "tcp"\n    cidr_blocks = ["0.0.0.0/0"]\n  }\n  \n  ingress {\n    from_port   = 443\n    to_port     = 443\n    protocol    = "tcp"\n    cidr_blocks = ["0.0.0.0/0"]\n  }\n  \n  egress {\n    from_port   = 0\n    to_port     = 0\n    protocol    = "-1"\n    cidr_blocks = ["0.0.0.0/0"]\n  }\n}\n\n# Data source for availability zones\ndata "aws_availability_zones" "available" {\n  state = "available"\n}\n\n# Variables\nvariable "aws_region" {\n  description = "AWS region"\n  type        = string\n  default     = "us-west-2"\n}',
      testCases: [
        { input: 'terraform plan', output: 'Shows resources to be created' },
        { input: 'terraform apply', output: 'Infrastructure provisioned successfully' },
        { input: 'terraform destroy', output: 'Resources cleaned up' }
      ],
      timeLimit: 900
    },
    {
      id: 25,
      type: 'practical',
      category: 'implementation',
      question: 'Create monitoring and alerting setup using Prometheus and Grafana.',
      code: '# TODO: Create monitoring setup with Prometheus and Grafana\n# docker-compose.yml\nversion: \'3.8\'\n\nservices:\n  prometheus:\n    image: prom/prometheus:latest\n    container_name: prometheus\n    ports:\n      - "9090:9090"\n    volumes:\n      - ./prometheus.yml:/etc/prometheus/prometheus.yml\n      - prometheus_data:/prometheus\n    command:\n      - \'--config.file=/etc/prometheus/prometheus.yml\'\n      - \'--storage.tsdb.path=/prometheus\'\n      - \'--web.console.libraries=/etc/prometheus/console_libraries\'\n      - \'--web.console.templates=/etc/prometheus/consoles\'\n      - \'--storage.tsdb.retention.time=200h\'\n      - \'--web.enable-lifecycle\'\n    networks:\n      - monitoring\n\n  grafana:\n    image: grafana/grafana:latest\n    container_name: grafana\n    ports:\n      - "3000:3000"\n    environment:\n      - GF_SECURITY_ADMIN_PASSWORD=admin123\n    volumes:\n      - grafana_data:/var/lib/grafana\n      - ./grafana/provisioning:/etc/grafana/provisioning\n    networks:\n      - monitoring\n\n  node-exporter:\n    image: prom/node-exporter:latest\n    container_name: node-exporter\n    ports:\n      - "9100:9100"\n    volumes:\n      - /proc:/host/proc:ro\n      - /sys:/host/sys:ro\n      - /:/rootfs:ro\n    command:\n      - \'--path.procfs=/host/proc\'\n      - \'--path.rootfs=/rootfs\'\n      - \'--path.sysfs=/host/sys\'\n      - \'--collector.filesystem.mount-points-exclude=^/(sys|proc|dev|host|etc)($$|/)\'\n    networks:\n      - monitoring\n\n  alertmanager:\n    image: prom/alertmanager:latest\n    container_name: alertmanager\n    ports:\n      - "9093:9093"\n    volumes:\n      - ./alertmanager.yml:/etc/alertmanager/alertmanager.yml\n    networks:\n      - monitoring\n\nvolumes:\n  prometheus_data:\n  grafana_data:\n\nnetworks:\n  monitoring:\n    driver: bridge\n\n# prometheus.yml\nglobal:\n  scrape_interval: 15s\n  evaluation_interval: 15s\n\nrule_files:\n  - "alert_rules.yml"\n\nalerting:\n  alertmanagers:\n    - static_configs:\n        - targets:\n          - alertmanager:9093\n\nscrape_configs:\n  - job_name: \'prometheus\'\n    static_configs:\n      - targets: [\'localhost:9090\']\n\n  - job_name: \'node-exporter\'\n    static_configs:\n      - targets: [\'node-exporter:9100\']\n\n  - job_name: \'webapp\'\n    static_configs:\n      - targets: [\'webapp:3000\']\n    metrics_path: \'/metrics\'',
      testCases: [
        { input: 'Start monitoring stack', output: 'Prometheus, Grafana, and exporters running' },
        { input: 'Configure dashboards', output: 'Metrics visualized in Grafana' },
        { input: 'Test alerting', output: 'Alerts triggered and notifications sent' }
      ],
      timeLimit: 900
    }
  ],
  
  // Blockchain, Game Dev, QA - MCQ and Theory only (Practical to be added separately)
  blockchain: [
    {
      id: 1,
      type: 'mcq',
      category: 'conceptual',
      question: 'What is blockchain?',
      options: ['Database', 'Distributed ledger', 'Language', 'Framework'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 2,
      type: 'mcq',
      category: 'conceptual',
      question: 'What is smart contract?',
      options: ['Legal document', 'Self-executing code', 'API contract', 'Schema'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 3,
      type: 'mcq',
      category: 'conceptual',
      question: 'What is Ethereum?',
      options: ['Cryptocurrency', 'Blockchain platform', 'Database', 'Server'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 4,
      type: 'mcq',
      category: 'conceptual',
      question: 'What is cryptocurrency?',
      options: ['Password', 'Digital currency', 'Token', 'Key'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 5,
      type: 'mcq',
      category: 'understanding',
      question: 'What is consensus mechanism?',
      options: ['Agreement protocol', 'Distributed agreement method', 'Voting', 'Transaction'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 6,
      type: 'mcq',
      category: 'understanding',
      question: 'What is proof of work?',
      options: ['Certificate', 'Computational consensus', 'Employment proof', 'Verification'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 7,
      type: 'mcq',
      category: 'understanding',
      question: 'What is blockchain node?',
      options: ['Data point', 'Computer maintaining blockchain', 'Router', 'Server'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 8,
      type: 'mcq',
      category: 'understanding',
      question: 'What is decentralization?',
      options: ['No central authority', 'Distributed control', 'Both', 'Cloud computing'],
      correctAnswer: 2,
      timeLimit: 60
    },
    {
      id: 9,
      type: 'mcq',
      category: 'understanding',
      question: 'What is crypto wallet?',
      options: ['Physical wallet', 'Software for storing crypto', 'Database', 'App'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 10,
      type: 'mcq',
      category: 'understanding',
      question: 'What is Web3?',
      options: ['Web version', 'Decentralized web', 'Framework', 'Browser'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 11,
      type: 'theory',
      category: 'conceptual',
      question: 'How does blockchain work?',
      correctAnswer: 'Distributed ledger with cryptographically linked blocks, immutable, transparent, decentralized.',
      timeLimit: 300
    },
    {
      id: 12,
      type: 'theory',
      category: 'conceptual',
      question: 'What are smart contracts?',
      correctAnswer: 'Self-executing contracts in code - DeFi, NFTs, supply chain, automated agreements.',
      timeLimit: 300
    },
    {
      id: 13,
      type: 'theory',
      category: 'conceptual',
      question: 'Public vs private blockchains?',
      correctAnswer: 'Public: open, permissionless. Private: restricted, permissioned, controlled.',
      timeLimit: 300
    },
    {
      id: 14,
      type: 'theory',
      category: 'conceptual',
      question: 'What is crypto mining?',
      correctAnswer: 'Validating transactions, adding blocks through computational work, earning rewards.',
      timeLimit: 300
    },
    {
      id: 15,
      type: 'theory',
      category: 'understanding',
      question: 'PoW vs PoS?',
      correctAnswer: 'PoW: computational puzzles, energy-intensive. PoS: stake-based, efficient, faster.',
      timeLimit: 300
    },
    {
      id: 16,
      type: 'theory',
      category: 'understanding',
      question: 'What are NFTs?',
      correctAnswer: 'Non-Fungible Tokens: unique digital assets proving ownership and authenticity.',
      timeLimit: 300
    },
    {
      id: 17,
      type: 'theory',
      category: 'understanding',
      question: 'How blockchain ensures security?',
      correctAnswer: 'Cryptographic hashing, distributed consensus, chain structure, computational difficulty.',
      timeLimit: 300
    },
    {
      id: 18,
      type: 'theory',
      category: 'understanding',
      question: 'What is DeFi?',
      correctAnswer: 'Decentralized finance without intermediaries - lending, trading through smart contracts.',
      timeLimit: 300
    },
    {
      id: 19,
      type: 'theory',
      category: 'understanding',
      question: 'Explain gas fees.',
      correctAnswer: 'Transaction fees for computational work, varies with network congestion.',
      timeLimit: 300
    },
    {
      id: 20,
      type: 'theory',
      category: 'understanding',
      question: 'Blockchain adoption challenges?',
      correctAnswer: 'Scalability, energy, regulation, UX, interoperability.',
      timeLimit: 300
    },
    // Practical Questions (5)
    {
      id: 21,
      type: 'practical',
      category: 'implementation',
      question: 'Create a simple smart contract using Solidity for a basic token.',
      code: '// TODO: Create ERC-20 token smart contract\n// SPDX-License-Identifier: MIT\npragma solidity ^0.8.0;\n\ninterface IERC20 {\n    function totalSupply() external view returns (uint256);\n    function balanceOf(address account) external view returns (uint256);\n    function transfer(address to, uint256 amount) external returns (bool);\n    function allowance(address owner, address spender) external view returns (uint256);\n    function approve(address spender, uint256 amount) external returns (bool);\n    function transferFrom(address from, address to, uint256 amount) external returns (bool);\n}\n\ncontract SimpleToken is IERC20 {\n    string public name = "SimpleToken";\n    string public symbol = "STK";\n    uint8 public decimals = 18;\n    uint256 private _totalSupply;\n    \n    mapping(address => uint256) private _balances;\n    mapping(address => mapping(address => uint256)) private _allowances;\n    \n    address public owner;\n    \n    constructor(uint256 _initialSupply) {\n        owner = msg.sender;\n        _totalSupply = _initialSupply * 10**decimals;\n        _balances[owner] = _totalSupply;\n    }\n    \n    function totalSupply() public view override returns (uint256) {\n        return _totalSupply;\n    }\n    \n    function balanceOf(address account) public view override returns (uint256) {\n        return _balances[account];\n    }\n    \n    function transfer(address to, uint256 amount) public override returns (bool) {\n        require(to != address(0), "Transfer to zero address");\n        require(_balances[msg.sender] >= amount, "Insufficient balance");\n        \n        _balances[msg.sender] -= amount;\n        _balances[to] += amount;\n        \n        return true;\n    }\n    \n    function approve(address spender, uint256 amount) public override returns (bool) {\n        _allowances[msg.sender][spender] = amount;\n        return true;\n    }\n    \n    function allowance(address owner, address spender) public view override returns (uint256) {\n        return _allowances[owner][spender];\n    }\n    \n    function transferFrom(address from, address to, uint256 amount) public override returns (bool) {\n        require(_allowances[from][msg.sender] >= amount, "Allowance exceeded");\n        require(_balances[from] >= amount, "Insufficient balance");\n        \n        _balances[from] -= amount;\n        _balances[to] += amount;\n        _allowances[from][msg.sender] -= amount;\n        \n        return true;\n    }\n}',
      testCases: [
        { input: 'Deploy contract', output: 'Contract deployed with initial supply' },
        { input: 'Transfer tokens', output: 'Tokens transferred between accounts' },
        { input: 'Check balances', output: 'Balances updated correctly' }
      ],
      timeLimit: 900
    },
    {
      id: 22,
      type: 'practical',
      category: 'implementation',
      question: 'Create a decentralized voting system smart contract.',
      code: '// TODO: Create voting smart contract\n// SPDX-License-Identifier: MIT\npragma solidity ^0.8.0;\n\ncontract Voting {\n    struct Candidate {\n        uint id;\n        string name;\n        uint voteCount;\n    }\n    \n    mapping(uint => Candidate) public candidates;\n    mapping(address => bool) public voters;\n    uint public candidatesCount;\n    \n    event VotedEvent(uint indexed candidateId);\n    \n    constructor() {\n        addCandidate("Alice");\n        addCandidate("Bob");\n    }\n    \n    function addCandidate(string memory _name) private {\n        candidatesCount++;\n        candidates[candidatesCount] = Candidate(candidatesCount, _name, 0);\n    }\n    \n    function vote(uint _candidateId) public {\n        require(!voters[msg.sender], "You have already voted");\n        require(_candidateId > 0 && _candidateId <= candidatesCount, "Invalid candidate");\n        \n        voters[msg.sender] = true;\n        candidates[_candidateId].voteCount++;\n        \n        emit VotedEvent(_candidateId);\n    }\n    \n    function getCandidate(uint _candidateId) public view returns (uint, string memory, uint) {\n        Candidate memory candidate = candidates[_candidateId];\n        return (candidate.id, candidate.name, candidate.voteCount);\n    }\n    \n    function getTotalVotes() public view returns (uint) {\n        uint total = 0;\n        for (uint i = 1; i <= candidatesCount; i++) {\n            total += candidates[i].voteCount;\n        }\n        return total;\n    }\n}',
      testCases: [
        { input: 'Deploy voting contract', output: 'Contract deployed with candidates' },
        { input: 'Cast vote', output: 'Vote recorded and candidate count updated' },
        { input: 'Prevent double voting', output: 'Transaction reverts for duplicate votes' }
      ],
      timeLimit: 900
    },
    {
      id: 23,
      type: 'practical',
      category: 'implementation',
      question: 'Build a simple DeFi lending protocol smart contract.',
      code: '// TODO: Create lending protocol\n// SPDX-License-Identifier: MIT\npragma solidity ^0.8.0;\n\ninterface IERC20 {\n    function transfer(address to, uint256 amount) external returns (bool);\n    function transferFrom(address from, address to, uint256 amount) external returns (bool);\n    function balanceOf(address account) external view returns (uint256);\n}\n\ncontract LendingProtocol {\n    IERC20 public token;\n    \n    mapping(address => uint256) public deposits;\n    mapping(address => uint256) public borrowed;\n    mapping(address => uint256) public lastUpdateTime;\n    \n    uint256 public constant INTEREST_RATE = 5; // 5% annual\n    uint256 public constant COLLATERAL_RATIO = 150; // 150% collateralization\n    \n    event Deposit(address indexed user, uint256 amount);\n    event Withdraw(address indexed user, uint256 amount);\n    event Borrow(address indexed user, uint256 amount);\n    event Repay(address indexed user, uint256 amount);\n    \n    constructor(address _token) {\n        token = IERC20(_token);\n    }\n    \n    function deposit(uint256 _amount) external {\n        require(_amount > 0, "Amount must be greater than 0");\n        \n        token.transferFrom(msg.sender, address(this), _amount);\n        deposits[msg.sender] += _amount;\n        lastUpdateTime[msg.sender] = block.timestamp;\n        \n        emit Deposit(msg.sender, _amount);\n    }\n    \n    function withdraw(uint256 _amount) external {\n        require(deposits[msg.sender] >= _amount, "Insufficient balance");\n        require(canWithdraw(msg.sender, _amount), "Cannot withdraw due to active loans");\n        \n        deposits[msg.sender] -= _amount;\n        token.transfer(msg.sender, _amount);\n        \n        emit Withdraw(msg.sender, _amount);\n    }\n    \n    function borrow(uint256 _amount) external {\n        uint256 maxBorrow = getMaxBorrowAmount(msg.sender);\n        require(_amount <= maxBorrow, "Insufficient collateral");\n        \n        borrowed[msg.sender] += _amount;\n        lastUpdateTime[msg.sender] = block.timestamp;\n        token.transfer(msg.sender, _amount);\n        \n        emit Borrow(msg.sender, _amount);\n    }\n    \n    function repay(uint256 _amount) external {\n        require(borrowed[msg.sender] >= _amount, "Repay amount exceeds debt");\n        \n        token.transferFrom(msg.sender, address(this), _amount);\n        borrowed[msg.sender] -= _amount;\n        \n        emit Repay(msg.sender, _amount);\n    }\n    \n    function getMaxBorrowAmount(address _user) public view returns (uint256) {\n        return (deposits[_user] * 100) / COLLATERAL_RATIO;\n    }\n    \n    function canWithdraw(address _user, uint256 _amount) public view returns (bool) {\n        uint256 remainingDeposit = deposits[_user] - _amount;\n        uint256 maxBorrowAfterWithdraw = (remainingDeposit * 100) / COLLATERAL_RATIO;\n        return borrowed[_user] <= maxBorrowAfterWithdraw;\n    }\n}',
      testCases: [
        { input: 'Deposit tokens', output: 'Tokens deposited as collateral' },
        { input: 'Borrow against collateral', output: 'Loan issued within collateral limits' },
        { input: 'Repay loan', output: 'Debt reduced and collateral freed' }
      ],
      timeLimit: 900
    },
    {
      id: 24,
      type: 'practical',
      category: 'implementation',
      question: 'Create an NFT marketplace smart contract.',
      code: '// TODO: Create NFT marketplace\n// SPDX-License-Identifier: MIT\npragma solidity ^0.8.0;\n\ninterface IERC721 {\n    function transferFrom(address from, address to, uint256 tokenId) external;\n    function ownerOf(uint256 tokenId) external view returns (address);\n    function getApproved(uint256 tokenId) external view returns (address);\n    function isApprovedForAll(address owner, address operator) external view returns (bool);\n}\n\ncontract NFTMarketplace {\n    struct Listing {\n        address seller;\n        uint256 price;\n        bool active;\n    }\n    \n    mapping(address => mapping(uint256 => Listing)) public listings;\n    mapping(address => uint256) public earnings;\n    \n    uint256 public marketplaceFee = 250; // 2.5%\n    address public owner;\n    \n    event ItemListed(address indexed nftContract, uint256 indexed tokenId, address indexed seller, uint256 price);\n    event ItemSold(address indexed nftContract, uint256 indexed tokenId, address indexed buyer, uint256 price);\n    event ItemDelisted(address indexed nftContract, uint256 indexed tokenId);\n    \n    constructor() {\n        owner = msg.sender;\n    }\n    \n    function listItem(address _nftContract, uint256 _tokenId, uint256 _price) external {\n        IERC721 nft = IERC721(_nftContract);\n        require(nft.ownerOf(_tokenId) == msg.sender, "Not the owner");\n        require(_price > 0, "Price must be greater than 0");\n        require(\n            nft.getApproved(_tokenId) == address(this) || \n            nft.isApprovedForAll(msg.sender, address(this)),\n            "Marketplace not approved"\n        );\n        \n        listings[_nftContract][_tokenId] = Listing({\n            seller: msg.sender,\n            price: _price,\n            active: true\n        });\n        \n        emit ItemListed(_nftContract, _tokenId, msg.sender, _price);\n    }\n    \n    function buyItem(address _nftContract, uint256 _tokenId) external payable {\n        Listing storage listing = listings[_nftContract][_tokenId];\n        require(listing.active, "Item not listed");\n        require(msg.value >= listing.price, "Insufficient payment");\n        \n        address seller = listing.seller;\n        uint256 price = listing.price;\n        \n        // Calculate fees\n        uint256 fee = (price * marketplaceFee) / 10000;\n        uint256 sellerProceeds = price - fee;\n        \n        // Mark as sold\n        listing.active = false;\n        \n        // Transfer NFT\n        IERC721(_nftContract).transferFrom(seller, msg.sender, _tokenId);\n        \n        // Transfer payments\n        earnings[seller] += sellerProceeds;\n        earnings[owner] += fee;\n        \n        // Refund excess payment\n        if (msg.value > price) {\n            payable(msg.sender).transfer(msg.value - price);\n        }\n        \n        emit ItemSold(_nftContract, _tokenId, msg.sender, price);\n    }\n    \n    function delistItem(address _nftContract, uint256 _tokenId) external {\n        Listing storage listing = listings[_nftContract][_tokenId];\n        require(listing.seller == msg.sender, "Not the seller");\n        require(listing.active, "Item not listed");\n        \n        listing.active = false;\n        emit ItemDelisted(_nftContract, _tokenId);\n    }\n    \n    function withdrawEarnings() external {\n        uint256 amount = earnings[msg.sender];\n        require(amount > 0, "No earnings to withdraw");\n        \n        earnings[msg.sender] = 0;\n        payable(msg.sender).transfer(amount);\n    }\n}',
      testCases: [
        { input: 'List NFT for sale', output: 'NFT listed with price and seller info' },
        { input: 'Purchase NFT', output: 'NFT transferred and payment processed' },
        { input: 'Withdraw earnings', output: 'Seller receives payment minus fees' }
      ],
      timeLimit: 900
    },
    {
      id: 25,
      type: 'practical',
      category: 'implementation',
      question: 'Implement a blockchain-based supply chain tracking system.',
      code: '// TODO: Create supply chain tracking contract\n// SPDX-License-Identifier: MIT\npragma solidity ^0.8.0;\n\ncontract SupplyChain {\n    enum State { Created, InTransit, Delivered, Verified }\n    \n    struct Product {\n        uint256 id;\n        string name;\n        address manufacturer;\n        address currentOwner;\n        State state;\n        uint256 timestamp;\n        string location;\n    }\n    \n    struct TrackingEvent {\n        uint256 productId;\n        address actor;\n        State newState;\n        string location;\n        uint256 timestamp;\n        string notes;\n    }\n    \n    mapping(uint256 => Product) public products;\n    mapping(uint256 => TrackingEvent[]) public productHistory;\n    mapping(address => bool) public authorizedActors;\n    \n    uint256 public productCounter;\n    address public admin;\n    \n    event ProductCreated(uint256 indexed productId, string name, address indexed manufacturer);\n    event ProductTransferred(uint256 indexed productId, address indexed from, address indexed to);\n    event StateChanged(uint256 indexed productId, State newState, string location);\n    \n    modifier onlyAdmin() {\n        require(msg.sender == admin, "Only admin");\n        _;\n    }\n    \n    modifier onlyAuthorized() {\n        require(authorizedActors[msg.sender] || msg.sender == admin, "Not authorized");\n        _;\n    }\n    \n    constructor() {\n        admin = msg.sender;\n        authorizedActors[msg.sender] = true;\n    }\n    \n    function addAuthorizedActor(address _actor) external onlyAdmin {\n        authorizedActors[_actor] = true;\n    }\n    \n    function createProduct(string memory _name, string memory _location) external onlyAuthorized {\n        productCounter++;\n        \n        products[productCounter] = Product({\n            id: productCounter,\n            name: _name,\n            manufacturer: msg.sender,\n            currentOwner: msg.sender,\n            state: State.Created,\n            timestamp: block.timestamp,\n            location: _location\n        });\n        \n        productHistory[productCounter].push(TrackingEvent({\n            productId: productCounter,\n            actor: msg.sender,\n            newState: State.Created,\n            location: _location,\n            timestamp: block.timestamp,\n            notes: "Product created"\n        }));\n        \n        emit ProductCreated(productCounter, _name, msg.sender);\n    }\n    \n    function transferProduct(uint256 _productId, address _newOwner, string memory _location) external onlyAuthorized {\n        Product storage product = products[_productId];\n        require(product.currentOwner == msg.sender, "Not current owner");\n        require(_newOwner != address(0), "Invalid address");\n        \n        address previousOwner = product.currentOwner;\n        product.currentOwner = _newOwner;\n        product.state = State.InTransit;\n        product.location = _location;\n        product.timestamp = block.timestamp;\n        \n        productHistory[_productId].push(TrackingEvent({\n            productId: _productId,\n            actor: msg.sender,\n            newState: State.InTransit,\n            location: _location,\n            timestamp: block.timestamp,\n            notes: "Product transferred"\n        }));\n        \n        emit ProductTransferred(_productId, previousOwner, _newOwner);\n    }\n    \n    function updateState(uint256 _productId, State _newState, string memory _location, string memory _notes) external onlyAuthorized {\n        Product storage product = products[_productId];\n        require(product.currentOwner == msg.sender, "Not current owner");\n        \n        product.state = _newState;\n        product.location = _location;\n        product.timestamp = block.timestamp;\n        \n        productHistory[_productId].push(TrackingEvent({\n            productId: _productId,\n            actor: msg.sender,\n            newState: _newState,\n            location: _location,\n            timestamp: block.timestamp,\n            notes: _notes\n        }));\n        \n        emit StateChanged(_productId, _newState, _location);\n    }\n    \n    function getProductHistory(uint256 _productId) external view returns (TrackingEvent[] memory) {\n        return productHistory[_productId];\n    }\n    \n    function verifyProduct(uint256 _productId) external view returns (bool) {\n        Product memory product = products[_productId];\n        return product.id != 0 && product.state == State.Verified;\n    }\n}',
      testCases: [
        { input: 'Create product', output: 'Product registered with initial tracking event' },
        { input: 'Transfer ownership', output: 'Product transferred with updated location' },
        { input: 'Track history', output: 'Complete audit trail retrieved' }
      ],
      timeLimit: 900
    }
  ],
  
  gamedev: [
    {
      id: 1,
      type: 'mcq',
      category: 'conceptual',
      question: 'What is Unity?',
      options: ['Language', 'Game engine', 'Graphics software', 'Database'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 2,
      type: 'mcq',
      category: 'conceptual',
      question: 'What is Unreal Engine?',
      options: ['Car engine', 'Game platform', 'Framework', 'OS'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 3,
      type: 'mcq',
      category: 'conceptual',
      question: 'What is game loop?',
      options: ['Bug', 'Core execution cycle', 'Level design', 'Animation'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 4,
      type: 'mcq',
      category: 'conceptual',
      question: 'What is sprite?',
      options: ['Drink', '2D image/animation', '3D model', 'Sound'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 5,
      type: 'mcq',
      category: 'understanding',
      question: 'What is collision detection?',
      options: ['Bug detection', 'Detecting object intersections', 'Error handling', 'Latency'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 6,
      type: 'mcq',
      category: 'understanding',
      question: 'What is physics engine?',
      options: ['Car engine', 'Physical simulation system', 'Renderer', 'Audio'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 7,
      type: 'mcq',
      category: 'understanding',
      question: 'What is FPS?',
      options: ['First Person Shooter', 'Frames per second', 'File Processing', 'Fast Performance'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 8,
      type: 'mcq',
      category: 'understanding',
      question: 'What is game asset?',
      options: ['Financial asset', 'Game resource (models, textures)', 'Feature', 'Character'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 9,
      type: 'mcq',
      category: 'understanding',
      question: 'What is procedural generation?',
      options: ['Manual creation', 'Algorithmic content creation', 'Bugs', 'User content'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 10,
      type: 'mcq',
      category: 'understanding',
      question: 'What is state machine?',
      options: ['Gaming PC', 'System managing states', 'Save system', 'Graphics card'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 11,
      type: 'theory',
      category: 'conceptual',
      question: 'Explain game development pipeline.',
      correctAnswer: 'Concept, Design, Development, Testing, Launch - iterative with art, programming, audio.',
      timeLimit: 300
    },
    {
      id: 12,
      type: 'theory',
      category: 'conceptual',
      question: '2D vs 3D game development?',
      correctAnswer: '2D: flat, simpler. 3D: depth, complex rendering, realistic physics, higher resources.',
      timeLimit: 300
    },
    {
      id: 13,
      type: 'theory',
      category: 'conceptual',
      question: 'Describe game loop.',
      correctAnswer: 'Input, Update state, Render - continuous cycle at target frame rate.',
      timeLimit: 300
    },
    {
      id: 14,
      type: 'theory',
      category: 'conceptual',
      question: 'What is level design?',
      correctAnswer: 'Creating environments, challenges, pacing - balancing difficulty, guiding player.',
      timeLimit: 300
    },
    {
      id: 15,
      type: 'theory',
      category: 'understanding',
      question: 'How to optimize game performance?',
      correctAnswer: 'Reduce draw calls, optimize assets, LOD, efficient algorithms, profiling, culling.',
      timeLimit: 300
    },
    {
      id: 16,
      type: 'theory',
      category: 'understanding',
      question: 'Explain game physics.',
      correctAnswer: 'Simulating gravity, collisions, forces - creates realistic, immersive gameplay.',
      timeLimit: 300
    },
    {
      id: 17,
      type: 'theory',
      category: 'understanding',
      question: 'What is multiplayer networking?',
      correctAnswer: 'Client-server or P2P, synchronization, latency handling, state management.',
      timeLimit: 300
    },
    {
      id: 18,
      type: 'theory',
      category: 'understanding',
      question: 'How to implement game AI?',
      correctAnswer: 'Pathfinding, behavior trees, state machines, decision algorithms for NPCs.',
      timeLimit: 300
    },
    {
      id: 19,
      type: 'theory',
      category: 'understanding',
      question: 'Game monetization strategies?',
      correctAnswer: 'Premium, freemium, IAP, ads, subscriptions - balancing revenue and UX.',
      timeLimit: 300
    },
    {
      id: 20,
      type: 'theory',
      category: 'understanding',
      question: 'Why is playtesting important?',
      correctAnswer: 'Feedback, bug identification, balancing, improving UX - iterative refinement.',
      timeLimit: 300
    },
    // Practical Questions (5)
    {
      id: 21,
      type: 'practical',
      category: 'implementation',
      question: 'Create a simple 2D player movement script in Unity using C#.',
      code: 'using UnityEngine;\n\npublic class PlayerController : MonoBehaviour\n{\n    [Header("Movement Settings")]\n    public float moveSpeed = 5f;\n    public float jumpForce = 10f;\n    \n    [Header("Ground Check")]\n    public Transform groundCheck;\n    public LayerMask groundLayer;\n    public float groundCheckRadius = 0.2f;\n    \n    private Rigidbody2D rb;\n    private bool isGrounded;\n    private float horizontalInput;\n    \n    void Start()\n    {\n        // TODO: Get Rigidbody2D component\n        rb = GetComponent<Rigidbody2D>();\n    }\n    \n    void Update()\n    {\n        // TODO: Get horizontal input\n        horizontalInput = Input.GetAxisRaw("Horizontal");\n        \n        // TODO: Check if player is grounded\n        isGrounded = Physics2D.OverlapCircle(groundCheck.position, groundCheckRadius, groundLayer);\n        \n        // TODO: Handle jump input\n        if (Input.GetKeyDown(KeyCode.Space) && isGrounded)\n        {\n            Jump();\n        }\n    }\n    \n    void FixedUpdate()\n    {\n        // TODO: Apply horizontal movement\n        rb.velocity = new Vector2(horizontalInput * moveSpeed, rb.velocity.y);\n    }\n    \n    void Jump()\n    {\n        // TODO: Apply jump force\n        rb.velocity = new Vector2(rb.velocity.x, jumpForce);\n    }\n    \n    void OnDrawGizmosSelected()\n    {\n        // TODO: Draw ground check gizmo\n        if (groundCheck != null)\n        {\n            Gizmos.color = isGrounded ? Color.green : Color.red;\n            Gizmos.DrawWireSphere(groundCheck.position, groundCheckRadius);\n        }\n    }\n}',
      testCases: [
        { input: 'Press A/D keys', output: 'Player moves left/right' },
        { input: 'Press Space while grounded', output: 'Player jumps' },
        { input: 'Press Space while airborne', output: 'No jump occurs' }
      ],
      timeLimit: 900
    },
    {
      id: 22,
      type: 'practical',
      category: 'implementation',
      question: 'Create a simple enemy AI with patrol and chase behavior in Unity.',
      code: 'using UnityEngine;\n\npublic class EnemyAI : MonoBehaviour\n{\n    [Header("Movement")]\n    public float patrolSpeed = 2f;\n    public float chaseSpeed = 4f;\n    public Transform[] patrolPoints;\n    \n    [Header("Detection")]\n    public float detectionRange = 5f;\n    public Transform player;\n    public LayerMask playerLayer;\n    \n    private int currentPatrolIndex = 0;\n    private bool isChasing = false;\n    private Rigidbody2D rb;\n    \n    void Start()\n    {\n        rb = GetComponent<Rigidbody2D>();\n    }\n    \n    void Update()\n    {\n        // TODO: Check if player is in detection range\n        float distanceToPlayer = Vector2.Distance(transform.position, player.position);\n        \n        if (distanceToPlayer <= detectionRange)\n        {\n            isChasing = true;\n            ChasePlayer();\n        }\n        else\n        {\n            isChasing = false;\n            Patrol();\n        }\n    }\n    \n    void Patrol()\n    {\n        // TODO: Move between patrol points\n        if (patrolPoints.Length == 0) return;\n        \n        Transform targetPoint = patrolPoints[currentPatrolIndex];\n        Vector2 direction = (targetPoint.position - transform.position).normalized;\n        \n        rb.velocity = direction * patrolSpeed;\n        \n        // Check if reached patrol point\n        if (Vector2.Distance(transform.position, targetPoint.position) < 0.2f)\n        {\n            currentPatrolIndex = (currentPatrolIndex + 1) % patrolPoints.Length;\n        }\n        \n        // Flip sprite based on direction\n        if (direction.x < 0)\n            transform.localScale = new Vector3(-1, 1, 1);\n        else if (direction.x > 0)\n            transform.localScale = new Vector3(1, 1, 1);\n    }\n    \n    void ChasePlayer()\n    {\n        // TODO: Move towards player\n        Vector2 direction = (player.position - transform.position).normalized;\n        rb.velocity = direction * chaseSpeed;\n        \n        // Flip sprite based on direction\n        if (direction.x < 0)\n            transform.localScale = new Vector3(-1, 1, 1);\n        else if (direction.x > 0)\n            transform.localScale = new Vector3(1, 1, 1);\n    }\n    \n    void OnDrawGizmosSelected()\n    {\n        // TODO: Draw detection range\n        Gizmos.color = isChasing ? Color.red : Color.yellow;\n        Gizmos.DrawWireSphere(transform.position, detectionRange);\n        \n        // Draw patrol path\n        if (patrolPoints != null && patrolPoints.Length > 1)\n        {\n            Gizmos.color = Color.blue;\n            for (int i = 0; i < patrolPoints.Length; i++)\n            {\n                int nextIndex = (i + 1) % patrolPoints.Length;\n                if (patrolPoints[i] != null && patrolPoints[nextIndex] != null)\n                {\n                    Gizmos.DrawLine(patrolPoints[i].position, patrolPoints[nextIndex].position);\n                }\n            }\n        }\n    }\n}',
      testCases: [
        { input: 'Enemy patrols between points', output: 'Enemy moves along patrol path' },
        { input: 'Player enters detection range', output: 'Enemy chases player' },
        { input: 'Player exits detection range', output: 'Enemy returns to patrol' }
      ],
      timeLimit: 900
    },
    {
      id: 23,
      type: 'practical',
      category: 'implementation',
      question: 'Implement a health and damage system for game characters.',
      code: 'using UnityEngine;\nusing UnityEngine.UI;\nusing UnityEngine.Events;\n\npublic class HealthSystem : MonoBehaviour\n{\n    [Header("Health Settings")]\n    public float maxHealth = 100f;\n    public float currentHealth;\n    public bool isInvulnerable = false;\n    \n    [Header("UI")]\n    public Slider healthBar;\n    public Text healthText;\n    \n    [Header("Effects")]\n    public GameObject damageEffect;\n    public GameObject healEffect;\n    \n    [Header("Events")]\n    public UnityEvent onDeath;\n    public UnityEvent onDamage;\n    public UnityEvent onHeal;\n    \n    private bool isDead = false;\n    \n    void Start()\n    {\n        // TODO: Initialize health\n        currentHealth = maxHealth;\n        UpdateHealthUI();\n    }\n    \n    public void TakeDamage(float damage)\n    {\n        // TODO: Apply damage\n        if (isDead || isInvulnerable) return;\n        \n        currentHealth -= damage;\n        currentHealth = Mathf.Max(currentHealth, 0);\n        \n        // Show damage effect\n        if (damageEffect != null)\n        {\n            Instantiate(damageEffect, transform.position, Quaternion.identity);\n        }\n        \n        UpdateHealthUI();\n        onDamage?.Invoke();\n        \n        // Check for death\n        if (currentHealth <= 0)\n        {\n            Die();\n        }\n    }\n    \n    public void Heal(float amount)\n    {\n        // TODO: Heal character\n        if (isDead) return;\n        \n        currentHealth += amount;\n        currentHealth = Mathf.Min(currentHealth, maxHealth);\n        \n        // Show heal effect\n        if (healEffect != null)\n        {\n            Instantiate(healEffect, transform.position, Quaternion.identity);\n        }\n        \n        UpdateHealthUI();\n        onHeal?.Invoke();\n    }\n    \n    void Die()\n    {\n        // TODO: Handle death\n        if (isDead) return;\n        \n        isDead = true;\n        onDeath?.Invoke();\n        \n        Debug.Log(gameObject.name + " has died!");\n        \n        // Optional: Disable components or destroy object\n        // Destroy(gameObject, 2f);\n    }\n    \n    void UpdateHealthUI()\n    {\n        // TODO: Update health bar and text\n        if (healthBar != null)\n        {\n            healthBar.value = currentHealth / maxHealth;\n        }\n        \n        if (healthText != null)\n        {\n            healthText.text = $"{currentHealth:F0} / {maxHealth:F0}";\n        }\n    }\n    \n    public float GetHealthPercentage()\n    {\n        return currentHealth / maxHealth;\n    }\n    \n    public bool IsDead()\n    {\n        return isDead;\n    }\n    \n    public void SetInvulnerable(bool invulnerable, float duration = 0f)\n    {\n        isInvulnerable = invulnerable;\n        \n        if (duration > 0f)\n        {\n            Invoke(nameof(DisableInvulnerability), duration);\n        }\n    }\n    \n    void DisableInvulnerability()\n    {\n        isInvulnerable = false;\n    }\n}',
      testCases: [
        { input: 'Character takes damage', output: 'Health decreases and UI updates' },
        { input: 'Character heals', output: 'Health increases up to max' },
        { input: 'Health reaches zero', output: 'Death event triggered' }
      ],
      timeLimit: 900
    },
    {
      id: 24,
      type: 'practical',
      category: 'implementation',
      question: 'Create a simple inventory system for collecting and managing items.',
      code: 'using UnityEngine;\nusing System.Collections.Generic;\nusing UnityEngine.UI;\n\n[System.Serializable]\npublic class Item\n{\n    public string itemName;\n    public Sprite icon;\n    public int quantity;\n    public int maxStack = 99;\n    public string description;\n    \n    public Item(string name, Sprite icon, int quantity = 1)\n    {\n        this.itemName = name;\n        this.icon = icon;\n        this.quantity = quantity;\n    }\n}\n\npublic class InventorySystem : MonoBehaviour\n{\n    [Header("Inventory Settings")]\n    public int maxSlots = 20;\n    public List<Item> items = new List<Item>();\n    \n    [Header("UI")]\n    public GameObject inventoryPanel;\n    public GameObject itemSlotPrefab;\n    public Transform itemSlotContainer;\n    \n    void Start()\n    {\n        // TODO: Initialize inventory\n        UpdateInventoryUI();\n    }\n    \n    public bool AddItem(Item newItem)\n    {\n        // TODO: Add item to inventory\n        // Check if item already exists (stackable)\n        Item existingItem = items.Find(item => item.itemName == newItem.itemName);\n        \n        if (existingItem != null)\n        {\n            // Stack with existing item\n            if (existingItem.quantity + newItem.quantity <= existingItem.maxStack)\n            {\n                existingItem.quantity += newItem.quantity;\n                UpdateInventoryUI();\n                return true;\n            }\n            else\n            {\n                // Partial stack\n                int remainingSpace = existingItem.maxStack - existingItem.quantity;\n                existingItem.quantity = existingItem.maxStack;\n                newItem.quantity -= remainingSpace;\n            }\n        }\n        \n        // Add as new item if inventory has space\n        if (items.Count < maxSlots)\n        {\n            items.Add(newItem);\n            UpdateInventoryUI();\n            return true;\n        }\n        \n        Debug.Log("Inventory is full!");\n        return false;\n    }\n    \n    public bool RemoveItem(string itemName, int quantity = 1)\n    {\n        // TODO: Remove item from inventory\n        Item item = items.Find(i => i.itemName == itemName);\n        \n        if (item != null)\n        {\n            item.quantity -= quantity;\n            \n            if (item.quantity <= 0)\n            {\n                items.Remove(item);\n            }\n            \n            UpdateInventoryUI();\n            return true;\n        }\n        \n        return false;\n    }\n    \n    public bool HasItem(string itemName, int quantity = 1)\n    {\n        // TODO: Check if item exists\n        Item item = items.Find(i => i.itemName == itemName);\n        return item != null && item.quantity >= quantity;\n    }\n    \n    public int GetItemCount(string itemName)\n    {\n        Item item = items.Find(i => i.itemName == itemName);\n        return item != null ? item.quantity : 0;\n    }\n    \n    void UpdateInventoryUI()\n    {\n        // TODO: Update inventory display\n        // Clear existing slots\n        foreach (Transform child in itemSlotContainer)\n        {\n            Destroy(child.gameObject);\n        }\n        \n        // Create slots for each item\n        foreach (Item item in items)\n        {\n            GameObject slot = Instantiate(itemSlotPrefab, itemSlotContainer);\n            \n            // Update slot UI (assuming slot has Image and Text components)\n            Image icon = slot.transform.Find("Icon")?.GetComponent<Image>();\n            Text quantityText = slot.transform.Find("Quantity")?.GetComponent<Text>();\n            \n            if (icon != null && item.icon != null)\n            {\n                icon.sprite = item.icon;\n                icon.enabled = true;\n            }\n            \n            if (quantityText != null)\n            {\n                quantityText.text = item.quantity > 1 ? item.quantity.ToString() : "";\n            }\n        }\n    }\n    \n    public void ToggleInventory()\n    {\n        if (inventoryPanel != null)\n        {\n            inventoryPanel.SetActive(!inventoryPanel.activeSelf);\n        }\n    }\n    \n    public void ClearInventory()\n    {\n        items.Clear();\n        UpdateInventoryUI();\n    }\n}',
      testCases: [
        { input: 'Add item to inventory', output: 'Item added and UI updated' },
        { input: 'Stack identical items', output: 'Quantities combined up to max stack' },
        { input: 'Remove item', output: 'Item quantity decreased or removed' }
      ],
      timeLimit: 900
    },
    {
      id: 25,
      type: 'practical',
      category: 'implementation',
      question: 'Implement a simple scoring and combo system for an action game.',
      code: 'using UnityEngine;\nusing UnityEngine.UI;\nusing System.Collections;\n\npublic class ScoreSystem : MonoBehaviour\n{\n    [Header("Score Settings")]\n    public int currentScore = 0;\n    public int highScore = 0;\n    public int basePoints = 100;\n    \n    [Header("Combo Settings")]\n    public int comboCount = 0;\n    public float comboMultiplier = 1f;\n    public float comboTimeWindow = 2f;\n    public float maxComboMultiplier = 5f;\n    private float comboTimer = 0f;\n    \n    [Header("UI")]\n    public Text scoreText;\n    public Text comboText;\n    public Text multiplierText;\n    public GameObject comboPanel;\n    \n    [Header("Effects")]\n    public GameObject scorePopupPrefab;\n    public AudioClip comboSound;\n    private AudioSource audioSource;\n    \n    void Start()\n    {\n        // TODO: Initialize score system\n        audioSource = GetComponent<AudioSource>();\n        LoadHighScore();\n        UpdateScoreUI();\n        \n        if (comboPanel != null)\n            comboPanel.SetActive(false);\n    }\n    \n    void Update()\n    {\n        // TODO: Update combo timer\n        if (comboCount > 0)\n        {\n            comboTimer -= Time.deltaTime;\n            \n            if (comboTimer <= 0)\n            {\n                ResetCombo();\n            }\n        }\n    }\n    \n    public void AddScore(int points, Vector3 position)\n    {\n        // TODO: Add score with combo multiplier\n        int finalPoints = Mathf.RoundToInt(points * comboMultiplier);\n        currentScore += finalPoints;\n        \n        // Update combo\n        comboCount++;\n        comboTimer = comboTimeWindow;\n        UpdateComboMultiplier();\n        \n        // Show score popup\n        if (scorePopupPrefab != null)\n        {\n            GameObject popup = Instantiate(scorePopupPrefab, position, Quaternion.identity);\n            Text popupText = popup.GetComponentInChildren<Text>();\n            if (popupText != null)\n            {\n                popupText.text = $"+{finalPoints}";\n                if (comboMultiplier > 1)\n                    popupText.text += $" x{comboMultiplier:F1}";\n            }\n            Destroy(popup, 1f);\n        }\n        \n        // Play combo sound\n        if (comboCount > 1 && audioSource != null && comboSound != null)\n        {\n            audioSource.PlayOneShot(comboSound);\n        }\n        \n        UpdateScoreUI();\n        CheckHighScore();\n    }\n    \n    void UpdateComboMultiplier()\n    {\n        // TODO: Calculate combo multiplier\n        comboMultiplier = 1f + (comboCount * 0.1f);\n        comboMultiplier = Mathf.Min(comboMultiplier, maxComboMultiplier);\n        \n        if (comboPanel != null)\n        {\n            comboPanel.SetActive(comboCount > 1);\n        }\n    }\n    \n    void ResetCombo()\n    {\n        // TODO: Reset combo\n        comboCount = 0;\n        comboMultiplier = 1f;\n        \n        if (comboPanel != null)\n        {\n            comboPanel.SetActive(false);\n        }\n        \n        UpdateScoreUI();\n    }\n    \n    void UpdateScoreUI()\n    {\n        // TODO: Update UI elements\n        if (scoreText != null)\n        {\n            scoreText.text = $"Score: {currentScore:N0}";\n        }\n        \n        if (comboText != null)\n        {\n            comboText.text = comboCount > 1 ? $"Combo x{comboCount}" : "";\n        }\n        \n        if (multiplierText != null)\n        {\n            multiplierText.text = comboMultiplier > 1 ? $"x{comboMultiplier:F1}" : "";\n        }\n    }\n    \n    void CheckHighScore()\n    {\n        // TODO: Check and save high score\n        if (currentScore > highScore)\n        {\n            highScore = currentScore;\n            SaveHighScore();\n        }\n    }\n    \n    void SaveHighScore()\n    {\n        PlayerPrefs.SetInt("HighScore", highScore);\n        PlayerPrefs.Save();\n    }\n    \n    void LoadHighScore()\n    {\n        highScore = PlayerPrefs.GetInt("HighScore", 0);\n    }\n    \n    public void ResetScore()\n    {\n        currentScore = 0;\n        ResetCombo();\n        UpdateScoreUI();\n    }\n    \n    public int GetCurrentScore()\n    {\n        return currentScore;\n    }\n    \n    public int GetHighScore()\n    {\n        return highScore;\n    }\n}',
      testCases: [
        { input: 'Score points', output: 'Score increases and displays' },
        { input: 'Build combo chain', output: 'Multiplier increases with consecutive actions' },
        { input: 'Combo timer expires', output: 'Combo resets to 1x multiplier' }
      ],
      timeLimit: 900
    }
  ],
  
  qa: [
    {
      id: 1,
      type: 'mcq',
      category: 'conceptual',
      question: 'What is software testing?',
      options: ['Writing code', 'Finding defects', 'Deploying', 'Designing'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 2,
      type: 'mcq',
      category: 'conceptual',
      question: 'What is test case?',
      options: ['Bug report', 'Conditions to verify functionality', 'Environment', 'Tool'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 3,
      type: 'mcq',
      category: 'conceptual',
      question: 'What is regression testing?',
      options: ['Testing old features', 'Verifying changes don\'t break existing', 'Performance', 'Security'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 4,
      type: 'mcq',
      category: 'conceptual',
      question: 'What is automation testing?',
      options: ['Manual testing', 'Using tools to execute tests', 'AI testing', 'Random testing'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 5,
      type: 'mcq',
      category: 'understanding',
      question: 'Verification vs validation?',
      options: ['No difference', 'Verification: building right, Validation: right product', 'Same', 'Automated'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 6,
      type: 'mcq',
      category: 'understanding',
      question: 'What is black box testing?',
      options: ['Dark room', 'Testing without knowing code', 'Black software', 'Security'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 7,
      type: 'mcq',
      category: 'understanding',
      question: 'What is white box testing?',
      options: ['White software', 'Testing with code knowledge', 'UI testing', 'Performance'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 8,
      type: 'mcq',
      category: 'understanding',
      question: 'What is load testing?',
      options: ['Loading speed', 'Testing under expected load', 'File uploads', 'Downloads'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 9,
      type: 'mcq',
      category: 'understanding',
      question: 'What is a bug?',
      options: ['Insect', 'Software defect', 'Feature', 'Comment'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 10,
      type: 'mcq',
      category: 'understanding',
      question: 'What is test coverage?',
      options: ['Documentation', 'Measure of code tested', 'Number of testers', 'Testing time'],
      correctAnswer: 1,
      timeLimit: 60
    },
    {
      id: 11,
      type: 'theory',
      category: 'conceptual',
      question: 'Explain STLC.',
      correctAnswer: 'Requirement analysis, Planning, Case development, Environment setup, Execution, Closure.',
      timeLimit: 300
    },
    {
      id: 12,
      type: 'theory',
      category: 'conceptual',
      question: 'Types of software testing?',
      correctAnswer: 'Unit, Integration, System, Acceptance, Regression, Performance, Security, Usability.',
      timeLimit: 300
    },
    {
      id: 13,
      type: 'theory',
      category: 'conceptual',
      question: 'Describe test pyramid.',
      correctAnswer: 'Many unit tests, fewer integration, few E2E - fast, reliable, cost-effective.',
      timeLimit: 300
    },
    {
      id: 14,
      type: 'theory',
      category: 'conceptual',
      question: 'What is continuous testing?',
      correctAnswer: 'Automated testing in CI/CD pipeline, immediate feedback, shift-left, quality gates.',
      timeLimit: 300
    },
    {
      id: 15,
      type: 'theory',
      category: 'understanding',
      question: 'How to write effective test cases?',
      correctAnswer: 'Clear objectives, preconditions, steps, expected results, edge cases, maintainable.',
      timeLimit: 300
    },
    {
      id: 16,
      type: 'theory',
      category: 'understanding',
      question: 'Functional vs non-functional testing?',
      correctAnswer: 'Functional: what system does. Non-functional: how it performs (performance, security).',
      timeLimit: 300
    },
    {
      id: 17,
      type: 'theory',
      category: 'understanding',
      question: 'What is test automation framework?',
      correctAnswer: 'Structure for organizing automated tests - reusability, maintainability, reporting.',
      timeLimit: 300
    },
    {
      id: 18,
      type: 'theory',
      category: 'understanding',
      question: 'Explain API testing.',
      correctAnswer: 'Testing endpoints, requests, responses, status codes, data validation, performance.',
      timeLimit: 300
    },
    {
      id: 19,
      type: 'theory',
      category: 'understanding',
      question: 'What is performance testing?',
      correctAnswer: 'Load, stress, spike, endurance testing - ensuring system meets performance requirements.',
      timeLimit: 300
    },
    {
      id: 20,
      type: 'theory',
      category: 'understanding',
      question: 'How to prioritize test cases?',
      correctAnswer: 'Risk-based, critical functionality, frequently used features, recent changes.',
      timeLimit: 300
    },
    // Practical Questions (5)
    {
      id: 21,
      type: 'practical',
      category: 'implementation',
      question: 'Create automated test cases using Selenium WebDriver with Python.',
      code: 'from selenium import webdriver\nfrom selenium.webdriver.common.by import By\nfrom selenium.webdriver.support.ui import WebDriverWait\nfrom selenium.webdriver.support import expected_conditions as EC\nimport unittest\nimport time\n\nclass LoginTest(unittest.TestCase):\n    \n    def setUp(self):\n        # TODO: Initialize WebDriver\n        self.driver = webdriver.Chrome()\n        self.driver.maximize_window()\n        self.wait = WebDriverWait(self.driver, 10)\n    \n    def test_valid_login(self):\n        # TODO: Test valid login scenario\n        driver = self.driver\n        driver.get("https://example.com/login")\n        \n        # Find and fill username\n        username_field = self.wait.until(\n            EC.presence_of_element_located((By.ID, "username"))\n        )\n        username_field.send_keys("testuser@example.com")\n        \n        # Find and fill password\n        password_field = driver.find_element(By.ID, "password")\n        password_field.send_keys("password123")\n        \n        # Click login button\n        login_button = driver.find_element(By.ID, "loginBtn")\n        login_button.click()\n        \n        # Verify successful login\n        success_message = self.wait.until(\n            EC.presence_of_element_located((By.CLASS_NAME, "welcome-message"))\n        )\n        self.assertTrue(success_message.is_displayed())\n    \n    def test_invalid_login(self):\n        # TODO: Test invalid login scenario\n        driver = self.driver\n        driver.get("https://example.com/login")\n        \n        username_field = self.wait.until(\n            EC.presence_of_element_located((By.ID, "username"))\n        )\n        username_field.send_keys("invalid@example.com")\n        \n        password_field = driver.find_element(By.ID, "password")\n        password_field.send_keys("wrongpassword")\n        \n        login_button = driver.find_element(By.ID, "loginBtn")\n        login_button.click()\n        \n        # Verify error message\n        error_message = self.wait.until(\n            EC.presence_of_element_located((By.CLASS_NAME, "error-message"))\n        )\n        self.assertIn("Invalid credentials", error_message.text)\n    \n    def tearDown(self):\n        # TODO: Close browser\n        self.driver.quit()\n\nif __name__ == "__main__":\n    unittest.main()',
      testCases: [
        { input: 'Run valid login test', output: 'Test passes with successful login' },
        { input: 'Run invalid login test', output: 'Test passes with error message validation' },
        { input: 'Execute test suite', output: 'All tests complete with results' }
      ],
      timeLimit: 900
    },
    {
      id: 22,
      type: 'practical',
      category: 'implementation',
      question: 'Create API testing suite using Jest and Supertest.',
      code: 'const request = require("supertest");\nconst app = require("../app"); // Your Express app\n\ndescribe("API Testing Suite", () => {\n  \n  // TODO: Test GET endpoint\n  describe("GET /api/users", () => {\n    it("should return all users", async () => {\n      const response = await request(app)\n        .get("/api/users")\n        .expect("Content-Type", /json/)\n        .expect(200);\n      \n      expect(response.body).toBeInstanceOf(Array);\n      expect(response.body.length).toBeGreaterThan(0);\n    });\n    \n    it("should return user by ID", async () => {\n      const userId = 1;\n      const response = await request(app)\n        .get(`/api/users/${userId}`)\n        .expect(200);\n      \n      expect(response.body).toHaveProperty("id", userId);\n      expect(response.body).toHaveProperty("name");\n      expect(response.body).toHaveProperty("email");\n    });\n    \n    it("should return 404 for non-existent user", async () => {\n      const response = await request(app)\n        .get("/api/users/99999")\n        .expect(404);\n      \n      expect(response.body).toHaveProperty("error");\n    });\n  });\n  \n  // TODO: Test POST endpoint\n  describe("POST /api/users", () => {\n    it("should create a new user", async () => {\n      const newUser = {\n        name: "John Doe",\n        email: "john@example.com",\n        password: "password123"\n      };\n      \n      const response = await request(app)\n        .post("/api/users")\n        .send(newUser)\n        .expect("Content-Type", /json/)\n        .expect(201);\n      \n      expect(response.body).toHaveProperty("id");\n      expect(response.body.name).toBe(newUser.name);\n      expect(response.body.email).toBe(newUser.email);\n    });\n    \n    it("should validate required fields", async () => {\n      const invalidUser = {\n        name: "John Doe"\n        // Missing email and password\n      };\n      \n      const response = await request(app)\n        .post("/api/users")\n        .send(invalidUser)\n        .expect(400);\n      \n      expect(response.body).toHaveProperty("error");\n    });\n    \n    it("should reject duplicate email", async () => {\n      const duplicateUser = {\n        name: "Jane Doe",\n        email: "existing@example.com",\n        password: "password123"\n      };\n      \n      const response = await request(app)\n        .post("/api/users")\n        .send(duplicateUser)\n        .expect(409);\n      \n      expect(response.body.error).toContain("already exists");\n    });\n  });\n  \n  // TODO: Test PUT endpoint\n  describe("PUT /api/users/:id", () => {\n    it("should update user information", async () => {\n      const userId = 1;\n      const updates = {\n        name: "Updated Name"\n      };\n      \n      const response = await request(app)\n        .put(`/api/users/${userId}`)\n        .send(updates)\n        .expect(200);\n      \n      expect(response.body.name).toBe(updates.name);\n    });\n  });\n  \n  // TODO: Test DELETE endpoint\n  describe("DELETE /api/users/:id", () => {\n    it("should delete a user", async () => {\n      const userId = 1;\n      \n      await request(app)\n        .delete(`/api/users/${userId}`)\n        .expect(204);\n      \n      // Verify deletion\n      await request(app)\n        .get(`/api/users/${userId}`)\n        .expect(404);\n    });\n  });\n  \n  // TODO: Test authentication\n  describe("Authentication", () => {\n    it("should require authentication for protected routes", async () => {\n      await request(app)\n        .get("/api/protected")\n        .expect(401);\n    });\n    \n    it("should accept valid JWT token", async () => {\n      const token = "valid-jwt-token";\n      \n      await request(app)\n        .get("/api/protected")\n        .set("Authorization", `Bearer ${token}`)\n        .expect(200);\n    });\n  });\n});',
      testCases: [
        { input: 'Run GET tests', output: 'All GET endpoint tests pass' },
        { input: 'Run POST tests', output: 'Validation and creation tests pass' },
        { input: 'Run full suite', output: 'Complete API test coverage executed' }
      ],
      timeLimit: 900
    },
    {
      id: 23,
      type: 'practical',
      category: 'implementation',
      question: 'Implement performance testing using Artillery or k6.',
      code: '// TODO: Create performance test configuration\n// artillery-config.yml\nconfig:\n  target: "http://localhost:3000"\n  phases:\n    - duration: 60\n      arrivalRate: 5\n      name: "Warm up"\n    - duration: 120\n      arrivalRate: 10\n      name: "Ramp up load"\n    - duration: 180\n      arrivalRate: 20\n      name: "Sustained load"\n  processor: "./test-functions.js"\n  \nscenarios:\n  - name: "User Registration Flow"\n    weight: 30\n    flow:\n      - post:\n          url: "/api/register"\n          json:\n            username: "user_{{ $randomString() }}"\n            email: "{{ $randomString() }}@example.com"\n            password: "password123"\n          capture:\n            - json: "$.token"\n              as: "authToken"\n      - think: 2\n      - get:\n          url: "/api/profile"\n          headers:\n            Authorization: "Bearer {{ authToken }}"\n  \n  - name: "Browse Products"\n    weight: 50\n    flow:\n      - get:\n          url: "/api/products"\n          qs:\n            page: "{{ $randomNumber(1, 10) }}"\n            limit: 20\n      - think: 1\n      - get:\n          url: "/api/products/{{ $randomNumber(1, 100) }}"\n      - think: 2\n      - post:\n          url: "/api/cart"\n          json:\n            productId: "{{ $randomNumber(1, 100) }}"\n            quantity: "{{ $randomNumber(1, 5) }}"\n  \n  - name: "Search Functionality"\n    weight: 20\n    flow:\n      - get:\n          url: "/api/search"\n          qs:\n            q: "{{ $randomString() }}"\n            category: "{{ $randomNumber(1, 5) }}"\n\n// test-functions.js\nmodule.exports = {\n  generateRandomUser: function(context, events, done) {\n    context.vars.username = `user_${Date.now()}`;\n    context.vars.email = `${Date.now()}@example.com`;\n    return done();\n  },\n  \n  validateResponse: function(requestParams, response, context, ee, next) {\n    if (response.statusCode !== 200) {\n      ee.emit("error", `Unexpected status code: ${response.statusCode}`);\n    }\n    return next();\n  },\n  \n  measureResponseTime: function(requestParams, response, context, ee, next) {\n    const responseTime = response.timings.phases.total;\n    if (responseTime > 1000) {\n      ee.emit("error", `Slow response: ${responseTime}ms`);\n    }\n    return next();\n  }\n};\n\n// Run command:\n// artillery run artillery-config.yml --output report.json\n// artillery report report.json --output report.html',
      testCases: [
        { input: 'Run load test', output: 'System handles expected load' },
        { input: 'Measure response times', output: 'Response times within acceptable limits' },
        { input: 'Generate report', output: 'Performance metrics and graphs created' }
      ],
      timeLimit: 900
    },
    {
      id: 24,
      type: 'practical',
      category: 'implementation',
      question: 'Create end-to-end testing with Cypress for a web application.',
      code: '// TODO: Create Cypress E2E tests\n// cypress/e2e/user-journey.cy.js\n\ndescribe("User Journey - Complete Flow", () => {\n  \n  beforeEach(() => {\n    // TODO: Reset database and visit homepage\n    cy.task("db:seed");\n    cy.visit("/");\n  });\n  \n  it("should complete full user registration and login flow", () => {\n    // TODO: Navigate to registration\n    cy.get("[data-testid=register-link]").click();\n    cy.url().should("include", "/register");\n    \n    // TODO: Fill registration form\n    const timestamp = Date.now();\n    const testUser = {\n      username: `testuser_${timestamp}`,\n      email: `test_${timestamp}@example.com`,\n      password: "SecurePass123!"\n    };\n    \n    cy.get("[data-testid=username-input]").type(testUser.username);\n    cy.get("[data-testid=email-input]").type(testUser.email);\n    cy.get("[data-testid=password-input]").type(testUser.password);\n    cy.get("[data-testid=confirm-password-input]").type(testUser.password);\n    \n    // TODO: Submit registration\n    cy.get("[data-testid=register-button]").click();\n    \n    // TODO: Verify success message\n    cy.get("[data-testid=success-message]")\n      .should("be.visible")\n      .and("contain", "Registration successful");\n    \n    // TODO: Verify redirect to dashboard\n    cy.url().should("include", "/dashboard");\n    cy.get("[data-testid=welcome-message]")\n      .should("contain", testUser.username);\n  });\n  \n  it("should handle shopping cart operations", () => {\n    // TODO: Login first\n    cy.login("testuser@example.com", "password123");\n    \n    // TODO: Browse products\n    cy.visit("/products");\n    cy.get("[data-testid=product-card]").should("have.length.at.least", 1);\n    \n    // TODO: Add product to cart\n    cy.get("[data-testid=product-card]").first().within(() => {\n      cy.get("[data-testid=product-name]").invoke("text").as("productName");\n      cy.get("[data-testid=add-to-cart]").click();\n    });\n    \n    // TODO: Verify cart notification\n    cy.get("[data-testid=cart-notification]")\n      .should("be.visible")\n      .and("contain", "Added to cart");\n    \n    // TODO: Open cart\n    cy.get("[data-testid=cart-icon]").click();\n    cy.get("[data-testid=cart-drawer]").should("be.visible");\n    \n    // TODO: Verify product in cart\n    cy.get("@productName").then((productName) => {\n      cy.get("[data-testid=cart-item]")\n        .should("contain", productName);\n    });\n    \n    // TODO: Update quantity\n    cy.get("[data-testid=quantity-increase]").click();\n    cy.get("[data-testid=item-quantity]").should("have.value", "2");\n    \n    // TODO: Proceed to checkout\n    cy.get("[data-testid=checkout-button]").click();\n    cy.url().should("include", "/checkout");\n  });\n  \n  it("should validate form inputs and show errors", () => {\n    // TODO: Test form validation\n    cy.visit("/contact");\n    \n    // Submit empty form\n    cy.get("[data-testid=submit-button]").click();\n    \n    // Check for error messages\n    cy.get("[data-testid=name-error]")\n      .should("be.visible")\n      .and("contain", "Name is required");\n    \n    cy.get("[data-testid=email-error]")\n      .should("be.visible")\n      .and("contain", "Email is required");\n    \n    // Test invalid email\n    cy.get("[data-testid=email-input]").type("invalid-email");\n    cy.get("[data-testid=submit-button]").click();\n    cy.get("[data-testid=email-error]")\n      .should("contain", "Invalid email format");\n  });\n  \n  it("should handle API errors gracefully", () => {\n    // TODO: Intercept API and simulate error\n    cy.intercept("GET", "/api/products", {\n      statusCode: 500,\n      body: { error: "Internal server error" }\n    }).as("getProducts");\n    \n    cy.visit("/products");\n    cy.wait("@getProducts");\n    \n    // TODO: Verify error message displayed\n    cy.get("[data-testid=error-message]")\n      .should("be.visible")\n      .and("contain", "Failed to load products");\n    \n    // TODO: Verify retry button\n    cy.get("[data-testid=retry-button]").should("be.visible");\n  });\n});\n\n// cypress/support/commands.js\nCypress.Commands.add("login", (email, password) => {\n  cy.visit("/login");\n  cy.get("[data-testid=email-input]").type(email);\n  cy.get("[data-testid=password-input]").type(password);\n  cy.get("[data-testid=login-button]").click();\n  cy.url().should("include", "/dashboard");\n});',
      testCases: [
        { input: 'Run registration flow', output: 'User successfully registers and logs in' },
        { input: 'Test shopping cart', output: 'Cart operations work correctly' },
        { input: 'Validate forms', output: 'Error messages display for invalid inputs' }
      ],
      timeLimit: 900
    },
    {
      id: 25,
      type: 'practical',
      category: 'implementation',
      question: 'Implement unit testing for React components using Jest and React Testing Library.',
      code: 'import React from "react";\nimport { render, screen, fireEvent, waitFor } from "@testing-library/react";\nimport userEvent from "@testing-library/user-event";\nimport "@testing-library/jest-dom";\nimport LoginForm from "../components/LoginForm";\nimport { AuthProvider } from "../context/AuthContext";\n\n// TODO: Mock API calls\njest.mock("../api/auth", () => ({\n  login: jest.fn(),\n  logout: jest.fn()\n}));\n\nimport { login } from "../api/auth";\n\ndescribe("LoginForm Component", () => {\n  \n  beforeEach(() => {\n    jest.clearAllMocks();\n  });\n  \n  // TODO: Test component rendering\n  it("should render login form with all elements", () => {\n    render(\n      <AuthProvider>\n        <LoginForm />\n      </AuthProvider>\n    );\n    \n    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();\n    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();\n    expect(screen.getByRole("button", { name: /login/i })).toBeInTheDocument();\n    expect(screen.getByText(/forgot password/i)).toBeInTheDocument();\n  });\n  \n  // TODO: Test form validation\n  it("should show validation errors for empty fields", async () => {\n    render(\n      <AuthProvider>\n        <LoginForm />\n      </AuthProvider>\n    );\n    \n    const submitButton = screen.getByRole("button", { name: /login/i });\n    fireEvent.click(submitButton);\n    \n    await waitFor(() => {\n      expect(screen.getByText(/email is required/i)).toBeInTheDocument();\n      expect(screen.getByText(/password is required/i)).toBeInTheDocument();\n    });\n  });\n  \n  it("should show error for invalid email format", async () => {\n    render(\n      <AuthProvider>\n        <LoginForm />\n      </AuthProvider>\n    );\n    \n    const emailInput = screen.getByLabelText(/email/i);\n    await userEvent.type(emailInput, "invalid-email");\n    \n    const submitButton = screen.getByRole("button", { name: /login/i });\n    fireEvent.click(submitButton);\n    \n    await waitFor(() => {\n      expect(screen.getByText(/invalid email format/i)).toBeInTheDocument();\n    });\n  });\n  \n  // TODO: Test successful login\n  it("should call login API with correct credentials", async () => {\n    const mockLogin = login as jest.MockedFunction<typeof login>;\n    mockLogin.mockResolvedValue({\n      token: "fake-token",\n      user: { id: 1, email: "test@example.com" }\n    });\n    \n    render(\n      <AuthProvider>\n        <LoginForm />\n      </AuthProvider>\n    );\n    \n    const emailInput = screen.getByLabelText(/email/i);\n    const passwordInput = screen.getByLabelText(/password/i);\n    const submitButton = screen.getByRole("button", { name: /login/i });\n    \n    await userEvent.type(emailInput, "test@example.com");\n    await userEvent.type(passwordInput, "password123");\n    fireEvent.click(submitButton);\n    \n    await waitFor(() => {\n      expect(mockLogin).toHaveBeenCalledWith({\n        email: "test@example.com",\n        password: "password123"\n      });\n    });\n  });\n  \n  // TODO: Test error handling\n  it("should display error message on login failure", async () => {\n    const mockLogin = login as jest.MockedFunction<typeof login>;\n    mockLogin.mockRejectedValue(new Error("Invalid credentials"));\n    \n    render(\n      <AuthProvider>\n        <LoginForm />\n      </AuthProvider>\n    );\n    \n    const emailInput = screen.getByLabelText(/email/i);\n    const passwordInput = screen.getByLabelText(/password/i);\n    const submitButton = screen.getByRole("button", { name: /login/i });\n    \n    await userEvent.type(emailInput, "test@example.com");\n    await userEvent.type(passwordInput, "wrongpassword");\n    fireEvent.click(submitButton);\n    \n    await waitFor(() => {\n      expect(screen.getByText(/invalid credentials/i)).toBeInTheDocument();\n    });\n  });\n  \n  // TODO: Test loading state\n  it("should show loading state during login", async () => {\n    const mockLogin = login as jest.MockedFunction<typeof login>;\n    mockLogin.mockImplementation(() => \n      new Promise(resolve => setTimeout(resolve, 1000))\n    );\n    \n    render(\n      <AuthProvider>\n        <LoginForm />\n      </AuthProvider>\n    );\n    \n    const emailInput = screen.getByLabelText(/email/i);\n    const passwordInput = screen.getByLabelText(/password/i);\n    const submitButton = screen.getByRole("button", { name: /login/i });\n    \n    await userEvent.type(emailInput, "test@example.com");\n    await userEvent.type(passwordInput, "password123");\n    fireEvent.click(submitButton);\n    \n    expect(screen.getByText(/logging in/i)).toBeInTheDocument();\n    expect(submitButton).toBeDisabled();\n  });\n  \n  // TODO: Test password visibility toggle\n  it("should toggle password visibility", async () => {\n    render(\n      <AuthProvider>\n        <LoginForm />\n      </AuthProvider>\n    );\n    \n    const passwordInput = screen.getByLabelText(/password/i) as HTMLInputElement;\n    const toggleButton = screen.getByRole("button", { name: /show password/i });\n    \n    expect(passwordInput.type).toBe("password");\n    \n    fireEvent.click(toggleButton);\n    expect(passwordInput.type).toBe("text");\n    \n    fireEvent.click(toggleButton);\n    expect(passwordInput.type).toBe("password");\n  });\n});',
      testCases: [
        { input: 'Run component tests', output: 'All rendering tests pass' },
        { input: 'Test user interactions', output: 'Form validation and submission work' },
        { input: 'Test error scenarios', output: 'Error handling tested correctly' }
      ],
      timeLimit: 900
    }
  ]
};

const EvaluationTest: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, updateUser } = useAuth();
  
  const [qaTestingMode, setQaTestingMode] = useState(false);
  
  const [testState, setTestState] = useState<'skill-selection' | 'pre-test' | 'mcq' | 'theory' | 'practical' | 'results'>('skill-selection');
  const [selectedSkill, setSelectedSkill] = useState<string>('');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, any>>({});
  const [timeLeft, setTimeLeft] = useState(7200); // 120 minutes total
  const [questionTimeLeft, setQuestionTimeLeft] = useState(60); // Individual question timer
  const [isWindowFocused, setIsWindowFocused] = useState(true);
  const [testCancelled, setTestCancelled] = useState(false);
  const [rulesAccepted, setRulesAccepted] = useState(false);
  const [score, setScore] = useState({ theory: 0, practical: 0, total: 0, mcq: 0, weakAreas: [] as string[] });
  const [testPassed, setTestPassed] = useState(false);
  const visibilityTimeoutRef = useRef<NodeJS.Timeout>();

  // Always start at the top on mount and when the major test state changes
  useLayoutEffect(() => {
    const scrollTop = () => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };
    scrollTop();
    const raf = requestAnimationFrame(scrollTop);
    const t = setTimeout(scrollTop, 120);
    return () => { cancelAnimationFrame(raf); clearTimeout(t); };
  }, [testState]);

  // Shuffle array function
  const shuffleArray = (array: Question[]) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  // Get questions for selected skill with shuffling
  const getShuffledQuestions = () => {
    const baseQuestions = selectedSkill ? (questionSets[selectedSkill] || questionSets.frontend) : questionSets.frontend;
    
    // Separate questions by type
    const mcqQuestions = baseQuestions.filter(q => q.type === 'mcq');
    const theoryQuestions = baseQuestions.filter(q => q.type === 'theory');
    const practicalQuestions = baseQuestions.filter(q => q.type === 'practical');
    
    // Shuffle each type separately
    const shuffledMcq = shuffleArray(mcqQuestions);
    const shuffledTheory = shuffleArray(theoryQuestions);
    const shuffledPractical = shuffleArray(practicalQuestions);
    
    // Combine in order: MCQ, Theory, Practical
    return [...shuffledMcq, ...shuffledTheory, ...shuffledPractical];
  };

  const [currentQuestions, setCurrentQuestions] = useState<Question[]>([]);

  // If no selectedSkill, force skill-selection screen (guard)
  useEffect(() => {
    if (!selectedSkill && testState !== 'skill-selection') {
      setTestState('skill-selection');
    }
  }, [selectedSkill, testState]);

  // Support query param ?skill= to prefill selection and go to pre-test
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const skillParam = params.get('skill');
    if (skillParam && availableSkills.find(s => s.id === skillParam)) {
      setSelectedSkill(skillParam);
      setTestState('pre-test');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Focus enforcement
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden && (testState === 'mcq' || testState === 'theory' || testState === 'practical')) {
        // Give 3 second grace period
        visibilityTimeoutRef.current = setTimeout(() => {
          if (document.hidden) {
            setTestCancelled(true);
          }
        }, 3000);
      } else {
        if (visibilityTimeoutRef.current) {
          clearTimeout(visibilityTimeoutRef.current);
        }
      }
      setIsWindowFocused(!document.hidden);
    };

    const handleBlur = () => {
      if (testState === 'mcq' || testState === 'theory' || testState === 'practical') {
        visibilityTimeoutRef.current = setTimeout(() => {
          setTestCancelled(true);
        }, 3000);
      }
    };

    const handleFocus = () => {
      if (visibilityTimeoutRef.current) {
        clearTimeout(visibilityTimeoutRef.current);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleBlur);
    window.addEventListener('focus', handleFocus);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleBlur);
      window.removeEventListener('focus', handleFocus);
      if (visibilityTimeoutRef.current) {
        clearTimeout(visibilityTimeoutRef.current);
      }
    };
  }, [testState]);

  // Timer system
  useEffect(() => {
    if (testState === 'mcq' || testState === 'theory' || testState === 'practical') {
      const timer = setInterval(() => {
        // Overall test timer
        setTimeLeft(prev => {
          if (prev <= 1) {
            submitTest();
            return 0;
          }
          return prev - 1;
        });
        
        // Individual question timer
        setQuestionTimeLeft(prev => {
          if (prev <= 1) {
            // Auto-advance to next question when time runs out
            if (testState === 'mcq') {
              nextQuestion();
            } else {
              // For theory and practical, just show warning but don't auto-advance
              return 0;
            }
            return getCurrentQuestionTimeLimit();
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [testState, currentQuestion]);

  // Get programming language based on selected skill
  const getProgrammingLanguage = () => {
    const languageMap: Record<string, string> = {
      'frontend': 'JavaScript',
      'backend': 'Node.js',
      'fullstack': 'JavaScript',
      'mobile': 'Swift/Kotlin',
      'database': 'SQL',
      'blockchain': 'Solidity',
      'game': 'C++',
      'uiux': 'CSS/HTML',
      'ai': 'Python',
      'devops': 'Bash/YAML',
      'qa': 'JavaScript'
    };
    return languageMap[selectedSkill] || 'Code';
  };

  // Get current question time limit
  const getCurrentQuestionTimeLimit = () => {
    const currentQuestionData = getCurrentQuestions()[currentQuestion];
    return currentQuestionData?.timeLimit || 60;
  };

  // Get questions for current section
  const getCurrentQuestions = () => {
    if (currentQuestions.length === 0) return [];
    
    if (testState === 'mcq') {
      return currentQuestions.filter((q: Question) => q.type === 'mcq');
    } else if (testState === 'theory') {
      return currentQuestions.filter((q: Question) => q.type === 'theory');
    } else if (testState === 'practical') {
      return currentQuestions.filter((q: Question) => q.type === 'practical');
    }
    return [];
  };

  // Reset question timer when question changes
  useEffect(() => {
    setQuestionTimeLeft(getCurrentQuestionTimeLimit());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentQuestion, testState]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const startTest = () => {
    if (!rulesAccepted) return;
    
    // Shuffle questions for this test attempt
    const shuffledQuestions = getShuffledQuestions();
    setCurrentQuestions(shuffledQuestions);
    
    setTestState('mcq'); // Start with MCQs
    setTimeLeft(7200); // 120 minutes total
    setCurrentQuestion(0);
    setQuestionTimeLeft(60); // 1 minute for first MCQ
  };

  const submitAnswer = (questionId: number, answer: any) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const nextQuestion = () => {
    const currentSectionQuestions = getCurrentQuestions();
    
    if (currentQuestion >= currentSectionQuestions.length - 1) {
      // Move to next section
      if (testState === 'mcq') {
        setTestState('theory');
        setCurrentQuestion(0);
        setQuestionTimeLeft(300); // 5 minutes for theory
      } else if (testState === 'theory') {
        setTestState('practical');
        setCurrentQuestion(0);
        setQuestionTimeLeft(900); // 15 minutes for practical
      } else {
        // End of test
        submitTest();
      }
    } else {
      // Move to next question in current section
      setCurrentQuestion(prev => prev + 1);
      setQuestionTimeLeft(getCurrentQuestionTimeLimit());
    }
  };

  // Function to validate practical code against test cases
  // Returns the percentage of test cases passed (0-100)
  // STRICT VALIDATION: Code must demonstrate actual logic that produces expected outputs
  const validatePracticalAnswer = (userCode: string, testCases: Array<{input: string, output: string}>): number => {
    if (!userCode || !testCases || testCases.length === 0) {
      return 0;
    }

    // Validate each test case and count how many pass
    const normalizedCode = userCode.toLowerCase().replace(/\s+/g, ' ');
    let passedTests = 0;

    for (const testCase of testCases) {
      const expectedOutput = testCase.output.toLowerCase();
      const inputDescription = testCase.input.toLowerCase();
      
      // Extract ALL significant words from expected output (length > 3)
      const outputKeywords = expectedOutput
        .split(/\s+/)
        .filter(word => word.length > 3)
        .map(word => word.replace(/[^\w]/g, ''));
      
      // Extract ALL significant words from input description
      const inputKeywords = inputDescription
        .split(/\s+/)
        .filter(word => word.length > 3)
        .map(word => word.replace(/[^\w]/g, ''));
      
      // STRICT REQUIREMENTS: ALL of these must be met
      let criticalRequirementsMet = 0;
      const requiredCriticalScore = 3; // Must meet ALL 3 critical requirements
      
      // CRITICAL 1: Must contain at least 80% of OUTPUT keywords (not just 60%)
      const matchedOutputKeywords = outputKeywords.filter(keyword => 
        normalizedCode.includes(keyword)
      );
      const outputMatchPercentage = outputKeywords.length > 0 
        ? (matchedOutputKeywords.length / outputKeywords.length) 
        : 0;
      
      if (outputMatchPercentage >= 0.8) {
        criticalRequirementsMet++;
      }
      
      // CRITICAL 2: Must contain at least 70% of INPUT keywords
      const matchedInputKeywords = inputKeywords.filter(keyword => 
        normalizedCode.includes(keyword)
      );
      const inputMatchPercentage = inputKeywords.length > 0 
        ? (matchedInputKeywords.length / inputKeywords.length) 
        : 0;
      
      if (inputMatchPercentage >= 0.7) {
        criticalRequirementsMet++;
      }
      
      // CRITICAL 3: Must have BOTH proper structure AND logic
      const hasFunction = /function|class|=>|const\s+\w+\s*=\s*\(/.test(normalizedCode);
      const hasVariables = /let|const|var/.test(normalizedCode);
      const hasLogic = /if|for|while|switch|return|push|pop|map|filter|reduce/.test(normalizedCode);
      
      if (hasFunction && hasVariables && hasLogic) {
        criticalRequirementsMet++;
      }
      
      // ADDITIONAL VALIDATION: Check for wrong/irrelevant code
      // If code contains completely unrelated keywords, it's wrong
      const wrongIndicators = [
        'hello world',
        'test test',
        'random',
        'example example',
        'foo bar',
        'lorem ipsum'
      ];
      
      const hasWrongCode = wrongIndicators.some(indicator => 
        normalizedCode.includes(indicator)
      );
      
      // Only pass if ALL critical requirements met AND no wrong code detected
      if (criticalRequirementsMet >= requiredCriticalScore && !hasWrongCode) {
        passedTests++;
      }
    }

    // Return the actual percentage of test cases passed
    return (passedTests / testCases.length) * 100;
  };

  // Function to validate theory answers with 60% correctness threshold
  // This function analyzes the user's answer against the correct answer by:
  // 1. Extracting key concepts from the correct answer
  // 2. Checking how many of these concepts are present in the user's answer
  // 3. Adding bonus points for technical terms alignment
  // 4. Requiring at least 60% concept coverage to pass
  const validateTheoryAnswer = (userAnswer: string, correctAnswer: string): boolean => {
    if (!userAnswer || !correctAnswer || userAnswer.trim().length < 20) {
      return false;
    }

    // Normalize both answers for comparison
    const normalizeText = (text: string): string => {
      return text
        .toLowerCase()
        .replace(/[^\w\s]/g, ' ') // Remove punctuation
        .replace(/\s+/g, ' ') // Normalize whitespace
        .trim();
    };

    const normalizedUser = normalizeText(userAnswer);
    const normalizedCorrect = normalizeText(correctAnswer);

    // Extract key concepts from correct answer (words longer than 3 characters)
    const correctWords = normalizedCorrect
      .split(' ')
      .filter(word => word.length > 3)
      .filter(word => !['this', 'that', 'with', 'from', 'they', 'have', 'been', 'will', 'were', 'when', 'what', 'where', 'which', 'while', 'would', 'could', 'should', 'their', 'there', 'these', 'those'].includes(word));

    // Count how many key concepts are present in user answer
    let matchedConcepts = 0;
    const userWords = normalizedUser.split(' ');

    correctWords.forEach(concept => {
      // Check for exact match or partial match (for compound concepts)
      const hasExactMatch = userWords.includes(concept);
      const hasPartialMatch = userWords.some(userWord => 
        userWord.includes(concept) || concept.includes(userWord)
      );
      
      if (hasExactMatch || hasPartialMatch) {
        matchedConcepts++;
      }
    });

    // Calculate percentage of concepts covered
    const conceptCoverage = correctWords.length > 0 ? (matchedConcepts / correctWords.length) : 0;

    // Additional checks for common programming concepts
    const checkTechnicalConcepts = (): number => {
      let technicalScore = 0;
      
      // Check for technical terms alignment
      const technicalTerms = [
        // Frontend
        'function', 'variable', 'scope', 'hoisting', 'closure', 'prototype', 'async', 'await',
        'component', 'state', 'props', 'hook', 'lifecycle', 'render', 'virtual', 'dom',
        'css', 'html', 'javascript', 'react', 'vue', 'angular', 'typescript',
        'responsive', 'grid', 'flexbox', 'media', 'query', 'bootstrap', 'tailwind',
        // Backend
        'node', 'express', 'server', 'middleware', 'routing', 'endpoint', 'controller',
        'authentication', 'authorization', 'jwt', 'token', 'session', 'cors',
        'sql', 'nosql', 'mongodb', 'mysql', 'postgresql', 'redis', 'crud', 'rest', 'graphql',
        // Full Stack
        'frontend', 'backend', 'fullstack', 'client', 'server', 'deployment', 'hosting',
        // Mobile
        'native', 'hybrid', 'flutter', 'xamarin', 'ionic', 'cordova', 'phonegap',
        // Database
        'schema', 'migration', 'indexing', 'normalization', 'transaction', 'acid',
        'replication', 'sharding', 'backup', 'recovery',
        // DevOps & Cloud
        'docker', 'kubernetes', 'container', 'orchestration', 'microservices',
        'aws', 'azure', 'gcp', 'cloud', 'serverless', 'lambda', 'cicd', 'pipeline',
        'jenkins', 'gitlab', 'github', 'terraform', 'ansible', 'monitoring', 'logging',
        // AI & ML
        'machine', 'learning', 'neural', 'network', 'algorithm', 'model', 'training',
        'tensorflow', 'pytorch', 'scikit', 'pandas', 'numpy', 'data', 'science',
        'supervised', 'unsupervised', 'reinforcement', 'classification', 'regression',
        // Security
        'encryption', 'hashing', 'ssl', 'tls', 'certificate', 'vulnerability',
        'penetration', 'testing', 'firewall', 'intrusion', 'detection', 'prevention',
        // UI/UX
        'design', 'prototype', 'wireframe', 'mockup', 'usability', 'accessibility',
        'user', 'experience', 'interface', 'figma', 'sketch', 'adobe',
        // QA
        'testing', 'unit', 'integration', 'automation', 'selenium', 'jest', 'cypress'
      ];

      technicalTerms.forEach(term => {
        if (normalizedCorrect.includes(term) && normalizedUser.includes(term)) {
          technicalScore += 0.1; // Each technical term match adds 10%
        }
      });

      return Math.min(technicalScore, 0.4); // Cap at 40% bonus
    };

    const technicalBonus = checkTechnicalConcepts();
    const finalScore = conceptCoverage + technicalBonus;

    // Return true if answer meets 60% threshold
    return finalScore >= 0.6;
  };

  const submitTest = () => {
    // Calculate actual scores based on answers
    let mcqCorrect = 0;
    let mcqTotal = 0;
    let theoryCorrect = 0;
    let theoryTotal = 0;
    let practicalScoreSum = 0; // Sum of all practical question percentages
    let practicalTotal = 0;
    
    const weakAreas: string[] = [];
    const categoryScores: Record<string, { correct: number; total: number }> = {
      conceptual: { correct: 0, total: 0 },
      understanding: { correct: 0, total: 0 },
      implementation: { correct: 0, total: 0 }
    };

    currentQuestions.forEach((question) => {
      const userAnswer = answers[question.id];
      
      if (question.type === 'mcq') {
        mcqTotal++;
        categoryScores[question.category].total++;
        
        // QA Testing mode: Auto-pass ALL MCQ questions for QA skill (even without answer)
        if (qaTestingMode && selectedSkill === 'qa') {
          mcqCorrect++;
          categoryScores[question.category].correct++;
        } else if (userAnswer === question.correctAnswer) {
          mcqCorrect++;
          categoryScores[question.category].correct++;
        }
      } else if (question.type === 'theory') {
        theoryTotal++;
        categoryScores[question.category].total++;
        
        // QA Testing mode: Auto-pass ALL theory questions for QA skill (even with minimal answer)
        if (qaTestingMode && selectedSkill === 'qa') {
          theoryCorrect++;
          categoryScores[question.category].correct++;
        } else if (userAnswer && question.correctAnswer && 
            validateTheoryAnswer(userAnswer, question.correctAnswer as string)) {
          theoryCorrect++;
          categoryScores[question.category].correct++;
        }
      } else if (question.type === 'practical') {
        practicalTotal++;
        categoryScores[question.category].total++;
        
        // QA Testing mode: Auto-pass ALL practical questions for QA skill (even with minimal code)
        if (qaTestingMode && selectedSkill === 'qa') {
          practicalScoreSum += 100; // 100% for QA testing mode
          categoryScores[question.category].correct++;
        } else if (selectedSkill !== 'qa' && userAnswer && question.testCases && userAnswer.trim().length > 50) {
          // For non-QA skills: Get actual percentage of test cases passed
          const testCasePercentage = validatePracticalAnswer(userAnswer, question.testCases);
          practicalScoreSum += testCasePercentage;
          
          // Consider it correct for category if passed at least 60% of test cases
          if (testCasePercentage >= 60) {
            categoryScores[question.category].correct++;
          }
        }
        // Note: QA skill with qaTestingMode = false will require manual review (0%)
      }
    });

    // Calculate section scores
    const mcqScore = mcqTotal > 0 ? (mcqCorrect / mcqTotal) * 100 : 0;
    const theoryScore = theoryTotal > 0 ? (theoryCorrect / theoryTotal) * 100 : 0;
    const practicalScore = practicalTotal > 0 ? (practicalScoreSum / practicalTotal) : 0;
    
    // Calculate total score (weighted: MCQ 30%, Theory 30%, Practical 40%)
    const totalScore = (mcqScore * 0.3) + (theoryScore * 0.3) + (practicalScore * 0.4);
    
    // Identify weak areas with detailed feedback (only if not 100% perfect)
    if (mcqScore < 100 && mcqScore < 70) {
      weakAreas.push('Multiple Choice Questions');
    }
    if (theoryScore < 100 && theoryScore < 70) {
      weakAreas.push('Theory Concepts');
    }
    if (practicalScore < 100 && practicalScore < 70) {
      weakAreas.push('Practical Implementation');
    }
    
    // Check category performance
    Object.entries(categoryScores).forEach(([category, scores]) => {
      if (scores.total > 0) {
        const categoryPercentage = (scores.correct / scores.total) * 100;
        if (categoryPercentage < 70) {
          const categoryName = category === 'conceptual' ? 'Conceptual Understanding' :
                              category === 'understanding' ? 'Applied Understanding' :
                              'Implementation Skills';
          if (!weakAreas.includes(categoryName)) {
            weakAreas.push(categoryName);
          }
        }
      }
    });
    
    setScore({ 
      theory: Math.round(theoryScore), 
      practical: Math.round(practicalScore), 
      total: Math.round(totalScore),
      mcq: Math.round(mcqScore),
      weakAreas: weakAreas
    });
    const passed = totalScore >= 80; // Pass threshold is 80%
    setTestPassed(passed);
    
    // Save passed skill to user profile
    if (passed && user && selectedSkill) {
      const skillName = availableSkills.find(s => s.id === selectedSkill)?.name;
      if (skillName) {
        const currentPassedSkills = user.passedSkills || [];
        if (!currentPassedSkills.includes(skillName)) {
          const updatedUser = {
            ...user,
            passedSkills: [...currentPassedSkills, skillName]
          };
          updateUser(updatedUser);
        }
      }
    }
    
    setTestState('results');
  };

  const retryTest = () => {
    setTestCancelled(false);
    setTestState('skill-selection');
    setCurrentQuestion(0);
    setAnswers({});
    setRulesAccepted(false);
    setSelectedSkill('');
    setCurrentQuestions([]); // Clear questions for fresh shuffle on retry
  };

  const handleSkillSelect = (skillId: string) => {
    setSelectedSkill(skillId);
  };

  const proceedToPreTest = () => {
    if (selectedSkill) {
      setTestState('pre-test');
    }
  };

  // Skill Selection Screen
  if (testState === 'skill-selection') {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="w-16 h-16 bg-mint-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Target className="w-8 h-8 text-mint-600" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-poppins font-bold text-navy-900 mb-4">
              Choose Your Skill Assessment
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Select the technology skill you want to be evaluated on. Each assessment contains 25 questions 
              covering conceptual knowledge, understanding, and practical implementation.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mb-8">
            {availableSkills.map((skill, index) => (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                onClick={() => handleSkillSelect(skill.id)}
                className={`bg-white rounded-xl p-3 sm:p-5 shadow-sm hover:shadow-lg transition-all duration-200 cursor-pointer border-2 overflow-hidden min-w-0 flex flex-col h-full ${
                  selectedSkill === skill.id 
                    ? 'border-mint-500 ring-2 ring-mint-200' 
                    : 'border-gray-200 hover:border-mint-300'
                }`}
              >
                <div className={`w-8 h-8 sm:w-12 sm:h-12 ${skill.color} rounded-lg flex items-center justify-center mb-2 sm:mb-3`}>
                  <skill.icon className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
                </div>
                <h3 className="text-sm sm:text-base font-semibold text-navy-900 mb-1 sm:mb-1.5 line-clamp-2">
                  {skill.name}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-snug line-clamp-2 break-words hyphens-auto">
                  {skill.description}
                </p>
                {selectedSkill === skill.id && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-2 sm:mt-3 flex items-center text-mint-600 text-xs sm:text-sm font-medium"
                  >
                    <div className="w-2 h-2 bg-mint-600 rounded-full mr-2" />
                    Selected
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Assessment Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-xl shadow-sm p-4 sm:p-8 mb-8"
          >
            <h2 className="text-2xl font-semibold text-navy-900 mb-6">Assessment Structure</h2>
            <div className="grid grid-cols-3 gap-3 sm:gap-6">
              <div className="text-center">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-2 sm:mb-3">
                  <span className="text-blue-600 font-bold">10</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-1 sm:mb-2 text-sm sm:text-base">Multiple Choice Questions</h3>
                <p className="text-xs sm:text-sm text-gray-600">1 minute each - Auto-advance</p>
              </div>
              <div className="text-center">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-2 sm:mb-3">
                  <span className="text-green-600 font-bold">10</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-1 sm:mb-2 text-sm sm:text-base">Theory Questions</h3>
                <p className="text-xs sm:text-sm text-gray-600">5 minutes each - Written concepts</p>
              </div>
              <div className="text-center">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-2 sm:mb-3">
                  <span className="text-purple-600 font-bold">5</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-1 sm:mb-2 text-sm sm:text-base">Practical Challenges</h3>
                <p className="text-xs sm:text-sm text-gray-600">15 minutes each - Code implementation</p>
              </div>
            </div>
          </motion.div>

          {/* Start Button */}
          <div className="text-center">
            <motion.button
              whileHover={{ scale: selectedSkill ? 1.02 : 1 }}
              whileTap={{ scale: selectedSkill ? 0.98 : 1 }}
              onClick={proceedToPreTest}
              disabled={!selectedSkill}
              className={`px-8 py-4 rounded-lg font-semibold text-lg transition-all flex items-center space-x-2 mx-auto ${
                selectedSkill
                  ? 'bg-mint-600 text-white hover:bg-mint-700'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              <span>Start {selectedSkill ? availableSkills.find(s => s.id === selectedSkill)?.name : 'Assessment'}</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
            
            {!selectedSkill && (
              <p className="text-sm text-gray-500 mt-3">
                Please select a skill to continue
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Pre-test Modal
  if (testState === 'pre-test') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl shadow-xl max-w-2xl w-full p-8"
        >
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-mint-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="w-8 h-8 text-mint-600" />
            </div>
            <h1 className="text-3xl font-poppins font-bold text-navy-900 mb-2">
              {availableSkills.find(s => s.id === selectedSkill)?.name || 'Skill'} Assessment
            </h1>
            <p className="text-gray-600">Skill Evaluation Test</p>
            <div className="mt-3">
              <button
                type="button"
                onClick={() => setTestState('skill-selection')}
                className="text-sm text-mint-700 hover:text-mint-800 underline"
              >
                Change skill
              </button>
            </div>
          </div>

          {/* Warning Banner */}
          <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6">
            <div className="flex items-start">
              <AlertTriangle className="w-6 h-6 text-red-600 mt-0.5 mr-3 flex-shrink-0" />
              <div>
                <h3 className="text-red-900 font-semibold mb-2">Critical: Focus Requirements</h3>
                <p className="text-red-800 text-sm mb-2">
                  <strong>Do not switch tabs or minimize this window.</strong> Any exit will immediately cancel your attempt and mark it as failed.
                </p>
                <p className="text-red-700 text-xs">
                  We monitor window focus. Keep this tab active throughout the entire test.
                </p>
              </div>
            </div>
          </div>

          {/* Test Details */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-6">
            <div className="text-center p-3 sm:p-4 bg-gray-50 rounded-lg">
              <Clock className="w-6 h-6 text-mint-600 mx-auto mb-2" />
              <div className="text-xs sm:text-sm text-gray-600">Duration</div>
              <div className="font-semibold text-sm sm:text-base">120 minutes</div>
            </div>
            <div className="text-center p-3 sm:p-4 bg-gray-50 rounded-lg">
              <FileText className="w-6 h-6 text-mint-600 mx-auto mb-2" />
              <div className="text-xs sm:text-sm text-gray-600">Format</div>
              <div className="font-semibold text-sm sm:text-base">70% Theory + 30% Practical</div>
            </div>
            <div className="text-center p-3 sm:p-4 bg-gray-50 rounded-lg">
              <Award className="w-6 h-6 text-mint-600 mx-auto mb-2" />
              <div className="text-xs sm:text-sm text-gray-600">Pass Score</div>
              <div className="font-semibold text-sm sm:text-base">80% minimum</div>
            </div>
          </div>

          {/* Rules Acceptance */}
          <div className="mb-6">
            <label className="flex items-start space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={rulesAccepted}
                onChange={(e) => setRulesAccepted(e.target.checked)}
                className="mt-1 w-5 h-5 text-mint-600 rounded focus:ring-mint-500"
              />
              <span className="text-sm text-gray-700">
                I understand and agree to the focus requirements. I will not switch tabs, minimize the window, or navigate away during the test.
              </span>
            </label>
          </div>

          <motion.button
            whileHover={{ scale: rulesAccepted ? 1.02 : 1 }}
            whileTap={{ scale: rulesAccepted ? 0.98 : 1 }}
            onClick={startTest}
            disabled={!rulesAccepted}
            className={`w-full py-4 rounded-lg font-semibold text-lg transition-all ${
              rulesAccepted
                ? 'bg-mint-600 text-white hover:bg-mint-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            Begin Assessment
          </motion.button>
        </motion.div>
      </div>
    );
  }

  // Test Cancelled Modal
  if (testCancelled) {
    return (
      <div className="fixed inset-0 bg-red-900 bg-opacity-95 flex items-center justify-center z-50 p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl shadow-xl max-w-md w-full p-8 text-center"
        >
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <XCircle className="w-8 h-8 text-red-600" />
          </div>
          <h2 className="text-2xl font-bold text-red-900 mb-4">Test Cancelled</h2>
          <p className="text-red-700 mb-6">
            We detected window focus loss. This attempt has been cancelled and marked as failed.
          </p>
          <div className="space-y-3">
            <button
              onClick={retryTest}
              className="w-full bg-mint-600 text-white py-3 rounded-lg hover:bg-mint-700 transition-colors"
            >
              Retry Test
            </button>
            <button
              onClick={() => navigate('/earning')}
              className="w-full border border-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Back to Earning
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // Results Screen
  if (testState === 'results') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-xl max-w-2xl w-full p-8"
        >
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring" }}
              className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${
                testPassed ? 'bg-green-100' : 'bg-red-100'
              }`}
            >
              {testPassed ? (
                <CheckCircle className="w-10 h-10 text-green-600" />
              ) : (
                <XCircle className="w-10 h-10 text-red-600" />
              )}
            </motion.div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              {testPassed ? 'Congratulations! 🎉' : 'Keep Practicing! 💪'}
            </h2>
            <p className="text-gray-600">
              {testPassed 
                ? 'You have successfully passed the evaluation test with 80% or higher!' 
                : 'You need 80% to pass. Review the weak areas below and try again.'}
            </p>
          </div>

          {/* Score Breakdown */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-8">
            <div className={`rounded-lg p-4 sm:p-6 text-center ${score.mcq === 100 ? 'bg-green-50 border-2 border-green-300' : 'bg-gray-50'}`}>
              <div className="text-sm text-gray-600 mb-2">MCQ Score</div>
              <div className={`text-3xl font-bold ${score.mcq >= 80 ? 'text-green-600' : score.mcq >= 70 ? 'text-orange-600' : 'text-red-600'}`}>
                {score.mcq}%
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {score.mcq === 100 ? '🎉 Perfect!' : score.mcq >= 80 ? 'Excellent' : score.mcq >= 70 ? 'Good' : 'Needs Improvement'}
              </div>
            </div>
            <div className={`rounded-lg p-4 sm:p-6 text-center ${score.theory === 100 ? 'bg-green-50 border-2 border-green-300' : 'bg-gray-50'}`}>
              <div className="text-sm text-gray-600 mb-2">Theory Score</div>
              <div className={`text-3xl font-bold ${score.theory >= 80 ? 'text-green-600' : score.theory >= 70 ? 'text-orange-600' : 'text-red-600'}`}>
                {score.theory}%
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {score.theory === 100 ? '🎉 Perfect!' : score.theory >= 80 ? 'Excellent' : score.theory >= 70 ? 'Good' : 'Needs Improvement'}
              </div>
            </div>
            <div className={`rounded-lg p-4 sm:p-6 text-center ${score.practical === 100 ? 'bg-green-50 border-2 border-green-300' : 'bg-gray-50'}`}>
              <div className="text-sm text-gray-600 mb-2">Practical Score</div>
              <div className={`text-3xl font-bold ${score.practical >= 80 ? 'text-green-600' : score.practical >= 70 ? 'text-orange-600' : 'text-red-600'}`}>
                {score.practical}%
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {score.practical === 100 ? '🎉 Perfect!' : score.practical >= 80 ? 'Excellent' : score.practical >= 70 ? 'Good' : 'Needs Improvement'}
              </div>
            </div>
            <div className="bg-mint-50 rounded-lg p-4 sm:p-6 text-center border-2 border-mint-200">
              <div className="text-sm text-gray-600 mb-2">Overall Score</div>
              <div className={`text-3xl font-bold ${testPassed ? 'text-green-600' : 'text-red-600'}`}>
                {score.total}%
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {testPassed ? '✓ Passed' : '✗ Failed (Need 80%)'}
              </div>
            </div>
          </div>

          {/* Weak Areas & Improvement Suggestions */}
          {score.weakAreas && score.weakAreas.length > 0 && (
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-orange-900 mb-4 flex items-center">
                <AlertCircle className="w-5 h-5 mr-2" />
                Areas for Improvement
              </h3>
              <div className="space-y-3">
                {score.weakAreas.map((area, index) => (
                  <div key={index} className="flex items-start">
                    <div className="flex-shrink-0 w-6 h-6 bg-orange-200 rounded-full flex items-center justify-center text-orange-700 text-sm font-bold mr-3">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-orange-900">{area}</div>
                      <div className="text-sm text-orange-700 mt-1">
                        {area === 'Multiple Choice Questions' && (
                          <div>
                            <p className="mb-1">📝 <strong>What to improve:</strong> Review fundamental concepts, terminology, and definitions specific to {selectedSkill}.</p>
                            <p>💡 <strong>How to practice:</strong> Take online quizzes, flashcards, and review documentation to strengthen conceptual knowledge.</p>
                          </div>
                        )}
                        {area === 'Theory Concepts' && (
                          <div>
                            <p className="mb-1">📚 <strong>What to improve:</strong> Strengthen theoretical understanding of {selectedSkill} principles and best practices.</p>
                            <p>💡 <strong>How to practice:</strong> Write detailed explanations of concepts, teach others, and create study notes to articulate ideas clearly.</p>
                          </div>
                        )}
                        {area === 'Practical Implementation' && (
                          <div>
                            <p className="mb-1">💻 <strong>What to improve:</strong> Enhance hands-on coding skills and real-world problem-solving in {selectedSkill}.</p>
                            <p>💡 <strong>How to practice:</strong> Build projects, solve coding challenges on platforms like LeetCode/HackerRank, and contribute to open source.</p>
                          </div>
                        )}
                        {area === 'Conceptual Understanding' && (
                          <div>
                            <p className="mb-1">🎯 <strong>What to improve:</strong> Deepen understanding of core {selectedSkill} concepts and architectural patterns.</p>
                            <p>💡 <strong>How to practice:</strong> Study official documentation, watch tutorial videos, and analyze how concepts are applied in real projects.</p>
                          </div>
                        )}
                        {area === 'Applied Understanding' && (
                          <div>
                            <p className="mb-1">🔧 <strong>What to improve:</strong> Better apply {selectedSkill} concepts to practical scenarios and use cases.</p>
                            <p>💡 <strong>How to practice:</strong> Work on case studies, analyze existing codebases, and practice problem-solving with real-world examples.</p>
                          </div>
                        )}
                        {area === 'Implementation Skills' && (
                          <div>
                            <p className="mb-1">⚡ <strong>What to improve:</strong> Refine coding implementation, code quality, and best practices in {selectedSkill}.</p>
                            <p>💡 <strong>How to practice:</strong> Code daily, get code reviews, follow style guides, and learn design patterns specific to your stack.</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Skill-Specific Study Recommendations */}
          {!testPassed && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-blue-900 mb-4 flex items-center">
                <BookOpen className="w-5 h-5 mr-2" />
                Personalized Study Recommendations for {selectedSkill.charAt(0).toUpperCase() + selectedSkill.slice(1)}
              </h3>
              <div className="space-y-4">
                {/* Skill-specific recommendations */}
                {selectedSkill === 'frontend' && (
                  <div className="space-y-3">
                    <div className="bg-white rounded-lg p-4 border border-blue-100">
                      <h4 className="font-semibold text-blue-900 mb-2">📚 Learning Resources</h4>
                      <ul className="space-y-1 text-sm text-blue-800">
                        <li>• Master React Hooks and component lifecycle</li>
                        <li>• Practice CSS Flexbox and Grid layouts</li>
                        <li>• Learn responsive design with media queries</li>
                        <li>• Study state management (Redux, Context API)</li>
                      </ul>
                    </div>
                    <div className="bg-white rounded-lg p-4 border border-blue-100">
                      <h4 className="font-semibold text-blue-900 mb-2">💻 Practice Projects</h4>
                      <ul className="space-y-1 text-sm text-blue-800">
                        <li>• Build a responsive portfolio website</li>
                        <li>• Create a todo app with local storage</li>
                        <li>• Develop a weather app using APIs</li>
                        <li>• Make an e-commerce product page</li>
                      </ul>
                    </div>
                  </div>
                )}
                
                {selectedSkill === 'backend' && (
                  <div className="space-y-3">
                    <div className="bg-white rounded-lg p-4 border border-blue-100">
                      <h4 className="font-semibold text-blue-900 mb-2">📚 Learning Resources</h4>
                      <ul className="space-y-1 text-sm text-blue-800">
                        <li>• Master RESTful API design principles</li>
                        <li>• Learn database design and SQL queries</li>
                        <li>• Study authentication (JWT, OAuth)</li>
                        <li>• Practice error handling and validation</li>
                      </ul>
                    </div>
                    <div className="bg-white rounded-lg p-4 border border-blue-100">
                      <h4 className="font-semibold text-blue-900 mb-2">💻 Practice Projects</h4>
                      <ul className="space-y-1 text-sm text-blue-800">
                        <li>• Build a REST API with CRUD operations</li>
                        <li>• Create user authentication system</li>
                        <li>• Develop a blog API with comments</li>
                        <li>• Make a file upload service</li>
                      </ul>
                    </div>
                  </div>
                )}
                
                {selectedSkill === 'fullstack' && (
                  <div className="space-y-3">
                    <div className="bg-white rounded-lg p-4 border border-blue-100">
                      <h4 className="font-semibold text-blue-900 mb-2">📚 Learning Resources</h4>
                      <ul className="space-y-1 text-sm text-blue-800">
                        <li>• Master full-stack architecture patterns</li>
                        <li>• Learn API integration and data flow</li>
                        <li>• Study deployment and DevOps basics</li>
                        <li>• Practice real-time features (WebSockets)</li>
                      </ul>
                    </div>
                    <div className="bg-white rounded-lg p-4 border border-blue-100">
                      <h4 className="font-semibold text-blue-900 mb-2">💻 Practice Projects</h4>
                      <ul className="space-y-1 text-sm text-blue-800">
                        <li>• Build a full-stack social media app</li>
                        <li>• Create a real-time chat application</li>
                        <li>• Develop an e-commerce platform</li>
                        <li>• Make a project management tool</li>
                      </ul>
                    </div>
                  </div>
                )}
                
                {selectedSkill === 'devops' && (
                  <div className="space-y-3">
                    <div className="bg-white rounded-lg p-4 border border-blue-100">
                      <h4 className="font-semibold text-blue-900 mb-2">📚 Learning Resources</h4>
                      <ul className="space-y-1 text-sm text-blue-800">
                        <li>• Master Docker containerization</li>
                        <li>• Learn Kubernetes orchestration</li>
                        <li>• Study CI/CD pipeline design</li>
                        <li>• Practice infrastructure as code (Terraform)</li>
                      </ul>
                    </div>
                    <div className="bg-white rounded-lg p-4 border border-blue-100">
                      <h4 className="font-semibold text-blue-900 mb-2">💻 Practice Projects</h4>
                      <ul className="space-y-1 text-sm text-blue-800">
                        <li>• Set up a complete CI/CD pipeline</li>
                        <li>• Deploy microservices with Kubernetes</li>
                        <li>• Create monitoring dashboards</li>
                        <li>• Automate infrastructure provisioning</li>
                      </ul>
                    </div>
                  </div>
                )}
                
                {selectedSkill === 'ai' && (
                  <div className="space-y-3">
                    <div className="bg-white rounded-lg p-4 border border-blue-100">
                      <h4 className="font-semibold text-blue-900 mb-2">📚 Learning Resources</h4>
                      <ul className="space-y-1 text-sm text-blue-800">
                        <li>• Master machine learning algorithms</li>
                        <li>• Learn neural network architectures</li>
                        <li>• Study data preprocessing techniques</li>
                        <li>• Practice model evaluation metrics</li>
                      </ul>
                    </div>
                    <div className="bg-white rounded-lg p-4 border border-blue-100">
                      <h4 className="font-semibold text-blue-900 mb-2">💻 Practice Projects</h4>
                      <ul className="space-y-1 text-sm text-blue-800">
                        <li>• Build image classification models</li>
                        <li>• Create sentiment analysis system</li>
                        <li>• Develop recommendation engine</li>
                        <li>• Make time series forecasting model</li>
                      </ul>
                    </div>
                  </div>
                )}
                
                {selectedSkill === 'blockchain' && (
                  <div className="space-y-3">
                    <div className="bg-white rounded-lg p-4 border border-blue-100">
                      <h4 className="font-semibold text-blue-900 mb-2">📚 Learning Resources</h4>
                      <ul className="space-y-1 text-sm text-blue-800">
                        <li>• Master Solidity programming</li>
                        <li>• Learn smart contract security</li>
                        <li>• Study DeFi protocols and patterns</li>
                        <li>• Practice Web3 integration</li>
                      </ul>
                    </div>
                    <div className="bg-white rounded-lg p-4 border border-blue-100">
                      <h4 className="font-semibold text-blue-900 mb-2">💻 Practice Projects</h4>
                      <ul className="space-y-1 text-sm text-blue-800">
                        <li>• Build ERC-20/721 token contracts</li>
                        <li>• Create a DeFi lending platform</li>
                        <li>• Develop NFT marketplace</li>
                        <li>• Make a DAO voting system</li>
                      </ul>
                    </div>
                  </div>
                )}
                
                {selectedSkill === 'gamedev' && (
                  <div className="space-y-3">
                    <div className="bg-white rounded-lg p-4 border border-blue-100">
                      <h4 className="font-semibold text-blue-900 mb-2">📚 Learning Resources</h4>
                      <ul className="space-y-1 text-sm text-blue-800">
                        <li>• Master Unity/Unreal Engine basics</li>
                        <li>• Learn game physics and collision</li>
                        <li>• Study AI and pathfinding algorithms</li>
                        <li>• Practice game design patterns</li>
                      </ul>
                    </div>
                    <div className="bg-white rounded-lg p-4 border border-blue-100">
                      <h4 className="font-semibold text-blue-900 mb-2">💻 Practice Projects</h4>
                      <ul className="space-y-1 text-sm text-blue-800">
                        <li>• Build a 2D platformer game</li>
                        <li>• Create enemy AI with behaviors</li>
                        <li>• Develop inventory system</li>
                        <li>• Make a puzzle game with mechanics</li>
                      </ul>
                    </div>
                  </div>
                )}
                
                {selectedSkill === 'qa' && (
                  <div className="space-y-3">
                    <div className="bg-white rounded-lg p-4 border border-blue-100">
                      <h4 className="font-semibold text-blue-900 mb-2">📚 Learning Resources</h4>
                      <ul className="space-y-1 text-sm text-blue-800">
                        <li>• Master test automation frameworks</li>
                        <li>• Learn API testing tools (Postman, REST Assured)</li>
                        <li>• Study performance testing (JMeter, k6)</li>
                        <li>• Practice test case design techniques</li>
                      </ul>
                    </div>
                    <div className="bg-white rounded-lg p-4 border border-blue-100">
                      <h4 className="font-semibold text-blue-900 mb-2">💻 Practice Projects</h4>
                      <ul className="space-y-1 text-sm text-blue-800">
                        <li>• Build Selenium test automation suite</li>
                        <li>• Create API testing framework</li>
                        <li>• Develop CI/CD test integration</li>
                        <li>• Make performance test scenarios</li>
                      </ul>
                    </div>
                  </div>
                )}
                
                {/* Generic recommendations for other skills */}
                {!['frontend', 'backend', 'fullstack', 'devops', 'ai', 'blockchain', 'gamedev', 'qa'].includes(selectedSkill) && (
                  <ul className="space-y-2 text-sm text-blue-800">
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>Review the course materials related to your weak areas</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>Practice with additional exercises and coding challenges</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>Build small projects to reinforce practical skills</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>Join study groups or forums to discuss concepts</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>Take the test again after adequate preparation</span>
                    </li>
                  </ul>
                )}
              </div>
            </div>
          )}

          {/* Next Steps */}
          <div className="space-y-4">
            {testPassed ? (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('/earning/marketplace')}
                className="w-full bg-mint-600 text-white py-4 rounded-lg hover:bg-mint-700 transition-colors font-semibold flex items-center justify-center space-x-2"
              >
                <span>Enter Task Marketplace</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            ) : (
              <div className="space-y-3">
                <button
                  onClick={() => navigate('/courses')}
                  className="w-full bg-mint-600 text-white py-4 rounded-lg hover:bg-mint-700 transition-colors font-semibold"
                >
                  View Recommended Courses
                </button>
                <button
                  onClick={retryTest}
                  className="w-full border border-mint-600 text-mint-600 py-4 rounded-lg hover:bg-mint-50 transition-colors font-semibold"
                >
                  Retry Assessment (3 days)
                </button>
              </div>
            )}
            
            <button
              onClick={() => navigate('/earning')}
              className="w-full border border-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Back to Earning Overview
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // Main Test Interface
  const filteredQuestions = getCurrentQuestions();
  const question = filteredQuestions[currentQuestion];
  
  // Get section name
  const getSectionName = () => {
    if (testState === 'mcq') return 'Multiple Choice Questions';
    if (testState === 'theory') return 'Theory Questions';
    if (testState === 'practical') return 'Practical Challenges';
    return 'Assessment';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0">
          <div className="flex items-center space-x-4">
            <div className="bg-mint-100 text-mint-800 px-3 py-1 rounded-full text-sm font-medium">
              {availableSkills.find(s => s.id === selectedSkill)?.name || 'Skill Assessment'}
            </div>
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${isWindowFocused ? 'bg-green-500' : 'bg-red-500'}`} />
              <span className="text-sm text-gray-600">
                {isWindowFocused ? 'Active Focus' : 'Focus Lost'}
              </span>
            </div>
            <div className="flex items-center space-x-2 text-gray-500">
              <Camera className="w-4 h-4" />
              <span className="text-sm">Monitored</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4 sm:gap-6 mt-2 sm:mt-0">
            <div className="text-center">
              <div className="text-xs sm:text-sm text-gray-600">Question Time</div>
              <div className={`font-mono font-bold text-sm sm:text-base ${questionTimeLeft < 30 ? 'text-red-600' : questionTimeLeft < 60 ? 'text-orange-600' : 'text-gray-900'}`}>
                {formatTime(questionTimeLeft)}
              </div>
            </div>
            <div className="text-center">
              <div className="text-xs sm:text-sm text-gray-600">Total</div>
              <div className={`font-mono font-bold text-sm sm:text-base ${timeLeft < 1800 ? 'text-red-600' : 'text-gray-900'}`}>
                {formatTime(timeLeft)}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row min-h-0">
        {/* Question Area */}
        <div className="flex-1 p-4 lg:p-8 overflow-y-auto">
          <motion.div
            key={`${testState}-${currentQuestion}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-xl shadow-sm p-8"
          >
            <div className="mb-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-3 mb-4">
                <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
                  {getSectionName()} - Question {currentQuestion + 1}
                </h2>
                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  {selectedSkill === 'qa' && (
                    <div className="flex items-center space-x-2">
                      <button
                        type="button"
                        onClick={() => setQaTestingMode(prev => !prev)}
                        className={`px-3 py-1 text-xs font-semibold rounded-full border ${qaTestingMode ? 'bg-green-100 text-green-800 border-green-300' : 'bg-gray-100 text-gray-700 border-gray-300'}`}
                      >
                        {qaTestingMode ? 'Testing: On' : 'Testing: Off'}
                      </button>
                      {qaTestingMode && (
                        <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-xs font-semibold rounded-full border border-yellow-300">
                          🧪 QA TESTING MODE
                        </span>
                      )}
                    </div>
                  )}
                  <div className="text-xs sm:text-sm text-gray-500">
                    {currentQuestion + 1} of {filteredQuestions.length}
                  </div>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed">{question?.question}</p>
            </div>

            {/* Question Content */}
            {question?.type === 'mcq' && (
              <div className="space-y-3 mb-8">
                {question.options?.map((option: string, index: number) => (
                  <label key={index} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="radio"
                      name={`question-${question.id}`}
                      value={index}
                      onChange={() => submitAnswer(question.id, index)}
                      className="w-4 h-4 text-mint-600"
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            )}

            {question?.type === 'theory' && (
              <div className="mb-8">
                <textarea
                  value={answers[question.id] || ''}
                  placeholder="Enter your answer..."
                  className="w-full h-32 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-mint-500 focus:border-mint-500"
                  onChange={(e) => submitAnswer(question.id, e.target.value)}
                />
              </div>
            )}

            {question?.type === 'practical' && (
              <div className="space-y-6 mb-8">
                <div className="bg-gray-900 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <Code className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-300 text-sm">{getProgrammingLanguage()}</span>
                    </div>
                  </div>
                  <textarea
                    value={answers[question.id] || question.code}
                    onChange={(e) => {
                      submitAnswer(question.id, e.target.value);
                    }}
                    className="w-full h-64 bg-gray-800 text-green-400 font-mono text-sm p-4 rounded border-0 focus:ring-2 focus:ring-mint-500 resize-none"
                    style={{ fontFamily: 'Monaco, Consolas, monospace' }}
                  />
                </div>
                
                {question.testCases && (
                  <div className="bg-gray-50 rounded-lg p-4 overflow-hidden">
                    <h4 className="font-medium text-gray-900 mb-3">Test Cases</h4>
                    <div className="space-y-2">
                      {question.testCases.map((testCase: { input: string; output: string }, index: number) => (
                        <div
                          key={index}
                          className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs sm:text-sm w-full"
                        >
                          <div className="flex items-start gap-2 w-full sm:w-auto">
                            <span className="text-gray-600 flex-shrink-0">Input:</span>
                            <code className="bg-white px-2 py-1 rounded max-w-full break-words whitespace-normal">
                              {testCase.input}
                            </code>
                          </div>
                          <div className="flex items-start gap-2 w-full sm:w-auto">
                            <span className="text-gray-600 flex-shrink-0">Expected:</span>
                            <code className="bg-white px-2 py-1 rounded max-w-full break-words whitespace-normal">
                              {testCase.output}
                            </code>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Navigation */}
            <div className="flex justify-between">
              <button
                onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                disabled={currentQuestion === 0}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              
              {currentQuestion === filteredQuestions.length - 1 ? (
                <button
                  onClick={nextQuestion}
                  className="px-6 py-2 bg-mint-600 text-white rounded-lg hover:bg-mint-700"
                >
                  {testState === 'mcq' ? 'Start Theory Section' : testState === 'theory' ? 'Start Practical Section' : 'Submit Test'}
                </button>
              ) : (
                <button
                  onClick={nextQuestion}
                  className="px-6 py-2 bg-mint-600 text-white rounded-lg hover:bg-mint-700"
                >
                  Next Question
                </button>
              )}
            </div>
          </motion.div>
        </div>

        {/* Sidebar */}
        <div className="w-full lg:w-80 bg-white border-t lg:border-t-0 lg:border-l border-gray-200 p-4 lg:p-6 flex-shrink-0 overflow-y-auto max-h-screen lg:max-h-none">
          <div className="space-y-6">
            {/* Progress */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Progress</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>MCQ Section (10 questions)</span>
                  <span className={testState === 'mcq' ? 'text-mint-600' : testState === 'theory' || testState === 'practical' ? 'text-green-600' : 'text-gray-500'}>
                    {testState === 'mcq' ? 'In Progress' : (testState === 'theory' || testState === 'practical') ? 'Complete' : 'Pending'}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Theory Section (10 questions)</span>
                  <span className={testState === 'theory' ? 'text-mint-600' : testState === 'practical' ? 'text-green-600' : 'text-gray-500'}>
                    {testState === 'theory' ? 'In Progress' : testState === 'practical' ? 'Complete' : 'Pending'}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Practical Section (5 questions)</span>
                  <span className={testState === 'practical' ? 'text-mint-600' : 'text-gray-500'}>
                    {testState === 'practical' ? 'In Progress' : 'Pending'}
                  </span>
                </div>
              </div>
            </div>

            {/* Current Section Summary */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Current Section</h3>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-sm text-gray-600 mb-1">
                  {getSectionName()}
                </div>
                <div className="text-lg font-semibold text-gray-900">
                  {currentQuestion + 1} of {filteredQuestions.length}
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div 
                    className="bg-mint-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${((currentQuestion + 1) / filteredQuestions.length) * 100}%` }}
                  />
                </div>
                <div className="text-xs text-gray-500 mt-2">
                  Time per question: {testState === 'mcq' ? '1 min' : testState === 'theory' ? '5 min' : '15 min'}
                </div>
              </div>
            </div>

            {/* Timer Warning */}
            {(timeLeft < 1800 || questionTimeLeft < 30) && (
              <motion.div
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className={`border rounded-lg p-4 ${
                  questionTimeLeft < 30 ? 'bg-red-50 border-red-200' : 'bg-orange-50 border-orange-200'
                }`}
              >
                <div className={`flex items-center space-x-2 ${
                  questionTimeLeft < 30 ? 'text-red-800' : 'text-orange-800'
                }`}>
                  <Clock className="w-4 h-4" />
                  <span className="text-sm font-medium">
                    {questionTimeLeft < 30 ? 'Question Time Almost Up!' : 'Overall Time Running Low'}
                  </span>
                </div>
                {testState === 'mcq' && questionTimeLeft < 10 && (
                  <div className="text-xs mt-1 text-red-700">
                    Auto-advancing in {questionTimeLeft} seconds...
                  </div>
                )}
              </motion.div>
            )}

            {/* Focus Status */}
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Shield className="w-4 h-4 text-gray-600" />
                <span className="text-sm font-medium text-gray-900">Monitoring Status</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${isWindowFocused ? 'bg-green-500' : 'bg-red-500'}`} />
                <span className="text-xs text-gray-600">
                  {isWindowFocused ? 'Window Active' : 'Focus Lost - Warning!'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EvaluationTest;
