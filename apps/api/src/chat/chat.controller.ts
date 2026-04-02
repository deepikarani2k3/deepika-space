import { Body, Controller, Post } from "@nestjs/common";

import { ChatDto } from "./chat.dto";
import { ChatService } from "./chat.service";

@Controller("chat")
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post()
  chat(@Body() body: ChatDto) {
    return this.chatService.answerQuestion(body.question);
  }
}
