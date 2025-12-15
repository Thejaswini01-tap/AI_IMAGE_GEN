const form = document.getElementById("image-form");
const promptInput = document.getElementById("prompt");
const imagesContainer = document.getElementById("images-container");
const statusText = document.getElementById("status");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const prompt = promptInput.value.trim();
  if (!prompt) return alert("Please enter a prompt");

  statusText.innerText = "Generating images... ⏳";
  imagesContainer.innerHTML = ""; // clear previous images

  try {
    const res = await fetch("/generate-image", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });

    const data = await res.json();

    if (res.ok && data.images && data.images.length > 0) {
      data.images.forEach(url => {
        const img = document.createElement("img");
        img.src = url;
        imagesContainer.appendChild(img);
      });
      statusText.innerText = "Done ✅";
    } else {
      statusText.innerText = data.error || "No images returned ❌";
    }
  } catch (err) {
    console.error(err);
    statusText.innerText = "Error generating images ❌";
  }
});
