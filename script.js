const video = document.getElementById("camera");
const canvas = document.getElementById("canvas");
const captureBtn = document.getElementById("capture");
const downloadLink = document.getElementById("downloadLink");
const mask = document.getElementById("mask");

// Start camera
navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } })
    .then(stream => {
        video.srcObject = stream;
    })
    .catch(err => {
        alert("Camera access denied!");
    });

// Capture photo
captureBtn.addEventListener("click", () => {
    const w = video.videoWidth;
    const h = video.videoHeight;

    canvas.width = w;
    canvas.height = h;

    const ctx = canvas.getContext("2d");

    // Draw video on canvas
    ctx.drawImage(video, 0, 0, w, h);

    // Only draw mask if it loaded successfully
    if (mask.naturalWidth > 0 && mask.naturalHeight > 0) {
        // Get mask display dimensions from CSS
        const maskDisplayWidth = (mask.offsetWidth / window.innerWidth) * w;
        const maskDisplayHeight = (mask.offsetHeight / window.innerHeight) * h;

        const maskX = (w - maskDisplayWidth) / 2;
        const maskY = (h * 0.20);

        ctx.drawImage(mask, maskX, maskY, maskDisplayWidth, maskDisplayHeight);
    } else {
        console.warn("Mask image not loaded. Make sure mask.png exists.");
    }

    // Convert canvas to downloadable image and trigger download
    canvas.toBlob(blob => {
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "masked-photo.png";
        link.click();
        URL.revokeObjectURL(url);
    }, "image/png");
});