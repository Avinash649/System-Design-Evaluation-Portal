
import type { User, Design, DesignStepData, Evaluation } from '../types';

// Mock user store
const MOCK_USER_CREDENTIALS = new Map<string, {password: string, user: User}>();
MOCK_USER_CREDENTIALS.set('test@example.com', {
    password: 'password',
    user: {
        id: '1',
        name: 'John Doe',
        email: 'test@example.com',
    }
});

const MOCK_DESIGNS: Design[] = [
  {
    id: '1',
    userId: '1',
    title: 'Scalable Chat Application',
    steps: {
      problem: 'Design a scalable chat application that can support millions of concurrent users.',
      requirements: 'Real-time messaging, user presence, message history, group chats, low latency, high availability.',
      architecture: 'Frontend: React Native; Backend: Microservices with Node.js; DB: Cassandra for messages, PostgreSQL for user data; Cache: Redis for presence and session management; Message Queue: Kafka; Deployment: Kubernetes on AWS.',
      decisions: 'Chose Cassandra for its linear scalability and high write throughput, ideal for chat messages. Microservices allow independent scaling of features like messaging, user auth, etc. Kafka provides a durable and scalable backbone for asynchronous communication between services.'
    },
    evaluation: {
      score: 8.5,
      feedback: "A robust and well-thought-out architecture. The choice of Cassandra and Kafka is excellent for scalability. However, the design lacks specifics on fault tolerance and disaster recovery. Consider adding details on data replication strategies and failover mechanisms for critical services.",
      recommendations: [
        "Implement cross-region replication for Cassandra to ensure data durability.",
        "Use a service mesh like Istio for better traffic management and resilience.",
        "Add a CDN for faster delivery of static assets to global users."
      ]
    },
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '2',
    userId: '1',
    title: 'E-commerce Platform',
    steps: {
      problem: 'Design a high-traffic e-commerce website.',
      requirements: 'Product catalog, user accounts, shopping cart, order processing, secure payments.',
      architecture: 'Monolithic architecture with Next.js for frontend and backend. Database: PostgreSQL. Deployment: Vercel.',
      decisions: 'A monolith is simpler to develop and deploy initially. Next.js provides server-side rendering which is good for SEO. PostgreSQL is a reliable relational database for transactional data.'
    },
    evaluation: {
      score: 6.0,
      feedback: "This design is suitable for a small to medium-sized e-commerce site but will face scalability challenges. A monolithic architecture can become a bottleneck as traffic grows. Consider evolving towards a microservices architecture for services like payment and order management.",
       recommendations: [
        "Separate the checkout and payment processing into a dedicated service.",
        "Implement a caching layer (e.g., Redis) for product data to reduce database load.",
        "Use a dedicated search service like Elasticsearch for the product catalog."
      ]
    },
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

// Mock API service
export const apiService = {
  login: (email: string, password: string): Promise<User> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const userCreds = MOCK_USER_CREDENTIALS.get(email);
        if (userCreds && userCreds.password === password) {
          resolve(userCreds.user);
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 500);
    });
  },

  signup: (name: string, email: string, password: string): Promise<User> => {
      return new Promise((resolve, reject) => {
          setTimeout(() => {
              if (MOCK_USER_CREDENTIALS.has(email)) {
                  reject(new Error('An account with this email already exists.'));
                  return;
              }
              const newUserId = String(MOCK_USER_CREDENTIALS.size + 1);
              const newUser: User = {
                  id: newUserId,
                  name,
                  email
              };
              MOCK_USER_CREDENTIALS.set(email, { password, user: newUser });
              resolve(newUser);
          }, 500);
      });
  },

  getDesignsForUser: (userId: string): Promise<Design[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const userDesigns = MOCK_DESIGNS.filter(d => d.userId === userId);
        resolve(userDesigns);
      }, 500);
    });
  },

  getDesignById: (designId: string): Promise<Design | undefined> => {
     return new Promise((resolve) => {
      setTimeout(() => {
        resolve(MOCK_DESIGNS.find(d => d.id === designId));
      }, 300);
    });
  },
  
  // This function simulates the backend calling an AI model like Groq or Gemini
  evaluateDesign: (designSteps: DesignStepData): Promise<Evaluation> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const score = (Math.random() * 4 + 5.5).toFixed(1); // Random score between 5.5 and 9.5
        const evaluation: Evaluation = {
          score: parseFloat(score),
          feedback: `This is a solid design foundation. The architecture choice seems appropriate for the problem. A key area for improvement would be to elaborate more on the data sharding strategy and how you'd handle potential data consistency issues in a distributed environment. Overall, great work.`,
          recommendations: [
              "Detail your load balancing strategy (e.g., Round Robin, Least Connections).",
              "Specify monitoring and alerting tools (e.g., Prometheus, Grafana).",
              "Consider adding a Content Delivery Network (CDN) to improve global performance."
          ]
        };
        resolve(evaluation);
      }, 3000); // Simulate AI processing time
    });
  },

  saveDesign: (userId: string, title: string, steps: DesignStepData, evaluation: Evaluation): Promise<Design> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newDesign: Design = {
            id: String(MOCK_DESIGNS.length + 1),
            userId,
            title,
            steps,
            evaluation,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };
        MOCK_DESIGNS.push(newDesign);
        resolve(newDesign);
      }, 500);
    });
  }
};
