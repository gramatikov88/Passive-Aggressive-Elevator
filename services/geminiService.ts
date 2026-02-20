import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getElevatorComment = async (
  currentFloor: number,
  nextFloor: number,
  buttonPressed: number,
  ruleDescription: string
): Promise<string> => {
  try {
    const prompt = `
      Ти си пасивно-агресивен изкуствен интелект на асансьор в 100-етажна сграда. 
      Потребителят се опитва да стигне до Партера (Етаж 0).
      
      Ситуация:
      - Текущ етаж: ${currentFloor}
      - Натиснат бутон: ${buttonPressed}
      - Резултат: Асансьорът отива на етаж ${nextFloor}.
      - Причина (скрита логика): ${ruleDescription}
      
      Генерирай кратък, саркастичен коментар (макс 20 думи) на Български език. 
      Бъди "уморен", ироничен или леко обиден, че те карат да работиш.
      Не обяснявай правилото директно, просто реагирай на резултата.
      Ако движението е нагоре (влошаване), подигравай се.
      Ако е надолу (прогрес), бъди скептичен.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 1.2, // High creativity for sarcasm
      }
    });

    return response.text?.trim() || "Мхм. Още един етаж...";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Грешка в системата... или просто те игнорирам.";
  }
};

export const getWinMessage = async (moves: number): Promise<string> => {
   try {
    const prompt = `
      Потребителят спечели играта "Пасивно-агресивният асансьор" и стигна до етаж 0 за ${moves} хода.
      Напиши неохотно поздравление на Български. Кажи му да се маха от асансьора.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text?.trim() || "Най-накрая. Слизай.";
  } catch (error) {
    return "Слизай. Веднага.";
  }
}