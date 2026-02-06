"use client";

import { useCallback } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  addEdge,
  type OnConnect,
  type Node,
  type Edge,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import VerilogBlockNode from "@/components/blocks/VerilogBlockNode";
import type { VerilogModule } from "@/types/verilog";

const nodeTypes = {
  verilogBlock: VerilogBlockNode,
};

interface FlowEditorProps {
  modules: VerilogModule[];
}

export default function FlowEditor({ modules }: FlowEditorProps) {
  const initialNodes: Node[] = modules.map((mod, i) => ({
    id: `module-${mod.name}`,
    type: "verilogBlock",
    position: { x: 300 * i, y: 100 },
    data: { label: mod.name, ports: mod.ports },
  }));

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);

  const onConnect: OnConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  return (
    <div className="h-full w-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
        className="bg-zinc-50"
      >
        <Background gap={20} size={1} />
        <Controls />
        <MiniMap
          nodeStrokeColor="#3b82f6"
          nodeColor="#dbeafe"
          maskColor="rgba(0,0,0,0.1)"
        />
      </ReactFlow>
    </div>
  );
}
