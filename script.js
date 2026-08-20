let qr;

function generateQR() {

    const text = document.getElementById("qrText").value.trim();
    const date = document.getElementById("qrDate").value;

    if (text === "") {
        alert("Please enter some text or URL");
        return;
    }

    if (date === "") {
        alert("Please select a date");
        return;
    }

    // Convert date to DD/MM/YYYY
    const dateObject = new Date(date);

    const formattedDate =
        String(dateObject.getDate()).padStart(2, "0") +
        "/" +
        String(dateObject.getMonth() + 1).padStart(2, "0") +
        "/" +
        dateObject.getFullYear();

    // Data that will be stored inside QR
    const qrData =
        "Message: " + text +
        "\nDate: " + formattedDate;

    // Clear old QR
    const qrContainer = document.getElementById("qrcode");
    qrContainer.innerHTML = "";

    // Generate QR
    qr = new QRCode(qrContainer, {
        text: qrData,
        width: 300,
        height: 300,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });

    document.getElementById("downloadBtn").style.display = "block";
}


function downloadQR() {

    const qrCanvas = document.querySelector("#qrcode canvas");

    if (!qrCanvas) {
        alert("Please generate the QR code first");
        return;
    }

    const qrSize = qrCanvas.width;

    // White margin
    const padding = 40;

    const finalSize = qrSize + padding * 2;

    const canvas = document.createElement("canvas");

    canvas.width = finalSize;
    canvas.height = finalSize;

    const ctx = canvas.getContext("2d");

    // White background
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, finalSize, finalSize);

    // Draw QR
    ctx.drawImage(
        qrCanvas,
        padding,
        padding,
        qrSize,
        qrSize
    );

    // Download
    const link = document.createElement("a");

    link.download = "my-qrcode.png";
    link.href = canvas.toDataURL("image/png");

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}