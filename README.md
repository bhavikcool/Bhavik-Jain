# MailChat (WhatsApp-style demo)

A lightweight web app prototype that supports:

- Email/password signup and login (no phone number)
- 1:1 chat list
- Text messaging with local persistence in browser storage
- Message deletion
- GIF search and send
- Audio call / video call buttons (opens Jitsi room)
- Built-in AI assistant chat (`ai@assistant`)

## Run

Because this is a static app, you can open `index.html` directly in a browser,
or run a tiny local server:

```bash
python3 -m http.server 8080
```

Then open: `http://localhost:8080`

## Notes

- Data is saved in `localStorage`, so messages persist between refreshes on the same browser.
- This is a demo/prototype and not production-secure.
