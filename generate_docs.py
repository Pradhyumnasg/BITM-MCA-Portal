import docx
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_ALIGN_VERTICAL
from docx.oxml import parse_xml, OxmlElement
from docx.oxml.ns import nsdecls, qn
import re

def set_cell_background(cell, fill_hex):
    tcPr = cell._element.get_or_add_tcPr()
    shd = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{fill_hex}"/>')
    tcPr.append(shd)

def set_table_margins(table, top=100, bottom=100, left=150, right=150):
    for row in table.rows:
        for cell in row.cells:
            tcPr = cell._element.get_or_add_tcPr()
            tcMar = parse_xml(f'<w:tcMar {nsdecls("w")}><w:top w:w="{top}" w:type="dxa"/><w:bottom w:w="{bottom}" w:type="dxa"/><w:left w:w="{left}" w:type="dxa"/><w:right w:w="{right}" w:type="dxa"/></w:tcMar>')
            tcPr.append(tcMar)

def create_faculty_docx(filename):
    doc = docx.Document()
    
    # Page setup
    sections = doc.sections
    for section in sections:
        section.top_margin = Inches(0.8)
        section.bottom_margin = Inches(0.8)
        section.left_margin = Inches(0.8)
        section.right_margin = Inches(0.8)
        
    # Title Header
    title_p = doc.add_paragraph()
    title_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run_t = title_p.add_run("BALLARI INSTITUTE OF TECHNOLOGY & MANAGEMENT\n")
    run_t.font.name = 'Arial'
    run_t.font.size = Pt(14)
    run_t.font.bold = True
    run_t.font.color.rgb = RGBColor(124, 0, 20) # #7c0014
    
    run_sub = title_p.add_run("Department of Master of Computer Applications (MCA)\n")
    run_sub.font.name = 'Arial'
    run_sub.font.size = Pt(12)
    run_sub.font.bold = True
    run_sub.font.color.rgb = RGBColor(50, 50, 50)
    
    run_doc = title_p.add_run("FACULTY PORTAL LOGIN CREDENTIALS DIRECTORY")
    run_doc.font.name = 'Arial'
    run_doc.font.size = Pt(11)
    run_doc.font.bold = True
    run_doc.font.color.rgb = RGBColor(217, 119, 6) # Amber
    
    doc.add_paragraph()
    
    # Overview Box / Info
    info_p = doc.add_paragraph()
    info_run = info_p.add_run("Notice for Faculty Members & Administrators:\n")
    info_run.bold = True
    info_p.add_run("• Login URL: https://portal-mca-bitm.vercel.app/login\n")
    info_p.add_run("• Standard Faculty Default Password: bitmmcaf2023\n")
    info_p.add_run("• Dual-Role Faculty/Admin members (Dr. Girish Kumar D & Mr. Pradhyumn SG) have dual passwords for Faculty Mode vs. Admin Mode.\n")
    
    doc.add_paragraph()
    
    # Faculty Table
    faculty_data = [
        ("Dr. Girish Kumar D", "Professor & HOD", "girishkumar@bitm.edu.in\ngirishkumar@bitm.du.in", "Admin: bitm@girish\nFaculty: bitmmcaf2023", "HOD / Admin & Faculty"),
        ("Mr. Pradhyumn SG", "Asst Professor & System Admin", "pradhyumn@bitm.edu.in", "Faculty: bitmmcaf2023\nAdmin: (Cloud Auth)", "Admin & Faculty"),
        ("Dr. SDN Hayath Ali", "Associate Professor", "dr.hayathali@bitm.edu.in", "bitmmcaf2023", "Faculty"),
        ("Mrs. Sharvani V", "Assistant Professor", "sharvani@bitm.edu.in\nsharvan@bitm.edu.in", "bitmmcaf2023", "Faculty"),
        ("Mrs. Subhashree D C", "Assistant Professor", "subhashree@bitm.edu.in", "bitmmcaf2023", "Faculty"),
        ("Mrs. Jennifer Mary S", "Assistant Professor", "jennifermary@bitm.edu.in", "bitmmcaf2023", "Faculty"),
        ("Mr. Prakash Sarangamath", "Assistant Professor", "prakash@bitm.edu.in\nprakash.sarangamath@bitm.edu.in", "bitmmcaf2023", "Faculty"),
        ("Ms. MM Harshitha", "Assistant Professor", "harshitha@bitm.edu.in", "bitmmcaf2023", "Faculty"),
        ("Ms. Sreelakshmi Joshi", "Assistant Professor", "sreelakshmi.j@bitm.edu.in", "bitmmcaf2023", "Faculty"),
        ("Ms. Nida Fatima K", "Assistant Professor", "nidafatima@bitm.edu.in\nnidakhan18122000@bitm.edu.in", "bitmmcaf2023", "Faculty"),
    ]
    
    table = doc.add_table(rows=1, cols=5)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    
    # Header Row
    hdr_cells = table.rows[0].cells
    headers = ["Faculty Name", "Designation", "Login Email", "Password", "Portal Role"]
    for i, title in enumerate(headers):
        hdr_cells[i].text = title
        set_cell_background(hdr_cells[i], "7C0014") # Red background
        p = hdr_cells[i].paragraphs[0]
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        for run in p.runs:
            run.font.name = 'Arial'
            run.font.bold = True
            run.font.size = Pt(10)
            run.font.color.rgb = RGBColor(255, 255, 255)
            
    # Add Data Rows
    for r_idx, row_data in enumerate(faculty_data):
        row_cells = table.add_row().cells
        bg_hex = "FBFBFB" if r_idx % 2 == 0 else "FFFFFF"
        for i, val in enumerate(row_data):
            row_cells[i].text = val
            set_cell_background(row_cells[i], bg_hex)
            p = row_cells[i].paragraphs[0]
            p.paragraph_format.space_after = Pt(2)
            p.paragraph_format.space_before = Pt(2)
            for run in p.runs:
                run.font.name = 'Arial'
                run.font.size = Pt(9.5)
                if i == 0 or i == 4:
                    run.font.bold = True
                    
    # Column Widths
    col_widths = [Inches(1.5), Inches(1.3), Inches(2.0), Inches(1.4), Inches(1.1)]
    for row in table.rows:
        for i, w in enumerate(col_widths):
            row.cells[i].width = w
            
    set_table_margins(table, top=120, bottom=120, left=150, right=150)
    
    # Footer notes
    doc.add_paragraph()
    footer_p = doc.add_paragraph()
    f_run = footer_p.add_run("Important Security Guidelines:\n")
    f_run.bold = True
    footer_p.add_run("1. Faculty members can access the LMS Notes Extractor Studio, upload unit materials, and manage student attendance.\n")
    footer_p.add_run("2. For credential updates or password resets, contact system admin: pradhyumn@bitm.edu.in.\n")
    
    doc.save(filename)
    print(f"Created {filename}")

