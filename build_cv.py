import os
import sys

def build_pdf():
    from reportlab.lib.pagesizes import letter
    from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
    from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
    from reportlab.lib import colors

    pdf_path = os.path.join("assets", "CV-Thoriq-Muplih-Farikhin.pdf")
    doc = SimpleDocTemplate(
        pdf_path,
        pagesize=letter,
        rightMargin=40, leftMargin=40, topMargin=40, bottomMargin=40
    )

    styles = getSampleStyleSheet()
    primary = colors.HexColor("#1e1e1e")
    accent = colors.HexColor("#e69500")
    dark_gray = colors.HexColor("#333333")
    light_bg = colors.HexColor("#f8f9fa")

    name_style = ParagraphStyle(
        'Name', parent=styles['Normal'],
        fontName='Helvetica-Bold', fontSize=24, leading=28, textColor=primary
    )
    title_style = ParagraphStyle(
        'Title', parent=styles['Normal'],
        fontName='Helvetica-Bold', fontSize=12, leading=16, textColor=accent
    )
    section_style = ParagraphStyle(
        'Section', parent=styles['Normal'],
        fontName='Helvetica-Bold', fontSize=13, leading=17, textColor=primary,
        spaceAfter=6
    )
    body_style = ParagraphStyle(
        'Body', parent=styles['Normal'],
        fontName='Helvetica', fontSize=9.5, leading=14, textColor=dark_gray
    )
    bullet_style = ParagraphStyle(
        'Bullet', parent=styles['Normal'],
        fontName='Helvetica', fontSize=9, leading=13, textColor=dark_gray,
        leftIndent=12
    )

    story = []

    # Header
    story.append(Paragraph("THORIQ MUPLIH FARIKHIN", name_style))
    story.append(Spacer(1, 2))
    story.append(Paragraph("FULL-STACK DEVELOPER | LARAVEL & PHP SPECIALIST", title_style))
    story.append(Spacer(1, 6))
    story.append(Paragraph("Email: thoriqmplh@gmail.com | WA: +62 895-3143-2845 | GitHub: github.com/ThoriqMuplihFarikhin | Depok, Jawa Barat", body_style))
    story.append(Spacer(1, 10))
    story.append(HRFlowable(width="100%", thickness=1.5, color=accent, spaceBefore=0, spaceAfter=12))

    # Summary
    story.append(Paragraph("PROFIL SINGKAT", section_style))
    story.append(Paragraph(
        "Full-Stack Developer muda yang passionate dalam membangun aplikasi web modern, efisien, dan berdampak nyata. "
        "Menguasai pengembangan backend dengan Laravel & PHP, pengelolaan basis data MySQL, serta pengintegrasian antarmuka web yang responsif.",
        body_style
    ))
    story.append(Spacer(1, 12))

    # Education
    story.append(Paragraph("PENDIDIKAN", section_style))
    story.append(Paragraph("<b>SMK Skill Village Islamic School — Jonggol</b>", body_style))
    story.append(Paragraph("<i>Jurusan Pengembangan Perangkat Lunak & GIM (PPLG)</i>", body_style))
    story.append(Spacer(1, 12))

    # Technical Skills
    story.append(Paragraph("KEAHLIAN TEKNIS", section_style))
    story.append(Paragraph("<b>• Backend:</b> PHP, Laravel Framework, Filament PHP, RESTful API architecture", bullet_style))
    story.append(Paragraph("<b>• Frontend:</b> HTML5, CSS3, JavaScript (ES6+), Bootstrap, TailwindCSS", bullet_style))
    story.append(Paragraph("<b>• Database & Tools:</b> MySQL, Database Normalization, Git, GitHub, VS Code", bullet_style))
    story.append(Spacer(1, 12))

    # Projects
    story.append(Paragraph("PORTOFOLIO PROYEK", section_style))
    story.append(Paragraph("<b>1. Bank Sampah Digital (Pesantren Community App)</b>", body_style))
    story.append(Paragraph("Aplikasi pengelolaan setoran sampah berbasis web untuk santri & pengurus. Menggunakan Laravel & Filament.", bullet_style))
    story.append(Paragraph("<i>Fitur: Input transaksi timbangan sampah, kalkulasi otomatis saldo santri, dashboard laporan admin.</i>", bullet_style))
    story.append(Spacer(1, 6))
    story.append(Paragraph("<b>2. Web Portofolio Interactive & Responsive</b>", body_style))
    story.append(Paragraph("Website portofolio pribadi modern dengan custom design system, particles visual, dan dynamic animations.", bullet_style))
    story.append(Spacer(1, 12))

    # Achievements & Certification
    story.append(Paragraph("SERTIFIKASI & PENGHARGAAN", section_style))
    story.append(Paragraph("• Sertifikat Kompetensi Keahlian Pengembangan Perangkat Lunak (SMK Skill Village)", bullet_style))
    story.append(Paragraph("• Sertifikat Kelulusan Pelatihan Web Development Basic to Intermediate", bullet_style))
    story.append(Paragraph("• Juara & Peserta Aktif Lomba Coding / Proyek Komunitas Pesantren", bullet_style))

    doc.build(story)
    print("PDF CV successfully created at assets/CV-Thoriq-Muplih-Farikhin.pdf")

if __name__ == "__main__":
    build_pdf()
