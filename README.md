# wireshark-tshark-tutorial

A general, hands-on tutorial for packet analysis with Wireshark (GUI) and TShark (command line). It covers protocols, ports, status codes, common attacks, and the packet patterns they leave behind. It is written for learners and is not tied to any CTF.

## What is inside

| Page | Purpose |
|---|---|
| `index.html` | Why packet analysis matters, layers, protocols, common codes, attacks and their patterns |
| `wireshark.html` | The GUI guide: capture, display filters, Follow Stream, statistics, HTTPS decryption (with mock-up screenshots) |
| `tshark.html` | The terminal guide: options, field extraction, statistics, exporting objects, automation |

Site features: dark theme per page (cyan Home, blue Wireshark, red TShark), a left sidebar that highlights the section you are reading, and copy buttons on code blocks. There is no build step and no dependency; it is plain HTML, CSS and a little JavaScript.

## Folder layout

```
wireshark-tshark-tutorial/
  index.html
  wireshark.html
  tshark.html
  assets/
    css/style.css
    js/app.js
    img/            mock-up screenshots (SVG)
  README.md
  LICENSE
```

## Run it locally

Open `index.html` in a browser. No server is needed.

## Publish with GitHub Pages

1. Create a repository named `wireshark-tshark-tutorial` and push these files to the `main` branch.
2. Open Settings, then Pages. Under Source choose "Deploy from a branch", branch `main`, folder `/ (root)`.
3. Save. After a minute the site appears at `https://<your-username>.github.io/wireshark-tshark-tutorial/`.

## Replace the mock-ups with real screenshots

The images in `assets/img/` are drawn mock-ups, not real captures. To use real screenshots, save PNG files from your own Wireshark window and change the `src` values in `wireshark.html` from `.svg` to `.png`.

## Practise safely

Capture only networks you own or have written permission to test. Good places to practise: your own browsing, a ping or DNS lookup on your own machine, and the public sample captures on the Wireshark wiki.

## Contributing

Fixes, corrections and new examples are welcome through issues and pull requests. Keep examples general and legal to practise.

## Licence

This project is released under the [MIT Licence](LICENSE). You can use, copy, modify and share it, including for teaching, as long as the copyright notice stays with it.

The licence covers this tutorial's text, code and drawings. It does not cover Wireshark or TShark themselves, which are separate software under the GNU GPL. "Wireshark" is a registered trademark of the Wireshark Foundation, and this project is not affiliated with or endorsed by it. For the official documentation, see wireshark.org.

Author: Navachaithanya
