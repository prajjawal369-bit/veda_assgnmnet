'use client';

import React from 'react';
import { useAssignmentStore } from '../app-store/useAssignmentStore';
import { Download, RefreshCw, ArrowLeft } from 'lucide-react';

export default function OutputPaper() {
  const { generatedPaper, resetStore } = useAssignmentStore();

  if (!generatedPaper) return null;

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between bg-white p-4 border border-gray-200 rounded-xl shadow-sm print:hidden">
        <button onClick={resetStore} className="flex items-center space-x-2 text-sm text-gray-600 hover:text-gray-900">
          <ArrowLeft className="w-4 h-4" /> <span>Create New Paper</span>
        </button>
        <div className="flex items-center space-x-3">
          <button onClick={resetStore} className="flex items-center space-x-2 px-4 py-2 text-sm font-medium border border-gray-300 rounded-xl text-gray-700">
            <RefreshCw className="w-4 h-4" /> <span>Regenerate</span>
          </button>
          <button onClick={() => window.print()} className="flex items-center space-x-2 px-4 py-2 text-sm font-medium bg-indigo-600 text-white rounded-xl shadow-sm">
            <Download className="w-4 h-4" /> <span>Download PDF</span>
          </button>
        </div>
      </div>

      <div className="bg-white border-2 border-gray-300 shadow-2xl rounded-2xl p-10 md:p-14 print:border-none print:shadow-none print:p-0 text-gray-900">
        <div className="text-center space-y-2 border-b-2 border-double border-gray-400 pb-6 mb-6">
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-wide uppercase">{generatedPaper.title}</h1>
          <p className="text-sm font-medium text-gray-600">Due Date: {generatedPaper.dueDate}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm font-semibold text-gray-700 bg-gray-50 p-4 rounded-xl border border-gray-200 mb-8 print:bg-transparent">
          <div className="flex items-center space-x-2"><span>Student Name:</span><div className="flex-1 border-b border-dashed border-gray-400 h-5"></div></div>
          <div className="flex items-center space-x-2"><span>Roll Number:</span><div className="flex-1 border-b border-dashed border-gray-400 h-5"></div></div>
          <div className="flex items-center space-x-2"><span>Section / Batch:</span><div className="flex-1 border-b border-dashed border-gray-400 h-5"></div></div>
        </div>

        <div className="space-y-10">
          {generatedPaper.sections.map((section, sIdx) => (
            <div key={sIdx} className="space-y-4">
              <div className="border-b border-gray-300 pb-1.5 flex justify-between items-end">
                <h2 className="text-lg font-bold uppercase tracking-wider text-indigo-900 print:text-black">{section.sectionTitle}</h2>
                <span className="text-xs font-semibold italic text-gray-500">{section.instruction}</span>
              </div>
              <ol className="space-y-6">
                {section.questions.map((q, qIdx) => (
                  <li key={q.id} className="flex items-start justify-between space-x-4">
                    <div className="flex items-start space-x-3">
                      <span className="font-bold text-gray-700">{qIdx + 1}.</span>
                      <p className="text-base text-gray-800">{q.questionText} <span className="text-xs ml-2 font-mono text-indigo-600 border border-indigo-200 px-1.5 py-0.2 rounded bg-indigo-50 print:hidden">({q.difficulty})</span></p>
                    </div>
                    <span className="font-bold text-sm text-gray-600 shrink-0">[{q.marks} Marks]</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}