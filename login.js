(() => {
  const attemptKey = "lpu-ums-auto-login:last-attempt";
  const stageKey = "lpu-ums-auto-login:password-step";
  // A dashboard visit ends the previous login attempt, including its retry cooldown.
  if (/^\/lpuums\/studentdashboard\.aspx$/i.test(location.pathname)) {
    sessionStorage.removeItem(attemptKey);
    sessionStorage.removeItem(stageKey);
    return;
  }
  if (!/^\/lpuums(?:\/(?:(?:default|loginnew)\.aspx)?)?$/i.test(location.pathname)) return;

  const retryDelay = 30_000;
  const describe = (element) => [
    element.id, element.name, element.placeholder, element.getAttribute("aria-label"),
    ...Array.from(element.labels ?? [], (label) => label.textContent)
  ].filter(Boolean).join(" ");
  const visible = (element) => element.getClientRects().length > 0 &&
    getComputedStyle(element).visibility === "visible";
  const editable = (input) => visible(input) && !input.matches(":disabled") && !input.readOnly;
  const fill = (input, value) => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
  };

  function findLogin() {
    const passwords = Array.from(document.querySelectorAll('input[type="password"]')).filter(editable);
    if (passwords.length !== 1) return;
    const [password] = passwords;
    const form = password.form;
    if (!form || form.method !== "post" || new URL(form.action).origin !== location.origin) return;
    const controls = Array.from(form.elements);
    const inputs = controls.filter((control) => control instanceof HTMLInputElement && editable(control));
    const textInputs = inputs.filter((input) => ["text", "email", "tel", "number"].includes(input.type));
    const identifiers = textInputs.filter((input) => input.autocomplete === "username" ||
      /user|regist|login.?id|student.?id|email/i.test(describe(input)));
    const registration = identifiers.length === 1 ? identifiers[0] :
      identifiers.length === 0 && textInputs.length === 1 ? textInputs[0] : null;
    const buttons = controls.filter((control) => {
      if (!visible(control)) return false;
      if (!control.matches('button, input[type="submit"], input[type="button"], input[type="image"]')) {
        return false;
      }
      if (control.formAction && control.hasAttribute("formaction") &&
        new URL(control.formAction).origin !== location.origin) return false;
      if (control.hasAttribute("formmethod") && control.formMethod !== "post") return false;
      return /log\s*in|sign\s*in/i.test([describe(control), control.value, control.textContent, control.alt].join(" "));
    });
    if (buttons.length !== 1) return;
    if (registration && /captcha|otp|verification.?code|security.?code/i.test(describe(registration))) return;
    const requiresVerification = inputs.some((input) => input.autocomplete === "one-time-code" ||
      /captcha|otp|verification.?code|security.?code/i.test(describe(input))) ||
      Boolean(form.querySelector(".g-recaptcha, .h-captcha"));
    const response = form.querySelector('[name="cf-turnstile-response"]');
    const cloudflare = Boolean(response || form.querySelector('.cf-turnstile, iframe[src*="challenges.cloudflare.com"]'));
    return { registration, password, button: buttons[0], requiresVerification, cloudflare, pending: cloudflare && !response?.value };
  }

  async function run() {
    const credentials = await chrome.runtime.sendMessage({ type: "ums-credentials" });
    if (!credentials?.registration || !credentials.password) return;

    const deadline = Date.now() + 180_000;
    let stage = JSON.parse(sessionStorage.getItem(stageKey) || "null");
    if (stage?.until <= Date.now()) stage = null;
    if (!stage && Date.now() - Number(sessionStorage.getItem(attemptKey)) < retryDelay) return;
    let readySince = 0;
    let readyField;
    while (Date.now() < deadline) {
      const login = findLogin();
      if (login) {
        const { registration, password, button, requiresVerification, pending, cloudflare } = login;
        if (registration?.value && registration.value !== credentials.registration) return;
        if (password.value && password.value !== credentials.password) return;
        if (!stage && registration) {
          if (!registration.value) fill(registration, credentials.registration);
          fill(password, credentials.password);
          stage = { until: deadline, submitted: false };
          sessionStorage.setItem(stageKey, JSON.stringify(stage));
          if (!requiresVerification && !cloudflare && button.isConnected && !button.disabled) {
            stage.submitted = true;
            sessionStorage.setItem(stageKey, JSON.stringify(stage));
            sessionStorage.setItem(attemptKey, String(Date.now()));
            button.click();
          }
        } else if (stage && !pending && !requiresVerification &&
            (!stage.submitted || !registration || (registration.value && !password.value)) &&
            (!registration || registration.value === credentials.registration)) {
          if (readyField !== password) {
            readySince = Date.now();
            readyField = password;
          }
          if (Date.now() - readySince >= 1000) {
            if (!password.value || !button.disabled) fill(password, credentials.password);
            if (button.isConnected && !button.disabled && !findLogin()?.pending) {
              sessionStorage.removeItem(stageKey);
              sessionStorage.setItem(attemptKey, String(Date.now()));
              button.click();
              return;
            }
          }
        } else {
          readyField = null;
        }
      } else {
        readyField = null;
      }
      await new Promise(resolve => setTimeout(resolve, 150));
    }
    sessionStorage.removeItem(stageKey);
  }

  run().catch(() => {
    // The UMS form stays available for manual sign-in.
  });
})();
