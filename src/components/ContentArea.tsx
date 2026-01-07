import type { AIResponse } from '../types';

interface ContentAreaProps {
    data: AIResponse | null;
    isLoading: boolean;
}

export const ContentArea = ({ data, isLoading }: ContentAreaProps) => {
    if (isLoading && !data) {
        return (
            <div className="content placeholder">
                <div style={{ textAlign: 'center' }}>
                    <h3>Gemini is writing... ✍️</h3>
                    <p>Analyzing grammar and vocabulary...</p>
                </div>
            </div>
        );
    }

    if (!data) {
        return (
            <div className="content placeholder">
                <h3>Ready to learn?</h3>
                <p>Type a topic on the left to get started.</p>
            </div>
        );
    }

    return (
        <main className="content">
            <div className="generated-text">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{
                        background: '#dbeafe', color: '#1e40af',
                        padding: '6px 12px', borderRadius: '6px',
                        fontSize: '0.85rem', fontWeight: 'bold', textTransform: 'uppercase'
                    }}>
                        {data.level}
                    </span>
                    <span style={{ color: '#9ca3af', fontSize: '0.9rem' }}>Topic: {data.topic}</span>
                </div>

                <h1>{data.topic}</h1>

                <div className="text-body">
                    {data.text}
                </div>

                <hr style={{ margin: '40px 0', border: 'none', borderTop: '1px solid #e5e7eb' }} />

                <h3>Vocabulary Builder</h3>
                <ul className="vocab-list">
                    {data.vocabulary.map((item, index) => (
                        <li key={index} className="vocab-item">
                            <strong className="vocab-word">{item.word}</strong>
                            <span style={{ display: 'block', color: '#4b5563', fontSize: '0.95rem' }}>
                                {item.translation}
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </main>
    );
};