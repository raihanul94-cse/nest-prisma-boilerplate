import { RequestUser } from '../interfaces/request-user.interface';

declare module 'express' {
  interface Request {
    user?: RequestUser;
  }
}
