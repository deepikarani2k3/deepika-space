import { Module } from "@nestjs/common";

import { PortfolioContentModule } from "../content/portfolio-content.module";
import { ChatController } from "./chat.controller";
import { ChatService } from "./chat.service";

@Module({
  imports: [PortfolioContentModule],
  controllers: [ChatController],
  providers: [ChatService]
})
export class ChatModule {}
