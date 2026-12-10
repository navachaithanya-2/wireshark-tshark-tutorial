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

## Practise safely

Capture only networks you own or have written permission to test. Good places to practise: your own browsing, a ping or DNS lookup on your own machine, and the public sample captures on the Wireshark wiki.

## Contributing

Fixes, corrections and new examples are welcome through issues and pull requests. Keep examples general and legal to practise.

Author: Navachaithanya
