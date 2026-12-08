# Performance Review Generator

A small office satire site inspired by the old Dilbert.com performance review generator. Enter a name and answer three questions to get a deadpan appraisal you can copy or print. Submit the same answers again to get a different appraisal structure and fresh wording. Each answer has its own rotating set of lines.

## Run locally

Open `index.html` in your browser, or serve the directory with Python:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Visit `http://127.0.0.1:8000`. The site uses plain HTML, CSS, and JavaScript. Answers are processed in the browser and are never sent to a server.

## Inspiration

The [September 2000 BeyondUnreal thread](https://forums.beyondunreal.com/threads/have-a-review-on-yourself.25371/) documents the original generator and includes appraisals that visitors posted. A [2005 discussion](https://jeremy.zawodny.com/blog/archives/005609.html) records a later URL for it. This project is an unofficial tribute with its own questionnaire, interface, and review text.
