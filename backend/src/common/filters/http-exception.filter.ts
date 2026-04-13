import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from "@nestjs/common";
import { Prisma } from "@prisma/client";
import { FastifyReply } from "fastify";
import { ApiError } from "../http/api-error";

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const response = host.switchToHttp().getResponse<FastifyReply>();

    if (exception instanceof HttpException) {
      response.status(exception.getStatus()).send({ message: exception.message });
      return;
    }

    if (exception instanceof ApiError) {
      response.status(exception.statusCode).send({ message: exception.message, details: exception.details });
      return;
    }

    if (exception instanceof Prisma.PrismaClientKnownRequestError) {
      if (exception.code === "P2002") {
        response.status(HttpStatus.CONFLICT).send({ message: "Resource already exists" });
        return;
      }

      if (exception.code === "P2003") {
        response.status(HttpStatus.BAD_REQUEST).send({ message: "Referenced resource is missing or invalid" });
        return;
      }
    }

    response.status(HttpStatus.INTERNAL_SERVER_ERROR).send({ message: "Internal server error" });
  }
}
