import { useState } from 'react';
import aiService from '../services/aiService';

function AIPanel({ selectedText, onClose }) {
    const [result, setResult] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleCommand = async (command) => {
        setLoading(true);
        setError(null);
        setResult('');
        try {
            // Hardcoded target language 'es' (Spanish) for translation demo
            const data = await aiService.processText(selectedText, command, 'es');
            setResult(data.result);
        } catch (err) {
            console.error(err);
            setError('Failed to process text. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed right-0 top-0 h-full w-80 bg-white shadow-2xl p-6 overflow-y-auto border-l border-gray-200 z-50 transition-transform transform translate-x-0">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-gray-800">AI Assistant</h3>
                <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>

            <div className="mb-6 bg-gray-50 p-4 rounded-lg border border-gray-200">
                <h4 className="text-sm font-semibold text-gray-600 mb-2">Selected Text:</h4>
                <p className="text-gray-800 italic text-sm line-clamp-4">
                    "{selectedText}"
                </p>
            </div>

            <div className="space-y-3 mb-8">
                <button
                    onClick={() => handleCommand('explain')}
                    className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition"
                    disabled={loading}
                >
                    <span>Explain Meaning</span>
                </button>
                <button
                    onClick={() => handleCommand('summarize')}
                    className="w-full flex items-center justify-center gap-2 bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition"
                    disabled={loading}
                >
                    <span>Summarize</span>
                </button>
                <button
                    onClick={() => handleCommand('translate')}
                    className="w-full flex items-center justify-center gap-2 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition"
                    disabled={loading}
                >
                    <span>Translate to Spanish</span>
                </button>
            </div>

            {loading && (
                <div className="flex justify-center my-4">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
            )}

            {error && (
                <div className="bg-red-50 text-red-600 p-3 rounded-md mb-4 text-sm">
                    {error}
                </div>
            )}

            {result && (
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                    <h4 className="text-sm font-semibold text-blue-800 mb-2">Result:</h4>
                    <p className="text-gray-800 text-sm whitespace-pre-wrap leading-relaxed">
                        {result}
                    </p>
                </div>
            )}
        </div>
    );
}

export default AIPanel;
