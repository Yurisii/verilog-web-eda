"use client";

import { useState } from "react";
import CodeEditor from "@/components/sidebar/CodeEditor";
import FlowEditor from "@/components/editor/FlowEditor";
import { parseVerilog } from "@/lib/parser/verilog-parser";
import type { VerilogModule } from "@/types/verilog";

export default function Home() {
  const [modules, setModules] = useState<VerilogModule[]>([]);

  const handleParse = (code: string) => {
    const parsed = parseVerilog(code);
    setModules(parsed);
  };

  return (
    <div className="flex h-screen w-screen">
      {/* Left: Code Editor */}
      <div className="w-[400px] flex-shrink-0 border-r border-zinc-700">
        <CodeEditor onParse={handleParse} />
      </div>

      {/* Right: Block Diagram */}
      <div className="flex-1 relative">
        {modules.length === 0 ? (
          <div className="flex h-full items-center justify-center text-zinc-400">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-2">Verilog Web EDA</h2>
              <p>Verilog 코드를 입력하고 &quot;Parse &amp; Visualize&quot; 버튼을 누르세요</p>
            </div>
          </div>
        ) : (
          <FlowEditor modules={modules} />
        )}
      </div>
    </div>
  );
}
