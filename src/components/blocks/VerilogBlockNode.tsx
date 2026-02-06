"use client";

import { memo } from "react";
import { Handle, Position, type NodeProps } from "@xyflow/react";
import type { VerilogPort } from "@/types/verilog";

type VerilogBlockData = {
  label: string;
  ports: VerilogPort[];
};

function VerilogBlockNode({ data }: NodeProps & { data: VerilogBlockData }) {
  const inputs = data.ports.filter((p) => p.direction === "input");
  const outputs = data.ports.filter((p) => p.direction === "output");
  const maxPorts = Math.max(inputs.length, outputs.length, 1);

  return (
    <div className="rounded-lg border-2 border-blue-500 bg-white shadow-md min-w-[200px]">
      {/* Module name header */}
      <div className="bg-blue-500 px-4 py-2 text-center text-sm font-bold text-white rounded-t-md">
        {data.label}
      </div>

      {/* Ports */}
      <div className="px-2 py-2">
        {Array.from({ length: maxPorts }).map((_, i) => (
          <div key={i} className="relative flex justify-between py-1 text-xs">
            {/* Input port */}
            <div className="flex items-center gap-1">
              {inputs[i] && (
                <>
                  <Handle
                    type="target"
                    position={Position.Left}
                    id={`in-${inputs[i].name}`}
                    className="!w-2.5 !h-2.5 !bg-green-500 !border-green-700"
                    style={{ top: "auto", position: "relative" }}
                  />
                  <span className="text-green-700 font-mono">
                    {inputs[i].width > 1
                      ? `[${inputs[i].msb}:${inputs[i].lsb}] `
                      : ""}
                    {inputs[i].name}
                  </span>
                </>
              )}
            </div>

            {/* Output port */}
            <div className="flex items-center gap-1">
              {outputs[i] && (
                <>
                  <span className="text-orange-700 font-mono">
                    {outputs[i].name}
                    {outputs[i].width > 1
                      ? ` [${outputs[i].msb}:${outputs[i].lsb}]`
                      : ""}
                  </span>
                  <Handle
                    type="source"
                    position={Position.Right}
                    id={`out-${outputs[i].name}`}
                    className="!w-2.5 !h-2.5 !bg-orange-500 !border-orange-700"
                    style={{ top: "auto", position: "relative" }}
                  />
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default memo(VerilogBlockNode);
