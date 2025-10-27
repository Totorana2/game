
import React from 'react';
import type { CharacterProfile } from '../types';

interface CharacterDisplayProps {
    image: string | null;
    profile: CharacterProfile | null;
    isLoading: boolean;
}

const CharacterImageSkeleton: React.FC = () => (
    <div className="w-full aspect-[3/4] bg-gray-700 rounded-lg animate-pulse flex items-center justify-center">
        <svg className="w-1/4 h-1/4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
    </div>
);

const CharacterProfileSkeleton: React.FC = () => (
     <div className="space-y-6 animate-pulse">
        <div className="h-8 bg-gray-700 rounded w-3/4"></div>
        <div className="h-6 bg-gray-700 rounded w-1/2"></div>
        <div className="space-y-4">
            <div className="h-4 bg-gray-700 rounded"></div>
            <div className="h-4 bg-gray-700 rounded w-5/6"></div>
        </div>
        <div className="space-y-3">
            <div className="h-5 bg-gray-700 rounded w-1/3"></div>
            <div className="h-4 bg-gray-700 rounded"></div>
            <div className="h-4 bg-gray-700 rounded w-11/12"></div>
        </div>
    </div>
);

const CharacterDisplay: React.FC<CharacterDisplayProps> = ({ image, profile, isLoading }) => {
    const renderContent = () => {
        if (isLoading) {
            return (
                <>
                    <CharacterImageSkeleton />
                    <CharacterProfileSkeleton />
                </>
            );
        }

        if (!image || !profile) {
            return (
                <div className="col-span-2 flex flex-col items-center justify-center text-center text-gray-500 h-full py-20">
                    <svg className="w-24 h-24 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                    <h3 className="text-xl font-semibold">캐릭터 생성기</h3>
                    <p className="mt-1 max-w-md">왼쪽 패널에 설명을 입력하고 아트 스타일을 선택하여 새로운 게임 캐릭터를 생성해보세요.</p>
                </div>
            );
        }

        return (
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="w-full">
                    <img src={image} alt={profile.name} className="w-full h-auto object-cover rounded-lg shadow-2xl border-2 border-gray-700" />
                </div>
                <div className="flex flex-col space-y-6">
                    <div>
                        <h2 className="text-4xl font-bold text-white tracking-wider">{profile.name}</h2>
                        <p className="text-xl font-semibold text-indigo-400 mt-1">{profile.characterClass}</p>
                    </div>

                    <div className="bg-gray-800/50 p-4 rounded-lg">
                        <h3 className="text-lg font-bold text-indigo-300 mb-3 border-b border-gray-700 pb-2">능력</h3>
                        <ul className="space-y-3">
                            {profile.abilities.map((ability, index) => (
                                <li key={index}>
                                    <p className="font-semibold text-gray-200">{ability.name}</p>
                                    <p className="text-sm text-gray-400">{ability.description}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                    
                    <div className="bg-gray-800/50 p-4 rounded-lg flex-grow">
                        <h3 className="text-lg font-bold text-indigo-300 mb-3 border-b border-gray-700 pb-2">배경 이야기</h3>
                        <p className="text-gray-300 leading-relaxed text-sm">{profile.backstory}</p>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="bg-gray-800 p-6 md:p-8 rounded-lg shadow-inner min-h-[500px]">
            {renderContent()}
        </div>
    );
};

export default CharacterDisplay;
