import { VerilogModule, VerilogPort, PortDirection } from "@/types/verilog";

/**
 * Simple regex-based Verilog parser.
 * Extracts module names, ports (input/output/inout), and bit widths.
 */
export function parseVerilog(source: string): VerilogModule[] {
  const modules: VerilogModule[] = [];

  const moduleRegex =
    /module\s+(\w+)\s*(?:#\s*\([\s\S]*?\))?\s*\(([\s\S]*?)\)\s*;([\s\S]*?)endmodule/g;

  let match;
  while ((match = moduleRegex.exec(source)) !== null) {
    const moduleName = match[1];
    const moduleBody = match[3];

    const ports = parsePortDeclarations(moduleBody);

    modules.push({
      name: moduleName,
      ports,
      parameters: parseParameters(match[0]),
      raw: match[0],
    });
  }

  return modules;
}

function parsePortDeclarations(body: string): VerilogPort[] {
  const ports: VerilogPort[] = [];
  const portRegex =
    /(input|output|inout)\s*(?:(reg|wire)\s*)?(?:\[(\d+):(\d+)\]\s*)?(\w+)\s*[;,]/g;

  let match;
  while ((match = portRegex.exec(body)) !== null) {
    const direction = match[1] as PortDirection;
    const msb = match[3] ? parseInt(match[3]) : 0;
    const lsb = match[4] ? parseInt(match[4]) : 0;
    const width = match[3] ? msb - lsb + 1 : 1;

    ports.push({
      name: match[5],
      direction,
      width,
      msb: match[3] ? msb : undefined,
      lsb: match[4] ? lsb : undefined,
    });
  }

  return ports;
}

function parseParameters(
  moduleSource: string
): { name: string; value: string }[] {
  const params: { name: string; value: string }[] = [];
  const paramRegex = /parameter\s+(\w+)\s*=\s*([^,;\)]+)/g;

  let match;
  while ((match = paramRegex.exec(moduleSource)) !== null) {
    params.push({ name: match[1], value: match[2].trim() });
  }

  return params;
}
