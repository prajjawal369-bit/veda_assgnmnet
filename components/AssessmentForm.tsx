'use client';

import React, { useState } from 'react';
import { useAssignmentStore } from '../app-store/useAssignmentStore';
import { FileText, AlertCircle } from 'lucide-react';

export default function AssessmentForm() {
  const { setJobId, setStatus } = useAssignmentStore();
  
  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [questionType, setQuestionType] = useState('Mixed');
  const [numQuestions, setNumQuestions] = useState(5);
  const [marksPerQuestion, setMarksPerQuestion] = useState(2);
  const [instructions, setInstructions] = useState('');
  const [validationError, setValidationError] = useState('');

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    if (!title.trim()) {
      setValidationError('Assignment Topic / Title cannot be empty.');
      return;
    }
    if (!dueDate) {
      setValidationError('Please select a valid Due Date.');
      return;
    }
    if (numQuestions <= 0 || marksPerQuestion <= 0) {
      setValidationError('Questions and Marks must be greater than 0.');
      return;
    }

    // Input data ko store mein sahi se save kiya
    useAssignmentStore.getState().setFormData({ title, numQuestions, marksPerQuestion });
    setStatus('QUEUED');

    setTimeout(() => {
      setJobId('mock-job-id-12345');
      setStatus('GENERATING');
    }, 1500);
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white border border-gray-200 rounded-2xl shadow-xl p-8 mt-10">
      <div className="flex items-center space-x-3 mb-6 border-b border-gray-100 pb-4">
        <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
          <FileText className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">AI Assessment Creator</h2>
          <p className="text-sm text-gray-500">Specify details to let AI structure your question paper</p>
        </div>
      </div>

      {validationError && (
        <div className="flex items-start space-x-2 bg-amber-50 border border-amber-200 text-amber-800 p-4 rounded-xl text-sm mb-6">
          <AlertCircle className="w-5 h-5 shrink-0 text-amber-600 mt-0.5" />
          <span>{validationError}</span>
        </div>
      )}

      <form onSubmit={handleFormSubmit} className="space-y-6">
        {/* TOPIC INPUT FIELD */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Topic or Subject Title *</label>
          <input
            type="text"
            className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 outline-none focus:border-indigo-500 bg-white"
            placeholder="e.g., Computer Fundamentals"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">Due Date *</label>
            <input
              type="date"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 outline-none"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>

          <div>
            <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">Question Strategy</label>
            <select
              className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 outline-none"
              value={questionType}
              onChange={(e) => setQuestionType(e.target.value)}
            >
              <option value="Mixed">Mixed Sections (A, B, C)</option>
              <option value="MCQ">Strictly MCQs</option>
              <option value="Short">Short Answers</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">Total Questions</label>
            <input
              type="number"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 outline-none"
              value={numQuestions}
              onChange={(e) => setNumQuestions(parseInt(e.target.value) || 0)}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Marks per Question</label>
            <input
              type="number"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 outline-none"
              value={marksPerQuestion}
              onChange={(e) => setMarksPerQuestion(parseInt(e.target.value) || 0)}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Special Prompt Instructions (Optional)</label>
          <textarea
            rows={3}
            className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 outline-none"
            placeholder="e.g., Include conceptual theory questions..."
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
          />
        </div>

        <button type="submit" className="w-full py-4 bg-indigo-600 text-white font-semibold rounded-xl shadow-md hover:bg-indigo-700 transition-colors">
          Generate AI Exam Paper
        </button>
      </form>
    </div>
  );
}