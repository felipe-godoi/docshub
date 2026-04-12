import { Module } from "@nestjs/common";
import { PrismaModule } from "./database/prisma.module";
import { AuthModule } from "./modules/auth/auth.module";
import { ProjectsModule } from "./modules/projects/projects.module";
import { DocumentsModule } from "./modules/documents/documents.module";
import { ChangeRequestsModule } from "./modules/change-requests/change-requests.module";
import { ReviewsModule } from "./modules/reviews/reviews.module";
import { AiContextModule } from "./modules/ai-context/ai-context.module";

@Module({
  imports: [PrismaModule, AuthModule, ProjectsModule, DocumentsModule, ChangeRequestsModule, ReviewsModule, AiContextModule]
})
export class AppModule {}

