'use client';

import React, { useEffect } from 'react';
import { useAssignmentStore } from '../app-store/useAssignmentStore';
import AssessmentForm from '../components/AssessmentForm';
import LoadingState from '../components/LoadingAssesment';
import OutputPaper from '../components/OutputLayer';

export default function Home() {
  const { status, currentView, setView, currentJobId, formData, setGeneratedPaper, setStatus } = useAssignmentStore();

 
  const assignmentsList = Array(6).fill({
    title: 'Quiz on Electricity',
    assignedDate: '20-06-2025',
    dueDate: '21-06-2025'
  });

  useEffect(() => {
    if (status === 'GENERATING' && currentJobId && formData) {
      const timer = setTimeout(() => {
        const totalQ = formData.numQuestions;
        const baseMarks = formData.marksPerQuestion;
        const title = formData.title;

        const easyQuestions: any[] = [];
        const itemsQuestions: any[] = [];
        const hardQuestions: any[] = [];

        // --- FIXED UNIQUE QUESTION GENERATION LOGIC ---
        for (let i = 0; i < totalQ; i++) {
          const qNum = i + 1;
          
          if (i % 3 === 0) {
            const easyTexts = [
              `What are the core foundational pillars of ${title}? Explain with basic syntax definitions.`,
              `Define the primary lifecycle and initialization phases observed in a standard ${title} environment.`,
              `Explain the fundamental components required to bootstrap a minimal application using ${title}.`,
              `What are the default configuration parameters and conventions used in ${title} setup?`
            ];
            const text = easyTexts[Math.floor(i / 3) % easyTexts.length];

            easyQuestions.push({
              id: `q-${qNum}`,
              questionText: `Q${qNum}. ${text}`,
              marks: baseMarks,
              difficulty: 'Easy'
            });
          } else if (i % 3 === 1) {
            const moderateTexts = [
              `Differentiate between static and synchronous behavioral implementations inside ${title}. Provide an analytical scenario case.`,
              `Analyze the dataflow pipeline within ${title}. How does state transition management handle asynchronous overheads?`,
              `Compare structural rendering vs layout compilation techniques commonly applied in ${title} production modules.`,
              `Evaluate how error containment strategies manage component-level breakdowns within ${title} subsystems.`
            ];
            const text = moderateTexts[Math.floor(i / 3) % moderateTexts.length];

            itemsQuestions.push({
              id: `q-${qNum}`,
              questionText: `Q${qNum}. ${text}`,
              marks: baseMarks * 2,
              difficulty: 'Moderate'
            });
          } else {
            const hardTexts = [
              `Design a highly scalable, fault-tolerant system architecture evaluating metrics of ${title}. Write optimized pseudo-code highlighting edge-cases.`,
              `Propose a comprehensive architectural optimization pattern for ${title} under high-concurrency environments. Draft a logical memory management blueprint.`,
              `Formulate an enterprise-grade migration schema and security compliance framework utilizing complex routing layers in ${title}.`,
              `Deconstruct the core compiler/runtime mechanics of ${title} and design a profiling system to trace memory leaks in heavy transaction blocks.`
            ];
            const text = hardTexts[Math.floor(i / 3) % hardTexts.length];

            hardQuestions.push({
              id: `q-${qNum}`,
              questionText: `Q${qNum}. ${text}`,
              marks: baseMarks * 3,
              difficulty: 'Hard'
            });
          }
        }

        const sectionsArray: any[] = [];
        if (easyQuestions.length > 0) {
          sectionsArray.push({
            sectionTitle: 'Section A (Foundational Concepts - Objective/Short)',
            instruction: `Answer all questions. Fundamental clarity expected. Each question carries ${baseMarks} marks.`,
            questions: easyQuestions,
          });
        }
        if (itemsQuestions.length > 0) {
          sectionsArray.push({
            sectionTitle: 'Section B (Analytical Evaluation - Medium Answers)',
            instruction: `Answer all questions. Technical comparisons mandatory. Each question carries ${baseMarks * 2} marks.`,
            questions: itemsQuestions,
          });
        }
        if (hardQuestions.length > 0) {
          sectionsArray.push({
            sectionTitle: 'Section C (Advanced System Design - Long/Detailed)',
            instruction: `Answer all questions. Architectural block diagrams and pseudo-code mandatory. Each question carries ${baseMarks * 3} marks.`,
            questions: hardQuestions,
          });
        }

        setGeneratedPaper({
          title: `${title} - AI Automated Assessment Sheet`,
          dueDate: new Date().toISOString().split('T')[0],
          instructions: 'Attempt all questions. Progressive difficulty parameters applied via AI Parser Layer.',
          sections: sectionsArray
        });
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [status, currentJobId, formData, setGeneratedPaper]);

 
  if (status === 'QUEUED' || status === 'GENERATING') {
    return (
      <div className="max-w-7xl mx-auto p-8">
        <LoadingState />
      </div>
    );
  }

  if (status === 'COMPLETED') {
    return (
      <div className="max-w-7xl mx-auto p-8">
        <OutputPaper />
      </div>
    );
  }

  // Agar status IDLE hai, toh currentView ke basis par toggle karo
  return (
    <main className="min-h-screen bg-[#F9FAFB] p-8 print:bg-white print:p-0">
      <div className="max-w-7xl mx-auto">
        
        {/*List VIEWing */}
        {currentView === 'LIST' && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h1 className="text-xl font-bold text-gray-900">Assignments</h1>
              <p className="text-xs text-gray-500">Manage and create assignments for your classes.</p>
            </div>

           
            <div className="flex items-center justify-between bg-white p-3 rounded-xl border border-gray-200">
              <button className="flex items-center space-x-2 text-xs font-medium text-gray-600 border border-gray-200 px-3 py-2 rounded-lg bg-gray-50">
                <span>⏳</span> <span>Filter By</span>
              </button>
              <input 
                type="text" 
                placeholder="Search Assignment" 
                className="text-xs border border-gray-200 rounded-lg px-3 py-2 w-64 focus:outline-none focus:border-orange-500"
              />
            </div>

            {/* Assignments Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {assignmentsList.map((item, idx) => (
                <div key={idx} className="bg-white border border-gray-200 rounded-xl p-5 relative group hover:shadow-sm transition-all">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-gray-900 text-sm">{item.title}</h3>
                    <button className="text-gray-400 hover:text-gray-600 text-xs">•••</button>
                  </div>
                  <div className="flex justify-between items-center mt-6 text-xs text-gray-500">
                    <div>Assigned on : <span className="font-medium text-gray-700">{item.assignedDate}</span></div>
                    <div>Due : <span className="font-medium text-gray-700">{item.dueDate}</span></div>
                  </div>
                </div>
              ))}
            </div>

            
            <div className="flex justify-center mt-8">
              <button 
                onClick={() => {
                  if (setStatus) setStatus('IDLE');
                  setView('CREATE');
                }}
                className="bg-[#2D3139] text-white px-5 py-2.5 rounded-full text-xs font-semibold flex items-center space-x-2 border border-gray-700 hover:bg-black transition-colors shadow-md"
              >
                <span>+</span> <span>Create Assignment</span>
              </button>
            </div>
          </div>
        )}

        {/* VIEW 2: FORM VIEW */}
        {currentView === 'CREATE' && <AssessmentForm />}

      </div>
    </main>
  );
}