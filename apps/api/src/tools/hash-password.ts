import { createInterface } from "node:readline/promises";
import { hashPassword } from "../auth/password.js";

async function main(): Promise<void> {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  const password = await rl.question("Senha do owner (minimo 12 caracteres): ");
  rl.close();
  if (password.length < 12) {
    process.stderr.write("Senha muito curta.\n");
    process.exitCode = 1;
    return;
  }
  process.stdout.write("\nCopie a linha abaixo para o seu .env local:\n");
  process.stdout.write("PIA_LOCAL_OWNER_PASSWORD_HASH=" + (await hashPassword(password)) + "\n");
}

void main();