def parse_students():
    with open('/Users/pradhyumnasg/Developer/Portal/src/data/student-marks.ts', 'r') as f:
        content = f.read()

    batches = {}
    
    # Extract marks2023_2025
    b23 = []
    match23 = re.search(r'export const marks2023_2025.*?=\s*\[(.*?)\];', content, re.DOTALL)
    if match23:
        items = re.findall(r'\{\s*usn:\s*["\'](.*?)["\'],\s*name:\s*["\'](.*?)["\']', match23.group(1))
        for usn, name in items:
            b23.append({'usn': usn, 'name': name, 'batch': '2023-2025', 'pass': 'bitmmca2325'})
            
    # Extract marks2024_2026
    b24 = []
    match24 = re.search(r'export const marks2024_2026.*?=\s*\[(.*?)\];', content, re.DOTALL)
    if match24:
        items = re.findall(r'\{\s*usn:\s*["\'](.*?)["\'],\s*name:\s*["\'](.*?)["\']', match24.group(1))
        for usn, name in items:
            b24.append({'usn': usn, 'name': name, 'batch': '2024-2026', 'pass': 'bitmmca2426'})
            
    # Extract marks2025_2027
    b25 = []
    match25 = re.search(r'export const marks2025_2027.*?=\s*\[(.*?)\];', content, re.DOTALL)
    if match25:
        items = re.findall(r'\{\s*usn:\s*["\'](.*?)["\'],\s*name:\s*["\'](.*?)["\']', match25.group(1))
        for usn, name in items:
            b25.append({'usn': usn, 'name': name, 'batch': '2025-2027', 'pass': 'bitmmca2527'})

    return {'2023-2025': b23, '2024-2026': b24, '2025-2027': b25}

