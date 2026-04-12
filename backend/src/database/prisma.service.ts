import { INestApplication, Injectable, OnModuleInit } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  private shutdownHooksEnabled = false;

  async onModuleInit(): Promise<void> {
    await this.$connect();
  }

  async enableShutdownHooks(app: INestApplication): Promise<void> {
    if (this.shutdownHooksEnabled) {
      return;
    }

    this.shutdownHooksEnabled = true;

    const shutdown = async (): Promise<void> => {
      await this.$disconnect();
      await app.close();
    };

    process.once("beforeExit", () => void shutdown());
    process.once("SIGINT", () => void shutdown());
    process.once("SIGTERM", () => void shutdown());
  }
}
