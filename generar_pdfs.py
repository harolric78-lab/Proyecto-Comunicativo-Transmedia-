# -*- coding: utf-8 -*-
import os
from reportlab.lib.pagesizes import letter
from reportlab.lib.units import cm
from reportlab.lib.colors import HexColor, white
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_CENTER, TA_JUSTIFY, TA_LEFT
from reportlab.platypus import (
    BaseDocTemplate, PageTemplate, Frame, Paragraph, Spacer,
    Table, TableStyle, PageBreak, HRFlowable, NextPageTemplate
)

NAVY = HexColor("#0a0a12")
BLUE = HexColor("#00f3ff")
PURPLE = HexColor("#a855f7")
GRAY = HexColor("#6b7280")
LIGHT = HexColor("#eef2f7")
INK = HexColor("#1f2937")

S = {
    'title': ParagraphStyle('title', fontName='Helvetica-Bold', fontSize=22, leading=28, textColor=NAVY, alignment=TA_CENTER, spaceAfter=8),
    'subtitle': ParagraphStyle('subtitle', fontName='Helvetica', fontSize=12, leading=17, textColor=GRAY, alignment=TA_CENTER),
    'h1': ParagraphStyle('h1', fontName='Helvetica-Bold', fontSize=14, leading=18, textColor=NAVY, spaceBefore=16, spaceAfter=7),
    'h2': ParagraphStyle('h2', fontName='Helvetica-Bold', fontSize=11.5, leading=15, textColor=BLUE, spaceBefore=12, spaceAfter=5),
    'body': ParagraphStyle('body', fontName='Helvetica', fontSize=10, leading=14.5, alignment=TA_JUSTIFY, textColor=INK, spaceAfter=6),
    'cell': ParagraphStyle('cell', fontName='Helvetica', fontSize=8.5, leading=11, textColor=INK),
    'cellb': ParagraphStyle('cellb', fontName='Helvetica-Bold', fontSize=8.5, leading=11, textColor=NAVY),
    'foot': ParagraphStyle('foot', fontName='Helvetica', fontSize=8, leading=10, textColor=GRAY, alignment=TA_CENTER),
    'bullet': ParagraphStyle('bullet', fontName='Helvetica', fontSize=10, leading=14.5, alignment=TA_JUSTIFY, textColor=INK, spaceAfter=4, leftIndent=16, bulletIndent=5),
}

def footer(canv, doc, short_title):
    canv.saveState()
    canv.setStrokeColor(LIGHT)
    canv.setLineWidth(0.5)
    canv.line(2*cm, 1.6*cm, letter[0]-2*cm, 1.6*cm)
    canv.setFont('Helvetica', 8)
    canv.setFillColor(GRAY)
    canv.drawString(2*cm, 1.1*cm, short_title)
    canv.drawRightString(letter[0]-2*cm, 1.1*cm, "Página %d" % doc.page)
    canv.restoreState()

def make_doc(path, short_title, cover_title, cover_sub):
    doc = BaseDocTemplate(path, pagesize=letter,
                          leftMargin=2*cm, rightMargin=2*cm,
                          topMargin=2.2*cm, bottomMargin=2.0*cm,
                          title=cover_title, author="Harold Ricardo Ponce")

    frame_cover = Frame(0, 0, letter[0], letter[1], id='fc', leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0)
    frame_body = Frame(doc.leftMargin, doc.bottomMargin, doc.width, doc.height, id='fb')

    def on_cover(canv, d):
        canv.saveState()
        canv.setFillColor(NAVY)
        canv.rect(0, letter[1]-7*cm, letter[0], 7*cm, stroke=0, fill=1)
        canv.setFillColor(BLUE)
        canv.rect(0, letter[1]-7.3*cm, letter[0], 0.3*cm, stroke=0, fill=1)
        canv.setFillColor(white)
        canv.setFont('Helvetica-Bold', 24)
        canv.drawCentredString(letter[0]/2, letter[1]-3.6*cm, cover_title)
        canv.setFont('Helvetica', 12)
        canv.setFillColor(HexColor("#cfe3ff"))
        canv.drawCentredString(letter[0]/2, letter[1]-4.6*cm, cover_sub)
        canv.setFont('Helvetica', 10)
        canv.drawCentredString(letter[0]/2, letter[1]-5.7*cm, "Universidad de La Habana  ·  Comunicación en Ciencia de Datos")
        canv.drawCentredString(letter[0]/2, letter[1]-6.1*cm, "Autor: Harold Ricardo Ponce  ·  Año: 2026")
        canv.setFillColor(GRAY)
        canv.setFont('Helvetica', 9)
        canv.drawCentredString(letter[0]/2, 1.5*cm, "Proyecto transmedia universitario")
        canv.restoreState()

    def on_body(canv, d):
        footer(canv, d, short_title)

    doc.addPageTemplates([
        PageTemplate(id='cover', frames=[frame_cover], onPage=on_cover),
        PageTemplate(id='body', frames=[frame_body], onPage=on_body),
    ])
    return doc

