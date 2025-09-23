/**
 * Component Name: [ActionFlowPane.tsx]
 *
 * Description:
 * Servers as Content Page for Action Flow category(SidePane category) of user.
 * Has functionalities like:
 *  Search for Workflow, Create new Workflow, Import Workflow, View all Workflows, Open Existing Workflow, Export Workflow and Delete Workflow
 * Also renders the @component CANVAS, for creating workflows.
 *
 * Routing:
 * Rendered at src\app\action-flow\page.tsx
 * Rendered due to src\app\action-flow\components\SidePanel.tsx
 *
 * State:
 * `query`: Set and Store Search Bar Query.
 * `workflows`: Set and Store all workflows.
 * `isCanvasOpen`: Set and Store state of Canvas; helps render Canvas component.
 * `openWorkflowId`: Set and Store currently open Workflow, via Id; helps render correct Workflow.
 *
 *
 * Side Effects:
 * `refresh`: Refreshes the list of workflows. Triggered via useEffect on initial render.
 *
 * External Dependencies:
 * Cutui Components
 * Phosphor React Icons
 *
 * Returns:
 * Function ActionFlowPane
 *
 * @returns {export function ActionFlowPane(prop) {}}
 */

'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  listWorkflows,
  exportWorkflowById,
  type WorkflowMeta,
  deleteWorkflow,
  importWorkflowFromJSON,
  createOrUpdateWorkflow,
} from '../work-flow/services/workflowPersistence.service';
import Canvas from '../work-flow/canvas';

// Third Party Libraries
import { TextField } from '@/cuteui/components/textfield';
import { Button } from '@/cuteui/components/button/button';
import { Plus, ArrowsClockwise, UploadSimple, Trash } from '@phosphor-icons/react';

export function ActionFlowPane() {
  const [query, setQuery] = useState('');
  const [workflows, setWorkflows] = useState<WorkflowMeta[]>([]);
  const [isCanvasOpen, setIsCanvasOpen] = useState(false);
  const [openWorkflowId, setOpenWorkflowId] = useState<string | undefined>(undefined);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const refreshWorkflows = () => setWorkflows(listWorkflows());

  // Initial Render
  useEffect(() => {
    refreshWorkflows();
  }, []);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const handleCreate = () => {
    setOpenWorkflowId(undefined);
    setIsCanvasOpen(true);
  };

  const handleOpenWorkflow = (id?: string) => {
    setOpenWorkflowId(id);
    setIsCanvasOpen(true);
  };

  const handleCloseCanvas = () => {
    setIsCanvasOpen(false);
    setOpenWorkflowId(undefined);

    // Refresh workflows list when returning from canvas
    refreshWorkflows();
  };

  // Handle search filtering
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return workflows;
    return workflows.filter((w) => w.title.toLowerCase().includes(q));
  }, [workflows, query]);

  const handleDelete = (id: string) => {
    if (!confirm('Delete this workflow?')) return;
    const ok = deleteWorkflow(id);
    if (ok) refreshWorkflows();
  };

  // --Handle workflow import--
  const triggerImport = () => fileInputRef.current?.click();

  const onImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const data = await importWorkflowFromJSON(f);
    if (!data) {
      alert('Invalid workflow file');
      e.target.value = '';
      return;
    }
    const title = data.workflowName || f.name.replace(/\.json$/i, '') || 'Imported Workflow';
    const id = createOrUpdateWorkflow(title, data, data.id);
    alert(`Imported workflow as "${title}" (id: ${id})`);
    e.target.value = '';
    refreshWorkflows();
  };

  return (
    <div className="h-full w-full flex flex-col gap-6">
      <div className="flex items-center pl-6 pr-6 pt-6 justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Action Flows</h1>
          <p className="text-text-secondary">Create and manage your notification workflows</p>
        </div>
      </div>

      <div className="flex flex-col gap-4 pl-6 pr-6">
        <TextField
          labelName=""
          placeholder="Search action flows..."
          value={query}
          onChange={handleSearch}
          className="shadow-sm"
        />
        <div className="flex items-center gap-2">
          <Button
            variant="contained"
            text={<Plus weight="bold" />}
            onClick={handleCreate}
            classname=""
          />
          <Button
            variant="outlined"
            color="light"
            text={<UploadSimple weight="bold" />}
            onClick={triggerImport}
            classname=""
          />
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={onImportFile}
            className="hidden"
          />
        </div>
      </div>

      <div className="flex-1 rounded-lg border border-text-secondary/20 bg-white shadow-sm">
        {filtered.length === 0 ? (
          <div className="h-full flex items-center justify-center">
            <div className="text-center px-8 py-12 max-w-md">
              <div className="w-16 h-16 bg-primary-main/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <ArrowsClockwise size={32} className="text-primary-main" />
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-2">No action-flows yet</h3>
              <p className="text-text-secondary mb-6">
                Get started by creating your first action flow. Design your notification workflows
                with our intuitive drag-and-drop interface.
              </p>
              <Button
                variant="contained"
                text={
                  <span className="flex items-center gap-2">
                    <Plus size={20} weight="bold" />
                    Create Your First Flow
                  </span>
                }
                onClick={handleCreate}
              />
            </div>
          </div>
        ) : (
          <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((wf) => (
              <div key={wf.id} className="border rounded-lg p-4 flex flex-col gap-2">
                <div className="text-sm text-text-secondary">
                  <span className="mr-2">{new Date(wf.lastModified).toLocaleString()}</span>
                </div>
                <h4 className="text-lg font-semibold text-text-primary truncate">{wf.title}</h4>
                <div className="mt-auto flex items-center gap-2">
                  <Button
                    variant="outlined"
                    color="light"
                    text="Open"
                    onClick={() => handleOpenWorkflow(wf.id)}
                  />
                  <Button
                    variant="outlined"
                    text="Export"
                    color="light"
                    onClick={() => exportWorkflowById(wf.id)}
                  />
                  <Button
                    variant="outlined"
                    text={<Trash size={16} />}
                    color="light"
                    onClick={() => handleDelete(wf.id)}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Full-screen Canvas overlay */}
      {isCanvasOpen && (
        <div className="fixed inset-0 z-50 bg-white">
          <Canvas openWorkflowId={openWorkflowId} onExit={handleCloseCanvas} />
        </div>
      )}
    </div>
  );
}
