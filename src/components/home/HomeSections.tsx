

import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Code2,
  Laptop,
  Lightbulb,
  Rocket,
  Trophy,
  CheckCircle2,
  ChevronDown,
  Monitor,
  Smartphone,
  Braces,
  Layers,
  Zap,
  Target,
  Terminal,
  CircleHelp,
} from "lucide-react";

// LEARNING PATHS

const courses = [
  {
    number: "01",
    title: "HTML & CSS",
    description: "Learn how to structure, style and build beautiful responsive websites.",
    icon: Code2,
    topics: ["Semantic HTML", "Flexbox & Grid", "Responsive Design"],
    color: "text-orange-400",
    background: "bg-orange-500/10",
  },
  {
    number: "02",
    title: "JavaScript",
    description: "Understand programming logic and make your websites interactive.",
    icon: Braces,
    topics: ["Variables & Functions", "DOM Manipulation", "Async JavaScript"],
    color: "text-yellow-400",
    background: "bg-yellow-500/10",
  },
  {
    number: "03",
    title: "React",
    description: "Build modern user interfaces with reusable components and hooks.",
    icon: Layers,
    topics: ["Components & Props", "State & Hooks", "Context API"],
    color: "text-cyan-400",
    background: "bg-cyan-500/10",
  },
  {
    number: "04",
    title: "TypeScript",
    description: "Write cleaner, safer and more maintainable applications.",
    icon: Terminal,
    topics: ["Types & Interfaces", "Generics", "Type Safety"],
    color: "text-blue-400",
    background: "bg-blue-500/10",
  },
];

