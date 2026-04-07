import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateInfluencerContent(productName: string, influencerName: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `인플루언서 ${influencerName}가 상품 '${productName}'을(를) 들고 있는 듯한 자연스러운 홍보용 이미지를 생성하기 위한 상세한 프롬프트를 작성해줘. 그리고 이 상품에 대한 매력적인 SNS 홍보 문구(해시태그 포함)도 3가지 버전으로 제안해줘. 응답은 JSON 형식으로 해줘. { "imagePrompt": "...", "captions": ["...", "...", "..."] }`,
      config: {
        responseMimeType: "application/json",
      }
    });

    const result = JSON.parse(response.text || "{}");
    
    // Now generate the image using the prompt
    const imageResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: result.imagePrompt || `A professional influencer holding a ${productName} in a stylish setting, high quality, realistic.`,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
        },
      },
    });

    let imageUrl = "";
    for (const part of imageResponse.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        imageUrl = `data:image/png;base64,${part.inlineData.data}`;
        break;
      }
    }

    return {
      imageUrl,
      captions: result.captions || ["상품이 정말 좋아요!", "강력 추천합니다!", "지금 바로 확인해보세요!"]
    };
  } catch (error) {
    console.error("Error generating content:", error);
    throw error;
  }
}
