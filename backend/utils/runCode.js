import vm from "vm";

/**
 * Runs user-submitted code against a single input using Node.js vm.
 *
 * The user writes return-style code — their code is wrapped in a single
 * clean function body so let/const/loops all work correctly.
 *
 * NOTE: vm is not a true security sandbox. For production multi-language
 * support, self-host Piston with Docker.
 */
export function runUserCode(userCode, input) {
  try {
    const sandbox = { input, output: null };

    const code = `
      try {
        output = (function(input) {
          ${userCode}
        })(input);
      } catch (e) {
        output = "ERROR";
      }
    `;

    vm.createContext(sandbox);
    vm.runInContext(code, sandbox, { timeout: 1000 });

    return sandbox.output;
  } catch {
    return "ERROR";
  }
}
