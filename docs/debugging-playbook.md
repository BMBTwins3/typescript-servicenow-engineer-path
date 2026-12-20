# Debugging playbook

## Local TypeScript

1. Reproduce the smallest failing case.
2. Read the exact error and its first relevant stack-frame.
3. State the expected value and the actual value.
4. Add one temporary log at the boundary where they diverge; do not scatter logs everywhere.
5. Fix the cause, remove noisy logging, then run `npm run check` again.

## ServiceNow

1. Identify where the code runs: client, server, async worker, or integration.
2. Confirm the trigger: table, operation, condition, scope, role, and active flag.
3. Add narrowly scoped `gs.info()` / `gs.error()` messages with a unique prefix.
4. Inspect the session/application logs and the record values used by the script.
5. For server-side behavior, use Script Tracer or the JavaScript Debugger when appropriate.
6. Check ACLs and cross-scope access before assuming the code is wrong.
7. Remove diagnostic logs or lower their verbosity once fixed.

## Bug report template

```text
Expected: <what should happen>
Actual: <what happened>
Reproduction: <smallest reliable steps>
Scope/runtime: <client/server + application scope>
Evidence: <log prefix, error, record sys_id only when safe>
Root cause: <why>
Fix: <what changed and how verified>
```
