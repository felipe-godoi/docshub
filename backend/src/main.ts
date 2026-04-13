import { NestFactory } from "@nestjs/core";
import { FastifyAdapter, NestFastifyApplication } from "@nestjs/platform-fastify";
import { AppModule } from "./app.module";
import { getEnv } from "./config/env";
import { HttpExceptionFilter } from "./common/filters/http-exception.filter";
import { LoggingInterceptor } from "./common/interceptors/logging.interceptor";
import { PrismaService } from "./database/prisma.service";

async function bootstrap(): Promise<void> {
  const env = getEnv();
  const app = await NestFactory.create<NestFastifyApplication>(AppModule, new FastifyAdapter());
  app.enableCors({
    origin: env.FRONTEND_ORIGIN.split(",").map((origin) => origin.trim()),
    credentials: true
  });
  app.useGlobalFilters(new HttpExceptionFilter());
  app.useGlobalInterceptors(new LoggingInterceptor());
  const prisma = app.get(PrismaService);
  await prisma.enableShutdownHooks(app);
  await app.listen(env.PORT, "0.0.0.0");
}

void bootstrap();
