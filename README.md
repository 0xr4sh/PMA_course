# Practical Malware Analysis — Field Course

A browser-based companion course for learning malware analysis, covering static and dynamic analysis, debugging, anti-analysis techniques, and special topics.

## Open the course

Open `index.html` directly in a modern browser, or serve the course locally:

```powershell
cd "C:\path\to\course"
python -m http.server 8000
```

Then visit `http://localhost:8000`.

The `videos.html` page provides the video companion. Course pages are in `chapters/`, shared styles and scripts are in `assets/`, and media files are in `media/`.

## Topics

- Basic and advanced static analysis
- Basic and advanced dynamic analysis
- Debugging and anti-debugging
- Malware behavior and covert capabilities
- Anti-disassembly and anti-virtual-machine techniques
- Packers and special analysis topics

## Safe lab practices

Use malware samples and analysis tools only in an appropriately isolated, authorized environment. Do not execute unknown samples on production or personal systems, and follow the network, snapshot, and data-handling procedures defined by your lab.
