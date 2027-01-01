"""Rebuild the public one-page résumé using only portfolio-safe text and local fonts."""
from io import BytesIO
from pathlib import Path

from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import simpleSplit
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont as PDFont
from reportlab.pdfgen.canvas import Canvas

root = Path(__file__).resolve().parent.parent
for style, weight in (("Regular", 490), ("Bold", 780)):
    data = BytesIO()
    font = TTFont(root / "art/font-sources/Manrope.ttf")
    instantiateVariableFont(font, {"wght": weight}, inplace=True)
    font["name"].setName("Manrope-" + style, 6, 3, 1, 0x409)
    font.save(data)
    data.seek(0)
    pdfmetrics.registerFont(PDFont(style, data))

w, h = A4
x, right = 43, w - 43
ink, body, orange, edge = map(HexColor, ["#21221e", "#3f443f", "#ec5724", "#d8d9d2"])
pdf = Canvas(str(root / "site/Vatsal-Savani.pdf"), pagesize=A4, invariant=True)
pdf.setAuthor("Vatsal Savani")
pdf.setTitle("Vatsal Savani | Key accounts and partner success")

def line(text, top, size=11, font="Regular", color=body, left=x):
    end = left + pdfmetrics.stringWidth(text, font, size)
    assert end <= right + 1, text
    pdf.setFont(font, size)
    pdf.setFillColor(color)
    pdf.drawString(left, h - top, text)
    return end

def link(text, url, left, top):
    end = line(text, top, 10.2, "Bold", ink, left)
    pdf.setStrokeColor(orange)
    pdf.setLineWidth(1.1)
    pdf.line(left, h - top - 3, end, h - top - 3)
    pdf.linkURL(url, (left, h - top - 5, end, h - top + 11), relative=0)
    return end

def section(title, top):
    pdf.setStrokeColor(edge)
    pdf.setLineWidth(.7)
    pdf.line(x, h - top, right, h - top)
    line(title, top + 26, 16, "Bold", ink)
    return top + 48

def entry(label, text, top):
    line(label, top, 11.5, "Bold", ink)
    for part in simpleSplit(text, "Regular", 11, right - x):
        top += 15.7
        line(part, top)
    return top + 24

end = line("Vatsal Savani", 68, 37, "Bold", ink)
pdf.setFillColor(orange)
pdf.circle(end + 6, h - 65, 3.3, stroke=0, fill=1)
line("Key accounts and partner success", 93, 15, "Bold", body)
line("Mumbai, India", 116, 10.2)
end = link("linkedin.com/in/vatsalsavanicodes", "https://www.linkedin.com/in/vatsalsavanicodes/", 140, 116)
link("github.com/vatsal594", "https://github.com/vatsal594", end + 22, 116)
y = section("Experience", 139)
line("Newfold Digital", y, 13, "Bold", ink)
date = "Sep 2025 - Present"
line(date, y, 10.5, "Bold", body, right - pdfmetrics.stringWidth(date, "Bold", 10.5))
line("Account Manager, Associate (Key Accounts)  /  ResellerClub and LogicBoxes", y + 18, 11)
y = entry("Renewals and retention",
          "Manage relationships with domain resellers and registrars. Lead quarterly business reviews, negotiate pricing and plan renewals with partner teams.", y + 45)
y = entry("Partner re-engagement",
          "Reconnected with a partner after three years without contact. Reached the founder, set up a shared Slack channel and identified why business had slowed.", y)
y = entry("Pricing and margins",
          "Traced losses on some domain extensions to exchange rate changes. Worked with pricing and marketing teams to adjust prices and restore a positive margin.", y)
y = entry("Technical support",
          "Guide partners through API and OrderBox integrations. Coordinate with support, finance and engineering to resolve escalations.", y)
y = entry("Partnership development",
          "Researched potential partners for WordCamp Asia and ICANN 85. Helped the team arrange meetings and handled 18 follow-ups.", y)
y = section("Selected work", y - 1)
y = entry("Margin IQ",
          "Built a pricing tool with Claude Code that supports eight currencies, calculates margins and exports quotes to Excel or PDF. I estimate it cut quoting time from 12 minutes to 2.", y)
link("github.com/vatsal594/Margin-IQ", "https://github.com/vatsal594/Margin-IQ", x, y - 5)
y = entry("ResellerClub campaigns",
          "Designed and launched regional Diwali and Black Friday pages in WordPress. Tested offers on staging and restored regular prices after each campaign.", y + 21)
y = section("Education and tools", y - 1)
line("B.Sc. in Computer Science, 2025", y, 11.5, "Bold", ink)
line("Thakur Shyamnarayan Degree College, Mumbai", y + 16)
line("Salesforce, Tableau, Amazon QuickSight, Excel, Postman, React and Claude Code", y + 41)
assert y + 41 <= h - 30, y + 41
pdf.save()
print("Bottom margin:", h - y - 41)
