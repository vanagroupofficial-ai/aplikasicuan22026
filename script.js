function startAI() {
  const result = document.getElementById("result");
  result.textContent = "⏳ Speed Man AI sedang memproses...";

  setTimeout(() => {
    result.textContent =
      "✅ Analisis selesai! AI siap membantu bisnis Anda lebih cepat dan efisien.";
  }, 1500);
}
