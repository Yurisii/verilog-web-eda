"use client";

import { useState } from "react";

const EXAMPLE_VERILOG = `module counter #(
  parameter WIDTH = 8
)(
  input clk,
  input rst_n,
  input en,
  output reg [WIDTH-1:0] count,
  output overflow
);
  always @(posedge clk or negedge rst_n) begin
    if (!rst_n)
      count <= 0;
    else if (en)
      count <= count + 1;
  end
  assign overflow = &count;
endmodule

module top (
  input clk,
  input reset,
  input enable,
  output [7:0] data_out,
  output ovf
);
  counter u_counter (
    .clk(clk),
    .rst_n(~reset),
    .en(enable),
    .count(data_out),
    .overflow(ovf)
  );
endmodule`;

interface CodeEditorProps {
  onParse: (code: string) => void;
}

export default function CodeEditor({ onParse }: CodeEditorProps) {
  const [code, setCode] = useState(EXAMPLE_VERILOG);

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-3 py-2 bg-zinc-800 text-zinc-300 text-sm">
        <span className="font-bold">Verilog Editor</span>
        <button
          onClick={() => onParse(code)}
          className="rounded bg-blue-600 px-3 py-1 text-white text-xs font-medium hover:bg-blue-700 transition-colors"
        >
          Parse & Visualize
        </button>
      </div>
      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        className="flex-1 w-full resize-none bg-zinc-900 p-3 font-mono text-sm text-green-400 outline-none"
        spellCheck={false}
        placeholder="Paste your Verilog code here..."
      />
    </div>
  );
}
