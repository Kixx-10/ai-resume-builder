import React, { useState } from "react";
// import axios from "axios";
import { api } from "../api/api";

const Form = ({ setResumeData }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [skills, setSkills] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post(
        "/resume/create",
        {
          name,
          email,
          phone,
          jobTitle,
          summary,
          skills,
        },
        { timeout: 120000 },
      );

      
      setResumeData(res.data.resume);
      //console.log(res.data.resume)
    } catch (err) {
      console.error(err);
      alert("Error generating resume. Try again!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 p-6 bg-white rounded-lg shadow-md text-left"
    >
      <input
        placeholder="Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="p-2 border rounded focus:ring-2 focus:ring-blue-400 outline-none"
        required
      />
      <input
        placeholder="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="p-2 border rounded focus:ring-2 focus:ring-blue-400 outline-none"
        required
      />
      <input
        placeholder="Phone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        className="p-2 border rounded focus:ring-2 focus:ring-blue-400 outline-none"
        required
      />
      <input
        placeholder="Job Title"
        value={jobTitle}
        onChange={(e) => setJobTitle(e.target.value)}
        className="p-2 border rounded focus:ring-2 focus:ring-blue-400 outline-none"
        required
      />
      <textarea
        placeholder="Current Summary (AI will rewrite this)"
        value={summary}
        onChange={(e) => setSummary(e.target.value)}
        className="p-2 border rounded h-32 focus:ring-2 focus:ring-blue-400 outline-none"
        required
      />
      <input
        placeholder="Skills (e.g. React, Node.js, SQL)"
        value={skills}
        onChange={(e) => setSkills(e.target.value)}
        className="p-2 border rounded focus:ring-2 focus:ring-blue-400 outline-none"
        required
      />
      <button
        type="submit"
        disabled={loading}
        className={`p-3 text-white rounded font-bold transition ${loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"}`}
      >
        {loading ? "AI is writing..." : "Generate AI Resume"}
      </button>
    </form>
  );
};

export default Form;