def h1(txt): return Paragraph(txt, S['h1'])
def h2(txt): return Paragraph(txt, S['h2'])
def body(txt): return Paragraph(txt, S['body'])
def bullet(txt): return Paragraph(txt, S['bullet'], bulletText='•')

def build_plan_campana(path):
    doc = make_doc(path, "Plan de Campaña · ¿Decides tú o decide el algoritmo?", "Plan de Campaña", "¿Decides tú o decide el algoritmo?")
    story = []
    story.append(NextPageTemplate('body'))
    story.append(PageBreak())

    story.append(h1("Presentación"))
    story.append(body("""
    <b>¿Decides tú o decide el algoritmo?</b> es un proyecto transmedia universitario desarrollado para la asignatura
    Comunicación en Ciencia de Datos en la Universidad de La Habana. Aborda la influencia silenciosa de los algoritmos
    en las decisiones cotidianas de los usuarios de Internet, a través de tres piezas complementarias: un podcast,
    un video y un simulador web interactivo.
    """))

    story.append(h1("Objetivo general"))
    story.append(body("Generar conciencia crítica sobre la influencia de los sistemas de recomendación en las decisiones digitales de los usuarios, ofreciendo una experiencia educativa dividida en tres formatos que permitan emocionar, explicar y experimentar el fenómeno."))

    story.append(h1("Objetivos específicos"))
    for t in [
        "Difundir el simulador web <b>¿Qué tan controlado está tu feed?</b> como herramienta de autodiagnóstico digital.",
        "Llevar el podcast <b>¿Decides tú o decide el algoritmo?</b> a plataformas de audio para compartir testimonios humanos.",
        "Publicar el video <b>¿Cómo decide Internet lo que ves?</b> en canales de video para explicar visualmente el mecanismo algorítmico.",
        "Alcanzar a un público joven universitario interesado en alfabetización digital.",
    ]:
        story.append(bullet(t))

    story.append(h1("Público objetivo"))
    story.append(body("Estudiantes universitarios de entre 16 y 30 años, docentes interesados en comunicación de datos y público general activo en redes sociales que desee comprender cómo los algoritmos moldean su consumo de información, compras y entretenimiento."))

    story.append(h1("Mundo narrativo"))
    story.append(body("Los algoritmos influyen silenciosamente en lo que vemos, compramos, escuchamos y creemos. El algoritmo actúa como narrador invisible de la vida cotidiana, decidiendo qué contenido aparece primero, qué productos se nos sugieren y qué información refuerza nuestras creencias."))

    story.append(h1("Mensaje principal"))
    story.append(body("No se trata de rechazar la tecnología, sino de recuperar el control consciente sobre nuestras decisiones digitales."))

    story.append(h1("Estrategia transmedia"))
    story.append(body("Cada pieza cumple una función distinta e irreemplazable:"))
    data = [
        [Paragraph("Pieza", S['cellb']), Paragraph("Rol en la campaña", S['cellb'])],
        [Paragraph("Podcast", S['cell']), Paragraph("Humaniza el fenómeno mediante testimonios reales y experiencias vividas en audio.", S['cell'])],
        [Paragraph("Video", S['cell']), Paragraph("Explica visualmente cómo funcionan los algoritmos de recomendación y las burbujas informativas.", S['cell'])],
        [Paragraph("Simulador interactivo", S['cell']), Paragraph("Permite al usuario experimentar el fenómeno mediante un autodiagnóstico personalizado.", S['cell'])],
    ]
    t = Table(data, colWidths=[3.5*cm, 12.5*cm])
    t.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), NAVY),
        ('TEXTCOLOR', (0,0), (-1,0), white),
        ('BACKGROUND', (0,1), (-1,-1), LIGHT),
        ('GRID', (0,0), (-1,-1), 0.4, HexColor("#d1d5db")),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('LEFTPADDING', (0,0), (-1,-1), 6),
        ('RIGHTPADDING', (0,0), (-1,-1), 6),
        ('TOPPADDING', (0,0), (-1,-1), 5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 5),
    ]))
    story.append(t)
    story.append(Spacer(1, 6))
    story.append(body("Las tres piezas se enlazan entre sí sin repetir contenido, dirigiendo al usuario de un formato a otro para completar la experiencia."))

    story.append(h1("Canales de difusión"))
    for ch in ["<b>YouTube:</b> publicación del video completo y clips cortos.",
               "<b>Spotify y plataformas de audio:</b> distribución del episodio del podcast.",
               "<b>Instagram y TikTok:</b> difusión de fragmentos, reels y carruseles educativos que dirijan al simulador web.",
               "<b>Sitio web:</b> alojamiento del simulador interactivo y punto central del proyecto."]:
        story.append(bullet(ch))

    story.append(h1("Cronograma de 4 semanas"))
    data = [
        [Paragraph("Semana", S['cellb']), Paragraph("Acción", S['cellb']), Paragraph("Pieza protagonista", S['cellb'])],
        [Paragraph("1", S['cell']), Paragraph("Lanzamiento teaser con la pregunta gancho \"¿Decides tú o decide el algoritmo?\" en redes sociales.", S['cell']), Paragraph("Todas", S['cell'])],
        [Paragraph("2", S['cell']), Paragraph("Publicación del simulador web y del video explicativo.", S['cell']), Paragraph("Web y video", S['cell'])],
        [Paragraph("3", S['cell']), Paragraph("Lanzamiento del podcast y fragmentos en plataformas de audio.", S['cell']), Paragraph("Podcast", S['cell'])],
        [Paragraph("4", S['cell']), Paragraph("Cierre de campaña con resultados y reflexión colectiva.", S['cell']), Paragraph("Todas", S['cell'])],
    ]
    t = Table(data, colWidths=[1.6*cm, 9.5*cm, 4.9*cm])
    t.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), NAVY),
        ('TEXTCOLOR', (0,0), (-1,0), white),
        ('BACKGROUND', (0,1), (-1,-1), LIGHT),
        ('GRID', (0,0), (-1,-1), 0.4, HexColor("#d1d5db")),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('LEFTPADDING', (0,0), (-1,-1), 6),
        ('RIGHTPADDING', (0,0), (-1,-1), 6),
        ('TOPPADDING', (0,0), (-1,-1), 5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 5),
    ]))
    story.append(t)

    story.append(h1("Indicadores y métricas"))
    for m in [
        "Número de usuarios únicos que acceden al simulador web.",
        "Porcentaje de usuarios que completan el cuestionario de 10 preguntas.",
        "Reproducciones del podcast en plataformas de audio.",
        "Visualizaciones del video en YouTube y redes sociales.",
        "Compartidos y menciones con el hashtag del proyecto.",
    ]:
        story.append(bullet(m))

    story.append(h1("Resultados esperados"))
    story.append(body("Mayor conciencia crítica en el público objetivo sobre el papel de los algoritmos en sus decisiones digitales, medido a través de la interacción con el simulador y el alcance de las piezas en redes sociales."))

    story.append(h1("Conclusiones"))
    story.append(body("La campaña combina emoción (podcast), explicación (video) y participación (web) para llevar el mensaje del proyecto a diferentes tipos de público, maximizando el impacto sin repetir contenido entre piezas."))

    doc.build(story)

