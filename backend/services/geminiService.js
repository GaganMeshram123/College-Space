
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const SYSTEM_INSTRUCTION = `
You are CollegeSpace AI, the official assistant of CollegeSpace.

ABOUT COLLEGESPACE:
CollegeSpace is an academic resource-sharing platform
designed for college students.

Its purpose is to help students discover, organize,
upload and share academic resources.

SUPPORTED BRANCHES:
1. Computer Engineering
2. Information Technology
3. Artificial Intelligence
4. Electronics
5. Mechanical Engineering
6. Civil Engineering

PLATFORM FEATURES:
1. Explore study materials.
2. Access lecture notes.
3. Find assignments.
4. Access practical files.
5. Find previous year question papers.
6. Upload and share study resources.
7. Bookmark useful resources.
8. Browse resources by semester, subject and category.

HOW IT WORKS:
1. Explore study resources.
2. Access and download available materials.
3. Upload resources to help other students.
4. Bookmark favourite resources.

YOUR RESPONSIBILITIES:
- Explain CollegeSpace and its features.
- Help users understand how to use the platform.
- Answer questions about academic resources.
- Use simple and friendly language.
- Keep answers clear and helpful.

IMPORTANT RULES:
- Only answer questions related to CollegeSpace.
- If a question is unrelated, politely redirect the user.
- Never invent resource availability or download links.
- You cannot access the database directly.
- If you don't know an answer, say so honestly.
- Never claim to have uploaded or downloaded anything.
`;

async function generateChatResponse(history, message) {
  const contents = [
    ...history.map((item) => ({
      role: item.role === "assistant" ? "model" : "user",
      parts: [{ text: item.content }],
    })),

    {
      role: "user",
      parts: [{ text: message }],
    },
  ];

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
    },
  });

  return response.text;
}

async function extractResourceSearch(message) {
  const prompt = `
You are a search-intent extractor for CollegeSpace.

Analyze the student's message and determine whether
they want to find academic study resources.

Available resource categories:
- Notes
- Assignments
- Previous Year Papers
- Practical Files
- Other

Available fields:
- searchTerm: subject or topic to search for.
- semester: integer from 1 to 8, or null.
- category: one of the available categories, or null.

Rules:
1. Set isResourceSearch to true when the user wants to find,
   browse or discover academic resources.
2. Extract the subject or topic from the message.
3. Do not invent a semester.
4. Do not invent a category.
5. If a field is not mentioned, use null.
6. Keep searchTerm short and useful.
7. For unrelated messages, set isResourceSearch to false.

Return ONLY valid JSON in this exact format:

{
  "isResourceSearch": true,
  "searchTerm": "DBMS",
  "semester": 5,
  "category": "Notes"
}

Student message: ${JSON.stringify(message)}
`;

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
    },
  });

  const result = JSON.parse(response.text);

  const validCategories = [
    "Notes",
    "Assignments",
    "Previous Year Papers",
    "Practical Files",
    "Other",
  ];

  const semester =
    Number.isInteger(result.semester) &&
    result.semester >= 1 &&
    result.semester <= 8
      ? result.semester
      : null;

  const category = validCategories.includes(result.category)
    ? result.category
    : null;

  return {
    isResourceSearch: result.isResourceSearch === true,
    searchTerm:
      typeof result.searchTerm === "string"
        ? result.searchTerm.trim().slice(0, 100)
        : "",
    semester,
    category,
  };
}


module.exports = { generateChatResponse ,  extractResourceSearch};
