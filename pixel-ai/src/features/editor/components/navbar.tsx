"use client"

import { Button } from "@/components/ui/button";
import {Logo} from "../components/logo";
import { ChevronDown, Download, MousePointerClick, Redo2, Undo2 } from "lucide-react";
import { CiFileOn } from "react-icons/ci";
import { Separator } from "@/components/ui/separator";
import { Hint } from "@/components/hint";
import {
    DropdownMenu,
    DropdownMenuItem,
    DropdownMenuContent,
    DropdownMenuTrigger,
  } from "@/components/ui/dropdown-menu";
import { BsCloudCheck } from "react-icons/bs";
import { ActiveTool } from "../types";
import { cn } from "@/lib/utils";


interface NavBarProps{
    activeTool: ActiveTool;
    onChangeActiveTool: (tool: ActiveTool) => void;
}

export const NavBar=({
   activeTool,
    onChangeActiveTool, 
}:NavBarProps)=>{   
    return (
        <nav className="w-full flex items-center p-4 h-[68px] gap-x-8 
        border-b lg:pl-[34px]">

            <Logo/>
            <div className="w-full flex items-center gap-x-1 h-full">
         <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
                 <Button size="sm" variant="ghost">
                    File
                    <ChevronDown className="w-4 h-4 ml-2"/>

                </Button>   
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="min-w-60">
                <DropdownMenuItem 
                onClick={()=>console.log("Open File")} //TODO: Implement Open File
                className="flex items-center gap-x-2">
                    <CiFileOn className="size-8"/>
                
                <div>  
                    <p>Open </p>
                    <p className="text-xs text-muted-foreground">
                        Open a JSON File
                    </p>
                </div>
                </DropdownMenuItem>
                
            </DropdownMenuContent>
         </DropdownMenu>
         <Separator orientation="vertical" className="mx-2"/>
         <Hint label="Select" side="bottom" sideOffset={10}>
            <Button variant="ghost" size="icon"
            onClick={()=>onChangeActiveTool("select")}       
             className={cn(activeTool==="select" &&" bg-gray-100" )}         
             > 
                <MousePointerClick className="size-4"/>

            </Button>
            </Hint>

            <Hint label="Undo" side="bottom" sideOffset={10}>
            <Button variant="ghost" size="icon"
            onClick={()=>{}}             //TODO: Implement fucnctionality
             className=""               //Todo: Add dynamic class
             > 
                <Undo2 className="size-4"/>

            </Button>
            </Hint>

            <Hint label="Redo" side="bottom" sideOffset={10}>
            <Button variant="ghost" size="icon"
            onClick={()=>{}}             //TODO: Implement fucnctionality
             className=""               //Todo: Add dynamic class
             > 
                <Redo2 className="size-4"/>

            </Button>
            </Hint>
            <Separator orientation="vertical" className="mx-2"/>
            <div className="flex items-center gap-x-2"> 
                <BsCloudCheck className="size-[20px] text-muted-foreground"/>
                <div className="text-xs text-muted-foreground"> Saved</div>
            </div>
            <div className="ml-auto flex items-center gap-x-4">
            <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
                 <Button size="sm" variant="ghost">
                     Export
                    <Download className="size-4 ml-2"/>

                </Button>   
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-60">
                <DropdownMenuItem 
                onClick={()=>console.log("Open File")} //TODO: Implement Open File
                className="flex items-center gap-x-2">
                    <CiFileOn className="size-8"/>
                
                <div>  
                    <p>JSON</p>
                    <p className="text-xs text-muted-foreground">
                        Save for later editing
                        </p>
                </div>
                </DropdownMenuItem>
                <DropdownMenuItem 
                onClick={()=>console.log("Open File")} //TODO: Implement Open File
                className="flex items-center gap-x-2">
                    <CiFileOn className="size-8"/>
                
                <div>  
                    <p>PNG</p>
                    <p className="text-xs text-muted-foreground">
                        Best for sharing
                        </p>
                </div>
                </DropdownMenuItem>
                <DropdownMenuItem 
                onClick={()=>console.log("Open File")} //TODO: Implement Open File
                className="flex items-center gap-x-2">
                    <CiFileOn className="size-8"/>
                
                <div>  
                    <p>JPEG</p>
                    <p className="text-xs text-muted-foreground">
                        Best for printing
                        </p>
                </div>
                </DropdownMenuItem>
                
                <DropdownMenuItem 
                onClick={()=>console.log("Open File")} //TODO: Implement Open File
                className="flex items-center gap-x-2">
                    <CiFileOn className="size-8"/>
                
                <div>  
                    <p>SVG</p>
                    <p className="text-xs text-muted-foreground">
                        Best for editing in vector software
                        </p>
                </div>
                </DropdownMenuItem>
            </DropdownMenuContent> 
         </DropdownMenu>
         {/* TODO:Implement User FUnctionality */}
            </div>
         </div>
        </nav>
    )
}
