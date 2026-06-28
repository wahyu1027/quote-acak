// array quote
const quotes = [
  { text: "Belajar coding itu seperti bersepeda. Pasti jatuh, tapi lama-lama bisa.", author: "Mentor Bijak" },
  { text: "Kode yang baik adalah kode yang bisa dibaca oleh manusia.", author: "Robert C. Martin" },
  { text: "Jangan hapal kode, pahami logikanya.", author: "Developer Senior" },
  { text: "Debugging adalah seni menemukan kesalahan dalam kode.", author: "Grace Hopper" },
  { text: "Koding itu seperti menulis puisi, setiap baris punya makna.", author: "Programmer Kreatif" },
  { text: "Jangan takut untuk mencoba, karena kesalahan adalah bagian dari proses belajar.", author: "Mentor Bijak" },
  { text: "Koding itu seperti memasak, butuh bahan yang tepat dan resep yang baik.", author: "Chef Programmer" },
  { text: "Koding itu seperti bermain musik, butuh latihan dan kreativitas.", author: "Musisi Koding" },
  { text: "Jangan pernah berhenti belajar, karena teknologi terus berkembang.", author: "Developer Ambisius" },
  { text: "Koding itu seperti seni, setiap orang punya gaya dan keunikan sendiri.", author: "Seniman Koding" }
];
// event listener untuk tombol generate quote
const tampilanQuote = document.getElementById('quoteDisplay');
const generateBtn = document.getElementById('generateQuote');

function getRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  return quotes[randomIndex];
}

const quoteAwal = getRandomQuote();
tampilanQuote.value = `"${quoteAwal.text}" - ${quoteAwal.author}`;

generateBtn.addEventListener('click', function() {
  const randomQuote = getRandomQuote();
  tampilanQuote.value = `"${randomQuote.text}" - ${randomQuote.author}`;
});