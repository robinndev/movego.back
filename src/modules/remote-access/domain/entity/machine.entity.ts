export class Machine {
  constructor(
    public id: string,
    public name: string,
    public protocol: string,
    public parentId?: string,
    public attributes?: Record<string, any>,
    public activeConnections?: number,
    public lastActive?: number,
  ) {}
}
