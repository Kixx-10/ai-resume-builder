import React from 'react';
import html2pdf from 'html2pdf.js';

const Resume = ({ data }) => {
  const downloadPDF = () => {
    const element = document.getElementById('resume-pdf');
    const options = {
      margin: 0.5,
      filename: `${data?.fullName || "Resume"}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    html2pdf().set(options).from(element).save();
  };

  if (!data) {
    return (
      <div className="p-10 border-2 border-dashed border-gray-300 rounded-lg text-gray-400">
        Your AI-generated resume preview will appear here.
      </div>
    );
  }

  return (
    <div className="animate-fadeIn">
      <button onClick={downloadPDF} className="mb-4 w-full p-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition font-bold">
        Download PDF
      </button>
      
      <div id="resume-pdf" className="p-10 border bg-white shadow-2xl text-left font-serif min-h-[800px]">
        <header className="border-b-4 border-blue-900 pb-4 mb-6">
          <h1 className="text-4xl font-black text-blue-900 uppercase tracking-tighter">{data.name}</h1>
          <p className="text-xl font-bold text-gray-700 mt-1">{data.jobTitle}</p>
          <div className="text-sm text-gray-600 mt-2 flex flex-wrap gap-3">
            <span>📞 {data.phone}</span> | <span>📧 {data.email}</span>
          </div>
        </header>

        <section className="mb-8">
          <h2 className="text-lg font-black text-blue-900 border-b-2 border-gray-200 mb-3 tracking-widest uppercase">Professional Summary</h2>
          <p className="text-gray-800 leading-relaxed text-justify">
            {data.summary}
          </p>
        </section>

        <section>
          <h2 className="text-lg font-black text-blue-900 border-b-2 border-gray-200 mb-3 tracking-widest uppercase">Key Expertise & Skills</h2>
          <div className="flex flex-wrap gap-2">
            {data.skills.split(',').map((skill, index) => (
              <span key={index} className="bg-gray-100 px-3 py-1 rounded text-sm font-semibold text-gray-700 border border-gray-300">
                {skill.trim()}
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Resume;