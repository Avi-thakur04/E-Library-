import { useState } from 'react';
import AIPanel from '../components/AIPanel';

function Reader() {
    const [selectedText, setSelectedText] = useState('');
    const [showAIPanel, setShowAIPanel] = useState(false);

    const handleTextSelection = () => {
        const selection = window.getSelection();
        if (selection && selection.toString().trim().length > 0) {
            setSelectedText(selection.toString());
            setShowAIPanel(true);
        }
    };

    const closePanel = () => {
        setShowAIPanel(false);
        setSelectedText('');
        window.getSelection().removeAllRanges();
    };

    return (
        <div className="min-h-screen bg-amber-50 relative flex overflow-hidden">
            <div
                className={`flex-1 p-8 md:p-16 overflow-y-auto transition-all duration-300 ${showAIPanel ? 'mr-80' : ''}`}
                onMouseUp={handleTextSelection}
            >
                <div className="max-w-3xl mx-auto bg-white p-10 shadow-lg min-h-[80vh] rounded-sm">
                    <h1 className="text-3xl font-serif font-bold text-gray-900 mb-6 border-b pb-4">
                        Alice's Adventures in Wonderland
                    </h1>
                    <div className="prose prose-lg prose-serif text-gray-800 leading-relaxed font-serif">
                        <p className="mb-4">
                            Alice was beginning to get very tired of sitting by her sister on the bank, and of having nothing to do: once or twice she had peeped into the book her sister was reading, but it had no pictures or conversations in it, “and what is the use of a book,” thought Alice “without pictures or conversations?”
                        </p>
                        <p className="mb-4">
                            So she was considering in her own mind (as well as she could, for the hot day made her feel very sleepy and stupid), whether the pleasure of making a daisy-chain would be worth the trouble of getting up and picking the daisies, when suddenly a White Rabbit with pink eyes ran close by her.
                        </p>
                        <p className="mb-4">
                            There was nothing so VERY remarkable in that; nor did Alice think it so VERY much out of the way to hear the Rabbit say to itself, “Oh dear! Oh dear! I shall be late!” (when she thought it over afterwards, it occurred to her that she ought to have wondered at this, but at the time it all seemed quite natural); but when the Rabbit actually TOOK A WATCH OUT OF ITS WAISTCOAT-POCKET, and looked at it, and then hurried on, Alice started to her feet, for it flashed across her mind that she had never before seen a rabbit with either a waistcoat-pocket, or a watch to take out of it, and burning with curiosity, she ran across the field after it, and fortunately was just in time to see it pop down a large rabbit-hole under the hedge.
                        </p>
                        <p className="mb-4">
                            In another moment down went Alice after it, never once considering how in the world she was to get out again.
                        </p>
                        <p className="border-t pt-4 mt-8 text-sm text-gray-500 italic">
                            (Select any text from the above paragraphs to activate the AI Assistant)
                        </p>
                    </div>
                </div>
            </div>

            {/* AI Panel */}
            {showAIPanel && (
                <AIPanel selectedText={selectedText} onClose={closePanel} />
            )}
        </div>
    );
}

export default Reader;
