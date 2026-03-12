async function analyze() {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    console.log("API Key exists:", !!apiKey);
    const response = await fetch("https://res.cloudinary.com/dhlxcif1m/image/upload/v1773018944/l5lxuhicbwaondfabno8.png");
    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const base64Image = buffer.toString("base64");

    const payload = {
      contents: [
        {
          parts: [
            {
              inlineData: {
                data: base64Image,
                mimeType: "image/png"
              }
            },
            { text: "Describe the navigation buttons in this image in extreme detail. What are the exact shapes of the three buttons (left, center, right)? Are they filled or outlined? How thick are the lines? What is the background?" }
          ]
        }
      ]
    };

    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    console.log(JSON.stringify(data, null, 2));
  } catch (error) {
    console.error(error);
  }
}

analyze();
