const headers = {
  "Content-Type": "application/json",
  "Access-Control-Allow-Origin": "*"
};

exports.handler = async (event) => {
  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, headers, body: "" };
  }
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, headers, body: JSON.stringify({ error: "Method not allowed" }) };
  }

  try {
    const input = JSON.parse(event.body || "{}");
    const topic = String(input.topic || "").trim().slice(0, 500);
    const language = String(input.language || "Hindi").slice(0, 40);
    const style = String(input.style || "Mystery / suspense").slice(0, 80);
    const duration = String(input.duration || "45 seconds").slice(0, 30);
    const voice = String(input.voice || "Male, suspenseful and natural").slice(0, 100);

    if (!topic) {
      return { statusCode: 400, headers, body: JSON.stringify({ error: "Topic is required" }) };
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      const content = [
        "SHORTSPILOT AI â SAMPLE CONTENT PACK",
        "",
        "TOPIC: " + topic,
        "LANGUAGE: " + language,
        "STYLE: " + style,
        "DURATION: " + duration,
        "VOICE: " + voice,
        "",
        "HOOK (0â3s):",
        "à¤à¥à¤¯à¤¾ à¤à¤ªà¤¨à¥ à¤à¤­à¥ à¤à¤¸à¥ à¤¬à¤¾à¤¤ à¤¸à¥à¤¨à¥ à¤¹à¥ à¤à¥ à¤¸à¤ à¤¹à¥à¤à¤° à¤­à¥ à¤à¤¿à¤¸à¥ à¤°à¤¹à¤¸à¥à¤¯ à¤à¥à¤¸à¥ à¤²à¤à¥?",
        "",
        "NARRATION:",
        topic + " à¤à¥ à¤ªà¥à¤à¥ à¤à¥ à¤à¤¹à¤¾à¤¨à¥ à¤¬à¥à¤¹à¤¦ à¤¦à¤¿à¤²à¤à¤¸à¥à¤ª à¤¹à¥à¥¤ à¤¶à¥à¤°à¥à¤à¤¤ à¤®à¥à¤ à¤¸à¤¬ à¤à¥à¤ à¤¸à¤¾à¤®à¤¾à¤¨à¥à¤¯ à¤²à¤à¤¤à¤¾ à¤¹à¥, à¤²à¥à¤à¤¿à¤¨ à¤à¥à¤¸à¥-à¤à¥à¤¸à¥ à¤¸à¤ à¤¸à¤¾à¤®à¤¨à¥ à¤à¤¤à¤¾ à¤¹à¥, à¤à¤¹à¤¾à¤¨à¥ à¤à¤ à¤¨à¤¯à¤¾ à¤®à¥à¤¡à¤¼ à¤²à¥à¤¤à¥ à¤¹à¥à¥¤ à¤à¤à¤¿à¤° à¤à¤¸à¤à¤¾ à¤à¤¸à¤²à¥ à¤à¤¾à¤°à¤£ à¤à¥à¤¯à¤¾ à¤¹à¥? à¤ªà¥à¤°à¥ à¤à¤¹à¤¾à¤¨à¥ à¤à¤¾à¤¨à¤¨à¥ à¤à¥ à¤²à¤¿à¤ à¤à¥à¤¡à¤¼à¥ à¤°à¤¹à¤¿à¤à¥¤",
        "",
        "SCENE PLAN:",
        "0â3s: à¤°à¤¹à¤¸à¥à¤¯à¤®à¤¯à¥ à¤à¤ªà¤¨à¤¿à¤à¤ à¤à¥à¤à¥à¤¸à¥à¤ à¤à¤° à¤¤à¥à¤à¤¼ à¤à¥à¤²à¥à¤à¤¼-à¤à¤ªà¥¤",
        "3â12s: à¤µà¤¿à¤·à¤¯ à¤¸à¥ à¤à¥à¤¡à¤¼à¤¾ establishing shotà¥¤",
        "12â28s: à¤¦à¥ à¤¯à¤¾ à¤¤à¥à¤¨ à¤¤à¥à¤à¤¼ à¤¦à¥à¤¶à¥à¤¯, à¤¹à¤° à¤¦à¥à¤¶à¥à¤¯ à¤ªà¤° à¤à¤ à¤®à¥à¤à¥à¤¯ à¤¤à¤¥à¥à¤¯à¥¤",
        "28â40s: suspense build à¤à¤° revealà¥¤",
        "40sâend: à¤¸à¤µà¤¾à¤² à¤à¥ à¤¸à¤¾à¤¥ ending / comment promptà¥¤",
        "",
        "VOICE DIRECTION: " + voice + ". à¤¶à¥à¤°à¥à¤à¤¤ à¤§à¥à¤®à¥ à¤°à¤à¥à¤, à¤¬à¥à¤ à¤®à¥à¤ à¤à¤¤à¤¿ à¤¬à¤¢à¤¼à¤¾à¤à¤ à¤à¤° reveal à¤¸à¥ à¤ªà¤¹à¤²à¥ à¤à¥à¤à¤¾ pause à¤¦à¥à¤à¥¤",
        "",
        "TITLE: " + topic + " | à¤ªà¥à¤°à¤¾ à¤¸à¤ à¤à¥à¤¯à¤¾ à¤¹à¥?",
        "DESCRIPTION: à¤à¤¸ à¤µà¥à¤¡à¤¿à¤¯à¥ à¤®à¥à¤ à¤à¤¾à¤¨à¤¿à¤ " + topic + " à¤¸à¥ à¤à¥à¤¡à¤¼à¥ à¤¦à¤¿à¤²à¤à¤¸à¥à¤ª à¤à¤¹à¤¾à¤¨à¥à¥¤",
        "HASHTAGS: #Shorts #HindiStories #Mystery #Facts"
      ].join("\\n");
      return { statusCode: 200, headers, body: JSON.stringify({ content, mode: "template" }) };
    }

    const prompt = [
      "Create a polished YouTube Shorts production pack.",
      "Write entirely in " + language + ".",
      "Topic: " + topic,
      "Style: " + style,
      "Target duration: " + duration,
      "Voice direction: " + voice,
      "Include: a strong 0-3 second hook, natural narration with approximate timestamps, scene-by-scene visual directions, sound/music cues, emotional voice direction, a clickable title, a concise description, and relevant hashtags.",
      "Make the script original, engaging, factually cautious, and suitable for a faceless creator. Do not invent factual claims; label fictional storytelling clearly when appropriate."
    ].join("\\n");

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + apiKey,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4o-mini",
        messages: [
          { role: "system", content: "You are an expert short-form video producer and scriptwriter." },
          { role: "user", content: prompt }
        ],
        temperature: 0.8
      })
    });

    const result = await response.json();
    if (!response.ok) {
      return { statusCode: 502, headers, body: JSON.stringify({ error: result.error?.message || "AI provider request failed" }) };
    }
    const content = result.choices?.[0]?.message?.content;
    if (!content) throw new Error("No content returned by AI provider");
    return { statusCode: 200, headers, body: JSON.stringify({ content, mode: "ai" }) };
  } catch (error) {
    return { statusCode: 500, headers, body: JSON.stringify({ error: error.message || "Unexpected server error" }) };
  }
};
