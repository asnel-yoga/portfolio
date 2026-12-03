"""Regenerate the small, clearly-labeled portfolio sample PDFs."""
from pathlib import Path

OUT = Path(__file__).parent
W, H = 595, 842

PROJECTS = [
    {
        "file": "01-flow.pdf", "number": "01", "name": "FLOW", "category": "FINTECH / PRODUCT EXPERIENCE",
        "tagline": "MONEY, IN MOTION.", "accent": (0.66, 0.86, 0.30), "dark": (0.055, 0.16, 0.15),
        "context": "A personal finance app for people who want clarity without the spreadsheet.",
        "challenge": "Financial tools showed too much data and too little direction. People needed to understand their everyday choices at a glance.",
        "approach": "We simplified the information hierarchy, brought spending patterns forward, and made the next useful action easy to find.",
        "outcome": "A calmer overview, clearer money movement, and a flexible design language for future features.",
    },
    {
        "file": "02-fieldnotes.pdf", "number": "02", "name": "FIELD NOTES", "category": "CULTURE / DIGITAL EXPERIENCE",
        "tagline": "FIND YOUR WILD.", "accent": (0.85, 0.66, 0.26), "dark": (0.18, 0.075, 0.04),
        "context": "A digital field guide that helps city dwellers notice nature close to home.",
        "challenge": "Local nature information was scattered across maps, articles, and community posts. Discovery felt like research instead of a walk.",
        "approach": "We connected nearby places, short observations, and saved routes in one lightweight experience designed for the street.",
        "outcome": "A more inviting way to explore, collect, and share small discoveries across the city.",
    },
    {
        "file": "03-soma.pdf", "number": "03", "name": "SOMA", "category": "WELLNESS / SERVICE DESIGN",
        "tagline": "MOVE LIKE YOU.", "accent": (0.76, 0.55, 0.75), "dark": (0.13, 0.08, 0.16),
        "context": "A wellness service that supports people from the first class to a lasting routine.",
        "challenge": "New members often felt uncertain about where to begin and how to make movement fit into real life.",
        "approach": "We mapped the full service journey and shaped clearer invitations, personal guidance, and progress moments.",
        "outcome": "A more human first visit and a service identity that makes room for different bodies and rhythms.",
    },
]


def pdf_string(text):
    return "(" + text.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)") + ")"


def text(x, y, value, size=12, font="F1", color=(.94, .94, .91)):
    r, g, b = color
    return f"BT /{font} {size} Tf {r:.3f} {g:.3f} {b:.3f} rg {x} {y} Td {pdf_string(value)} Tj ET\n"


def rect(x, y, w, h, color):
    r, g, b = color
    return f"{r:.3f} {g:.3f} {b:.3f} rg {x} {y} {w} {h} re f\n"


def circle(x, y, radius, color):
    r, g, b = color
    k = radius * .55228475
    return (f"{r:.3f} {g:.3f} {b:.3f} rg "
            f"{x+radius:.2f} {y:.2f} m {x+radius:.2f} {y+k:.2f} {x+k:.2f} {y+radius:.2f} {x:.2f} {y+radius:.2f} c "
            f"{x-k:.2f} {y+radius:.2f} {x-radius:.2f} {y+k:.2f} {x-radius:.2f} {y:.2f} c "
            f"{x-radius:.2f} {y-k:.2f} {x-k:.2f} {y-radius:.2f} {x:.2f} {y-radius:.2f} c "
            f"{x+k:.2f} {y-radius:.2f} {x+radius:.2f} {y-k:.2f} {x+radius:.2f} {y:.2f} c f\n")


def cover(project):
    c, d = project["accent"], project["dark"]
    s = rect(0, 0, W, H, d)
    s += rect(0, 0, 10, H, c)
    s += text(54, 776, "LIN XU / INDEPENDENT DESIGNER", 9, "F1", (.72, .72, .68))
    s += text(492, 776, project["number"], 10, "F2", c)
    s += circle(429, 439, 137, c)
    s += circle(429, 439, 94, d)
    s += circle(429, 439, 41, c)
    s += text(54, 529, project["category"], 9, "F2", c)
    s += text(52, 439, project["name"], 51, "F2")
    s += text(56, 397, project["tagline"], 14, "F1", c)
    s += rect(54, 116, 485, 1.2, (.36, .36, .33))
    s += text(54, 91, "SAMPLE CASE STUDY / CONTENT IS FOR DEMONSTRATION", 8, "F1", (.65, .65, .61))
    s += text(502, 42, "01", 9, "F2", c)
    return s


def details(project):
    c, d = project["accent"], project["dark"]
    s = rect(0, 0, W, H, d)
    s += text(54, 776, f"{project['number']} / {project['name']}", 10, "F2", c)
    s += text(54, 704, "A project in brief", 29, "F2")
    sections = [(628, "CONTEXT", project["context"]), (488, "CHALLENGE", project["challenge"]),
                (330, "APPROACH", project["approach"]), (172, "OUTCOME", project["outcome"])]
    for y, label, body in sections:
        s += rect(54, y + 28, 33, 2, c)
        s += text(54, y, label, 9, "F2", c)
        words, line, lines = body.split(), "", []
        for word in words:
            candidate = (line + " " + word).strip()
            if len(candidate) > 70:
                lines.append(line)
                line = word
            else:
                line = candidate
        if line:
            lines.append(line)
        for index, sentence in enumerate(lines[:4]):
            s += text(54, y - 27 - index * 19, sentence, 11, "F1", (.82, .82, .78))
    s += rect(54, 81, 485, 1.2, (.36, .36, .33))
    s += text(54, 56, "ILLUSTRATIVE PLACEHOLDER / REPLACE WITH YOUR PROJECT STORY", 8, "F1", (.65, .65, .61))
    s += text(502, 56, "02", 9, "F2", c)
    return s


def write_pdf(path, streams):
    objects = [None]
    def add(value):
        objects.append(value)
        return len(objects) - 1

    catalog_id = add(b"")
    pages_id = add(b"")
    font_regular = add(b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>")
    font_bold = add(b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>")
    page_ids = []
    for content in streams:
        raw = content.encode("latin1")
        content_id = add(b"<< /Length " + str(len(raw)).encode() + b" >>\nstream\n" + raw + b"endstream")
        page_id = add(f"<< /Type /Page /Parent {pages_id} 0 R /MediaBox [0 0 {W} {H}] /Resources << /Font << /F1 {font_regular} 0 R /F2 {font_bold} 0 R >> >> /Contents {content_id} 0 R >>".encode())
        page_ids.append(page_id)
    objects[catalog_id] = f"<< /Type /Catalog /Pages {pages_id} 0 R >>".encode()
    objects[pages_id] = f"<< /Type /Pages /Kids [{' '.join(f'{p} 0 R' for p in page_ids)}] /Count {len(page_ids)} >>".encode()
    data = bytearray(b"%PDF-1.4\n% portfolio samples\n")
    offsets = [0]
    for i, obj in enumerate(objects[1:], start=1):
        offsets.append(len(data))
        data.extend(f"{i} 0 obj\n".encode() + obj + b"\nendobj\n")
    xref = len(data)
    data.extend(f"xref\n0 {len(objects)}\n0000000000 65535 f \n".encode())
    for offset in offsets[1:]:
        data.extend(f"{offset:010d} 00000 n \n".encode())
    data.extend(f"trailer\n<< /Size {len(objects)} /Root {catalog_id} 0 R >>\nstartxref\n{xref}\n%%EOF\n".encode())
    path.write_bytes(data)


for project in PROJECTS:
    write_pdf(OUT / project["file"], [cover(project), details(project)])
