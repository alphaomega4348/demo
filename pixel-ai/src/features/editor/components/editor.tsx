"use client";

import { fabric } from "fabric";
import { useEditor } from "../hooks/use-editor";
import { useCallback, useEffect, useRef, useState } from "react";
import { NavBar } from "./navbar";
import { Sidebar } from "./sidebar";
import { ToolBar } from "./toolbar";
import { Footer } from "./footer";
import { ActiveTool } from "../types";
import { ShapeSidebar } from "./shape-sidebar";
import { FillColorSidebar } from "./fill-color-sidebar";

export const Editor = () => {
  const [activeTool, setActiveTool] = useState<ActiveTool>("select");
  
  const onChangeActiveTool = useCallback(
    (tool: ActiveTool) => {
     
  
      if (tool === activeTool) {
       return  setActiveTool("select");
      
      } else {
        setActiveTool(tool);
        
      }
    },
    [activeTool]
  );
  

  const { init,editor } = useEditor();
  const canvasRef = useRef(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvasElement = canvasRef.current;

    if (container && canvasElement) {

      const canvas = new fabric.Canvas(canvasElement, {
        controlsAboveOverlay: true,
        preserveObjectStacking: true,
      });

      init({
        initialCanvas: canvas,
        initialContainer: container,
      });
      return () => {
        canvas.dispose();
      };
    }
  }, [init]);

  return (
    <div className="h-full flex flex-col">
      <NavBar activeTool={activeTool}
          onChangeActiveTool={onChangeActiveTool} />
      <div className="absolute h-[calc(100%-68px)] w-full top-[68px] flex">
        <Sidebar
          activeTool={activeTool}
          onChangeActiveTool={onChangeActiveTool}
        />
       <ShapeSidebar 
       editor={editor}
       activeTool={activeTool} 
       onChangeActiveTool={onChangeActiveTool}
       /> 
       <FillColorSidebar
       editor={editor}
       activeTool={activeTool} 
       onChangeActiveTool={onChangeActiveTool}
       />

        <main className="bg-muted flex-1 flex flex-col overflow-auto relative ">
          <ToolBar 
          editor={editor}
          activeTool={activeTool}
          onChangeActiveTool={onChangeActiveTool}
          key={JSON.stringify( editor?.canvas.getActiveObject())}
          />
          <div
            className="flex-1 h-[calc(100%-124px)] bg-muted "
            ref={containerRef}
          >
            <canvas ref={canvasRef} />
          </div>
          <Footer />
        </main>
      </div>
    </div>
  );
};
