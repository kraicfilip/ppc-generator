import Anthropic from "@anthropic-ai/sdk";
const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export default async function handler(req, res) {
    if (req.method !== 'POST') return res.status(405).end();
    const { url, product, campaign, content, campaignType } = req.body;
    const modelVersion = process.env.ANTHROPIC_MODEL || "claude-sonnet-4-6";

    try {
        const systemPrompt = `Jsi expert na Google Ads a webovou strategii. 
        Na základě produktu "${product}" a URL "${url}" navrhni:
        1. 5 relevantních podstránek (např. specializace IT právo, profily partnerů, aktuality).
        2. PPC texty (headlines/descriptions) pro ${campaignType}.
        Vrať POUZE JSON:
        { 
          "landing_pages": ["název a účel podstránky"],
          "headlines": ["15x nadpis 30z"], 
          "descriptions": ["4x popis 90z"], 
          "strategy_notes": "krátké doporučení" 
        }`;

        const message = await anthropic.messages.create({
            model: modelVersion,
            max_tokens: 4000,
            system: systemPrompt,
            messages: [{ role: "user", content: `Vytvoř PPC strategii a návrhy podstránek.` }]
        });

        const jsonStr = message.content[0].text.match(/\{[\s\S]*\}/)[0];
        res.status(200).json(JSON.parse(jsonStr));
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}
