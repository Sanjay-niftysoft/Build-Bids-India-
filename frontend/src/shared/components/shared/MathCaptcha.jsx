import React, { useState, useEffect } from 'react';

export default function MathCaptcha({ onVerify }) {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [operation, setOperation] = useState('+');
  const [userAnswer, setUserAnswer] = useState('');
  const [error, setError] = useState(false);

  // Generate math problem
  const generateProblem = () => {
    const isAddition = Math.random() > 0.5;
    const n1 = Math.floor(Math.random() * 10) + 1; // 1 to 10
    const n2 = Math.floor(Math.random() * 10) + 1; // 1 to 10
    
    setNum1(n1);
    setNum2(n2);
    setOperation(isAddition ? '+' : '-');
    setUserAnswer('');
    onVerify(false); // Reset verification state
    setError(false);
  };

  useEffect(() => {
    generateProblem();
  }, []);

  const handleChange = (e) => {
    const val = e.target.value;
    setUserAnswer(val);

    const correctAnswer = operation === '+' ? num1 + num2 : num1 - num2;
    const isCorrect = parseInt(val, 10) === correctAnswer;
    
    if (isCorrect) {
      setError(false);
      onVerify(true);
    } else {
      onVerify(false);
    }
  };

  const handleBlur = () => {
    const correctAnswer = operation === '+' ? num1 + num2 : num1 - num2;
    if (userAnswer !== '' && parseInt(userAnswer, 10) !== correctAnswer) {
      setError(true);
    } else {
      setError(false);
    }
  };

  return (
    <div className="bg-[#F7F9FC] border border-[#D9E1EA] rounded-xl p-5 space-y-3">
      <div className="flex justify-between items-center">
        <label className="block text-sm font-semibold text-[#172033]">
          Security Verification <span className="text-red-500">*</span>
        </label>
        <button
          type="button"
          onClick={generateProblem}
          className="text-xs text-[#f1701a] hover:underline focus:outline-none"
        >
          Change Question
        </button>
      </div>
      
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-lg font-bold text-[#0e1f4b] bg-white border border-[#D9E1EA] px-4 py-2.5 rounded-lg shadow-sm whitespace-nowrap">
          {num1} {operation} {num2} = 
        </span>
        <input
          type="number"
          value={userAnswer}
          onChange={handleChange}
          onBlur={handleBlur}
          className={`w-28 px-4 py-2.5 rounded-lg border transition-all text-center font-bold text-lg focus:outline-none focus:ring-2 ${
            error 
              ? 'border-red-500 focus:ring-red-200 text-red-600 bg-red-50' 
              : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20 bg-white text-[#172033]'
          }`}
          placeholder="??"
          required
        />
      </div>
      {error && (
        <p className="text-red-500 text-xs mt-1">Incorrect answer. Please solve the calculation to submit.</p>
      )}
    </div>
  );
}
