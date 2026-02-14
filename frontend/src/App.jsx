import React, { useState } from 'react';
import Form from './Components/Form';
import Resume from './Components/Resume';

function App() {
  const [resumeData, setResumeData] = useState(null);
//console.log(resumeData);

  return (
    <div className="min-h-screen p-8 bg-gray-100 text-center">
      <h1 className="text-4xl font-extrabold mb-8 text-blue-900">AI Resume Builder</h1>
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-semibold mb-4 text-gray-700">Enter Your Details</h2>
          <Form setResumeData={setResumeData} />
        </div>
        <div>
          <h2 className="text-xl font-semibold mb-4 text-gray-700">Preview & Download</h2>
          <Resume data={resumeData} />
        </div>
      </div>
    </div>
  );
}

export default App;