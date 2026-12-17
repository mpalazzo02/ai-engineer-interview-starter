let page;
const $ = (id) => document.getElementById(id);

async function request(path, body) {
  const response = await fetch(path, body === undefined ? {} : {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Request failed");
  return data;
}

function render(savedPage) {
  page = savedPage;
  $("title").value = page.title;
  $("body").value = page.body;
  $("preview-title").textContent = page.title;
  $("preview-body").textContent = page.body;
  $("version").textContent = `Saved version ${page.version}`;
}

$("save").addEventListener("click", async () => {
  try {
    const data = await request("/api/page", {
      page: { title: $("title").value, body: $("body").value },
    });
    render(data.page);
    $("status").textContent = "Page saved.";
  } catch (error) {
    $("status").textContent = error.message;
  }
});

$("generate").addEventListener("click", async () => {
  try {
    const data = await request("/api/generate", { instruction: $("instruction").value });
    render(data.page);
    $("status").textContent = "AI revision saved.";
  } catch (error) {
    $("status").textContent = error.message;
  }
});

request("/api/page").then((data) => render(data.page)).catch((error) => {
  $("status").textContent = error.message;
});
