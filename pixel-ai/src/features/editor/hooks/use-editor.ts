import { fabric } from "fabric";
import { useCallback, useState, useMemo } from "react";
import { BuildEditorProps, CIRCLE_OPTIONS, DIAMOND_OPTIONS, Editor, FILL_COLOR, RECTANGLE_OPTIONS, STROKE_COLOR, STROKE_WIDTH, TRIANGLE_OPTIONS } from "../types";
import { useAutoResize } from "./useAutoResize";
import { useCanvasEvents } from "./use-canvas-events";
import { isTextType } from "../utils";

const buildEditor = ({
  canvas,
  fillColor,
  strokeColor,
  strokeWidth,
  setFillColor,
  setStrokeColor,
  setStrokeWidth,
  selectedObjects,

}:BuildEditorProps):Editor => {
    const getWorkspace=()=>{
      return canvas.getObjects().
      find((obj)=>obj.name==="clip"); 
    }

    const center=(object:fabric.Object)=>{
      const workspace=getWorkspace()
      const center=workspace?.getCenterPoint()
      if(!center) return;

      //@ts-ignore
      canvas._centerObject(object,center)

    }
    const addToCanvas=(object:fabric.Object)=>{
      center(object)
      canvas.add(object);
      canvas.setActiveObject(object)
    }
    return{
      changeFillColor: (value:string)=>{
        setFillColor(value);
        canvas.getActiveObjects().forEach((obj)=>{
          obj.set({fill:value})
        })
        canvas.renderAll();
      },
      changeStrokeWidth: (value:number)=>{
        setStrokeWidth(value);
        canvas.getActiveObjects().forEach((obj)=>{
          obj.set({strokeWidth:value})
        })
        canvas.renderAll();
      },
      changeStrokeColor: (value:string)=>{
        setStrokeColor(value);
        canvas.getActiveObjects().forEach((obj)=>{
          if(isTextType(obj.type)) {
            obj.set({fill:value})
            return 
          }
          obj.set({stroke:value})
        })
        canvas.renderAll();
      },

      addCircle:()=>{
        const object= new fabric.Circle({
          ...CIRCLE_OPTIONS,
          fill:fillColor,
          stroke:strokeColor,
          strokeWidth:strokeWidth,
        })
       addToCanvas(object)
      },
      addSoftRectangle:()=>{
        const object= new fabric.Rect({
          ...RECTANGLE_OPTIONS,
          rx:50,
          ry:50,
          fill:fillColor,
          stroke:strokeColor,
          strokeWidth:strokeWidth,
        })
       addToCanvas(object)
      },
      addRectangle:()=>{
        const object= new fabric.Rect({
          ...RECTANGLE_OPTIONS,
          fill:fillColor,
          stroke:strokeColor,
          strokeWidth:strokeWidth,
        })
       addToCanvas(object)
      },
      addTriangle:()=>{
        const object= new fabric.Triangle({
          ...TRIANGLE_OPTIONS,
          fill:fillColor,
          stroke:strokeColor,
          strokeWidth:strokeWidth,
        })
       addToCanvas(object)
      },
      addInverseTriangle:()=>{
       const HEIGHT=TRIANGLE_OPTIONS.height
       const WIDTH=TRIANGLE_OPTIONS.width
      
       const object= new fabric.Polygon(
        [
          {x:0,y:0},
          {x:WIDTH,y:0},
          {x:WIDTH/2,y:HEIGHT},
        ],
        {
          ...TRIANGLE_OPTIONS,
          fill:fillColor,
          stroke:strokeColor,
          strokeWidth:strokeWidth,
        }
       )
       addToCanvas(object)
      },
      addDiamond:()=>{
        const HEIGHT=DIAMOND_OPTIONS.height
        const WIDTH=DIAMOND_OPTIONS.width
       
        const object= new fabric.Polygon(
         [
           {x:WIDTH/2,y:0},
           {x:WIDTH,y:HEIGHT/2},
           {x:WIDTH/2,y:HEIGHT},
           {x:0,y:HEIGHT/2},
         ],
         {
           ...DIAMOND_OPTIONS,
           fill:fillColor,
           stroke:strokeColor,
           strokeWidth:strokeWidth,
         }
        )
        addToCanvas(object)
       },
       canvas,
       fillColor,
       strokeColor,
       strokeWidth,
       selectedObjects
      }
};

export const useEditor = () => {
  const [canvas, setCanvas] = useState<fabric.Canvas | null>(null);
  const [container, setContainer] = useState<HTMLDivElement | null>(null);
  const [selectedObjects,setSelectedObjects]=useState<fabric.Object[]>([]);

  const [fillColor,setFillColor]=useState(FILL_COLOR);
  const[strokeColor,setStrokeColor]=useState(STROKE_COLOR);
  const[strokeWidth,setStrokeWidth]=useState(STROKE_WIDTH);


  useAutoResize({
    canvas,
    container,
  });
  useCanvasEvents({
    canvas,
    setSelectedObjects
  }) 
  const editor = useMemo(() => {
    if (canvas) {
      return buildEditor({
        canvas,
        fillColor,
        strokeColor,
        strokeWidth,
        setFillColor,
        setStrokeColor,
        setStrokeWidth,
        selectedObjects,
      });
    }
    return undefined;
  }, [canvas,
    fillColor,
    strokeColor,
    strokeWidth,
    selectedObjects
  ]);

  const init = useCallback(
    ({
      initialCanvas,
      initialContainer,
    }: {
      initialCanvas: fabric.Canvas;
      initialContainer: HTMLDivElement;
    }) => {
      const initialWorkspace = new fabric.Rect({
        width: 900,
        height: 1200,
        name: "clip",
        fill: "white",
        selectable: false,
        hasControls: false,
        shadow: new fabric.Shadow({
          color: "rgba(0,0,0,0.8)",
          blur: 5,
        }),
      });

      // Set fixed canvas dimensions for testing
      initialCanvas.setWidth(initialContainer.offsetWidth);
      initialCanvas.setHeight(initialContainer.offsetHeight);

      initialCanvas.setHeight(1200);

      initialCanvas.add(initialWorkspace);
      initialCanvas.centerObject(initialWorkspace);

      initialCanvas.clipPath = initialWorkspace;

      setCanvas(initialCanvas);
      setContainer(initialContainer);

      
    },
    []
  );

  return { init, editor };
};
