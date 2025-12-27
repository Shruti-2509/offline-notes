if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js");
}

// Load text notes
async function loadTextNotes() {
  try {
    // Try online / normal fetch
    const response = await fetch("data/textNotes.json");
    const notes = await response.json();
    displayNotes(notes);
  } catch (error) {
    // Offline fallback: get from cache
    const cache = await caches.open("offline-notes-v2");
    const cachedResponse = await cache.match("data/textNotes.json");

    if (cachedResponse) {
      const notes = await cachedResponse.json();
      displayNotes(notes);
    } else {
      console.log("No cached text notes found");
    }
  }
}

function displayNotes(notes) {
  const container = document.getElementById("textNotes");
  container.innerHTML = "";

  notes.forEach(note => {
    const div = document.createElement("div");
    div.className = "note";

    div.innerHTML = `
      <h3>${note.title}</h3>
      <p>${note.content}</p>
    `;

    container.appendChild(div);
  });
}

// Call function
loadTextNotes();
