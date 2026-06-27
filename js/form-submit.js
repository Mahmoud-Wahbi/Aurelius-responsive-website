document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("private-consultation-form");

  if (!form) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    formData.set("form-name", "private-consultation");

    try {
      await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(formData).toString(),
      });

      window.location.href = "/thank-you.html";
    } catch {
      window.location.href = "/thank-you.html";
    }
  });
});
