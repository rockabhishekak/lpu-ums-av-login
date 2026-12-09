const form = document.querySelector("#settings");
const registration = document.querySelector("#registration");
const password = document.querySelector("#password");
const save = document.querySelector("#save");
const clear = document.querySelector("#clear");
const status = document.querySelector("#status");

async function initialize() {
  await chrome.storage.local.setAccessLevel({ accessLevel: "TRUSTED_CONTEXTS" });
  const { credentials } = await chrome.storage.local.get("credentials");
  if (credentials) {
    registration.value = credentials.registration;
    status.textContent = "Auto-login is on for your saved ID.";
  }
  clear.disabled = !credentials;
  save.disabled = false;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const id = registration.value.trim();
  if (!id) {
    status.textContent = "Enter your registration ID.";
    return;
  }
  save.disabled = true;
  clear.disabled = true;
  try {
    await chrome.storage.local.set({ credentials: { registration: id, password: password.value } });
    password.value = "";
    clear.disabled = false;
    status.textContent = "Login saved.";
  } catch {
    status.textContent = "Could not save your login.";
    await initialize().catch(() => {});
    return;
  } finally {
    save.disabled = false;
  }
  await chrome.tabs.create({ url: "https://ums.lpu.in/lpuums/" }).catch(() => {
    status.textContent = "Login saved. Use Open UMS to continue.";
  });
});

clear.addEventListener("click", async () => {
  save.disabled = true;
  clear.disabled = true;
  try {
    await chrome.storage.local.remove("credentials");
    form.reset();
    status.textContent = "Saved login removed.";
  } catch {
    clear.disabled = false;
    status.textContent = "Could not remove your saved login.";
  } finally {
    save.disabled = false;
  }
});

initialize().catch(() => {
  status.textContent = "Could not access extension storage.";
});
