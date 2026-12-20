document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("convertForm");
  const result = document.getElementById("result");

  if (!form || !result) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!document.getElementById("permission").checked) {
      result.textContent = "اجازه صاحب صدای مرجع ضروری است.";
      return;
    }

    const data = new FormData(form);
    data.append("permission", "yes");

    result.textContent = "در حال ارسال فایل‌ها...";

    try {
      const response = await fetch("/api/convert", {
        method: "POST",
        body: data
      });

      const answer = await response.json();
      result.textContent = answer.message;
    } catch {
      result.textContent = "ارتباط با سرور برقرار نشد.";
    }
  });
});
