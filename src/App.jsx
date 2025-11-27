import React, { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, BarChart3, Code, BookOpen, Clock, Zap, Square } from 'lucide-react';

// --- C++ Code Snippets ---
const CPP_CODE = {
  bubble: `void bubbleSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            // Compare adjacent elements
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
            }
        }
    }
}`,
  selection: `void selectionSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n - 1; i++) {
        int min_idx = i;
        for (int j = i + 1; j < n; j++) {
            // Find the minimum element
            if (arr[j] < arr[min_idx])
                min_idx = j;
        }
        swap(arr[min_idx], arr[i]);
    }
}`,
  insertion: `void insertionSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        // Move elements greater than key to one position ahead
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j = j - 1;
        }
        arr[j + 1] = key;
    }
}`,
  quick: `int partition(vector<int>& arr, int low, int high) {
    int pivot = arr[high]; 
    int i = (low - 1);
  
    for (int j = low; j <= high - 1; j++) {
        if (arr[j] < pivot) {
            i++;
            swap(arr[i], arr[j]);
        }
    }
    swap(arr[i + 1], arr[high]);
    return (i + 1);
}

void quickSort(vector<int>& arr, int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}`,
  merge: `void merge(vector<int>& arr, int l, int m, int r) {
    // Merging two subarrays...
    // (Simplified for brevity)
    int n1 = m - l + 1;
    int n2 = r - m;
    vector<int> L(n1), R(n2);
    // ... Copy data to temp arrays L[] and R[]
    int i = 0, j = 0, k = l;
    while (i < n1 && j < n2) {
        if (L[i] <= R[j]) arr[k++] = L[i++];
        else arr[k++] = R[j++];
    }
    while (i < n1) arr[k++] = L[i++];
    while (j < n2) arr[k++] = R[j++];
}`
};

// --- Algorithm Info ---
const ALGO_INFO = {
  bubble: { title: "Bubble Sort", complexity: "O(n²)", desc: "Repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order." },
  selection: { title: "Selection Sort", complexity: "O(n²)", desc: "Repeatedly finds the minimum element from the unsorted part and puts it at the beginning." },
  insertion: { title: "Insertion Sort", complexity: "O(n²)", desc: "Builds the final sorted array one item at a time. It checks against previous elements and inserts current element into correct position." },
  quick: { title: "Quick Sort", complexity: "O(n log n)", desc: "Picks a 'pivot' element and partitions the array into two sub-arrays: elements less than pivot and elements greater than pivot." },
  merge: { title: "Merge Sort", complexity: "O(n log n)", desc: "Divides the array into two halves, calls itself for the two halves, and then merges the two sorted halves." }
};

// --- Sorting Algorithms (Generator Logic) ---
// These functions return a trace of operations: { type: 'compare'|'swap'|'overwrite', indices: [], val?: number }

const generateBubbleSortTrace = (arr) => {
  const trace = [];
  const n = arr.length;
  const tempArr = [...arr];
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      trace.push({ type: 'compare', indices: [j, j + 1] });
      if (tempArr[j] > tempArr[j + 1]) {
        trace.push({ type: 'swap', indices: [j, j + 1] });
        [tempArr[j], tempArr[j + 1]] = [tempArr[j + 1], tempArr[j]];
      }
    }
  }
  return trace;
};

const generateSelectionSortTrace = (arr) => {
  const trace = [];
  const n = arr.length;
  const tempArr = [...arr];
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      trace.push({ type: 'compare', indices: [minIdx, j] });
      if (tempArr[j] < tempArr[minIdx]) {
        minIdx = j;
      }
    }
    if (minIdx !== i) {
      trace.push({ type: 'swap', indices: [i, minIdx] });
      [tempArr[i], tempArr[minIdx]] = [tempArr[minIdx], tempArr[i]];
    }
  }
  return trace;
};

const generateInsertionSortTrace = (arr) => {
  const trace = [];
  const n = arr.length;
  const tempArr = [...arr];
  for (let i = 1; i < n; i++) {
    let key = tempArr[i];
    let j = i - 1;
    trace.push({ type: 'compare', indices: [i, j] }); 
    while (j >= 0 && tempArr[j] > key) {
      trace.push({ type: 'compare', indices: [j, i] }); // Highlighting comparison
      trace.push({ type: 'overwrite', indices: [j + 1], val: tempArr[j] });
      tempArr[j + 1] = tempArr[j];
      j = j - 1;
    }
    trace.push({ type: 'overwrite', indices: [j + 1], val: key });
    tempArr[j + 1] = key;
  }
  return trace;
};

const generateQuickSortTrace = (arr) => {
  const trace = [];
  const tempArr = [...arr];

  const partition = (low, high) => {
    let pivot = tempArr[high];
    let i = (low - 1);
    for (let j = low; j <= high - 1; j++) {
      trace.push({ type: 'compare', indices: [j, high] }); // Compare with pivot
      if (tempArr[j] < pivot) {
        i++;
        trace.push({ type: 'swap', indices: [i, j] });
        [tempArr[i], tempArr[j]] = [tempArr[j], tempArr[i]];
      }
    }
    trace.push({ type: 'swap', indices: [i + 1, high] });
    [tempArr[i + 1], tempArr[high]] = [tempArr[high], tempArr[i + 1]];
    return (i + 1);
  };

  const sort = (low, high) => {
    if (low < high) {
      let pi = partition(low, high);
      sort(low, pi - 1);
      sort(pi + 1, high);
    }
  };

  sort(0, tempArr.length - 1);
  return trace;
};