export function LearningPaths() {
  return (
    <section id="learning" className="bg-[#0B1020] px-6 py-24">
      <div className="mx-auto max-w-7xl">

        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-violet-400">
            Learning paths
          </span>

          <h2 className="mt-4 text-3xl font-bold text-white md:text-5xl">
            Everything you need to become a frontend developer.
          </h2>

          <p className="mt-5 text-gray-400">
            Follow structured learning paths designed to take you
            from understanding the fundamentals to building real applications.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {courses.map((course) => {
            const Icon = course.icon;

            return (
              <article
                key={course.number}
                className="group rounded-2xl border border-white/10 bg-[#111629] p-7 transition duration-300 hover:-translate-y-2 hover:border-violet-500/50"
              >
                <div className="flex items-center justify-between">
                  <div className={`rounded-xl p-3 ${course.background}`}>
                    <Icon className={course.color} size={27} />
                  </div>

                  <span className="text-sm text-gray-500">
                    {course.number}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-bold text-white">
                  {course.title}
                </h3>

                <p className="mt-3 min-h-20 text-sm leading-7 text-gray-400">
                  {course.description}
                </p>

                <div className="mt-5 space-y-3">
                  {course.topics.map((topic) => (
                    <div key={topic} className="flex items-center gap-2 text-sm text-gray-300">
                      <CheckCircle2 size={15} className="text-violet-400" />
                      {topic}
                    </div>
                  ))}
                </div>

                <a
                  href="#how-it-works"
                  className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-violet-400 transition group-hover:gap-3"
                >
                  Explore path <ArrowRight size={16} />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// WHY DEVLEARN

const benefits = [
  {
    icon: BookOpen,
    title: "Simple explanations",
    description: "Understand difficult programming concepts through clear explanations and practical examples.",
  },
  {
    icon: Laptop,
    title: "Learn by building",
    description: "Apply every concept to practical projects instead of just reading documentation.",
  },
  {
    icon: Target,
    title: "Structured learning",
    description: "Follow a clear learning path that takes you from fundamentals to advanced concepts.",
  },
  {
    icon: Trophy,
    title: "Test your knowledge",
    description: "Challenge yourself with quizzes, coding exercises and practical assignments.",
  },
];

export function WhyDevLearn() {
  return (
    <section className="bg-[#080B18] px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-widest text-violet-400">
            Why DevLearn?
          </span>
          <h2 className="mt-4 text-3xl font-bold text-white md:text-5xl">
            Learning to code should be practical, not confusing.
          </h2>
          <p className="mt-5 leading-7 text-gray-400">
            We focus on helping you understand why things work,
            how they work and when to use them.
          </p>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.title}>
                <div className="mb-5 inline-flex rounded-xl bg-violet-500/10 p-4">
                  <Icon size={27} className="text-violet-400" />
                </div>
                <h3 className="text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-gray-400">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// HOW IT WORKS

const steps = [
  {
    number: "01",
    title: "Understand the concept",
    description: "Start with a clear explanation of the topic and understand the problem it solves.",
    icon: Lightbulb,
  },
  {
    number: "02",
    title: "See it in action",
    description: "Explore practical code examples and follow step-by-step demonstrations.",
    icon: Monitor,
  },
  {
    number: "03",
    title: "Build something real",
    description: "Apply what you've learned to a project that grows with each lesson.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Practice and improve",
    description: "Complete challenges and quizzes to test your understanding.",
    icon: Rocket,
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-[#0B1020] px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-violet-400">
            Our learning approach
          </span>
          <h2 className="mt-4 text-3xl font-bold text-white md:text-5xl">
            From learning concepts to building projects.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-gray-400">
            Every learning experience follows a simple process
            designed to help you understand and apply what you learn.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <article
                key={step.number}
                className="relative rounded-2xl border border-white/10 bg-[#111629] p-7"
              >
                <div className="flex items-center justify-between">
                  <Icon size={28} className="text-violet-400" />
                  <span className="text-sm font-bold text-gray-600">
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-8 text-xl font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-gray-400">
                  {step.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// PRACTICAL PROJECTS

const projects = [
  {
    category: "HTML & CSS",
    title: "Responsive Profile Card",
    description: "Build a beautiful personal profile card using semantic HTML, Flexbox, Grid and responsive CSS.",
    difficulty: "Beginner",
    number: "01",
    color: "from-violet-600/30 to-blue-600/20",
    icon: Smartphone,
  },
  {
    category: "JavaScript",
    title: "Interactive Task Manager",
    description: "Learn DOM manipulation, arrays, events and local storage by building a task management application.",
    difficulty: "Beginner",
    number: "02",
    color: "from-yellow-600/20 to-orange-600/20",
    icon: Zap,
  },
  {
    category: "React",
    title: "Product Dashboard",
    description: "Understand React components, props, state and hooks through a practical product dashboard.",
    difficulty: "Intermediate",
    number: "03",
    color: "from-cyan-600/20 to-blue-600/20",
    icon: Layers,
  },
];

export function Projects() {
  return (
    <section id="projects" className="bg-[#080B18] px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-widest text-violet-400">
              Learn through projects
            </span>
            <h2 className="mt-4 text-3xl font-bold text-white md:text-5xl">
              Build real projects as you learn.
            </h2>
            <p className="mt-5 text-gray-400">
              Every concept has a purpose. Discover how to use
              your knowledge to create practical applications.
            </p>
          </div>

          <a href="#learning" className="inline-flex items-center gap-2 text-sm font-semibold text-violet-400">
            Explore learning paths <ArrowRight size={17} />
          </a>
        </div>

        <div className="mt-14 grid gap-7 lg:grid-cols-3">
          {projects.map((project) => {
            const Icon = project.icon;

            return (
              <article
                key={project.number}
                className="overflow-hidden rounded-2xl border border-white/10 bg-[#111629]"
              >
                <div className={`flex h-52 items-center justify-center bg-gradient-to-br ${project.color}`}>
                  <div className="rounded-2xl border border-white/10 bg-[#080B18]/70 p-7 shadow-xl">
                    <Icon size={55} className="text-white" />
                  </div>
                </div>

                <div className="p-7">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-violet-400">
                      {project.category}
                    </span>
                    <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-gray-400">
                      {project.difficulty}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-white">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-400">
                    {project.description}
                  </p>

                  <div className="mt-6 border-t border-white/10 pt-5">
                    <span className="text-xs text-gray-500">
                      PROJECT {project.number}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// FEATURES

const features = [
  {
    icon: Terminal,
    title: "Interactive code playground",
    description: "Write code, experiment with examples and see your output as you learn.",
  },
  {
    icon: CircleHelp,
    title: "Knowledge checks",
    description: "Answer questions and test your understanding after every lesson.",
  },
  {
    icon: Trophy,
    title: "Coding challenges",
    description: "Solve practical problems and strengthen your programming skills.",
  },
  {
    icon: Target,
    title: "Learning progress",
    description: "Track completed lessons, challenges and your learning achievements.",
  },
];

export function Features() {
  return (
    <section id="features" className="bg-[#0B1020] px-6 py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        <div>
          <span className="text-sm font-semibold uppercase tracking-widest text-violet-400">
            More than tutorials
          </span>

          <h2 className="mt-4 text-3xl font-bold text-white md:text-5xl">
            Everything you need to learn with confidence.
          </h2>

          <p className="mt-5 leading-8 text-gray-400">
            DevLearn combines structured lessons with practical
            tools that make learning frontend development engaging.
          </p>

          <div className="mt-9 grid gap-7 sm:grid-cols-2">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div key={feature.title}>
                  <Icon size={25} className="text-violet-400" />
                  <h3 className="mt-4 font-bold text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-gray-400">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#111629] p-6 md:p-9">
          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <div>
              <p className="text-sm font-semibold text-white">
                Learning workspace
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Your practice environment
              </p>
            </div>
            <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs text-green-400">
              Ready to learn
            </span>
          </div>

          <div className="mt-6 rounded-xl bg-[#080B18] p-5 font-mono text-sm leading-8">
            <p className="text-gray-500">// Your first JavaScript example</p>
            <p>
              <span className="text-purple-400">const</span>{" "}
              <span className="text-blue-300">message</span>{" "}
              <span className="text-white">=</span>{" "}
              <span className="text-green-400">"Hello, DevLearn!"</span>;
            </p>
            <p>
              <span className="text-yellow-300">console</span>.
              <span className="text-blue-300">log</span>(message);
            </p>
            <div className="mt-5 rounded-lg border border-white/10 bg-white/5 p-4">
              <p className="text-xs text-gray-500">OUTPUT</p>
              <p className="mt-2 text-green-400">
                Hello, DevLearn!
              </p>
            </div>
          </div>

          <p className="mt-5 text-sm text-gray-400">
            Understand the code. Experiment with it. Build something of your own.
          </p>
        </div>
      </div>
    </section>
  );
}

// LEARNING ROADMAP

const roadmap = [
  { title: "HTML & CSS Fundamentals", description: "Structure and style responsive websites." },
  { title: "JavaScript Programming", description: "Understand logic, functions and interactivity." },
  { title: "Modern React Development", description: "Build reusable and dynamic interfaces." },
  { title: "TypeScript Essentials", description: "Add types and improve application reliability." },
];

export function Roadmap() {
  return (
    <section className="bg-[#080B18] px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-violet-400">
            Your roadmap
          </span>
          <h2 className="mt-4 text-3xl font-bold text-white md:text-5xl">
            A clear path to frontend development.
          </h2>
          <p className="mt-5 text-gray-400">
            Build your knowledge step by step, from the fundamentals to modern frontend tools.
          </p>
        </div>

        <div className="mt-14 space-y-5">
          {roadmap.map((item, index) => (
            <div key={item.title} className="flex gap-5 rounded-2xl border border-white/10 bg-[#111629] p-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 font-bold text-violet-400">
                0{index + 1}
              </div>
              <div>
                <h3 className="font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-gray-400">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// FAQ

const questions = [
  {
    question: "What is DevLearn?",
    answer: "DevLearn is a practical frontend learning platform designed to teach HTML, CSS, JavaScript, React and TypeScript through explanations, exercises and projects.",
  },
  {
    question: "Do I need programming experience?",
    answer: "No. The learning paths start with fundamental concepts and gradually introduce more advanced topics.",
  },
  {
    question: "Will I build real projects?",
    answer: "Yes. Each learning module includes practical projects that help you apply the concepts you have learned.",
  },
  {
    question: "Can I learn at my own pace?",
    answer: "Yes. You can work through the lessons and practice activities at a pace that suits you.",
  },
  {
    question: "Will I be able to practise writing code?",
    answer: "Yes. DevLearn is designed to include an interactive coding playground, exercises and practical challenges.",
  },
];

export function FAQ() {
  const [active, setActive] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-[#0B1020] px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-violet-400">
            Frequently asked questions
          </span>
          <h2 className="mt-4 text-3xl font-bold text-white md:text-5xl">
            Got questions?
          </h2>
        </div>

        <div className="mt-12 space-y-4">
          {questions.map((item, index) => (
            <div key={item.question} className="overflow-hidden rounded-xl border border-white/10 bg-[#111629]">
              <button
                type="button"
                onClick={() => setActive(active === index ? null : index)}
                aria-expanded={active === index}
                className="flex w-full items-center justify-between gap-5 p-5 text-left text-white"
              >
                <span className="font-semibold">{item.question}</span>
                <ChevronDown
                  size={19}
                  className={`shrink-0 text-violet-400 transition-transform ${active === index ? "rotate-180" : ""}`}
                />
              </button>

              {active === index && (
                <div className="border-t border-white/10 px-5 py-5 text-sm leading-7 text-gray-400">
                  {item.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// FINAL CTA

export function CTA() {
  return (
    <section className="bg-[#080B18] px-6 py-24">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-violet-500/20 bg-gradient-to-br from-violet-950 via-[#17133B] to-blue-950 px-7 py-16 text-center md:px-16 md:py-24">
        <div className="absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-violet-500/20 blur-[100px]" />

        <div className="relative">
          <span className="text-sm font-semibold uppercase tracking-widest text-violet-300">
            Start your journey
          </span>

          <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-bold leading-tight text-white md:text-6xl">
            Stop watching tutorials. Start building.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-300">
            Learn the concepts, practise your skills and build projects
            that demonstrate what you can do.
          </p>

          <a
            href="#learning"
            className="mt-9 inline-flex items-center gap-3 rounded-xl bg-violet-600 px-8 py-4 font-semibold text-white transition hover:bg-violet-500"
          >
            Explore Learning Paths
            <ArrowRight size={19} />
          </a>
        </div>
      </div>
    </section>
  );
}
