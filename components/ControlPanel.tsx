
import React from 'react';
import { ArtStyle } from '../types';
import LoadingSpinner from './LoadingSpinner';

interface ControlPanelProps {
    prompt: string;
    setPrompt: (prompt: string) => void;
    artStyle: ArtStyle;
    setArtStyle: (style: ArtStyle) => void;
    onGenerate: () => void;
    isLoading: boolean;
    error: string | null;
}

const ControlPanel: React.FC<ControlPanelProps> = ({ prompt, setPrompt, artStyle, setArtStyle, onGenerate, isLoading, error }) => {
    return (
        <div className="flex flex-col space-y-6 p-6 bg-gray-800 rounded-lg shadow-lg">
            <div>
                <label htmlFor="description" className="block text-sm font-medium text-indigo-300 mb-2">
                    캐릭터 설명
                </label>
                <textarea
                    id="description"
                    rows={5}
                    className="w-full bg-gray-900 border border-gray-700 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 text-gray-200 p-3 transition"
                    placeholder="예: 용의 비늘 갑옷을 입고 빛나는 검을 든 용감한 기사"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                />
            </div>

            <div>
                <label htmlFor="art-style" className="block text-sm font-medium text-indigo-300 mb-2">
                    아트 스타일
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {Object.values(ArtStyle).map((style) => (
                        <button
                            key={style}
                            onClick={() => setArtStyle(style)}
                            className={`px-4 py-2 text-sm font-semibold rounded-md transition-all duration-200 ease-in-out transform hover:scale-105 ${
                                artStyle === style
                                    ? 'bg-indigo-600 text-white shadow-lg'
                                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                            }`}
                        >
                            {style}
                        </button>
                    ))}
                </div>
            </div>

            <div className="pt-4">
                 <button
                    onClick={onGenerate}
                    disabled={isLoading || !prompt.trim()}
                    className="w-full flex justify-center items-center px-6 py-4 border border-transparent text-base font-bold rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500 disabled:bg-gray-500 disabled:cursor-not-allowed transition-colors duration-300"
                >
                    {isLoading ? (
                        <>
                            <LoadingSpinner />
                            <span>생성 중...</span>
                        </>
                    ) : (
                        '캐릭터 생성'
                    )}
                </button>
            </div>
             {error && <p className="text-red-400 text-center text-sm mt-4">{error}</p>}
        </div>
    );
};

export default ControlPanel;
