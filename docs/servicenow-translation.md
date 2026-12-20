# Translating TypeScript practice to ServiceNow

TypeScript helps you design and verify logic locally. ServiceNow script fields run JavaScript and use platform objects that do not exist in Node.js.

| Local TypeScript | ServiceNow equivalent |
| --- | --- |
| `IncidentInput` interface | fields on `current` / a GlideRecord |
| `triageIncident()` | Script Include method or Business Rule helper |
| `RecordReader<T>` | a small wrapper around GlideRecord |
| `throw new Error()` | explicit validation plus a user/log response appropriate to the script type |
| `console.log()` | `gs.info()` or `gs.error()` on the server; browser console on the client |

Keep your business decisions separate from platform access. It makes code easier to test, review, and port between a Script Include, a Business Rule, and a Scripted REST API.
