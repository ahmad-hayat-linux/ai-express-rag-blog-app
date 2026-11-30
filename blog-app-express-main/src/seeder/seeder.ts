// Standalone seeder: attaches sample technology posts to an existing user.
// Run with: npm run seed
import { Post, sequelize, User } from '../models/index.js';
import { getErrorMessage } from '../utils/index.js';

const TARGET_USER_EMAIL = "ahmad.hayat.mac@gmail.com"; // change this to the user you want the posts attached to

const techPosts = [
  {
    title: "The Rise of Edge Computing",
    content:
      "Edge computing pushes data processing closer to where it's generated — on devices and local servers — instead of relying entirely on centralized cloud data centers. This reduces latency, cuts bandwidth costs, and enables real-time decision-making for applications like autonomous vehicles, industrial IoT, and smart cities. As 5G networks expand, edge computing is becoming a core part of modern infrastructure design, letting companies process critical data in milliseconds rather than seconds.",
  },
  {
    title: "Understanding Microservices Architecture",
    content:
      "Microservices architecture breaks a large application into small, independently deployable services, each responsible for a single business capability. Unlike monolithic systems, microservices can be developed, scaled, and deployed independently, often using containers like Docker and orchestration tools like Kubernetes. This approach improves fault isolation and team autonomy, but introduces new challenges around service communication, data consistency, and observability across distributed systems.",
  },
  {
    title: "What Makes a Good API Design",
    content:
      "Good API design prioritizes consistency, predictability, and clear documentation. RESTful APIs typically use nouns for resources and HTTP verbs for actions, return meaningful status codes, and version endpoints to avoid breaking changes. Beyond REST, GraphQL offers flexible querying for complex data needs, while gRPC excels in high-performance, low-latency service-to-service communication. Regardless of the style chosen, thoughtful error handling and clear contracts between client and server are what separate a good API from a frustrating one.",
  },
  {
    title: "An Introduction to Vector Databases",
    content:
      "Vector databases store data as high-dimensional embeddings rather than traditional rows and columns, enabling similarity search across text, images, and audio. They power modern AI applications like semantic search, recommendation engines, and retrieval-augmented generation (RAG) systems used alongside large language models. Popular options include Pinecone, Weaviate, and pgvector, each offering different trade-offs between speed, scalability, and ease of integration with existing infrastructure.",
  },
  {
    title: "CI/CD Pipelines Explained",
    content:
      "Continuous Integration and Continuous Deployment (CI/CD) pipelines automate the process of building, testing, and releasing code. Every code change triggers automated tests, and once those pass, the change can be automatically deployed to staging or production environments. This reduces manual errors, shortens release cycles, and gives teams confidence to ship frequently. Tools like GitHub Actions, GitLab CI, and Jenkins are commonly used to orchestrate these pipelines across different stages of the software delivery lifecycle.",
  },
  {
    title: "The Basics of Zero Trust Security",
    content:
      "Zero Trust security operates on the principle of 'never trust, always verify' — no user or device is automatically trusted, even inside the corporate network. Instead, every request is authenticated, authorized, and encrypted based on context like identity, device health, and location. This model has grown in importance as remote work and cloud services dissolve the traditional network perimeter, pushing organizations to verify continuously rather than relying on a single login at the network edge.",
  },
];

const seed = async (): Promise<void> => {
  try {
    await sequelize.authenticate();
    console.log("Database connection OK.");

    const user = await User.findOne({ where: { email: TARGET_USER_EMAIL } });
    if (!user) {
      throw new Error(`No user found with email ${TARGET_USER_EMAIL}`);
    }
    if (!user.id) {
      throw new Error("User was found but has no id — check your User model's primary key.");
    }

    const rows = techPosts.map((post) => ({
      ...post,
      userId: user.id,
    }));

    const created = await Post.bulkCreate(rows);
    console.log(`Seeded ${created.length} technology posts for user ${user.email}.`);
  } catch (err) {
    console.error("Seeding failed:", getErrorMessage(err));
    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
};

seed();