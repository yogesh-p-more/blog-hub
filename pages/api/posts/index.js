// Mock blog posts data
const posts = [
  {
    id: 1,
    title: "Getting Started with React Query",
    content: "React Query is a powerful data synchronization library for React applications. It provides a set of hooks and utilities that make it easy to fetch, cache, and update server state in your React components.\n\nIn this comprehensive guide, we'll explore the core concepts of React Query and learn how to implement it in real-world applications. We'll cover caching strategies, query invalidation, optimistic updates, and much more.\n\nFirst, let's understand why React Query is so popular among developers. Traditional state management solutions often fall short when dealing with server state because they treat it like client state. However, server state has unique characteristics that require special handling.\n\nReact Query abstracts away the complexity of managing server state and provides a declarative API that makes your code more readable and maintainable.",
    author: "Jane Smith",
    createdAt: "2024-01-15T10:00:00Z",
    likes: 42,
    tags: ["React", "JavaScript", "Web Development"]
  },
  {
    id: 2,
    title: "Advanced TypeScript Patterns",
    content: "TypeScript has evolved significantly over the years, introducing powerful features that enable developers to write more robust and maintainable code. In this article, we'll dive deep into advanced TypeScript patterns that can elevate your development experience.\n\nWe'll explore conditional types, mapped types, template literal types, and utility types. These features allow you to create flexible and type-safe APIs that adapt to different use cases.\n\nConditional types are particularly powerful for creating types that change based on conditions. They follow the syntax T extends U ? X : Y, which reads as 'if T extends U, then the type is X, otherwise it's Y'.\n\nMapped types allow you to create new types by transforming properties of existing types. This is incredibly useful for creating variations of existing types or for implementing complex type transformations.",
    author: "John Doe",
    createdAt: "2024-01-14T14:30:00Z",
    likes: 38,
    tags: ["TypeScript", "Programming", "Software Development"]
  },
  {
    id: 3,
    title: "Building Responsive Designs with Tailwind CSS",
    content: "Tailwind CSS has revolutionized the way developers approach styling in modern web applications. Its utility-first approach provides unprecedented flexibility and speed in creating responsive designs.\n\nIn this comprehensive guide, we'll explore how to leverage Tailwind's responsive utilities to create designs that work seamlessly across all device sizes. We'll cover breakpoints, responsive modifiers, and best practices for mobile-first design.\n\nTailwind's responsive design system is built around five default breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px), and 2xl (1536px). Each breakpoint represents a minimum width, making it easy to implement mobile-first responsive designs.\n\nThe beauty of Tailwind's approach lies in its simplicity. Instead of writing complex media queries, you can apply responsive styles directly in your HTML using responsive prefixes.",
    author: "Sarah Wilson",
    createdAt: "2024-01-13T09:15:00Z",
    likes: 31,
    tags: ["CSS", "Design", "Frontend", "Responsive"]
  },
  {
    id: 4,
    title: "Modern JavaScript ES2024 Features",
    content: "JavaScript continues to evolve with new features and improvements being added regularly. ES2024 introduces several exciting features that make JavaScript more powerful and developer-friendly.\n\nOne of the most anticipated features is the pipe operator, which allows for more readable function composition. The temporal API provides a modern replacement for the Date object, offering better timezone support and more intuitive date manipulation.\n\nPattern matching is another groundbreaking addition that enables more expressive conditional logic. This feature allows developers to destructure and match values in a single expression, making code more concise and readable.\n\nThe decorators proposal has also reached a stable state, providing a clean way to modify and extend class behavior. Decorators can be applied to classes, methods, and properties, offering a powerful metaprogramming capability.",
    author: "Mike Johnson",
    createdAt: "2024-01-12T16:45:00Z",
    likes: 55,
    tags: ["JavaScript", "ES2024", "Programming", "Web Development"]
  },
  {
    id: 5,
    title: "The Future of Web Development",
    content: "Web development is constantly evolving, with new technologies and approaches emerging regularly. As we look toward the future, several trends are shaping how we build web applications.\n\nServer-side rendering and static site generation are making a comeback, driven by performance and SEO considerations. Frameworks like Next.js and Nuxt.js are leading this charge, providing hybrid approaches that combine the best of both worlds.\n\nWebAssembly is opening new possibilities for web applications, enabling near-native performance for compute-intensive tasks. Languages like Rust, Go, and C++ can now run in the browser, expanding the ecosystem of web development tools.\n\nThe rise of edge computing is changing how we think about deployment and performance. Edge functions allow code to run closer to users, reducing latency and improving user experience.\n\nArtificial intelligence is also starting to play a significant role in web development, from automated code generation to intelligent user interfaces.",
    author: "Emily Chen",
    createdAt: "2024-01-11T11:20:00Z",
    likes: 67,
    tags: ["Web Development", "Technology", "Future", "Innovation"]
  },
  {
    id: 6,
    title: "Mastering Git Workflows",
    content: "Git is an essential tool for modern software development, but mastering its workflows can be challenging. Understanding different branching strategies and collaboration patterns is crucial for team productivity.\n\nThe Git Flow workflow is one of the most popular branching models, providing a structured approach to feature development and releases. It defines specific branch types: master, develop, feature, release, and hotfix branches.\n\nGitHub Flow offers a simpler alternative, focusing on feature branches and pull requests. This workflow is particularly well-suited for continuous deployment scenarios where features are released frequently.\n\nFor teams practicing continuous integration, the GitLab Flow provides additional flexibility with environment branches and upstream first policies. This approach ensures that code flows through different environments in a controlled manner.\n\nUnderstanding merge vs rebase strategies is also crucial for maintaining clean project history while avoiding merge conflicts.",
    author: "David Brown",
    createdAt: "2024-01-10T13:00:00Z",
    likes: 29,
    tags: ["Git", "Version Control", "Development", "Collaboration"]
  },
  {
    id: 7,
    title: "Database Design Best Practices",
    content: "Effective database design is fundamental to building scalable and maintainable applications. Poor database design can lead to performance issues, data inconsistency, and maintenance nightmares.\n\nNormalization is a key principle in relational database design, helping eliminate data redundancy and ensure data integrity. The process involves organizing data into tables and establishing relationships between them.\n\nIndexing strategy plays a crucial role in query performance. Understanding when and how to create indexes can dramatically improve application performance. However, over-indexing can slow down write operations, so balance is key.\n\nChoosing the right data types is often overlooked but can have significant implications for storage efficiency and performance. Using appropriate constraints and default values helps maintain data quality.\n\nModern applications often require a mix of SQL and NoSQL databases. Understanding when to use each type and how to design schemas for document-based or graph databases is increasingly important.",
    author: "Lisa Anderson",
    createdAt: "2024-01-09T08:30:00Z",
    likes: 41,
    tags: ["Database", "SQL", "Design", "Performance"]
  },
  {
    id: 8,
    title: "Introduction to Machine Learning for Developers",
    content: "Machine learning is becoming increasingly accessible to web developers, with numerous tools and libraries making it easier to integrate ML capabilities into applications.\n\nTensorFlow.js brings machine learning to the browser and Node.js, enabling client-side inference and model training. This opens up possibilities for privacy-preserving ML applications and reduced server load.\n\nUnderstanding the different types of machine learning - supervised, unsupervised, and reinforcement learning - is essential for choosing the right approach for your problem domain.\n\nData preprocessing is often the most time-consuming part of any ML project. Cleaning, transforming, and preparing data requires careful attention to ensure model accuracy and reliability.\n\nModel evaluation and validation techniques help ensure that your models generalize well to new data. Cross-validation, train-test splits, and various metrics provide insights into model performance.\n\nThe ethical implications of machine learning in software development cannot be ignored. Bias in training data, fairness, and transparency are important considerations.",
    author: "Alex Kim",
    createdAt: "2024-01-08T15:15:00Z",
    likes: 73,
    tags: ["Machine Learning", "AI", "Data Science", "TensorFlow"]
  },
  {
    id: 9,
    title: "Optimizing React Performance",
    content: "React applications can become slow as they grow in complexity. Understanding performance optimization techniques is crucial for maintaining a smooth user experience.\n\nThe React DevTools Profiler is an invaluable tool for identifying performance bottlenecks. It shows you which components are re-rendering and how long they take to render.\n\nMemoization with React.memo, useMemo, and useCallback can prevent unnecessary re-renders. However, premature optimization can sometimes hurt performance more than it helps, so measure first.\n\nCode splitting with React.lazy and Suspense allows you to load components on demand, reducing the initial bundle size and improving load times.\n\nVirtualization techniques become essential when rendering large lists or tables. Libraries like react-window can dramatically improve performance by only rendering visible items.\n\nOptimizing bundle size through tree shaking, proper import statements, and analyzing bundle composition helps reduce load times and improve overall application performance.",
    author: "Rachel Green",
    createdAt: "2024-01-07T12:45:00Z",
    likes: 58,
    tags: ["React", "Performance", "Optimization", "JavaScript"]
  },
  {
    id: 10,
    title: "Security Best Practices for Web Applications",
    content: "Web application security is more important than ever, with cyber threats becoming increasingly sophisticated. Following security best practices is essential for protecting user data and maintaining trust.\n\nInput validation and sanitization form the first line of defense against many attacks. Never trust user input and always validate data on both client and server sides.\n\nAuthentication and authorization mechanisms must be implemented correctly. Using established protocols like OAuth 2.0 and implementing proper session management helps prevent unauthorized access.\n\nHTTPS should be mandatory for all web applications. SSL/TLS encryption protects data in transit and is now expected by users and search engines alike.\n\nContent Security Policy (CSP) headers help prevent XSS attacks by controlling which resources can be loaded and executed on your pages.\n\nRegular security audits and dependency updates are crucial for maintaining security posture. Automated tools can help identify vulnerabilities in your dependencies.",
    author: "Tom Wilson",
    createdAt: "2024-01-06T14:20:00Z",
    likes: 86,
    tags: ["Security", "Web Development", "Best Practices", "Authentication"]
  },
  {
    id: 11,
    title: "Understanding Microservices Architecture",
    content: "Microservices architecture has gained popularity as a way to build scalable and maintainable applications. However, it comes with its own set of challenges and trade-offs.\n\nThe key benefit of microservices is the ability to scale different parts of your application independently. Each service can be developed, deployed, and scaled by different teams using different technologies.\n\nService discovery and communication become critical in a microservices environment. Tools like Consul, Eureka, or Kubernetes built-in service discovery help services find and communicate with each other.\n\nData management in microservices requires careful consideration. Each service should own its data, but this can make transactions and consistency challenging.\n\nMonitoring and observability become more complex with distributed systems. Distributed tracing, centralized logging, and comprehensive metrics are essential for debugging and performance monitoring.\n\nThe decision to adopt microservices should not be taken lightly. For many applications, a well-structured monolith might be a better choice initially.",
    author: "Steven Davis",
    createdAt: "2024-01-05T10:10:00Z",
    likes: 34,
    tags: ["Architecture", "Microservices", "Scalability", "Backend"]
  },
  {
    id: 12,
    title: "CSS Grid vs Flexbox: When to Use Which",
    content: "CSS Grid and Flexbox are both powerful layout systems, but they excel in different scenarios. Understanding when to use each is crucial for efficient CSS development.\n\nFlexbox is ideal for one-dimensional layouts - either rows or columns. It excels at distributing space and aligning items within a container. Use Flexbox for navigation bars, centering content, or creating flexible card layouts.\n\nCSS Grid shines in two-dimensional layouts where you need to control both rows and columns simultaneously. It's perfect for page layouts, complex card arrangements, or any design that requires precise grid-based positioning.\n\nMany modern layouts benefit from using both Grid and Flexbox together. You might use Grid for the overall page structure and Flexbox for component-level layouts.\n\nBrowser support for both is excellent in modern browsers, but Grid has slightly less support in older browsers. Consider your target audience when making implementation decisions.\n\nLearning both layout systems is essential for modern frontend development, as they complement each other and provide solutions for different layout challenges.",
    author: "Maria Rodriguez",
    createdAt: "2024-01-04T16:00:00Z",
    likes: 47,
    tags: ["CSS", "Layout", "Frontend", "Design"]
  }
];

const POSTS_PER_PAGE = 10;

export default function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { page = '1', search = '' } = req.query;
  const pageNumber = parseInt(page);

  // Filter posts by search term (case-insensitive title search)
  let filteredPosts = posts;
  if (search) {
    filteredPosts = posts.filter(post =>
      post.title.toLowerCase().includes(search.toLowerCase())
    );
  }

  // Calculate pagination
  const totalPosts = filteredPosts.length;
  const totalPages = Math.ceil(totalPosts / POSTS_PER_PAGE);
  const startIndex = (pageNumber - 1) * POSTS_PER_PAGE;
  const endIndex = startIndex + POSTS_PER_PAGE;

  const paginatedPosts = filteredPosts.slice(startIndex, endIndex);

  res.status(200).json({
    posts: paginatedPosts,
    pagination: {
      page: pageNumber,
      totalPages,
      totalPosts,
      hasNextPage: pageNumber < totalPages,
      hasPrevPage: pageNumber > 1
    },
    total: totalPosts,
    totalPages
  });
}