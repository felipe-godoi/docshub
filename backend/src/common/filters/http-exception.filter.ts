import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from "@nestjs/common";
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

    response.status(HttpStatus.INTERNAL_SERVER_ERROR).send({ message: "Internal server error" });
  }
}

