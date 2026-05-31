document.addEventListener('DOMContentLoaded', () => {

    // Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Neural Screening Form Submission
    const analyzeForm = document.getElementById('analyze-form');
    const diagOutput = document.getElementById('diagnostic-output');

    if (analyzeForm && diagOutput) {
        analyzeForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const btn = document.getElementById('analyze-btn');
            const age = document.getElementById('patient-age').value;
            const condition = document.getElementById('patient-condition').value;
            const name = document.getElementById('patient-name').value;
            
            btn.disabled = true;
            btn.textContent = 'SCANNING...';
            btn.style.opacity = '0.5';
            
            diagOutput.innerHTML = `
                <p class="diag-line">> INITIATING NEURAL SCAN FOR: <span class="diag-highlight">${name}</span></p>
                <p class="diag-line">> CALIBRATING CORTICAL SENSORS...</p>
                <p class="diag-line">> UPLOADING TELEMETRY TO COGNI-TECH SECURE SERVER...</p>
            `;
            
            try {
                const res = await fetch('http://localhost:3000/api/analyze-compatibility', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ age, condition })
                });
                
                const data = await res.json();
                
                diagOutput.innerHTML += `
                    <p class="diag-line">> <span class="diag-success">[ANALYSIS COMPLETE]</span></p>
                    <p class="diag-line">> NEURAL COMPATIBILITY SCORE: <span class="diag-highlight">${data.candidateScore}</span></p>
                    <p class="diag-line">> ${data.message}</p>
                    <p class="diag-line">> PRIORITY: <span class="diag-highlight">${data.priority}</span></p>
                    <br>
                    <p class="diag-line">> CONCLUSION: ${data.recommendation}</p>
                `;
                
                analyzeForm.reset();
            } catch (err) {
                diagOutput.innerHTML += `
                    <p class="diag-line">> <span style="color: #ef4444;">[CRITICAL ERROR]</span> BACKEND SERVER UNREACHABLE.</p>
                `;
            } finally {
                btn.disabled = false;
                btn.textContent = 'INITIATE SCAN';
                btn.style.opacity = '1';
            }
        });
    }
});
