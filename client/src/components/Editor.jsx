import React, { useState } from "react";
import axios from "axios";
import { FaSpellCheck, FaSyncAlt, FaCheck, FaPencilAlt } from "react-icons/fa";
import { SiGrammarly } from "react-icons/si";
import { usePrivy } from "@privy-io/react-auth";

// ✅ USE ENV VARIABLE
const BASE_URL = import.meta.env.VITE_API_URL;

const Editor = () => {
  const { getAccessToken } = usePrivy();

  const [text, setText] = useState("");
  const [selectedSentence, setSelectedSentence] = useState("");
  const [rephrasedSentences, setRephrasedSentences] = useState([]);
  const [correctedSentences, setCorrectedSentences] = useState([]);
  const [spellCheckedText, setSpellCheckedText] = useState("");
  const [grammarCheckedText, setGrammarCheckedText] = useState("");

  const handleTextChange = (e) => setText(e.target.value);

  const handleSentenceSelection = () => {
    const selection = window.getSelection().toString();
    if (selection) setSelectedSentence(selection);
  };

  // ✅ REPHRASE
  const rephraseSentence = async () => {
    try {
      const response = await axios.post(
        `${BASE_URL}/api/analyze`,
        { sentence: selectedSentence },
        {
          headers: {
            Authorization: `Bearer ${await getAccessToken()}`,
          },
        }
      );

      // ✅ FIXED (IMPORTANT)
      setRephrasedSentences(response.data);
    } catch (error) {
      console.error("Error rephrasing:", error);
    }
  };

  const addCorrectedSentence = (sentence) => {
    setCorrectedSentences([...correctedSentences, sentence]);
  };

  // ✅ SPELL CHECK
  const checkSpelling = async () => {
    try {
      const response = await axios.post(
        `${BASE_URL}/api/spellcheck`,
        { text },
        {
          headers: {
            Authorization: `Bearer ${await getAccessToken()}`,
          },
        }
      );

      setSpellCheckedText(response.data.correctedText);
    } catch (error) {
      console.error("Error spelling:", error);
    }
  };

  // ✅ GRAMMAR CHECK
  const checkGrammar = async () => {
    try {
      const response = await axios.post(
        `${BASE_URL}/api/grammarcheck`,
        { text }
      );

      setGrammarCheckedText(response.data.correctedText);
    } catch (error) {
      console.error("Error grammar:", error);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 bg-gray-100 min-h-screen">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <div className="bg-white shadow-lg rounded-lg p-6 mb-8">
            <h2 className="text-2xl font-bold mb-4 text-blue-600">
              AI Writing Assistant
            </h2>

            <textarea
              value={text}
              onChange={handleTextChange}
              onMouseUp={handleSentenceSelection}
              placeholder="Type your text here..."
              rows={10}
              className="w-full p-4 border rounded-lg"
            />

            <div className="flex justify-end mt-4 space-x-4">
              <Button onClick={checkSpelling} icon={<FaSpellCheck />}>
                Check Spelling
              </Button>
              <Button onClick={checkGrammar} icon={<SiGrammarly />}>
                Check Grammar
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ResultSection
              title="Spell Checked"
              text={spellCheckedText}
              onAccept={() => addCorrectedSentence(spellCheckedText)}
            />

            <ResultSection
              title="Grammar Checked"
              text={grammarCheckedText}
              onAccept={() => addCorrectedSentence(grammarCheckedText)}
            />
          </div>

          {selectedSentence && (
            <div className="bg-white p-6 my-8 rounded-lg">
              <h3 className="text-lg font-semibold">Selected:</h3>
              <p>{selectedSentence}</p>

              <Button onClick={rephraseSentence} icon={<FaSyncAlt />}>
                Rephrase
              </Button>
            </div>
          )}

          {rephrasedSentences.length > 0 && (
            <div className="bg-white p-6 my-8 rounded-lg">
              <h3 className="text-lg font-semibold">Rephrased:</h3>

              {rephrasedSentences.map((sentence, index) => (
                <div key={index}>
                  <p>{sentence}</p>
                  <Button onClick={() => addCorrectedSentence(sentence)}>
                    Accept
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white p-6 rounded-lg">
          <h3 className="font-semibold">Corrected</h3>

          {correctedSentences.map((s, i) => (
            <p key={i}>{s}</p>
          ))}
        </div>
      </div>
    </div>
  );
};

const Button = ({ onClick, children, icon }) => (
  <button onClick={onClick} className="bg-blue-600 text-white px-4 py-2 m-1 rounded">
    {icon} {children}
  </button>
);

const ResultSection = ({ title, text, onAccept }) =>
  text && (
    <div className="bg-white p-4 rounded">
      <h3>{title}</h3>
      <p>{text}</p>
      <Button onClick={onAccept}>Accept</Button>
    </div>
  );

export default Editor;