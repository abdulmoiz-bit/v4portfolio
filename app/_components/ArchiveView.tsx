"use client";

import { motion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

type ArchiveViewProps = {
  onBack: () => void;
};

const technologies = [
  "Node.js",
  "Express",
  "MongoDB",
  "Mongoose",
  "JWT",
  "Docker",
  "REST APIs",
  "Microservices",
];

const projectResources = [
  "GitHub Repository",
  "Live API",
  "API Documentation",
];

const services = [
  ["API Gateway", "Public entry point and request routing"],
  ["Auth Service", "Registration, login, and JWT authentication"],
  ["User Service", "User-related operations"],
  ["Tweet Service", "Tweet creation and retrieval"],
  ["Like Service", "Like-related operations"],
];

const focusAreas = [
  "Service boundaries",
  "Independent deployment",
  "API Gateway routing",
  "Authentication across services",
  "Service-to-service communication",
  "Database isolation",
  "Containerization",
  "Environment-based configuration",
  "Distributed-system failure points",
];

const challenges = [
  {
    title: "Service-to-service communication",
    description:
      "Moving from a monolithic application to multiple services introduced the problem of communicating between independently running applications.",
    points: [
      "Service URLs",
      "Internal vs public service addresses",
      "Environment variables",
      "Authentication between services",
      "Network boundaries",
      "Failure when another service is unavailable",
    ],
  },
  {
    title: "Authentication across service boundaries",
    description:
      "JWT authentication becomes more interesting when the request crosses multiple services. The system has to preserve the user's identity without turning every service into a copy of the authentication service.",
  },
  {
    title: "Database boundaries",
    description:
      "Separating services also raises the question of which service owns which data. Instead of allowing every service to directly access every table or collection, the architecture encourages services to own their domain data and expose APIs for other services.",
  },
  {
    title: "Deployment",
    description:
      "Running several independent services locally and deploying them independently introduced practical problems that don't appear in a simple monolithic backend.",
    points: [
      "Environment configuration",
      "Service URLs",
      "Docker networking",
      "Port management",
      "Deployment configuration",
      "Inter-service connectivity",
    ],
  },
];

const learnings = [
  {
    title: "Backend Engineering",
    points: [
      "REST API design",
      "Authentication",
      "Authorization",
      "Service boundaries",
      "Middleware",
      "Database integration",
    ],
  },
  {
    title: "Distributed Systems",
    points: [
      "Service-to-service communication",
      "Network boundaries",
      "Failure handling",
      "Event-driven architecture",
      "Eventual consistency",
    ],
  },
  {
    title: "Infrastructure",
    points: [
      "Docker",
      "Independent deployments",
      "Environment configuration",
      "Service networking",
    ],
  },
  {
    title: "Data Architecture",
    points: [
      "Relational databases",
      "Document databases",
      "Caching",
      "Graph databases",
      "Distributed databases",
    ],
  },
];

const technologyCategories = [
  ["Backend", ["Node.js", "Express.js", "REST APIs", "JWT"]],
  [
    "Databases & Data Systems",
    [
      "MongoDB",
      "Mongoose",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "Cassandra",
      "Neo4j",
    ],
  ],
  [
    "Distributed Systems",
    [
      "Microservices",
      "API Gateway",
      "Kafka",
      "Service-to-Service Communication",
    ],
  ],
  ["Infrastructure", ["Docker", "Render", "Environment Variables"]],
] as const;

const CodeFlow = ({ children }: { children: string }) => (
  <pre className="overflow-x-auto rounded-lg border border-slate-700/70 bg-slate-950/60 p-5 font-mono text-sm leading-6 text-teal-100">
    <code>{children}</code>
  </pre>
);

const ArchiveSection = ({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: ReactNode;
}) => (
  <section className="border-t border-slate-700/60 py-10 sm:py-12">
    <div className="grid gap-4 sm:grid-cols-[7rem_1fr] sm:gap-8">
      <p className="font-mono text-sm text-teal-300">{number}</p>
      <div>
        <h2 className="mb-5 text-2xl font-semibold tracking-tight text-slate-100 sm:text-3xl">
          {title}
        </h2>
        <div className="space-y-5 leading-7 text-slate-400">{children}</div>
      </div>
    </div>
  </section>
);

export default function ArchiveView({ onBack }: ArchiveViewProps) {
  return (
    <div className="min-h-screen bg-slate-900">
      <motion.main
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        className="mx-auto max-w-screen-xl px-6 py-10 font-sans md:px-12 md:py-16 lg:px-24"
      >
        <button
          onClick={onBack}
          className="group mb-12 inline-flex items-center font-semibold leading-tight text-teal-300 transition-colors hover:text-teal-200"
        >
          <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-2" />
          Back to Portfolio
        </button>

        <header className="mb-14 max-w-4xl">
          <p className="mb-4 font-mono text-sm uppercase tracking-widest text-teal-300">
            Project Case Study
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-slate-100 sm:text-6xl">
            Twitter-like Microservices Backend
          </h1>
          <p className="mt-5 max-w-3xl text-xl leading-8 text-slate-300">
            A distributed backend architecture for a social-media platform.
          </p>
          <p className="mt-5 max-w-3xl leading-7 text-slate-400">
            I designed and built a Twitter-like backend as a collection of
            independently deployable microservices rather than a single
            monolithic application. The system currently separates
            authentication, user management, tweets, and likes into individual
            services, with an API Gateway acting as the public entry point.
          </p>
          <ul className="mt-7 flex flex-wrap gap-2">
            {technologies.map((technology) => (
              <li
                key={technology}
                className="rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300"
              >
                {technology}
              </li>
            ))}
          </ul>
        </header>

        <ArchiveSection number="01" title="What I Built">
          <p>
            The goal was to understand how a large social-media backend can be
            decomposed into independent services and how those services
            communicate while keeping their responsibilities isolated.
          </p>
          <p>
            Each service has its own application boundary and can be developed,
            deployed, and scaled independently.
          </p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {services.map(([name, description]) => (
              <li
                key={name}
                className="rounded-lg border border-slate-700/70 bg-slate-800/40 p-4"
              >
                <h3 className="font-medium text-slate-200">{name}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-400">
                  {description}
                </p>
              </li>
            ))}
          </ul>
        </ArchiveSection>

        <ArchiveSection number="02" title="System Architecture">
          <CodeFlow>
            {`                         Client
                           │
                           ▼
                    ┌──────────────┐
                    │ API Gateway  │
                    │    :5000     │
                    └──────┬───────┘
                           │
          ┌────────────────┼────────────────┐
          │                │                │
          ▼                ▼                ▼
   ┌────────────┐   ┌────────────┐   ┌────────────┐
   │    Auth    │   │    User    │   │   Tweet    │
   │  Service   │   │  Service   │   │  Service   │
   └────────────┘   └────────────┘   └──────┬─────┘
                                             │
                                             ▼
                                      ┌────────────┐
                                      │    Like    │
                                      │  Service   │
                                      └────────────┘`}
          </CodeFlow>
          <p>
            The Gateway provides a single public interface while the internal
            services remain separated by responsibility.
          </p>
        </ArchiveSection>

        <ArchiveSection number="03" title="Why Microservices?">
          <p>
            A single application could implement the same basic features, but I
            wanted to explore the architectural problems that appear when
            functionality is distributed across multiple services.
          </p>
          <ul className="grid gap-2 sm:grid-cols-2">
            {focusAreas.map((area) => (
              <li key={area} className="flex gap-3">
                <span className="text-teal-300">—</span>
                <span>{area}</span>
              </li>
            ))}
          </ul>
          <p>
            This allowed me to work with backend architecture beyond a
            conventional CRUD application.
          </p>
        </ArchiveSection>

        <ArchiveSection number="04" title="Service Responsibilities">
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-slate-200">API Gateway</h3>
              <p className="mt-2">
                The Gateway acts as the public entry point for the backend. Its
                responsibilities include receiving client requests, routing
                them to the appropriate service, handling gateway-level
                middleware, forwarding authentication information, and
                providing a consistent external API structure.
              </p>
              <CodeFlow>
                {`POST /api/auth/login
        ↓
    API Gateway
        ↓
    Auth Service`}
              </CodeFlow>
            </div>
            <div>
              <h3 className="font-semibold text-slate-200">Auth Service</h3>
              <p className="mt-2">
                Responsible for authentication-related operations. The flow
                validates credentials, creates an account, handles login, and
                generates a JWT that can be used to access protected resources.
              </p>
              <CodeFlow>
                {`Register
   ↓
Validate credentials
   ↓
Create account
   ↓
Login
   ↓
Generate JWT`}
              </CodeFlow>
            </div>
            <div>
              <h3 className="font-semibold text-slate-200">User Service</h3>
              <p className="mt-2">
                Handles user-related operations separately from authentication,
                allowing authentication concerns and user-domain functionality
                to evolve independently.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-200">Tweet Service</h3>
              <p className="mt-2">
                Responsible for tweet-related functionality without requiring
                the Gateway to directly manage tweet-domain logic.
              </p>
              <CodeFlow>
                {`Client
  ↓
API Gateway
  ↓
Tweet Service
  ↓
Tweet Database`}
              </CodeFlow>
            </div>
            <div>
              <h3 className="font-semibold text-slate-200">Like Service</h3>
              <p className="mt-2">
                Like functionality is separated into its own service so the
                interaction and engagement portion of the platform can evolve
                independently from tweet creation and retrieval.
              </p>
            </div>
          </div>
        </ArchiveSection>

        <ArchiveSection number="05" title="Authentication Flow">
          <p>
            A protected request follows a distributed flow rather than being
            handled entirely inside one application.
          </p>
          <CodeFlow>
            {`Client
  │
  │  Authorization: ******
  ▼
API Gateway
  │
  │  Validate / forward authentication context
  ▼
Target Service
  │
  ▼
Protected Resource`}
          </CodeFlow>
          <p>
            This was one of the areas where I had to think about an important
            microservices question:
          </p>
          <blockquote className="border-l-2 border-teal-300 pl-5 text-slate-200">
            Where should authentication happen, and how should the
            authenticated user&apos;s identity reach another service?
          </blockquote>
          <p>
            Working through this exposed the difference between authentication
            logic and domain-specific authorization.
          </p>
        </ArchiveSection>

        <ArchiveSection number="06" title="Database Architecture">
          <p>
            The project also gave me the opportunity to experiment with
            database choices according to service requirements rather than
            treating the entire backend as one database-backed application.
            The architecture explored MongoDB / Mongoose, PostgreSQL / Prisma,
            Redis, Cassandra, and Neo4j.
          </p>
          <p className="font-medium text-slate-200">
            Which data model and access pattern does each part of the system
            require?
          </p>
          <CodeFlow>
            {`Relational data       → PostgreSQL
Document-oriented     → MongoDB
Caching / fast access → Redis
High-write workloads  → Cassandra
Graph relationships   → Neo4j`}
          </CodeFlow>
          <p>
            Some of these technologies represent architectural extensions and
            experiments rather than claiming that every component is part of
            the currently deployed production path.
          </p>
        </ArchiveSection>

        <ArchiveSection number="07" title="Event-Driven Architecture">
          <p>
            The project was also designed to explore how the backend could
            evolve beyond synchronous HTTP communication.
          </p>
          <CodeFlow>
            {`Tweet Service
     │
     │ TweetCreated
     ▼
   Kafka
     │
     ├───────────────┐
     ▼               ▼
 Feed Service   Notification Service
     │               │
     ▼               ▼
   Redis           Email / Push`}
          </CodeFlow>
          <p>
            This architecture separates the creation of a tweet from
            downstream operations such as feed generation and notifications.
            It also introduces distributed-system problems such as event
            delivery, idempotency, failure recovery, consumer processing,
            event ordering, and eventual consistency.
          </p>
        </ArchiveSection>

        <ArchiveSection number="08" title="Containerized Deployment">
          <p>Each backend component can be packaged independently using Docker.</p>
          <CodeFlow>
            {`                    Deployment
                        │
          ┌─────────────┼─────────────┐
          ▼             ▼             ▼
      Gateway         Auth          User
       Docker         Docker        Docker
          │             │             │
          └─────────────┼─────────────┘
                        │
                    Tweet / Like
                       Docker`}
          </CodeFlow>
          <p>
            The services were deployed independently rather than treating the
            entire backend as one executable application. This helped me
            understand the difference between having multiple folders in one
            backend and actually having independently deployable services.
          </p>
        </ArchiveSection>

        <ArchiveSection number="09" title="Example Request: Creating a Tweet">
          <CodeFlow>
            {`Client
  │
  │ POST /tweets
  ▼
API Gateway
  │
  │ route request
  ▼
Tweet Service
  │
  │ validate request
  ▼
Tweet Database
  │
  ▼
Response
  │
  ▼
API Gateway
  │
  ▼
Client`}
          </CodeFlow>
          <p>
            The Gateway does not contain the tweet-domain implementation. It
            is responsible for routing the request to the service that owns
            that functionality.
          </p>
        </ArchiveSection>

        <ArchiveSection number="10" title="Engineering Challenges">
          <div className="grid gap-6 md:grid-cols-2">
            {challenges.map(({ title, description, points }) => (
              <article
                key={title}
                className="rounded-lg border border-slate-700/70 bg-slate-800/40 p-5"
              >
                <h3 className="font-semibold text-slate-200">{title}</h3>
                <p className="mt-2 text-sm leading-6">{description}</p>
                {points && (
                  <ul className="mt-4 space-y-1 text-sm">
                    {points.map((point) => (
                      <li key={point} className="flex gap-2">
                        <span className="text-teal-300">—</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </ArchiveSection>

        <ArchiveSection number="11" title="What I Learned">
          <p>
            This project changed my understanding of backend development from
            building individual APIs to thinking about systems.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {learnings.map(({ title, points }) => (
              <article
                key={title}
                className="rounded-lg border border-slate-700/70 bg-slate-800/40 p-5"
              >
                <h3 className="font-semibold text-slate-200">{title}</h3>
                <ul className="mt-3 space-y-1 text-sm">
                  {points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span className="text-teal-300">—</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </ArchiveSection>

        <ArchiveSection number="12" title="Architecture Evolution">
          <p>
            The project is intentionally evolving rather than being treated as
            a finished “Twitter clone.”
          </p>
          <h3 className="font-semibold text-slate-200">Current architecture</h3>
          <CodeFlow>
            {`Client
  ↓
API Gateway
  ↓
Auth / User / Tweet / Like Services
  ↓
Service Databases`}
          </CodeFlow>
          <h3 className="font-semibold text-slate-200">Extended architecture</h3>
          <CodeFlow>
            {`                    API Gateway
                         │
       ┌─────────────────┼─────────────────┐
       ▼                 ▼                 ▼
     Auth              User              Tweet
                                           │
                                           ▼
                                         Kafka
                                           │
                         ┌─────────────────┼───────────────┐
                         ▼                 ▼               ▼
                       Feed         Notifications       Analytics
                         │
                         ▼
                       Redis`}
          </CodeFlow>
          <p>
            The extended architecture explores how additional requirements
            such as feeds, notifications, caching, and high-volume data
            processing could be incorporated without turning the system into
            one tightly coupled application.
          </p>
        </ArchiveSection>

        <ArchiveSection number="13" title="Technologies">
          <div className="grid gap-5 sm:grid-cols-2">
            {technologyCategories.map(([category, items]) => (
              <article
                key={category}
                className="rounded-lg border border-slate-700/70 bg-slate-800/40 p-5"
              >
                <h3 className="font-semibold text-slate-200">{category}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full bg-slate-700/60 px-3 py-1 text-xs text-slate-300"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </ArchiveSection>

        <ArchiveSection number="14" title="Repository">
          <p>
            The complete implementation, service structure, configuration, and
            deployment setup are available on GitHub.
          </p>
          <ul className="flex flex-wrap gap-2">
            {projectResources.map((resource) => (
              <li
                key={resource}
                className="rounded-full bg-slate-800 px-3 py-1 text-sm text-slate-300"
              >
                {resource}
              </li>
            ))}
          </ul>
        </ArchiveSection>

        <ArchiveSection number="15" title="Project Status">
          <p>
            <span className="font-semibold text-teal-300">
              Status: Actively evolving.
            </span>{" "}
            The currently deployed system contains the core microservices
            architecture. Additional infrastructure such as event-driven
            feeds, caching, notifications, and distributed data stores
            represents the project&apos;s ongoing architectural expansion and
            experimentation.
          </p>
        </ArchiveSection>
      </motion.main>
    </div>
  );
}
