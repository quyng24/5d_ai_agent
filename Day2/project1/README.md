# BigQuery Release Insights Dashboard

A lightweight, modern web application built using Python Flask, vanilla HTML5, CSS3, and JavaScript. It aggregates the Google BigQuery RSS/Atom release notes, segments individual features, changes, issues, and deprecations, and provides a customized interface for editing and posting updates to X/Twitter.

## Features

- **Automated Feed Aggregator**: Fetches and parses XML release notes directly from Google Cloud.
- **Granular Updates Segmenter**: Splits grouped daily updates into distinct searchable cards.
- **Vibrant Dark Theme**: Modern dark-mode styling utilizing glassmorphism, tailored HSL color schemes, and dynamic hover feedback.
- **Real-time Query Filtering**: Search updates by keywords (e.g. Gemini, SQL, organization policies) and filter by update type (Features, Changes, Issues, Deprecations).
- **Draft Composer for X (Twitter)**: Instantly pre-populate customized tweet drafts using Casual, Short, or Formal presets.
- **Smart Character counter**: Graphic circle gauge tracking the 280-character limit dynamically.
- **Zero-Config Twitter Intent Integration**: Seamlessly redirects drafts to X Web Intent without requiring complex developer API keys or OAuth setups.

## File Structure

```
bq-release-notes/
│
├── app.py                 # Flask server backend (caches & parses XML feed)
├── requirements.txt       # Project python dependencies
├── templates/
│   └── index.html         # Main dashboard markup skeleton & modal structure
└── static/
    ├── css/
    │   └── style.css      # Core theme layouts, badges, and animations
    └── js/
        └── main.js        # UI filters, fetchers, and Composer state logic
```

## Setup & Running Guide

### 1. Install Dependencies
Run the following pip command to install the required dependencies:
```bash
pip install Flask requests beautifulsoup4 lxml
```

### 2. Start the Server
Launch the Flask development server by running:
```bash
python app.py
```

### 3. Open in Browser
Once running, open your web browser and navigate to:
```
http://127.0.0.1:5000
```
