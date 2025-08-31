// setup-jest.ts

class JestRuntimeError extends Error {
  constructor(m: string) {
    super(m);
    Object.setPrototypeOf(this, JestRuntimeError.prototype);
  }
}
const error = global.console.error;
global.console.error = (...args: any[]): never => {
  error(...args);
  throw new JestRuntimeError(String(args[0] ?? 'console.error'));
};
