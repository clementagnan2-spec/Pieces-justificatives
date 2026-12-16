// Envoie la consigne à Claude Code, connecté avec le compte de l'utilisateur.
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

function findClaude() {
  const local = path.join(os.homedir(), '.local', 'bin', process.platform === 'win32' ? 'claude.exe' : 'claude');
  return process.env.CLAUDE_PATH || (fs.existsSync(local) ? local : 'claude');
}

async function ask(prompt, images = []) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'compta-'));
  try {
    const names = images.map((data, i) => {
      const name = `piece-${i + 1}.jpg`;
      fs.writeFileSync(path.join(dir, name), Buffer.from(data));
      return name;
    });
    const full = names.length ? `${prompt}\nLis ces images du dossier courant avec l'outil Read : ${names.join(', ')}` : prompt;
    const env = { ...process.env };
    delete env.ANTHROPIC_API_KEY; // utiliser l'abonnement, pas une clé
    const out = await new Promise((resolve, reject) => {
      const p = spawn(findClaude(), ['-p', '--output-format', 'json', '--tools', 'Read',
        '--permission-mode', 'dontAsk', '--strict-mcp-config'], { cwd: dir, env, windowsHide: true });
      let stdout = '', stderr = '';
      const timer = setTimeout(() => { p.kill(); reject(new Error('Claude ne répond pas (5 min).')); }, 300000);
      p.stdout.setEncoding('utf8').on('data', d => { stdout += d; });
      p.stderr.setEncoding('utf8').on('data', d => { stderr += d; });
      p.on('error', () => { clearTimeout(timer); reject(new Error('Claude Code est introuvable : installez-le puis connectez-vous.')); });
      p.on('close', () => { clearTimeout(timer); stdout ? resolve(stdout) : reject(new Error(stderr.slice(0, 300) || 'Aucune réponse.')); });
      p.stdin.on('error', () => {});
      p.stdin.end(full);
    });
    const res = JSON.parse(out);
    if (res.is_error) throw new Error(String(res.result).slice(0, 300));
    const t = res.result;
    return JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}
module.exports = { ask };
