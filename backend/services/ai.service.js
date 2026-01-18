import OpenAI from "openai";

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

export const extractSkills = async (resumeText) => {
    const response = await client.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [{
            role: "user",
            content: `Extract technical skills from this resume:\n${resumeText}`
        }]
    });

    return response.choices[0].message.content
        .split(",")
        .map(skill => skill.trim());
};
