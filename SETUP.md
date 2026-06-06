# Setup

## 1. Put it on your GitHub
    cd settlement-service
    git init -b main
    git add .
    git commit -m "settlement-service: pipeline + known duplicate-posting bug"
    gh repo create kcapdemo/settlement-service --private --source=. --push

### Optional — backdate the original handoff to "Team A" (for the Review beat)
    GIT_AUTHOR_DATE="2025-12-02T10:00:00" GIT_COMMITTER_DATE="2025-12-02T10:00:00" \
      git commit --amend --author="Team A <team-a@yourco.com>" \
      -m "settlement: add handoff + credit steps (BATCH_SIZE=500)"

## 2. Connect Capacitor (from the docs)
Two moving parts: a Kurrent-hosted **tenant** at `https://kcapdemo.kcap.ai`
and the **CLI**.

- Admin: install the Capacitor **GitHub App** on the `kcapdemo` org and add members **mavm13** and **kurrentmav**.
- Everyone: install + log in; the CLI installs hooks into Claude Code and Codex.
      npm install -g @kurrent/kcap
      kcap login          # confirm exact flags in: Install the CLI
- For hosted agents and the local eval runner: run `kcap daemon`.

From then on every session records automatically — transcripts, subagent trees,
tool calls + diffs, thinking blocks, tokens, and git/PR linkage. Agents search
history via the auto-installed `kcap-sessions` MCP server.

Docs:
- Install the CLI:    https://capacitor.kurrent.io/docs/getting-started/install-the-cli/
- Your tenant:        https://capacitor.kurrent.io/docs/getting-started/your-tenant/
- Your first session: https://capacitor.kurrent.io/docs/getting-started/your-first-session/

## 3. Reset between rehearsals
    git checkout -- . && git clean -fd
