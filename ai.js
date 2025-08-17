const ImageDiv = document.getElementById("outputdiv");
const Picture = document.getElementById("image");
const Prompt = document.getElementById("textprompt");
const CopyBtn = document.getElementById("copybtn");
const DownloadBtn = document.getElementById("downloadbtn");
const CreateimageBtn = document.getElementById("createimgbtn");
let currentBlob = null;

const fetchData = async (prompt) => {
  try {
    const response = await fetch("http://localhost:3000/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ inputs: prompt }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    return response;
  } catch (error) {
    console.error("Error fetching data:", error.message);
    return null;
  }
};

const blobToBase64 = async () => {
  if (!currentBlob) return "";
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result.split(",")[1]);
    reader.onerror = reject;
    reader.readAsDataURL(currentBlob);
  });
};

const createimage = async () => {
  ImageDiv.style.display = "none";
  const prompt = Prompt.value.trim();
  if (!prompt) return alert("Please enter a prompt");

  const response = await fetchData(prompt);
  if (!response) return;

  currentBlob = await response.blob();
  const objectUrl = URL.createObjectURL(currentBlob);
  Picture.src = objectUrl;
  ImageDiv.style.display = "block";
};

const copyBase64 = async () => {
  const base64 = await blobToBase64();
  if (base64) {
    await navigator.clipboard.writeText(base64);
    alert("Base64 copied to clipboard!");
  }
};

const downloadImage = () => {
  if (!Picture.src) return;
  const link = document.createElement("a");
  link.href = Picture.src;
  link.download = "AI.png";
  link.click();
};

CreateimageBtn.addEventListener("click", createimage);
DownloadBtn.addEventListener("click", downloadImage);
CopyBtn.addEventListener("click", copyBase64);
