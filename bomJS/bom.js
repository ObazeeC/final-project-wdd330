const data01= "https://raw.githubusercontent.com/christianfurr/bom_api/refs/heads/master/bok.json";



async function displayBOM() {
    try{
        const response = await fetch(data01);
        const data = await response.json();

       const app = document.getElementById("app");

     data.books.forEach(book => {
    const bookDetails = document.createElement("details");
    const bookSummary = document.createElement("summary");
    bookSummary.textContent = book.book;
    bookDetails.appendChild(bookSummary);

    book.chapters.forEach(chapter => {
      const chapDetails = document.createElement("details");
      const chapSummary = document.createElement("summary");
      chapSummary.textContent = `Chapter ${chapter.chapter}`;
      chapDetails.appendChild(chapSummary);

      chapter.verses.forEach(verse => {
        const p = document.createElement("p");
        p.textContent = verse.text ?? JSON.stringify(verse);
        chapDetails.appendChild(p);
      });

      bookDetails.appendChild(chapDetails);
    });

    app.appendChild(bookDetails);
  });

     //   console.log(data);
    }catch(e){
        console.log(e);
    }
}    

displayBOM();





async function display02(){
    try{
        const response = await fetch(data01);
        const data = await response.json();
        const DISPLAY_INTERVAL = 30 * 60 * 1000; // 30 minutes

// 1. Flatten verses
const verses = [];

data.books.forEach(book => {
  book.chapters.forEach(chapter => {
    chapter.verses.forEach((verse, index) => {
      verses.push({
        book: book.book,
        chapter: chapter.chapter,
        verse: index + 1,
        text: verse.text
      });
    });
  });
});

// 2. Get saved index (persist across refresh)
let currentIndex = Number(localStorage.getItem("verseIndex")) || 0;

// 3. Display function
function displayVerse() {
  const v = verses[currentIndex];

  document.getElementById("verse").innerHTML = `
    <strong>${v.book} ${v.chapter}:${v.verse}</strong><br>
    ${v.text}
  `;

  currentIndex = (currentIndex + 1) % verses.length;
  localStorage.setItem("verseIndex", currentIndex);
}

// 4. Initial display
displayVerse();

// 5. Rotate every 30 minutes
setInterval(displayVerse, DISPLAY_INTERVAL);

    }catch(e){
        console.log(e);
    }
}

display02();