def create_student_docx(filename):
    doc = docx.Document()
    
    sections = doc.sections
    for section in sections:
        section.top_margin = Inches(0.8)
        section.bottom_margin = Inches(0.8)
        section.left_margin = Inches(0.8)
        section.right_margin = Inches(0.8)
        
    # Title Header
    title_p = doc.add_paragraph()
    title_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run_t = title_p.add_run("BALLARI INSTITUTE OF TECHNOLOGY & MANAGEMENT\n")
    run_t.font.name = 'Arial'
    run_t.font.size = Pt(14)
    run_t.font.bold = True
    run_t.font.color.rgb = RGBColor(124, 0, 20)
    
    run_sub = title_p.add_run("Department of Master of Computer Applications (MCA)\n")
    run_sub.font.name = 'Arial'
    run_sub.font.size = Pt(12)
    run_sub.font.bold = True
    run_sub.font.color.rgb = RGBColor(50, 50, 50)
    
    run_doc = title_p.add_run("STUDENT PORTAL LOGIN CREDENTIALS DIRECTORY")
    run_doc.font.name = 'Arial'
    run_doc.font.size = Pt(11)
    run_doc.font.bold = True
    run_doc.font.color.rgb = RGBColor(37, 99, 235) # Blue
    
    doc.add_paragraph()
    
    # Overview Box
    info_p = doc.add_paragraph()
    info_run = info_p.add_run("Student Login Instructions & Default Passwords:\n")
    info_run.bold = True
    info_p.add_run("• Login URL: https://portal-mca-bitm.vercel.app/login\n")
    info_p.add_run("• Login Identifier: Student USN (e.g., 3BR23MC001 or 3BR23MC001@bitm.edu.in)\n")
    info_p.add_run("• Batch 2023-2025 Default Password: bitmmca2325\n")
    info_p.add_run("• Batch 2024-2026 Default Password: bitmmca2426\n")
    info_p.add_run("• Batch 2025-2027 Default Password: bitmmca2527\n")
    info_p.add_run("• Universal Formula for Upcoming Batches (3BR[YY]MC...): bitmmca[YY][YY+2]\n")
    
    doc.add_paragraph()
    
    all_batches = parse_students()
    
    for batch_name, students in all_batches.items():
        h = doc.add_heading(f"Cohort Batch {batch_name} ({len(students)} Students)", level=2)
        h.runs[0].font.name = 'Arial'
        h.runs[0].font.color.rgb = RGBColor(124, 0, 20)
        
        table = doc.add_table(rows=1, cols=5)
        table.alignment = WD_TABLE_ALIGNMENT.CENTER
        
        hdr_cells = table.rows[0].cells
        headers = ["Sl No", "USN", "Student Full Name", "Email Address", "Default Password"]
        for i, t in enumerate(headers):
            hdr_cells[i].text = t
            set_cell_background(hdr_cells[i], "1E3A8A") # Dark Navy Blue
            p = hdr_cells[i].paragraphs[0]
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            for run in p.runs:
                run.font.name = 'Arial'
                run.font.bold = True
                run.font.size = Pt(9.5)
                run.font.color.rgb = RGBColor(255, 255, 255)
                
        for s_idx, st in enumerate(students, 1):
            row_cells = table.add_row().cells
            bg_hex = "F8FAFC" if s_idx % 2 == 0 else "FFFFFF"
            
            vals = [str(s_idx), st['usn'], st['name'], f"{st['usn'].lower()}@bitm.edu.in", st['pass']]
            for i, val in enumerate(vals):
                row_cells[i].text = val
                set_cell_background(row_cells[i], bg_hex)
                p = row_cells[i].paragraphs[0]
                p.paragraph_format.space_after = Pt(2)
                p.paragraph_format.space_before = Pt(2)
                if i == 0 or i == 1:
                    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
                for run in p.runs:
                    run.font.name = 'Arial'
                    run.font.size = Pt(9)
                    if i == 1 or i == 4:
                        run.font.bold = True
                        
        col_widths = [Inches(0.6), Inches(1.4), Inches(2.2), Inches(2.1), Inches(1.2)]
        for row in table.rows:
            for i, w in enumerate(col_widths):
                row.cells[i].width = w
                
        set_table_margins(table, top=100, bottom=100, left=120, right=120)
        doc.add_paragraph()
        
    doc.save(filename)
    print(f"Created {filename}")

if __name__ == '__main__':
    create_faculty_docx('/Users/pradhyumnasg/Developer/Portal/public/Faculty_Credentials.docx')
    create_student_docx('/Users/pradhyumnasg/Developer/Portal/public/Student_Credentials.docx')
    
    # Also save copies in root directory
    create_faculty_docx('/Users/pradhyumnasg/Developer/Portal/Faculty_Credentials.docx')
    create_student_docx('/Users/pradhyumnasg/Developer/Portal/Student_Credentials.docx')
