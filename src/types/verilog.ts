export type PortDirection = "input" | "output" | "inout";

export interface VerilogPort {
  name: string;
  direction: PortDirection;
  width: number; // bit width, e.g. [7:0] = 8
  msb?: number;
  lsb?: number;
}

export interface VerilogModule {
  name: string;
  ports: VerilogPort[];
  parameters: { name: string; value: string }[];
  raw: string; // original Verilog source
}

export interface BlockInstance {
  id: string;
  moduleRef: string; // which VerilogModule this instantiates
  instanceName: string;
  position: { x: number; y: number };
}

export interface PortConnection {
  id: string;
  sourceBlockId: string;
  sourcePort: string;
  targetBlockId: string;
  targetPort: string;
}
