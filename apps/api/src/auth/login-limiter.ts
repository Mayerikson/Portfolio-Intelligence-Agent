export interface LoginLimiterOptions {
  maxFailures: number;
  windowMs: number;
  now: () => Date;
}

export function createLoginLimiter(options: LoginLimiterOptions) {
  const failures = new Map<string, number[]>();

  const recent = (key: string): number[] => {
    const cutoff = options.now().getTime() - options.windowMs;
    const list = (failures.get(key) ?? []).filter((timestamp) => timestamp > cutoff);
    if (list.length > 0) failures.set(key, list);
    else failures.delete(key);
    return list;
  };

  return {
    isBlocked(key: string): boolean {
      return recent(key).length >= options.maxFailures;
    },
    recordFailure(key: string): void {
      const list = recent(key);
      list.push(options.now().getTime());
      failures.set(key, list);
    },
    reset(key: string): void {
      failures.delete(key);
    }
  };
}
