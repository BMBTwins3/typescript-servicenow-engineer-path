/**
 * A tiny seam around the ServiceNow API. The real implementation belongs in a
 * Script Include; local exercises can provide a fake implementation.
 */
export interface RecordReader<T> {
  findBySysId(sysId: string): T | undefined;
}

export function requireRecord<T>(reader: RecordReader<T>, sysId: string): T {
  const record = reader.findBySysId(sysId);
  if (record === undefined) {
    throw new Error(`Record not found: ${sysId}`);
  }
  return record;
}
