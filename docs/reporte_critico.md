# Reporte Crítico

## Introducción

Este reporte evalúa el proyecto transmedia "¿Decides tú o decide el algoritmo?", desarrollado como trabajo académico para la asignatura Comunicación en Ciencia de Datos en la Universidad de La Habana. El proyecto analiza la influencia de los algoritmos de recomendación en la vida cotidiana a través de tres piezas: podcast, video y simulador web interactivo.

## Justificación del tema

Los sistemas de recomendación determinan gran parte de lo que consumimos en Internet, desde noticias hasta productos y entretenimiento. Esta personalización presenta riesgos como burbujas informativas, pérdida de autonomía en la toma de decisiones y falta de transparencia en cómo se construyen los perfiles de usuario. Comunicar este fenómeno de manera accesible es una necesidad educativa y ciudadana.

## Descripción del proyecto

El proyecto consta de tres piezas transmedia:

- **Podcast:** episodio de audio con testimonios reales sobre cómo los algoritmos afectan decisiones de compra, consumo musical y consumo informativo.
- **Video:** explicación visual y didáctica sobre el funcionamiento de los algoritmos de recomendación, las burbujas informativas y el perfilado de usuarios.
- **Web interactiva:** simulador donde el usuario responde un cuestionario de 10 preguntas y recibe un perfil digital con porcentaje de influencia algorítmica y consejos para recuperar el control.

La pieza web se despliega en tres páginas que forman un ecosistema navegable: `index.html` (portada con el mapa de conexiones y el mapa de calor mundial de uso del celular con datos reales), `simulador.html` (simulador interactivo) y `mapa_del_mundo.html` (recorrido visual por el mundo narrativo). Todas se enlazan entre sí y desde el README.

## Análisis de las piezas

### Podcast

Aporta la dimensión humana del mundo narrativo. A través de historias reales, conecta emocionalmente con el público y muestra el impacto silencioso de los algoritmos en la vida cotidiana. No repite datos técnicos del simulador ni del video.

### Video

Aporta la explicación visual del fenómeno. Utiliza metáforas gráficas y lenguaje didáctico para mostrar cómo se construyen las recomendaciones y por qué existen las burbujas informativas. No incluye testimonios personales ni ofrece autodiagnóstico.

### Web interactiva

Aporta la participación activa del usuario. El simulador permite a cada persona autodiagnosticar su relación con el algoritmo, obtener un perfil personalizado y recibir consejos prácticos. Es el punto de cierre y acción de la experiencia transmedia. A su vez, la página de conexiones aporta una visualización de datos con evidencia externa, y el mapa del mundo refuerza la coherencia del mundo narrativo compartido.

### Mapa de calor (index.html)

Visualización construida con D3.js y datos reales de uso del celular por país (tiempo de pantalla, uso del móvil, redes sociales y penetración de smartphone), con fuentes citadas (DataReportal/GWI, Exploding Topics/Comparitech, We Are Social). Al tocar un país se despliega un panel con barras comparadas contra el promedio mundial y gráficas de pastel. Las librerías se alojan localmente en el repositorio, sin depender de CDNs externos.

## Relación con la Ciencia de Datos

El proyecto está fundamentado en conceptos clave de la Ciencia de Datos aplicada a la comunicación:

- **Sistemas de recomendación:** predicen preferencias a partir del comportamiento del usuario.
- **Algoritmos:** procesos automatizados que filtran y ordenan el contenido mostrado.
- **Datos de comportamiento:** clics, tiempo de permanencia, búsquedas, interacciones y compras.
- **Personalización:** adaptación automática de interfaces y sugerencias a perfiles individuales.

El proyecto demuestra que la Ciencia de Datos no es solo técnica, sino también una herramienta de comunicación con efectos directos en la percepción y el comportamiento humano.

## Evaluación transmedia

El proyecto es transmedia y no crossmedia porque cada pieza aporta una función narrativa distinta sin repetir contenido. En una estrategia crossmedia el mismo contenido se adapta a distintos formatos; aquí el podcast, el video y la web cuentan partes diferentes de la misma historia y se complementan entre sí.

## Fortalezas

- Coherencia narrativa entre las tres piezas sin repetición de contenido.
- Cada medio explota su lenguaje propio: audio para emocionar, video para explicar, web para interactuar.
- Simulador web accesible sin instalación, sin backend y responsive para móvil y escritorio.
- Diseño visual profesional con glassmorphism, partículas animadas y efectos glow.
- Visualización de datos con fuentes reales citadas y comparación contra promedios mundiales.
- Enlaces internos verificados: todas las rutas de navegación, audio, video y documentos apuntan a archivos existentes.
- Librerías de visualización alojadas localmente (D3, TopoJSON), sin dependencia de CDNs externos.

## Debilidades

- Ausencia de backend o almacenamiento de resultados, lo que impide análisis agregado de perfiles.
- Dependencia de archivos multimedia locales (audio y video) para funcionar correctamente.
- Alcance limitado a difusión orgánica sin presupuesto de pauta publicitaria.
- El mapa de calor cubre alrededor de 50 países; el resto aparece sin datos por no estar en las fuentes consultadas.
- Los datos del mapa corresponden a informes anuales de terceros y no se actualizan de forma automática.

## Correcciones realizadas durante el pulido

- Restaurados los guiones y descripciones de podcast y video (habían quedado fuera del repositorio), reparando sus enlaces y su codificación.
- Corregido el anillo de influencia del simulador: el JavaScript buscaba un elemento inexistente y el CSS no aplicaba la variable de rotación; el resultado ahora anima el porcentaje correctamente.
- Sustituida la tabla estática de vínculos por un mapa de calor mundial interactivo con datos reales y fuentes citadas.
- Añadida navegación común (Inicio, Podcast, Video, Simulador, Mapa del mundo) y footer compartidos en las tres páginas.
- Unificados títulos por pieza: podcast y proyecto "¿Decides tú o decide el algoritmo?", video "Narradores Invisibles", web "¿Qué tan controlado está tu feed?".
- Unificado el título del proyecto en el README ("¿Decides tú o decide el algoritmo?") y eliminada la mención a SITE123, tecnológica ajena al desarrollo actual.

## Mejoras futuras

- Agregar una función de resultados anonimizados agregados para mostrar la distribución de perfiles en una comunidad.
- Traducir el simulador y subtitular el video para llegar a audiencias no hispanohablantes.
- Integrar el simulador como actividad de aula en cursos de comunicación, tecnología o ética digital.

## Conclusiones

El proyecto es una pieza de comunicación educativa sólida, visualmente profesional y coherente desde el enfoque transmedia. Su mayor valor reside en ofrecer al usuario una participación activa (autodiagnóstico) complementada con explicación visual y experiencia humana, fomentando la alfabetización digital y el pensamiento crítico frente a los algoritmos.
