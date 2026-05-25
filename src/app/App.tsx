import { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { WorkflowCanvas } from "./components/WorkflowCanvas";
import { ProjectPanel } from "./components/ProjectPanel";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { BrowserRouter, Routes, Route } from "react-router-dom";

export default function App() {
  const [draggedAgent, setDraggedAgent] = useState<any>(null);
  const [selectedProject, setSelectedProject] = useState<any>(null);

  return (
    <BrowserRouter>
      <DndProvider backend={HTML5Backend}>
        <div className="size-full flex bg-background">
          <Sidebar />
          <WorkflowCanvas onNodeAdd={() => {}} draggedFeature={draggedAgent} />
          <ProjectPanel onProjectSelect={setSelectedProject} />
        </div>
      </DndProvider>
    </BrowserRouter>
  );
}
