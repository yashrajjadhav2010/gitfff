/**
 * Generates and downloads a crisp, high-resolution keepsake postcard PNG
 * dedicated to Pari from Yashiii, rendered purely on the client.
 */
export function downloadKeepsakeCard(): void {
  const width = 1080;
  const height = 1440;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // 1. Warm cream paper canvas
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#FFFDF9');
  bg.addColorStop(0.5, '#FAF5EC');
  bg.addColorStop(1, '#F5EEF6');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // 2. Subtle ruled diary lines
  ctx.strokeStyle = 'rgba(130, 142, 164, 0.16)';
  ctx.lineWidth = 2;
  for (let y = 180; y < height - 100; y += 56) {
    ctx.beginPath();
    ctx.moveTo(64, y);
    ctx.lineTo(width - 64, y);
    ctx.stroke();
  }

  // 3. Top scalloped crimson border (matching the physical diary)
  ctx.fillStyle = '#8E1D25';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(width, 0);
  ctx.lineTo(width, 54);
  for (let x = width; x >= 0; x -= 36) {
    ctx.lineTo(x - 18, 70);
    ctx.lineTo(x - 36, 52);
  }
  ctx.closePath();
  ctx.fill();

  // 4. Outer archival border frame
  ctx.strokeStyle = '#DDD2C0';
  ctx.lineWidth = 3;
  ctx.strokeRect(44, 104, width - 88, height - 148);

  // 5. Header label
  ctx.textAlign = 'center';
  ctx.fillStyle = '#A82D72';
  ctx.font = '600 24px Georgia, serif';
  ctx.fillText('A LITTLE MEMORY KEEPSAKE', width / 2, 230);

  // 6. Main headline
  ctx.fillStyle = '#221F1D';
  ctx.font = '500 66px Georgia, serif';
  ctx.fillText('Dear Pari,', width / 2, 355);

  // 7. Divider gradient bar
  const barGrad = ctx.createLinearGradient(width / 2 - 110, 0, width / 2 + 110, 0);
  barGrad.addColorStop(0, '#C82829');
  barGrad.addColorStop(0.5, '#A82D72');
  barGrad.addColorStop(1, '#527BB8');
  ctx.fillStyle = barGrad;
  ctx.fillRect(width / 2 - 110, 405, 220, 4);

  // 8. Core quote wrapped cleanly
  const lines = [
    'Pari, never underestimate the',
    'difference you make in',
    "someone's life.",
  ];
  ctx.fillStyle = '#221F1D';
  ctx.font = '400 46px Georgia, serif';
  lines.forEach((line, i) => {
    ctx.fillText(line, width / 2, 525 + i * 72);
  });

  // 9. Handwritten appreciation line
  ctx.fillStyle = '#A82D72';
  ctx.font = 'italic 54px Georgia, serif';
  ctx.fillText('Thank you for being you.', width / 2, 815);

  // 10. Closing diary quote
  ctx.fillStyle = '#4C453F';
  ctx.font = 'italic 34px Georgia, serif';
  ctx.fillText('Some memories are kept in diaries.', width / 2, 955);
  ctx.fillText('Some people are kept in the heart.', width / 2, 1008);

  // 11. Decorative colorful dots
  const dotColors = ['#C82829', '#A82D72', '#765FA6', '#527BB8'];
  dotColors.forEach((color, idx) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(width / 2 - 48 + idx * 32, 1095, 6, 0, Math.PI * 2);
    ctx.fill();
  });

  // 12. Signature
  ctx.fillStyle = '#221F1D';
  ctx.font = '400 32px Georgia, serif';
  ctx.fillText('With lots of gratitude,', width / 2, 1200);

  ctx.fillStyle = '#A82D72';
  ctx.font = 'bold 54px Georgia, serif';
  ctx.fillText('Yashiii', width / 2, 1270);

  // Trigger clean file download
  const link = document.createElement('a');
  link.download = 'for-pari-from-yashiii.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
}
