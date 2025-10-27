
import React, { useState, useCallback } from 'react';
import ControlPanel from './components/ControlPanel';
import CharacterDisplay from './components/CharacterDisplay';
import { ArtStyle } from './types';
import type { CharacterProfile } from './types';
import { generateCharacterImage, generateCharacterProfile } from './services/geminiService';

const App: React.FC = () => {
    const [prompt, setPrompt] = useState<string>('');
    const [artStyle, setArtStyle] = useState<ArtStyle>(ArtStyle.FANTASY);
    const [characterImage, setCharacterImage] = useState<string | null>(null);
    const [characterProfile, setCharacterProfile] = useState<CharacterProfile | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerate = useCallback(async () => {
        if (!prompt.trim() || isLoading) return;

        setIsLoading(true);
        setError(null);
        setCharacterImage(null);
        setCharacterProfile(null);

        try {
            const [imageResult, profileResult] = await Promise.all([
                generateCharacterImage(prompt, artStyle),
                generateCharacterProfile(prompt, artStyle)
            ]);
            
            setCharacterImage(imageResult);
            setCharacterProfile(profileResult);

        } catch (err: any) {
            console.error(err);
            setError(err.message || '캐릭터 생성 중 오류가 발생했습니다. 다시 시도해주세요.');
        } finally {
            setIsLoading(false);
        }
    }, [prompt, artStyle, isLoading]);

    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 font-sans p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto">
                <header className="text-center mb-8">
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">
                        Gemini 게임 캐릭터 생성기
                    </h1>
                    <p className="mt-2 text-lg text-gray-400">당신의 상상 속 캐릭터에 생명을 불어넣으세요.</p>
                </header>
                
                <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-1">
                        <ControlPanel
                            prompt={prompt}
                            setPrompt={setPrompt}
                            artStyle={artStyle}
                            setArtStyle={setArtStyle}
                            onGenerate={handleGenerate}
                            isLoading={isLoading}
                            error={error}
                        />
                    </div>
                    <div className="lg:col-span-2">
                         <CharacterDisplay 
                            image={characterImage} 
                            profile={characterProfile} 
                            isLoading={isLoading}
                        />
                    </div>
                </main>

                <footer className="text-center mt-12 text-gray-500 text-sm">
                    <p>Gemini API로 구동됩니다.</p>
                </footer>
            </div>
        </div>
    );
};

export default App;
