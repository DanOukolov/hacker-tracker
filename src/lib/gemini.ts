import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = process.env.GOOGLE_API_KEY!;
const genAI = new GoogleGenerativeAI(apiKey);

export const geminiModel = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

export async function summarizeFiling(title: string, content: string) {
    const prompt = `Analyze the following court filing summary and determine if it is related to "hackers" or "cybersecurity breaches" based on keywords like "18 U.S.C. § 1030", "Access Device Fraud", "SIM Swapping", "Cryptojacking", "Intrusion". 
  
  If it IS related, ignore legal jargon and provide a "Technical Breakdown" of the attack.
  Describe the *method of compromise* (e.g. "SIM Swapping", "SQL Injection", "Credential Stuffing"), specific malware used, or the nature of the unauthorized access.
  Do not just list the legal statute. If the method is not specified, describe the alleged conduct briefly.
  If it is NOT related (e.g. just a generic fraud case or scam), return "NOT_RELEVANT".

  Title: ${title}
  Content: ${content}
  `;

    try {
        const result = await geminiModel.generateContent(prompt);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error('Gemini API Error:', error);
        return 'Error generating summary';
    }
}
