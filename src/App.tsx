import { Sidebar } from './components/Sidebar';
import { ContentArea } from './components/ContentArea';
import { useGemini } from './hooks/useGemini';

function App() {
    const { generateText, result, isLoading, error } = useGemini();

    return (
        <div className="container">
            <Sidebar
                onGenerate={generateText}
                isLoading={isLoading}
                error={error}
            />

            <ContentArea
                data={result}
                isLoading={isLoading}
            />
        </div>
    );
}

export default App;