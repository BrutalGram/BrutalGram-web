import React, { useState } from 'react';

export default function BrutalgramForm() {
  const [formData, setFormData] = useState({
    level: 'Dark',
    name: '',
    type: '',
    tone: '',
    dirt: ''
  });

  const [output, setOutput] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Placeholder AI message logic
    const message = `
      🔥 Brutalgram 🔥

      Target: ${formData.name}
      Type: ${formData.type}
      Tone: ${formData.tone}
      Level: ${formData.level}

      Dirt: ${formData.dirt}

      → This person is about to catch hell.
    `;

    setOutput(message);
  };

  return (
    <div className="max-w-2xl mx-auto p-4 text-black">
      <h2 className="text-3xl font-bold text-center mb-6 text-red-700">CRAFT YOUR BRUTALGRAM</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-bold">ROAST LEVEL</label>
          <select name="level" value={formData.level} onChange={handleChange} className="w-full p-2 border">
            <option>Light</option>
            <option>Dark</option>
            <option>Nuclear</option>
          </select>
        </div>

        <div>
          <label className="block font-bold">VICTIM'S NAME</label>
          <input name="name" value={formData.name} onChange={handleChange} className="w-full p-2 border" placeholder="e.g. Todd from accounting" />
        </div>

        <div>
          <label className="block font-bold">TARGET TYPE</label>
          <select name="type" value={formData.type} onChange={handleChange} className="w-full p-2 border">
            <option value="">Choose one...</option>
            <option>Co-worker</option>
            <option>Neighbor</option>
            <option>Family</option>
            <option>Random idiot</option>
          </select>
        </div>

        <div>
          <label className="block font-bold">TONE</label>
          <select name="tone" value={formData.tone} onChange={handleChange} className="w-full p-2 border">
            <option value="">Select tone...</option>
            <option>Petty</option>
            <option>Sarcastic</option>
            <option>Insult Comic</option>
            <option>Passive-Aggressive</option>
          </select>
        </div>

        <div>
          <label className="block font-bold">GIVE US THE DIRT</label>
          <textarea name="dirt" value={formData.dirt} onChange={handleChange} className="w-full p-2 border" placeholder="What's this idiot done now?" />
        </div>

        <button type="submit" className="bg-red-700 text-white font-bold py-2 px-4 w-full hover:bg-red-800 transition">🔥 GENERATE BRUTALGRAM</button>
      </form>

      {output && (
        <div className="mt-6 p-4 border border-red-500 bg-black text-red-500 rounded shadow">
          <pre>{output}</pre>
        </div>
      )}
    </div>
  );
}







