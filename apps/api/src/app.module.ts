import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { MongooseModule } from "@nestjs/mongoose";

import { ChatModule } from "./chat/chat.module";
import { ContactModule } from "./contact/contact.module";
import { PortfolioContentModule } from "./content/portfolio-content.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true
    }),
    MongooseModule.forRoot(process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27017/portfolio"),
    PortfolioContentModule,
    ContactModule,
    ChatModule
  ]
})
export class AppModule {}
