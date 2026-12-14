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
        "SHORTSPILOT AI — SAMPLE CONTENT PACK",
        "",
        "TOPIC: " + topic,
        "LANGUAGE: " + language,
        "STYLE: " + style,
        "DURATION: " + duration,
        "VOICE: " + voice,
        "",
        "HOOK (0–3s):",
        "क्या आपने कभी ऐसी बात सुनी है जो सच होकर भी किसी रहस्य जैसी लगे?",
        "",
        "NARRATION:",
        topic + " के पीछे की कहानी बेहद दिलचस्प है। शुरुआत में सब कुछ सामान्य लगता है, लेकिन जैसे-जैसे सच सामने आता है, कहानी एक नया मोड़ लेती है। आखिर इसका असली कारण क्या है? पूरी कहानी जानने के लिए जुड़े रहिए।",
        "",
        "SCENE PLAN:",
        "0–3s: रहस्यमयी ओपनिंग टेक्स्ट और तेज़ क्लोज़-अप।",
        "3–12s: विषय से जुड़ा establishing shot।",
        "12–28s: दो या तीन तेज़ दृश्य, हर दृश्य पर एक मुख्य तथ्य।",
        "28–40s: suspense build और reveal।",
        "40s–end: सवाल के साथ ending / comment prompt।",
        "",
        "VOICE DIRECTION: " + voice + ". शुरुआत धीमी रखें, बीच में गति बढ़ाएँ और reveal से पहले छोटा pause दें।",
        "",
        "TITLE: " + topic + " | पूरा सच क्या है?",
        "DESCRIPTION: इस वीडियो में जानिए " + topic + " से जुड़ी दिलचस्प कहानी।",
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