// CGPA Weight per semester
const weights = [0.05,0.05,0.10,0.10,0.20,0.20,0.20,0.10];
const pdfBtn = document.getElementById('pdfBtn');

document.getElementById('calcBtn').addEventListener('click', () => {
    const name = document.getElementById('name').value.trim() || '—';
    const roll = document.getElementById('roll').value.trim() || '—';
    const gpas = [];

    // Collect GPA
    for(let i=1;i<=8;i++){
        const val = parseFloat(document.getElementById('gpa'+i).value);
        if(isNaN(val) || val<0 || val>4){
            alert('Enter valid GPA (0-4) for semester '+i);
            return;
        }
        gpas.push(val);
    }

    // Calculate weighted CGPA
    let cgpa=0;
    for(let i=0;i<8;i++) cgpa += gpas[i]*weights[i];
    cgpa = cgpa.toFixed(2);

    // Determine comment & color
    let comment='', bgColor='', fontColor='';
    switch(true){
        case (cgpa >= 3.6):
            comment = "🌟 Outstanding! Keep it up.";
            bgColor="#d1fae5"; fontColor="#065f46"; break;
        case (cgpa >= 3.0):
            comment = "👍 Good! Aim higher.";
            bgColor="#fef9c3"; fontColor="#92400e"; break;
        case (cgpa >= 2.0):
            comment = "⚠️ Average. Improve study habits.";
            bgColor="#ffe4b5"; fontColor="#78350f"; break;
        default:
            comment = "💪 Needs Improvement. Work harder!";
            bgColor="#fca5a5"; fontColor="#991b1b"; break;
    }

    // Show result
    const resultDiv = document.getElementById('result');
    resultDiv.style.display='block';
    resultDiv.style.background=bgColor;
    resultDiv.style.color=fontColor;
    resultDiv.innerHTML = `
        <strong>Name:</strong> ${name}<br>
        <strong>Roll:</strong> ${roll}<br>
        <strong>CGPA:</strong> ${cgpa}<br>
        <strong>Comment:</strong> ${comment}
    `;

    // PDF
    pdfBtn.style.display='inline-block';
    pdfBtn.onclick = () => {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        doc.setFontSize(16);
        doc.text("🌟 CGPA Report 🌟",105,20,null,null,"center");
        doc.setFontSize(12);
        doc.text(`Name: ${name}`,20,40);
        doc.text(`Roll: ${roll}`,20,50);
        doc.text(`CGPA: ${cgpa}`,20,60);
        doc.text(`Comment: ${comment}`,20,70);
        doc.save(`${name}_CGPA_Report.pdf`);
    };
});