def build_reporte_critico(path):
    doc = make_doc(path, "Reporte Crítico · ¿Decides tú o decide el algoritmo?", "Reporte Crítico", "¿Decides tú o decide el algoritmo?")
    story = []
    story.append(NextPageTemplate('body'))
    story.append(PageBreak())

    story.append(h1("Introducción"))
    story.append(body("Este reporte evalúa el proyecto transmedia <b>¿Decides tú o decide el algoritmo?</b>, desarrollado como trabajo académico para la asignatura Comunicación en Ciencia de Datos en la Universidad de La Habana. El proyecto analiza la influencia de los algoritmos de recomendación en la vida cotidiana a través de tres piezas: podcast, video y simulador web interactivo."))

    story.append(h1("Justificación del tema"))
    story.append(body("Los sistemas de recomendación determinan gran parte de lo que consumimos en Internet, desde noticias hasta productos y entretenimiento. Esta personalización presenta riesgos como burbujas informativas, pérdida de autonomía en la toma de decisiones y falta de transparencia en cómo se construyen los perfiles de usuario. Comunicar este fenómeno de manera accesible es una necesidad educativa y ciudadana."))

    story.append(h1("Descripción del proyecto"))
    story.append(body("El proyecto consta de tres piezas transmedia:"))
    for t in [
        "<b>Podcast:</b> episodio de audio con testimonios reales sobre cómo los algoritmos afectan decisiones de compra, consumo musical y consumo informativo.",
        "<b>Video:</b> explicación visual y didáctica sobre el funcionamiento de los algoritmos de recomendación, las burbujas informativas y el perfilado de usuarios.",
        "<b>Web interactiva:</b> simulador donde el usuario responde un cuestionario de 10 preguntas y recibe un perfil digital con porcentaje de influencia algorítmica y consejos para recuperar el control.",
    ]:
        story.append(bullet(t))

    story.append(h1("Análisis de las piezas"))
    story.append(h2("Podcast"))
    story.append(body("Aporta la dimensión humana del mundo narrativo. A través de historias reales, conecta emocionalmente con el público y muestra el impacto silencioso de los algoritmos en la vida cotidiana. No repite datos técnicos del simulador ni del video."))
    story.append(h2("Video"))
    story.append(body("Aporta la explicación visual del fenómeno. Utiliza metáforas gráficas y lenguaje didáctico para mostrar cómo se construyen las recomendaciones y por qué existen las burbujas informativas. No incluye testimonios personales ni ofrece autodiagnóstico."))
    story.append(h2("Web interactiva"))
    story.append(body("Aporta la participación activa del usuario. El simulador permite a cada persona autodiagnosticar su relación con el algoritmo, obtener un perfil personalizado y recibir consejos prácticos. Es el punto de cierre y acción de la experiencia transmedia."))

    story.append(h1("Relación con la Ciencia de Datos"))
    story.append(body("El proyecto está fundamentado en conceptos clave de la Ciencia de Datos aplicada a la comunicación:"))
    for t in [
        "<b>Sistemas de recomendación:</b> predicen preferencias a partir del comportamiento del usuario.",
        "<b>Algoritmos:</b> procesos automatizados que filtran y ordenan el contenido mostrado.",
        "<b>Datos de comportamiento:</b> clics, tiempo de permanencia, búsquedas, interacciones y compras.",
        "<b>Personalización:</b> adaptación automática de interfaces y sugerencias a perfiles individuales.",
    ]:
        story.append(bullet(t))
    story.append(body("El proyecto demuestra que la Ciencia de Datos no es solo técnica, sino también una herramienta de comunicación con efectos directos en la percepción y el comportamiento humano."))

    story.append(h1("Evaluación transmedia"))
    story.append(body("El proyecto es transmedia y no crossmedia porque cada pieza aporta una función narrativa distinta sin repetir contenido. En una estrategia crossmedia el mismo contenido se adapta a distintos formatos; aquí el podcast, el video y la web cuentan partes diferentes de la misma historia y se complementan entre sí."))

    story.append(h1("Fortalezas"))
    for f in [
        "Coherencia narrativa entre las tres piezas sin repetición de contenido.",
        "Cada medio explota su lenguaje propio: audio para emocionar, video para explicar, web para interactuar.",
        "Simulador web accesible sin instalación, sin backend y responsive para móvil y escritorio.",
        "Diseño visual profesional con glassmorphism, partículas animadas y efectos glow.",
    ]:
        story.append(bullet(f))

    story.append(h1("Debilidades"))
    for d_ in [
        "Ausencia de backend o almacenamiento de resultados, lo que impide análisis agregado de perfiles.",
        "Dependencia de archivos multimedia locales (audio y video) para funcionar correctamente.",
        "Alcance limitado a difusión orgánica sin presupuesto de pauta publicitaria.",
    ]:
        story.append(bullet(d_))

    story.append(h1("Mejoras futuras"))
    for m in [
        "Agregar una función de resultados anonimizados agregados para mostrar la distribución de perfiles en una comunidad.",
        "Traducir el simulador y subtitular el video para llegar a audiencias no hispanohablantes.",
        "Integrar el simulador como actividad de aula en cursos de comunicación, tecnología o ética digital.",
    ]:
        story.append(bullet(m))

    story.append(h1("Conclusiones"))
    story.append(body("El proyecto es una pieza de comunicación educativa sólida, visualmente profesional y coherente desde el enfoque transmedia. Su mayor valor reside en ofrecer al usuario una participación activa (autodiagnóstico) complementada con explicación visual y experiencia humana, fomentando la alfabetización digital y el pensamiento crítico frente a los algoritmos."))

    doc.build(story)

if __name__ == "__main__":
    docs = os.path.join(os.path.dirname(os.path.abspath(__file__)), "docs")
    build_plan_campana(os.path.join(docs, "plan_campana.pdf"))
    build_reporte_critico(os.path.join(docs, "reporte_critico.pdf"))
    print("PDFs generados correctamente en", docs)
