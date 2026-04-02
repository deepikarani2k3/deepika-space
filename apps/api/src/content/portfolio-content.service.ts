import { Injectable } from "@nestjs/common";
import {
  chatbotContext,
  codingProfiles,
  experienceTimeline,
  projects,
  siteConfig,
  skillGroups
} from "@portfolio/content";

@Injectable()
export class PortfolioContentService {
  getSystemPrompt() {
    return [
      "You are a portfolio concierge for a developer website.",
      "Answer only from the provided portfolio context.",
      "If the answer is not supported by the context, say that clearly and suggest contacting the developer.",
      "Keep answers concise, polished, and recruiter-friendly."
    ].join(" ");
  }

  getContext() {
    return chatbotContext;
  }

  getFallbackAnswer(question: string) {
    const lowerQuestion = question.toLowerCase();

    if (lowerQuestion.includes("project") || lowerQuestion.includes("build") || lowerQuestion.includes("portfolio")) {
      return `Highlighted projects include ${projects
        .slice(0, 3)
        .map((project) => project.title)
        .join(", ")}. ${projects[0]?.spotlight}`;
    }

    if (lowerQuestion.includes("skill") || lowerQuestion.includes("stack") || lowerQuestion.includes("technology")) {
      return `The strongest areas are ${skillGroups
        .map((group) => group.title)
        .join(", ")}. Key technologies include Node.js, NestJS, Express, React.js, MongoDB, JavaScript, and Java.`;
    }

    if (
      lowerQuestion.includes("experience") ||
      lowerQuestion.includes("intern") ||
      lowerQuestion.includes("worked") ||
      lowerQuestion.includes("company")
    ) {
      return `${siteConfig.name} has internship experience at ${experienceTimeline
        .slice(0, 2)
        .map((item) => item.subtitle)
        .join(" and ")}. The work focused on scalable backend services, REST APIs, real-time systems, and MongoDB-driven application development.`;
    }

    if (lowerQuestion.includes("leetcode") || lowerQuestion.includes("github") || lowerQuestion.includes("coding profile")) {
      return `Coding profiles include ${codingProfiles
        .map((profile) => `${profile.platform} (${profile.handle})`)
        .join(" and ")}. These profiles highlight project work, problem-solving practice, and consistent hands-on coding.`;
    }

    if (lowerQuestion.includes("education") || lowerQuestion.includes("college") || lowerQuestion.includes("btech")) {
      return `${siteConfig.name} completed B.Tech from the University of Agricultural Sciences, Bangalore, while building strong software development skills through projects, internships, and hackathons.`;
    }

    if (lowerQuestion.includes("contact") || lowerQuestion.includes("hire")) {
      return `The best way to reach ${siteConfig.name} is ${siteConfig.email}, or through the contact form on the site.`;
    }

    return `${siteConfig.name} is a ${siteConfig.role} based in ${siteConfig.location}, with internship experience in full-stack and backend engineering. The portfolio highlights real-time systems, scalable APIs, MongoDB-based applications, and projects like QuickChat and Food Delivery App.`;
  }
}
