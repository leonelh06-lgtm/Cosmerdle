export function getRandomNum(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min)) + min;
}

export function requireValue<T>(
  value: T | undefined | null,
  message: string,
): T {
  if (value == null) {
    throw new Error(message);
  }

  return value;
}
