export interface VocabularyItem {
    word: string;
    translation: string;
}

export interface AIResponse {
    level: string;
    topic: string;
    text: string;
    vocabulary: VocabularyItem[];
}