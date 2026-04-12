declare module "rxjs" {
  export class Observable<T> {
    pipe(...operators: Array<(value: unknown) => unknown>): Observable<T>;
  }

  export function tap<T>(fn: (value: T) => void): (value: T) => T;
}
