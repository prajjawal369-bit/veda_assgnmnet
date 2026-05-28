'use client';

import React from 'react';
import { Loader2, Sparkles, Server, Cpu } from 'lucide-react';
import { useAssignmentStore } from '../app-store/useAssignmentStore';

export default function LoadingState() {
  const { status, currentJobId } = useAssignmentStore();

  return (
    <div className="w-full max-w-xl mx-auto bg-white border border-gray-100 rounded-2xl shadow-xl p-8 text-center space-y-6">
      <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-indigo-600 animate-spin z-10" />
        <Sparkles className="w-6 h-6 text-amber-500 absolute top-0 right-0 animate-bounce" />
      </div>

      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">AI is Crafting Your Assessment</h3>
        <p className="text-sm text-gray-500">
          Utilizing background job queue processors (BullMQ + Redis) to avoid API request timeouts.
        </p>
      </div>

      <div className="bg-gray-50 rounded-xl p-4 text-left space-y-3 border border-gray-200">
        <div className="flex justify-between text-xs font-semibold text-gray-600 uppercase">
          <span>Queue pipeline</span>
          <span className="text-indigo-600 animate-pulse">Processing</span>
        </div>
        <div className="text-sm text-gray-700 flex justify-between">
          <span>BullMQ Job State:</span>
          <span className="font-mono text-xs font-bold text-indigo-600">{status}</span>
        </div>
        <div className="text-sm text-gray-700 flex justify-between">
          <span>Redis Tracking ID:</span>
          <span className="font-mono text-xs text-gray-500 truncate max-w-[150px]">{currentJobId}</span>
        </div>
      </div>
    </div>
  );
}