fetch("events.json")
  .then((response) => {
    if (!response.ok) {
      throw new Error(`Could not load events (HTTP ${response.status})`);
    }
    return response.json();
  })
  .then((events) => {
    const list = document.querySelector("#starred");
    if (!Array.isArray(events)) {
      throw new Error("Invalid events data");
    }

    events.forEach((event) => {
      const item = document.createElement("li");
      item.textContent = `${event.name} — starred ${event.starred}`;
      list.appendChild(item);
    });
  })
  .catch((error) => {
    const list = document.querySelector("#starred");
    const item = document.createElement("li");
    item.setAttribute("role", "alert");
    item.textContent = "Unable to load starred repositories.";
    list.appendChild(item);
    console.error("Failed to load starred repositories:", error);
  });