const generateMergeSortTrace = (arr) => {
  const trace = [];
  const tempArr = [...arr];

  const merge = (l, m, r) => {
    let n1 = m - l + 1;
    let n2 = r - m;
    let L = new Array(n1);
    let R = new Array(n2);

    for (let i = 0; i < n1; i++) L[i] = tempArr[l + i];
    for (let j = 0; j < n2; j++) R[j] = tempArr[m + 1 + j];

    let i = 0, j = 0, k = l;
    while (i < n1 && j < n2) {
      trace.push({ type: 'compare', indices: [l + i, m + 1 + j] });
      if (L[i] <= R[j]) {
        trace.push({ type: 'overwrite', indices: [k], val: L[i] });
        tempArr[k] = L[i];
        i++;
      } else {
        trace.push({ type: 'overwrite', indices: [k], val: R[j] });
        tempArr[k] = R[j];
        j++;
      }
      k++;
    }
    while (i < n1) {
      trace.push({ type: 'overwrite', indices: [k], val: L[i] });
      tempArr[k] = L[i];
      i++; k++;
    }
    while (j < n2) {
      trace.push({ type: 'overwrite', indices: [k], val: R[j] });
      tempArr[k] = R[j];
      j++; k++;
    }
  };

  const sort = (l, r) => {
    if (l >= r) return;
    let m = l + parseInt((r - l) / 2);
    sort(l, m);
    sort(m + 1, r);
    merge(l, m, r);
  };

  sort(0, tempArr.length - 1);
  return trace;
};

// --- Main Component ---

