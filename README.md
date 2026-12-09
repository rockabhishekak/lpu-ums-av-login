# LPU UMS AV Login

LPU UMS AV Login fills in your registration ID and password when you visit the [LPU UMS login page](https://ums.lpu.in/lpuums/). It is an independent extension for desktop Chrome and Microsoft Edge.

## 1. Download the extension

[Download the latest ZIP](https://github.com/rockabhishekak/lpu-ums-av-login/archive/refs/heads/main.zip), or select **Code → Download ZIP** on GitHub. On Windows, right-click the ZIP and choose **Extract All**. Keep the extracted folder in a permanent location because your browser loads the extension from that folder.

## 2. Install in Chrome or Edge

1. Enter `chrome://extensions` in the Chrome address bar, or `edge://extensions` in Edge.
2. Turn on **Developer mode** and select **Load unpacked**.
3. Select the extracted folder that directly contains `manifest.json`. The GitHub ZIP usually names this folder `lpu-ums-av-login-main`.
4. Look for **LPU UMS AV Login** in the list of installed extensions.

![Chrome Extensions page showing Developer mode, Load unpacked, and the installed LPU UMS AV Login extension](docs/screenshots/load-unpacked.png)

## 3. Save your login details

Open the **Extensions** menu (the puzzle-piece icon in the browser toolbar) and select **LPU UMS AV Login**. Enter your registration ID and UMS password, then select **Save and open UMS**. The portal opens in a new tab. The screenshot below uses a demo account.

![Extension popup showing a demo registration ID, a masked password, and the Save and open UMS button](docs/screenshots/setup.png)

## 4. Sign in on your next visit

Visit the [UMS login page](https://ums.lpu.in/lpuums/) or select **Open UMS** in the extension. Auto-login also runs on the [UMS sign-in page after logout or session expiry](https://ums.lpu.in/lpuums/LoginNew.aspx). The extension fills in your saved ID and password. If Cloudflare verification appears, let it finish in the browser. When the extension detects the second password prompt, it waits one second, fills in only the password, and selects **Login**. Complete any OTP or CAPTCHA prompt yourself.

When you reopen the popup, **Auto-login is on for your saved ID** confirms that your details are saved. Check the UMS tab to confirm that you are signed in.

![Saved-login popup showing the demo registration ID and the Remove saved login button](docs/screenshots/saved.png)

## Update or remove your saved login

- To update your password, open the extension, check your registration ID, enter the new password, and select **Save and open UMS**.
- To delete your saved details, select **Remove saved login**. Save your details again whenever you want to turn auto-login back on.

The extension stores your credentials locally in your browser profile without encrypting them. Use it in your personal browser profile.

## Troubleshooting

- **Missing manifest:** Select the folder that directly contains `manifest.json`. If you see another folder inside the one you extracted, open it and look for the file.
- **Updating the extension:** Extract the latest ZIP and copy the updated files into the folder you originally loaded. Select **Reload** on the browser's extensions page, then refresh the UMS tab.
- **Login form does not submit:** Check that you are on the official UMS login page and that your saved ID is correct. If the portal changes its form or verification steps, sign in manually. The second password step after Cloudflare verification still needs testing on the live portal.
