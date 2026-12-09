# LPU UMS AV Login

Apne laptop par [LPU UMS](https://ums.lpu.in/lpuums/) kholte hi registration ID aur password fill karne ke liye ek personal Chrome aur Edge extension. Ye ek independent project hai.

## 1. Extension download karo

**[Latest ZIP download karo](https://github.com/rockabhishekak/lpu-ums-av-login/archive/refs/heads/main.zip)**. GitHub par **Code → Download ZIP** se bhi yahi files milengi. Windows mein ZIP par right-click karke **Extract All** karo. Extracted folder ko aisi jagah rakho jahan se tum use baad mein move ya delete na karo.

## 2. Browser mein install karo

1. Desktop Chrome ki address bar mein `chrome://extensions` kholo. Edge ke liye `edge://extensions` kholo.
2. **Developer mode** on karo aur **Load unpacked** dabao.
3. Extracted folder ke andar woh folder select karo jisme `manifest.json` dikhta hai. GitHub se download kiye ZIP mein iska naam aam taur par `lpu-ums-av-login-main` hoga.
4. Extensions list mein **LPU UMS AV Login** dikh jayega.

![Chrome Extensions page with Developer mode enabled, Load unpacked visible and LPU UMS AV Login installed](docs/screenshots/load-unpacked.png)

## 3. Pehli baar apna login save karo

Chrome toolbar ke **Extensions** (puzzle icon) menu se **LPU UMS AV Login** kholo. Apni registration ID aur UMS password bharo, phir **Save and open UMS** dabao. Portal naye tab mein khulega. Screenshot mein example details hain.

![Extension popup with a demo registration ID, masked password and Save and open UMS button](docs/screenshots/setup.png)

## 4. Agli baar UMS kaise khulega?

[UMS login page](https://ums.lpu.in/lpuums/) kholo ya extension mein **Open UMS** dabao. Pehle step par extension saved ID aur password bharta hai. Agar Cloudflare verification dikhaye, browser mein use poora hone do. Jab extension doosre password step ko pehchanta hai, woh ek second rukkar sirf password bharta hai aur **Login** dabata hai. Agar OTP ya CAPTCHA maanga jaye, verification khud complete karo.

Popup dobara kholne par saved registration ID aur **Auto-login is on for your saved ID** dikhega. Iska matlab details save ho gayi hain. Account mein sign-in hua hai ya nahi, woh UMS page par dekho.

![Saved-login popup showing the saved demo ID and Remove saved login button](docs/screenshots/saved.png)

## Password badalna ya hatana

- **Update:** Popup mein apni ID check karo, naya password bharo aur **Save and open UMS** dabao.
- **Delete:** **Remove saved login** dabao. Agli baar automatic login ke liye dobara details save karni hongi.
- **Privacy:** Credentials isi browser profile ke local extension storage mein rehte hain. Extension unhe encrypt nahi karta. Apne personal browser profile mein use karo.

## Agar setup mein dikkat aaye

- **Manifest missing:** Extracted folder ke andar jaakar woh folder choose karo jisme seedha `manifest.json` hai.
- **Extension update karna hai:** Latest ZIP extract karo. Pehle load kiye folder ki files update karo, extensions page par **Reload** dabao aur UMS tab refresh karo.
- **Form submit nahi hua:** Official UMS login page aur saved ID check karo. Portal ka form ya verification flow badal jaye to manually sign in karo. Live UMS par Cloudflare ke baad ka login abhi independently verify nahi hua hai.
