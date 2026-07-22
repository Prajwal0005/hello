const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

const targetStr = `          window.speechSynthesis.speak(msg);`;
if (!html.includes(targetStr)) {
  console.log("Could not find target string.");
  process.exit(1);
}

const replacement = targetStr + `
          
          // --- VISUAL POPUP ---
          const popup = document.createElement('div');
          popup.innerHTML = \`<div style="position:fixed;top:50%;left:50%;transform:translate(-50%, -50%);background:#22c55e;color:white;padding:40px 60px;border-radius:16px;box-shadow:0 10px 25px rgba(0,0,0,0.3);z-index:99999;text-align:center;font-family:'Inter',sans-serif;animation:popIn 0.3s ease-out;">
              <div style="font-size:60px;margin-bottom:10px;">✅</div>
              <div style="font-size:32px;font-weight:700;">Payment Received!</div>
              <div style="font-size:24px;margin-top:10px;opacity:0.9;">₹\${amountToSay.toFixed(2)} on UPI</div>
          </div>\`;
          document.body.appendChild(popup);
          
          if (!document.getElementById('popInStyle')) {
              const style = document.createElement('style');
              style.id = 'popInStyle';
              style.innerHTML = '@keyframes popIn { 0% { transform: translate(-50%, -50%) scale(0.5); opacity: 0; } 100% { transform: translate(-50%, -50%) scale(1); opacity: 1; } }';
              document.head.appendChild(style);
          }
          
          setTimeout(() => {
              popup.style.transition = 'opacity 0.5s';
              popup.style.opacity = '0';
              setTimeout(() => popup.remove(), 500);
          }, 3500);
          // ----------------------------------
`;

if (html.includes('VISUAL POPUP')) {
    console.log("Already patched.");
} else {
    html = html.replace(targetStr, replacement);
    fs.writeFileSync('index.html', html);
    console.log("Successfully added visual popup for UPI payments!");
}
