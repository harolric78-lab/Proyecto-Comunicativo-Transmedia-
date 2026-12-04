# Huella cotidiana: tres historias sobre el presupuesto de carbono

Proyecto transmedia para la materia **Comunicación en Ciencia de Datos**.
Autor: Harold · La Habana, 4/12/26

> **Ver el producto en vivo:** https://harolric78-lab.github.io/Proyecto-Comunicativo-Transmedia-/
>
> Importante: los archivos `.html` no se reproducen en la vista de código de GitHub. Abre el sitio publicado para ver el video y escuchar el pódcast.

### Enlaces directos (sitio publicado)

- Mapa del mundo: https://harolric78-lab.github.io/Proyecto-Comunicativo-Transmedia-/
- Pódcast: https://harolric78-lab.github.io/Proyecto-Comunicativo-Transmedia-/01-podcast-el-presupuesto-invisible.html
- Video: https://harolric78-lab.github.io/Proyecto-Comunicativo-Transmedia-/02-video-un-dia-en-la-vida-de-tu-huella.html
- Simulador: https://harolric78-lab.github.io/Proyecto-Comunicativo-Transmedia-/03-simulador-tu-huella-bajo-control.html
- Video MP4 directo: https://harolric78-lab.github.io/Proyecto-Comunicativo-Transmedia-/medios/video/un-dia-en-la-vida-de-tu-huella-vertical.mp4

## Mundo narrativo

> El carbono como contador invisible de la vida cotidiana: cada decisión gasta parte de un presupuesto que se agota.

**Pregunta que el dato no responde:** ¿qué parte del presupuesto de carbono estoy gastando con mis decisiones diarias?

**Dato canónico:** según el Global Carbon Budget 2026, el presupuesto de carbono restante para limitar el calentamiento a 1,5 °C es de unos 150 mil millones de toneladas de CO₂, menos de cuatro años de emisiones al ritmo actual (Global Carbon Project, 10 de noviembre de 2026).

**Audiencia:** jóvenes de 18 a 30 años, universitarios y usuarios activos de redes.

**Alcance:** no incluye contenido sobre motos, tránsito, mecánica o seguridad vial. El simulador evita el transporte terrestre y usa los vuelos como único hábito de desplazamiento.

## Las tres piezas (tres medios distintos)

| Pieza | Medio | Qué aporta | Archivos |
|---|---|---|---|
| 1. El presupuesto invisible | **Audio**: podcast | Las **voces**: humaniza el dato | `medios/audio/*.mp3` y `01-podcast-el-presupuesto-invisible.html` |
| 2. Un día en la vida de tu huella | **Video**: MP4 | La **imagen**: hace visible el presupuesto que se vacía | `medios/video/*.mp4` y `02-video-un-dia-en-la-vida-de-tu-huella.html` |
| 3. Tu huella bajo control | **Web interactiva** | El **control**: experimenta y se autodiagnostica | `03-simulador-tu-huella-bajo-control.html` |

### Contenido de la carpeta `medios`

- `audio/episodio-1.mp3` … `audio/episodio-5.mp3`: episodios de demostración de ~70 s, con voz sintetizada montada sobre el kit sonoro.
- `audio/intro.mp3` (10 s), `audio/transicion.mp3` (3 s), `audio/cama-sonora.mp3` (48 s, en bucle, atenuada para ir bajo la voz) y `audio/outro.mp3` (12 s): música y sonido originales generados para el proyecto.
- `video/un-dia-en-la-vida-de-tu-huella-vertical.mp4` (720×1280, Instagram y TikTok): 62 s, con subtítulos incorporados y banda sonora original. La versión horizontal (1280×720) queda pendiente.

## Cómo se conectan

Arco: **podcast → video → simulador → episodio del podcast**.

- El podcast enlaza al video y al simulador en cada episodio.
- El video cierra con enlaces al simulador y al episodio 1.
- El simulador entrega un perfil y enlaza al episodio recomendado (`#ep1` a `#ep5`).

Los enlaces son relativos: **los tres archivos deben estar en la misma carpeta**.

## Cómo usarlo

No necesita instalación. Abre `index.html` en un navegador moderno, o visita el sitio publicado. Para que el video y el pódcast se reproduzcan, la carpeta `medios` debe estar junto a los HTML. En GitHub, usa el enlace de Pages, no la vista de código del repositorio.

## Documentos

- `Reporte-tecnico-Huella-cotidiana.pdf`: arquitectura, modelo del simulador, accesibilidad, pruebas y limitaciones.
- `Plan-de-campana-Huella-cotidiana.pdf`: objetivos, fases, canales, indicadores y riesgos.

## Datos de contexto (Global Carbon Budget 2026)

- Emisiones de CO₂ por combustibles fósiles y cemento: unos 38,2 mil millones de toneladas proyectadas para 2026, cerca de 0,4 % menos que en 2025 (rango de −1,5 % a +0,6 %).
- Emisiones totales, con cambio de uso del suelo: 43,3 mil millones de toneladas proyectadas en 2026, frente a 42,8 mil millones en 2025.
- CO₂ atmosférico: unas 427,7 partes por millón en 2026, un 54 % por encima del nivel preindustrial.
- Emisiones fósiles per cápita mundiales: llevan más de una década justo por debajo de cinco toneladas por persona (Our World in Data, con datos del Global Carbon Budget 2025), con grandes diferencias entre países.

Son proyecciones preliminares con incertidumbre. Un promedio per cápita oculta mucha variación, y la huella personal es solo una parte de la historia.

## Límites del prototipo

- **El pódcast tiene audio de demostración con voz sintetizada.** Faltan las voces reales: hay que grabar los cinco episodios y montarlos, por ejemplo con Audacity.
- El video dura 62 s, no los 4 a 5 minutos planeados, y no tiene narración hablada.
- El audio y el video se verificaron con herramientas (duración, códecs y niveles) y se probó la reproducción en el sitio publicado.
- Los testimonios del podcast (Camila, Rafael, Elena, Tomás y Lucía) son **ejemplos redactados**. Deben sustituirse por entrevistas reales con consentimiento.
- El simulador es un **índice didáctico propio**: no calcula toneladas de CO₂ ni sustituye a una calculadora de huella validada.
- Las páginas se probaron en el sitio publicado: la portada, las tres piezas, el MP4 y los MP3 responden con código HTTP 200.
- El video usa H.264/AAC con el átomo `moov` al inicio (faststart), de modo que puede reproducirse mientras se descarga.

## Fuentes

- Global Carbon Project (2026). *Global Carbon Budget 2026*. Comunicados de prensa y resumen de mensajes clave, 10 de noviembre de 2026.
- Hausfather, Z. & Friedlingstein, P. (2026). Analysis: Fossil-fuel CO2 emissions set to dip in 2026. *Carbon Brief*, 10 de noviembre de 2026.
- Friedlingstein, P. et al. (2026). Global Carbon Budget 2025. *Earth System Science Data*, 18, 3211–3288. doi:10.5194/essd-18-3211-2026.
- Our World in Data. *CO₂ emissions per capita* (datos del Global Carbon Budget 2025).

## Pendientes antes de entregar

- Contrastar las cifras de 2026 con la publicación científica cuando esté disponible y con el IPCC.
- Reemplazar los testimonios de ejemplo por entrevistas reales.
- Grabar las voces reales del podcast y montar los episodios definitivos.
- Ver y escuchar los medios completos; decidir si se amplía el video.
- Producir la versión horizontal del video y un archivo de subtítulos SRT.

Repositorio: https://github.com/harolric78-lab/Proyecto-Comunicativo-Transmedia-
