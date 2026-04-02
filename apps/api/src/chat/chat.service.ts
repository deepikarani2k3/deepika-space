import { Injectable, InternalServerErrorException } from "@nestjs/common";
import OpenAI from "openai";

import { PortfolioContentService } from "../content/portfolio-content.service";

@Injectable()
export class ChatService {
  constructor(private readonly portfolioContentService: PortfolioContentService) {}

  async answerQuestion(question: string) {
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return {
        answer: this.portfolioContentService.getFallbackAnswer(question),
        source: "fallback"
      };
    }

    try {
      const client = new OpenAI({ apiKey });
      const response = await client.responses.create({
        model: process.env.OPENAI_MODEL ?? "gpt-5-mini",
        input: [
          {
            role: "system",
            content: [
              {
                type: "input_text",
                text: this.portfolioContentService.getSystemPrompt()
              }
            ]
          },
          {
            role: "user",
            content: [
              {
                type: "input_text",
                text: `Portfolio context:\n${this.portfolioContentService.getContext()}\n\nQuestion:\n${question}`
              }
            ]
          }
        ]
      });

      return {
        answer:
          response.output_text?.trim() || this.portfolioContentService.getFallbackAnswer(question),
        source: "openai"
      };
    } catch (error) {
      throw new InternalServerErrorException(
        error instanceof Error ? error.message : "Unable to generate an AI response."
      );
    }
  }
}
