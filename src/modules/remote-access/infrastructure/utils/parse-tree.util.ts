import { Machine } from '../../domain/entity/machine.entity';

export function parseTreeToMachines(tree: any): Machine[] {
  const childConnections = tree.childConnections || [];

  return childConnections.map((conn: any) => {
    return new Machine(
      conn.identifier,
      conn.name,
      conn.protocol,
      conn.parentIdentifier,
      conn.attributes || {},
      conn.activeConnections || 0,
      conn.lastActive || null,
    );
  });
}
