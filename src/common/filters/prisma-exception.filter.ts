import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpStatus,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';

@Catch(Prisma.PrismaClientKnownRequestError)
export class PrismaExceptionFilter implements ExceptionFilter {
  catch(exception: Prisma.PrismaClientKnownRequestError, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();

    let status = HttpStatus.BAD_REQUEST;
    let message = exception.message;

    switch (exception.code) {
      case 'P2002':
        status = HttpStatus.CONFLICT;
        const fields = (exception.meta as any)?.target;
        message = `Duplicate value for field(s): ${fields}`;
        break;

      case 'P2003':
        status = HttpStatus.BAD_REQUEST;
        const field = (exception.meta as any)?.constraint;
        message = `Foreign key violation: ${field}`;
        break;

      case 'P2025':
        status = HttpStatus.NOT_FOUND;
        message = 'Record not found';
        break;

      case 'P2016':
        status = HttpStatus.BAD_REQUEST;
        message = 'Required relation is missing';
        break;

      case 'P2000':
        status = HttpStatus.BAD_REQUEST;
        message = 'Value too long for column';
        break;

      default:
        status = HttpStatus.INTERNAL_SERVER_ERROR;
        message = 'Internal server error';
        break;
    }

    response.status(status).json({
      statusCode: status,
      message,
      error: exception.code,
      path: request.url,
      timestamp: new Date().toISOString(),
    });
  }
}
