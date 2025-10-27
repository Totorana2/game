
import { GoogleGenAI, Type } from "@google/genai";
import type { CharacterProfile } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
}
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateCharacterImage(prompt: string, style: string): Promise<string> {
    const fullPrompt = `전문적인 게임 컨셉 아트, ${style} 스타일: ${prompt}. 캐릭터의 전체 모습, 역동적인 포즈.`;
    
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: fullPrompt,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/jpeg',
          aspectRatio: '3:4',
        },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
        const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
        return `data:image/jpeg;base64,${base64ImageBytes}`;
    }

    throw new Error("이미지를 생성하지 못했습니다.");
}

export async function generateCharacterProfile(prompt: string, style: string): Promise<CharacterProfile> {
    const fullPrompt = `당신은 전문 게임 시나리오 작가입니다. 다음 설명과 ${style} 스타일을 기반으로 게임 캐릭터 프로필을 생성해주세요: "${prompt}". 캐릭터의 이름, 클래스, 독특한 능력 3가지(이름과 설명 포함), 그리고 흥미로운 배경 스토리를 포함해주세요.`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: fullPrompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    name: { type: Type.STRING, description: '캐릭터의 이름' },
                    characterClass: { type: Type.STRING, description: '캐릭터의 직업 또는 클래스' },
                    abilities: {
                        type: Type.ARRAY,
                        description: '캐릭터의 특별한 능력 목록',
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                name: { type: Type.STRING, description: '능력의 이름' },
                                description: { type: Type.STRING, description: '능력에 대한 간략한 설명' }
                            },
                            required: ['name', 'description']
                        }
                    },
                    backstory: { type: Type.STRING, description: '캐릭터의 배경 이야기' }
                },
                required: ['name', 'characterClass', 'abilities', 'backstory']
            }
        }
    });
    
    const jsonText = response.text.trim();
    try {
        return JSON.parse(jsonText) as CharacterProfile;
    } catch (e) {
        console.error("Failed to parse JSON response:", jsonText);
        throw new Error("캐릭터 프로필을 파싱하는 데 실패했습니다.");
    }
}
