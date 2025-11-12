function generateQR() {
  const url = document.getElementById("urlInput").value.trim();
  const qrContainer = document.getElementById("qrcode");

  // Limpiar QR anterior
  qrContainer.innerHTML = "";

  if (url === "") {
    alert("Por favor, introduce una URL válida.");
    return;
  }

  // Generar QR
  new QRCode(qrContainer, {
    text: url,
    width: 200,
    height: 200,
    colorDark: "#000000",
    colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.H
  });
}