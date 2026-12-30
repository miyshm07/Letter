# A Little Letter for 2027

## Files
- **config.js**: your words and settings. Edit this one.
- style.css: design (only the colours/fonts block at the top needs touching).
- script.js, index.html: how it works. Leave alone.

## Customising
Open `config.js` in any plain text editor. Save, then refresh. If the page goes blank, you probably deleted a quote or comma: undo.

| Change | Section | Before → after |
|---|---|---|
| Her name | 1 | `recipient: "you"` → `recipient: "Asha"` |
| Your name (and seal initial) | 1 | `sender: "Me"` → `sender: "Sam"` |
| Password | 2 | `value: "2027"` → `value: "mango"` |
| Hint | 2 | `hint: "The year…"` → `hint: "Our snack"` |
| A message | 4 | `text: ["It’s me."]` → `text: ["Hey, it’s Sam."]` |
| Picture | 4 | `{ id: "thanks",` → `{ id: "thanks", image: "assets/images/us.jpg",` |
| Hidden message | 5 | `label: "A wish"` → `label: "A hope"` |
| Reaction reply | 6 | `"YAYYYYY."` → `"Yay!"` |
| Volume | 3 | `volume: 0.3` → `volume: 0.15` |
| Song | 3 | `file: "assets/music.mp3"` → `file: "assets/song.mp3"` |
| Stop dust / all motion | 1 | `particles: true` → `false` / `animations: true` → `false` |
| Stop one confetti | 4 / 6 | delete `effect: "confetti",` / `confetti: true` |
| Colour (style.css) | top | `--wax:#7d2e25` → `--wax:#2f4a3a` |
| Font (style.css) | top | `--hand:"Caveat",cursive` → `--hand:Georgia,serif` |

For a new Google Font, also change the font link in index.html.

**Add a card** (before the `prank` line):

    { id: "extra", heading: "One more thing", text: ["First paragraph.", "Second."] },

**Remove** a card by deleting its whole `{ ... },`. **Rearrange** by moving the whole block. Keep `type: "reveal"` last.

**Music:** put your own MP3 (one you have permission to use) at `assets/music.mp3`. Names are case-sensitive. iPhones ignore the volume and fade settings, so make the file itself quiet.

## Receiving her answer
- `method: "none"` (default): shown on her screen only.
- WhatsApp: `method: "whatsapp", phone: "919876543210"` (your number). She must press send. Your number becomes publicly visible in the files.
- Form service: create a form at formspree.io, then `method: "form", endpoint: "https://formspree.io/f/yourid"`. Sent only when she taps the button. Firebase also works but needs more code and security rules.

## Publish on GitHub Pages
1. Sign in at github.com, choose **New repository**, give it a bland name, select **Public**, create.
2. Choose **uploading an existing file**, drag in everything *inside* this folder (including `assets`), then **Commit changes**. Use a computer for this.
3. To add music later: open `assets`, **Add file → Upload files**.
4. **Settings → Pages → Deploy from a branch → main → / (root) → Save**.
5. Wait a few minutes. The address appears on that page: `https://USERNAME.github.io/REPO/`.
6. Open it on your phone. To update, upload the changed file again and commit.

**Troubleshooting:** no styling or blank page: files must sit at the top level, not inside an extra folder. Missing audio or image: check exact spelling and capitals. Old version showing: wait, then refresh.

**After testing** on your own device, add `?reset` to the address to lock back navigation again.

## Privacy
The password is a playful door, **not security**. Anyone can read config.js, including the messages and password, and a public repository lists them. Leave out surnames, addresses, private photos and anything sensitive. For real protection, the whole page can be encrypted before upload with a tool such as StatiCrypt (`npx staticrypt index.html`), but it only encrypts the HTML, so messages would first need to be inlined into it. Use a long passphrase, and never upload the unencrypted originals.
