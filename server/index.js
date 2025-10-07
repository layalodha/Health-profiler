const express = require('express');
const cors = require('cors');
const multer = require('multer');
const Tesseract = require('tesseract.js');

const { 
  parseSurveyText, 
  calculateRiskProfile, 
  getAiRecommendations 
} = require('./profilerLogic');

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

const storage = multer.memoryStorage();
const upload = multer({ storage: storage });


app.get('/', (req, res) => {
  res.send('AI Health Profiler API is running!');
});


app.post('/api/profile', upload.single('surveyImage'), async (req, res) => {
  try {
    let rawText = "";

    if (req.file) {
      console.log('Processing image with OCR...');
      const { data: { text } } = await Tesseract.recognize(
        req.file.buffer,
        'eng', 
        { logger: m => console.log(m.status, `${(m.progress * 100).toFixed(2)}%`) } 
      );
      rawText = text;
      console.log('OCR Result:', rawText);
    } else if (req.body.text && req.body.text.trim() !== '') {
      rawText = req.body.text;
      console.log('Received Text:', rawText);
    } else {
      return res.status(400).json({ error: 'No input provided. Please submit either text or an image.' });
    }

    const answers = parseSurveyText(rawText);
    const { risk_level, score, factors, rationale } = calculateRiskProfile(answers);

    const missingFields = Object.values(answers).filter(v => v === null).length;
    if (missingFields > 2) { 
      return res.status(400).json({ status: "incomplete_profile", reason: "More than 50% of survey fields are missing or could not be read." });
    }

    const recommendations = await getAiRecommendations(factors);

    const finalResponse = {
      risk_level,
      factors,
      recommendations,
      details: {
        score,
        rationale,
        parsed_answers: answers
      },
      status: "ok"
    };

    res.status(200).json(finalResponse);

  } catch (error) {
    console.error("An error occurred in the /api/profile endpoint:", error);
    res.status(500).json({ error: 'An internal server error occurred.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