export default function App() {
  const [array, setArray] = useState([]);
  const [algo, setAlgo] = useState('bubble');
  const [speed, setSpeed] = useState(50);
  const [isSorting, setIsSorting] = useState(false);
  const [activeIndices, setActiveIndices] = useState([]); // Indices being compared/swapped
  const [sortedIndices, setSortedIndices] = useState([]); // Indices that are finished
  
  // Refs for animation loop
  const timeoutsRef = useRef([]);

  // Initialize array
  useEffect(() => {
    resetArray();
  }, []);

  const resetArray = () => {
    clearTimeouts();
    setIsSorting(false);
    setActiveIndices([]);
    setSortedIndices([]);
    const newArr = Array.from({ length: 30 }, () => Math.floor(Math.random() * 90) + 10);
    setArray(newArr);
  };

  const clearTimeouts = () => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
  };

  const handleStop = () => {
    clearTimeouts();
    setIsSorting(false);
    setActiveIndices([]); // Clear highlights
  };

  const handleSort = () => {
    setIsSorting(true);
    clearTimeouts();
    
    let trace = [];
    switch(algo) {
      case 'bubble': trace = generateBubbleSortTrace(array); break;
      case 'selection': trace = generateSelectionSortTrace(array); break;
      case 'insertion': trace = generateInsertionSortTrace(array); break;
      case 'quick': trace = generateQuickSortTrace(array); break;
      case 'merge': trace = generateMergeSortTrace(array); break;
      default: break;
    }

    runTrace(trace);
  };

  const runTrace = (trace) => {
    const delay = 1000 - (speed * 9); // Map 0-100 slider to delay
    let currentArr = [...array];

    trace.forEach((step, i) => {
      const timeoutId = setTimeout(() => {
        // Visual updates
        setActiveIndices(step.indices);

        // Data updates
        if (step.type === 'swap') {
          const [i, j] = step.indices;
          [currentArr[i], currentArr[j]] = [currentArr[j], currentArr[i]];
          setArray([...currentArr]);
        } else if (step.type === 'overwrite') {
          const [idx] = step.indices;
          currentArr[idx] = step.val;
          setArray([...currentArr]);
        }
        
        // Finish
        if (i === trace.length - 1) {
          setIsSorting(false);
          setActiveIndices([]);
          setSortedIndices(currentArr.map((_, idx) => idx)); // Mark all green
        }
      }, i * (delay > 10 ? delay : 10)); // Min delay 10ms

      timeoutsRef.current.push(timeoutId);
    });
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans">
      
      {/* Header */}
      <header className="bg-slate-800 border-b border-slate-700 p-4 flex flex-col md:flex-row justify-between items-center shadow-md z-10">
        <div className="flex items-center gap-3 mb-4 md:mb-0">
          <div className="bg-blue-600 p-2 rounded-lg">
            <BarChart3 size={24} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
              C++ Sorting Visualizer
            </h1>
            <p className="text-xs text-slate-400">Interactive Learning Tool</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 items-center justify-center">
          <div className="flex items-center gap-2 bg-slate-900 p-2 rounded-lg border border-slate-700">
             <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Speed</span>
             <input 
              type="range" 
              min="10" 
              max="100" 
              value={speed} 
              onChange={(e) => setSpeed(Number(e.target.value))}
              disabled={isSorting}
              className="w-24 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
          </div>

          <button 
            onClick={resetArray} 
            disabled={isSorting}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 transition-colors disabled:opacity-50 text-sm font-medium"
          >
            <RotateCcw size={16} /> New Array
          </button>
          
          <button 
            onClick={isSorting ? handleStop : handleSort} 
            className={`flex items-center gap-2 px-6 py-2 rounded-lg font-bold shadow-lg transition-all transform hover:scale-105 ${
              isSorting 
                ? 'bg-red-600 hover:bg-red-500 text-white ring-2 ring-red-500/50' 
                : 'bg-blue-600 hover:bg-blue-500 text-white ring-2 ring-blue-500/50'
            }`}
          >
            {isSorting ? <Square size={18} fill="currentColor" /> : <Play size={18} />}
            {isSorting ? 'Stop' : 'Start Sort'}
          </button>
        </div>
      </header>

      {/* Main Content Grid */}
      <main className="flex-1 p-4 md:p-6 grid grid-cols-1 lg:grid-cols-3 gap-6 overflow-hidden max-w-7xl mx-auto w-full">
        
        {/* Left Col: Visualizer & Tabs */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          
          {/* Visualizer Box */}
          <div className="flex-1 bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-xl relative min-h-[400px] flex flex-col justify-end">
            <div className="absolute top-4 left-4 text-sm text-slate-400 font-mono">
              Array Size: {array.length}
            </div>
            
            <div className="flex items-end justify-center gap-1 h-full w-full">
              {array.map((val, idx) => {
                const isActive = activeIndices.includes(idx);
                const isSorted = sortedIndices.includes(idx);
                let bgColor = "bg-blue-500";
                if (isActive) bgColor = "bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.6)]";
                if (isSorted) bgColor = "bg-emerald-500";

                return (
                  <div 
                    key={idx}
                    className={`w-full rounded-t-md transition-all duration-75 ${bgColor} opacity-90 hover:opacity-100`}
                    style={{ height: `${val}%` }}
                  ></div>
                );
              })}
            </div>
            {/* Base line */}
            <div className="h-1 w-full bg-slate-700 rounded-full mt-1"></div>
          </div>

          {/* Algorithm Selection Tabs */}
          <div className="bg-slate-800 rounded-xl p-2 border border-slate-700 shadow-sm overflow-x-auto scrollbar-hide">
            <div className="flex space-x-2 min-w-max">
              {Object.keys(ALGO_INFO).map((key) => (
                <button
                  key={key}
                  onClick={() => { if (!isSorting) setAlgo(key); }}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${algo === key ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:bg-slate-700 hover:text-slate-200'}`}
                >
                  {ALGO_INFO[key].title}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Col: Info & Code */}
        <div className="flex flex-col gap-6 h-full overflow-hidden">
          
          {/* Complexity Card */}
          <div className="bg-slate-800 rounded-xl p-5 border border-slate-700 shadow-lg">
            <div className="flex items-start justify-between mb-3">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Zap className="text-yellow-400" size={20} />
                {ALGO_INFO[algo].title}
              </h2>
              <span className="px-3 py-1 bg-slate-700 rounded-full text-xs font-mono text-cyan-400 border border-slate-600">
                Time: {ALGO_INFO[algo].complexity}
              </span>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              {ALGO_INFO[algo].desc}
            </p>
          </div>

          {/* Code Viewer */}
          <div className="flex-1 bg-[#1e1e1e] rounded-xl border border-slate-700 shadow-lg overflow-hidden flex flex-col">
            <div className="bg-[#252526] px-4 py-2 flex items-center gap-2 border-b border-slate-700">
              <Code size={16} className="text-blue-400" />
              <span className="text-xs font-mono text-slate-400">algorithm.cpp</span>
            </div>
            <div className="flex-1 overflow-auto p-4 custom-scrollbar">
              <pre className="font-mono text-sm text-slate-300">
                <code>{CPP_CODE[algo]}</code>
              </pre>
            </div>
          </div>

          {/* Legend */}
          <div className="grid grid-cols-3 gap-2 text-center text-xs text-slate-400 font-medium">
            <div className="flex items-center justify-center gap-2 bg-slate-800/50 p-2 rounded border border-slate-700/50">
              <div className="w-3 h-3 bg-blue-500 rounded-sm"></div> Unsorted
            </div>
            <div className="flex items-center justify-center gap-2 bg-slate-800/50 p-2 rounded border border-slate-700/50">
              <div className="w-3 h-3 bg-red-500 rounded-sm shadow-[0_0_8px_rgba(239,68,68,0.4)]"></div> Compare
            </div>
            <div className="flex items-center justify-center gap-2 bg-slate-800/50 p-2 rounded border border-slate-700/50">
              <div className="w-3 h-3 bg-emerald-500 rounded-sm"></div> Sorted
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}