export function getTestDatabaseUrl(): string {
  return process.env.DATABASE_URL ?? "postgres://docs_user:docs_pass@localhost:5432/docs_repository";
}

