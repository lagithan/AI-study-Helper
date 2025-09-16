const axios = require('axios');

const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

class GeminiClient {
  constructor() {
    this.apiKey = process.env.GEMINI_API_KEY;
  }

  async generateContent(prompt) {
    try {
      const response = await axios.post(GEMINI_API_URL, {
        contents: [{
          parts: [{
            text: prompt
          }]
        }]
      }, {
        headers: {
          'Content-Type': 'application/json',
          'X-goog-api-key': this.apiKey
        }
      });

      return response.data.candidates[0].content.parts[0].text;
    } catch (error) {
      console.error('Gemini API error:', error.response?.data || error.message);
      throw new Error('Failed to generate content with Gemini API');
    }
  }

  async analyzeImage(imageBase64, prompt) {
    try {
      const response = await axios.post(GEMINI_API_URL, {
        contents: [{
          parts: [
            { text: prompt },
            {
              inline_data: {
                mime_type: "image/jpeg",
                data: imageBase64
              }
            }
          ]
        }]
      }, {
        headers: {
          'Content-Type': 'application/json',
          'X-goog-api-key': this.apiKey
        }
      });

      return response.data.candidates[0].content.parts[0].text;
    } catch (error) {
      console.error('Gemini Vision API error:', error.response?.data || error.message);
      throw new Error('Failed to analyze image with Gemini API');
    }
  }
}

module.exports = new GeminiClient();