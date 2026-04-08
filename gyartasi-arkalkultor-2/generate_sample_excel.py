"""
Generate a sample Excel file for the Gyártási Árkalkulátor.
Columns: Material name, Material price Ft/m2
"""

import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter

wb = openpyxl.Workbook()
ws = wb.active
ws.title = "Anyagárak"

# Header style
header_fill = PatternFill(start_color="F59E0B", end_color="F59E0B", fill_type="solid")
header_font = Font(name="Calibri", bold=True, color="1A1A1A", size=11)
header_align = Alignment(horizontal="center", vertical="center")

thin_border = Border(
    left=Side(style="thin", color="CCCCCC"),
    right=Side(style="thin", color="CCCCCC"),
    top=Side(style="thin", color="CCCCCC"),
    bottom=Side(style="thin", color="CCCCCC"),
)

# Headers
headers = ["Material name", "Material price Ft/m2"]
for col, header in enumerate(headers, start=1):
    cell = ws.cell(row=1, column=col, value=header)
    cell.font = header_font
    cell.fill = header_fill
    cell.alignment = header_align
    cell.border = thin_border

# Sample data
materials = [
    ("PVC Banner 510g/m²", 1850),
    ("PVC Banner 440g/m²", 1650),
    ("PVC Banner 340g/m²", 1450),
    ("Mesh Banner 270g/m²", 2100),
    ("Backlit Film 170µm", 2800),
    ("Frontlit Film 510g/m²", 1950),
    ("Vinyl öntapadó fényes", 2400),
    ("Vinyl öntapadó matt", 2350),
    ("Vinyl öntapadó átlátszó", 2600),
    ("Textil szövet 200g/m²", 3200),
    ("Textil szövet 260g/m²", 3600),
    ("PP Tyvek 100g/m²", 1200),
    ("Papír 90g/m²", 480),
    ("Papír 135g/m²", 680),
    ("Papír 170g/m²", 850),
    ("Papír 250g/m²", 1100),
    ("Karton 300g/m²", 1350),
    ("Karton 350g/m²", 1500),
    ("Forex 3mm", 2200),
    ("Forex 5mm", 2800),
    ("Dibond 3mm", 4500),
    ("Plexiüveg 3mm", 5200),
    ("Poliészter szövet 115g/m²", 1800),
    ("Szatén szövet 120g/m²", 2100),
    ("Canvas 380g/m²", 2900),
]

data_font = Font(name="Calibri", size=10)
data_align_left = Alignment(horizontal="left", vertical="center")
data_align_right = Alignment(horizontal="right", vertical="center")

alt_fill = PatternFill(start_color="FFF8E7", end_color="FFF8E7", fill_type="solid")
white_fill = PatternFill(start_color="FFFFFF", end_color="FFFFFF", fill_type="solid")

for i, (name, price) in enumerate(materials, start=2):
    fill = alt_fill if i % 2 == 0 else white_fill

    name_cell = ws.cell(row=i, column=1, value=name)
    name_cell.font = data_font
    name_cell.alignment = data_align_left
    name_cell.border = thin_border
    name_cell.fill = fill

    price_cell = ws.cell(row=i, column=2, value=price)
    price_cell.font = data_font
    price_cell.alignment = data_align_right
    price_cell.border = thin_border
    price_cell.fill = fill
    price_cell.number_format = '#,##0 "Ft/m²"'

# Column widths
ws.column_dimensions["A"].width = 35
ws.column_dimensions["B"].width = 22

# Row heights
ws.row_dimensions[1].height = 22
for i in range(2, len(materials) + 2):
    ws.row_dimensions[i].height = 18

# Freeze header row
ws.freeze_panes = "A2"

output_path = "/home/ubuntu/gyartasi-arkalkultor/minta_anyagarak.xlsx"
wb.save(output_path)
print(f"Sample Excel saved to: {output_path}")
