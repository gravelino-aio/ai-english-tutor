import { useState } from 'react';

interface SidebarProps {
    onGenerate: (prompt: string) => void;
    isLoading: boolean;
    error: string | null;
}

export const Sidebar = ({ onGenerate, isLoading, error }: SidebarProps) => {
    const [prompt, setPrompt] = useState('');

    const handleSend = () => {
        if (prompt.trim()) {
            onGenerate(prompt);
        }
    };

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <img
                    src="https://flagcdn.com/w40/gb.png"
                    alt="UK Flag"
                    className="flag-icon"
                />
                <h2>AI English Tutor</h2>
            </div>

            <div style={{ flex: 1 }}>
                <p>
                    Ask AI to generate a reading text for your level or analyze your own text.
                </p>
            </div>

            <div className="chat-input-area">
                <textarea
                    rows={4}
                    placeholder="E.g.: Create a B2 level story about a cyberpunk city..."
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleSend();
                        }
                    }}
                />
                {error && <p style={{ color: 'red', fontSize: '0.8rem' }}>{error}</p>}

                <button onClick={handleSend} disabled={isLoading || !prompt.trim()}>
                    {isLoading ? 'Generating...' : 'Generate 🚀'}
                </button>
            </div>
        </aside>
    );
};