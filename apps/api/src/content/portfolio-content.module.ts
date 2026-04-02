import { Module } from "@nestjs/common";

import { PortfolioContentService } from "./portfolio-content.service";

@Module({
  providers: [PortfolioContentService],
  exports: [PortfolioContentService]
})
export class PortfolioContentModule {}
