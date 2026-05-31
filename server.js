const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Endpoint to simulate Neural Compatibility Check
app.post('/api/analyze-compatibility', (req, res) => {
    const { age, condition } = req.body;
    console.log(`[COGNI-TECH] Analyzing candidate... Age: ${age}, Condition: ${condition}`);
    
    setTimeout(() => {
        // Simulate a medical/cybernetic analysis
        const matchScore = Math.floor(75 + Math.random() * 24); // 75 to 99
        
        res.json({
            status: "ANALYSIS_COMPLETE",
            candidateScore: `${matchScore}%`,
            message: `Neural pathway structure is compatible for ${condition} therapy.`,
            recommendation: "Approved for Phase 2 Clinical Trials.",
            priority: matchScore > 90 ? "HIGH" : "STANDARD"
        });
    }, 2000);
});

// Endpoint for booking a consultation
app.post('/api/consultation', (req, res) => {
    setTimeout(() => {
        res.json({
            status: "BOOKED",
            message: "A specialist will contact you within 24 hours to schedule your neural mapping."
        });
    }, 1000);
});

app.listen(PORT, () => {
    console.log(`[COGNI-TECH] Backend Server running on http://localhost:${PORT}`);
});
