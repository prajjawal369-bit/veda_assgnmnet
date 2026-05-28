import { create } from 'zustand';

export interface Question {
  id: string;
  questionText: string;
  difficulty: 'Easy' | 'Moderate' | 'Hard';
  marks: number;
}

export interface Section {
  sectionTitle: string;
  instruction: string;
  questions: Question[];
}

export interface QuestionPaper {
  title: string;
  dueDate: string;
  instructions?: string;
  sections: Section[];
}

interface AssignmentState {
  currentJobId: string | null;
  status: 'IDLE' | 'QUEUED' | 'GENERATING' | 'COMPLETED' | 'FAILED';
  generatedPaper: QuestionPaper | null;
  formData: { title: string; numQuestions: number; marksPerQuestion: number } | null;
  // NEW: Screen change karne ke liye state ('LIST' matlab saare cards, 'CREATE' matlab form)
  currentView: 'LIST' | 'CREATE'; 
  setView: (view: 'LIST' | 'CREATE') => void;
  setJobId: (jobId: string | null) => void;
  setStatus: (status: 'IDLE' | 'QUEUED' | 'GENERATING' | 'COMPLETED' | 'FAILED') => void;
  setGeneratedPaper: (paper: QuestionPaper | null) => void;
  setFormData: (data: { title: string; numQuestions: number; marksPerQuestion: number }) => void;
  resetStore: () => void;
}

export const useAssignmentStore = create<AssignmentState>((set) => ({
  currentJobId: null,
  status: 'IDLE',
  generatedPaper: null,
  formData: null,
  currentView: 'LIST', // Default pehle cards dikhenge
  setView: (view) => set({ currentView: view }),
  setJobId: (jobId) => set({ currentJobId: jobId }),
  setStatus: (status) => set({ status }),
  setGeneratedPaper: (paper) => set({ generatedPaper: paper, status: 'COMPLETED' }),
  setFormData: (data) => set({ formData: data }),
  resetStore: () => set({ currentJobId: null, status: 'IDLE', generatedPaper: null, formData: null, currentView: 'LIST' }),
}));