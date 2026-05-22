import { runUserCode } from "./runCode.js";

/**
 * Runs user code against all test cases.
 * Returns "Accepted", "Wrong Answer", or "Runtime Error".
 */
export function checkSolution(code, testCases) {
  for (const t of testCases) {
    const result = runUserCode(code, t.input);

    if (result === "ERROR") {
      return "Runtime Error";
    }

    if (String(result) !== String(t.expectedOutput)) {
      return "Wrong Answer";
    }
  }

  return "Accepted";
}
