import re
import hashlib
import requests
from flask import Flask, jsonify, render_template
from bs4 import BeautifulSoup

app = Flask(__name__)

FEED_URL = "https://cloud.google.com/feeds/bigquery-release-notes.xml"

# Keep a simple memory cache to avoid hitting BQ server too much and ensure fast responses
cache = {
    "data": None,
    "last_fetched": None
}

def fetch_and_parse_feed():
    try:
        response = requests.get(FEED_URL, timeout=10)
        response.raise_for_status()
    except Exception as e:
        # If fetch fails but we have cached data, return that
        if cache["data"]:
            return cache["data"], True
        raise e

    soup = BeautifulSoup(response.content, "xml")
    entries = soup.find_all("entry")
    print(len(entries))

    parsed_updates = []

    for entry in entries:
        date_str = entry.title.text.strip() if entry.title else "Unknown Date"
        
        # Link to the specific date on the release notes page
        link = ""
        link_tag = entry.find("link", rel="alternate") or entry.find("link")
        if link_tag:
            link = link_tag.get("href", "")

        content_tag = entry.find("content")
        if not content_tag:
            continue

        content_html = content_tag.text
        content_soup = BeautifulSoup(content_html, "html.parser")
        
        # Segment by h3 headings
        h3s = content_soup.find_all("h3")
        if h3s:
            for i, h3 in enumerate(h3s):
                update_type = h3.text.strip()
                
                # Find all siblings until the next h3
                desc_parts = []
                sibling = h3.next_sibling
                while sibling and sibling.name != "h3":
                    desc_parts.append(str(sibling))
                    sibling = sibling.next_sibling
                
                desc_html = "".join(desc_parts).strip()
                
                # Get plain text description for tweeting (strip HTML tags, clean spaces)
                desc_text_soup = BeautifulSoup(desc_html, "html.parser")
                desc_text = desc_text_soup.get_text().strip()
                desc_text = re.sub(r'\s+', ' ', desc_text)
                
                # Unique ID
                update_id = hashlib.md5(f"{date_str}_{i}_{update_type}".encode()).hexdigest()

                parsed_updates.append({
                    "id": update_id,
                    "date": date_str,
                    "type": update_type,
                    "description_html": desc_html,
                    "description_text": desc_text,
                    "link": link
                })
        else:
            # Fallback if no <h3> headings exist
            desc_html = str(content_soup)
            desc_text = content_soup.get_text().strip()
            desc_text = re.sub(r'\s+', ' ', desc_text)
            
            update_id = hashlib.md5(f"{date_str}_0_Update".encode()).hexdigest()

            parsed_updates.append({
                "id": update_id,
                "date": date_str,
                "type": "Update",
                "description_html": desc_html,
                "description_text": desc_text,
                "link": link
            })

    cache["data"] = parsed_updates
    return parsed_updates, False

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/api/notes")
def get_notes():
    try:
        notes, used_fallback = fetch_and_parse_feed()
        return jsonify({
            "success": True,
            "notes": notes,
            "fallback_used": used_fallback
        })
    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
