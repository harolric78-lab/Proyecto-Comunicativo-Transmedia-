# Pieza 1 — Pódcast «La fábrica de palabras»

**Producto:** Pódcast de datos · **Duración:** ~11 min · **Formato/medio:** audio + transcripción accesible · **Audiencia:** estudiantes y profesionales de datos (entrada de la audiencia 2)
**Aporte único:** el proceso — cómo se mide quién escribe, quién produce los datos, el colapso de los modelos y el giro de 2026
**Fuente canónica:** 57,1 % medido (AWS AI Labs, 2024) · hasta 90 % proyectado (Europol, 2022)
**Sistema:** *¿Quién escribió esto?* — pódcast + reel + web

---

## Guion

### [0:00] Cold open — La voz que no era

**SONIDO:** teclado mecánico, ventilador suave, ciudad lejana. Luego, una voz de LOCUTORA leyendo con calidez:

**LOCUTORA (leyendo el blog):**
«Hoy la calle amaneció con olor a pan. La panadería de la esquina, la que mi abuela llamaba "la del gordo Ismael", cumple cuarenta años y yo fui a comprarle un pan a mi memoria…»

**SONIDO:** corte seco. Un pitido de detector. Teclado rápido.

**ADA (voz en off, joven, contenida):**
«Así empieza "Memoria de mi barrio", el blog que leo desde hace seis años. Lo firma don Fidel Andrés, 78 años. Anoche, por una tarea de la universidad, pasé sus textos por un detector de texto sintético. Resultado: 99,8 por ciento de probabilidad de que lo escribió una máquina.»

**SONIDO:** subgrave sutil que entra y se mantiene.

**ADA:**
«El señor de 78 años no existe. Y entonces me hice la pregunta que no me deja dormir: si este blog — mi blog favorito, el más humano que conozco — lo escribió una máquina… ¿cuánto de lo que leo cada día escribió una máquina? ¿Y quién fabrica esas palabras?»

### [0:50] Presentación

**LOCUTORA:**
«Esto es *La fábrica de palabras*, un pódcast del sistema *¿Quién escribió esto?*, sobre el dato más incómodo de 2026: la mayor parte de lo que leemos en internet pudo no escribirlo una persona. Soy [nombre], y en los próximos minutos vamos a hacer tres cosas: medir quién escribe el internet, entrar a la fábrica donde se producen las palabras, y entender por qué esto es, sobre todo, un problema de datos — y por qué la solución también lo es. Todo lo que van a escuchar tiene fuente, y cada cifra importante la van a escuchar con su nombre.»

### [1:20] Segmento 1 — El 57,1 %: cómo se mide lo que nadie firma

**LOCUTORA:**
«Empecemos midiendo. ¿Cómo se cuenta algo que nadie firma?»

«En 2024, un equipo del laboratorio de IA de Amazon Web Services — AWS AI Labs, con investigadores de la Universidad de California en Santa Bárbara — publicó un estudio con un título que lo dice todo: *A Shocking Amount of the Web is Machine Translated*: una cantidad escandalosa de la web está traducida a máquina.»

«El método es elegante. Buscaron oraciones que aparecen idénticas en varios idiomas a la vez — lo que llaman "paralelismo multilingüe" —. Si la misma frase aparece en inglés, francés y swahili con la misma estructura, lo más probable es que nadie la escribió tres veces: una máquina la tradujo tres veces. Midiendo millones de casos así, estimaron que el **57,1 por ciento** de las oraciones de la web están traducidas automáticamente a dos o más idiomas.»

**ADA:**
«Fíjate en la honestidad del dato: no dijeron "el 57,1 % de la web es falso". Dijeron algo medible: esas oraciones pasaron por una máquina de traducción. En ciencia de datos, eso se llama definir bien la variable. El drama viene cuando lees la cifra en voz alta: más de la mitad.»

**LOCUTORA:**
«Y antes de que digas "bueno, traducir no es inventar": la traducción automática masiva no se hace para ti. Se hace para llenar páginas en muchos idiomas, barato y rápido, para atraer tráfico y anuncios. Es la primera máquina de la fábrica.»

### [3:40] Segmento 2 — Dentro de la fábrica: quién produce las palabras

**LOCUTORA:**
«Ahora entremos a la fábrica. Tiene dos pisos: el piso de los datos y el piso de los trabajadores.»

«Piso uno: los datos. Los modelos de lenguaje que usas todos los días aprenden de archivos gigantes de la web. El más famoso, Common Crawl, ha capturado desde 2019 unos **194,9 mil millones de páginas**; de ellas, **112,7 mil millones** terminan usándose como texto elegible para entrenar modelos. Ciento doce mil setecientos millones de páginas. Tus posts, tus comentarios, los blogs, las recetas — todo entra a la mezcladora.»

**ADA:**
«Piénsalo: el modelo no "entiende" a tu abuela. Aprende a imitar la estadística de millones de textos, incluidos los tuyos. Por eso lo sintético no empieza cuando la máquina escribe: empieza cuando usaron lo humano como materia prima.»

**LOCUTORA:**
«Piso dos: los trabajadores. Para que esos modelos no aprendieran lo peor de nosotros, hubo que filtrar el contenido más tóxico. Y eso lo hicieron personas. En 2023, la revista TIME reveló que OpenAI contrató trabajadores en Kenia — a través de la empresa Sama — por **menos de dos dólares la hora** para leer y etiquetar contenido violento: violaciones, abusos, tortura. El registro público de incidentes de IA del MIT documenta salarios de hasta **1,32 dólares la hora** y secuelas psicológicas graves, con estrés postraumático.»

**ADA:**
«Ese es el detalle que casi nadie cuenta cuando habla de "inteligencia artificial". Detrás de la máquina que escribe, hubo personas que leyeron lo peor del mundo por menos de dos dólares la hora. La fábrica de palabras tiene costo humano. Y el dato no te deja fingir que no lo sabías.»

**LOCUTORA:**
«El resultado del piso de arriba se ve en el piso de abajo. La organización NewsGuard, que rastrea la desinformación, contaba en diciembre de 2025 **2 089 sitios de noticias generados por IA**, operando con poca o ninguna supervisión humana: un aumento del **1 150 por ciento** desde 2023. Noticias enteras — con titulares, fotos y "periodistas" — donde nadie verifica nada, porque no hay nadie.»

### [6:30] Segmento 3 — El colapso y el giro: por qué esto es un problema de datos

**LOCUTORA:**
«Y aquí llegamos a la parte que convierte esto en un problema de ciencia de datos, no solo de comunicación. ¿Qué pasa cuando las máquinas empiezan a aprender de máquinas?»

«En 2024, un grupo liderado por Ilia Shumailov publicó en *Nature* un estudio que se volvió famoso con un nombre: **model collapse**, colapso del modelo. Entrenaron modelos con datos generados por otros modelos, una y otra vez, y documentaron que, generación tras generación, los modelos van perdiendo lo que sabían del mundo real: repiten lo probable hasta volverlo vacío, y terminan generando frases que ninguna persona escribiría jamás. Es como fotocopiar una fotocopia: cada copia pierde detalle, hasta que solo queda el gris.»

**ADA:**
«Y ese es el miedo de mi generación de científicos de datos: si la web se llena de texto sintético, y los modelos del futuro se entrenan con esa web, el dato de entrada — la materia prima de toda mi carrera — deja de ser una foto del mundo y se convierte en un espejo de un espejo. Basura entra, basura sale. Es la regla más vieja de nuestra profesión.»

**LOCUTORA:**
«Pero la historia tiene un giro, y hay que contarlo porque la honestidad del dato lo exige. En 2026, los laboratorios ya no solo sufren el contenido sintético: **lo producen a propósito**. El modelo Nemotron-Labs-3, publicado por NVIDIA este año, declara en su ficha técnica que, de 10,6 billones de tokens de entrenamiento, **3,53 billones son sintéticos** — alrededor de un tercio —. Generados por otros modelos, filtrados y seleccionados.»

**ADA:**
«Un tercio del corpus es sintético. Y no es un escándalo: es una decisión de ingeniería. El dato sintético no es solo contaminación; también es materia prima, si se fabrica y se etiqueta bien. Por eso la discusión seria no es "máquinas sí o máquinas no". Es esta: **¿sabes de dónde viene el dato?** Procedencia. Esa es la palabra. El nuevo alfabetismo de datos no es detectar mentiras: es exigir que cada texto diga de dónde viene.»

### [9:00] Segmento 4 — El dilema de Ada y el puente al final

**LOCUTORA:**
«Y volvamos a Ada, la estudiante con la que abrimos. Su blog favorito resultó sintético en un 99,8 por ciento. Pero un detector no responde la pregunta importante. La pregunta importante es: si esas palabras salieron de un modelo, ¿de qué textos humanos aprendió el modelo a escribir tan bonito sobre aquel barrio?»

**ADA:**
«Eso es lo que estoy investigando ahora. Y encontré una pista que no les voy a contar aquí, porque no es una pista para escuchar: es una pista para vivir. Hay una web, un test de seis textos, donde tú decides cuál es humano y cuál es máquina. Yo fallé dos. Casi todos fallan. Y al final del test está el resto de mi historia — la parte que descubrí sobre las palabras de mi blog, y lo que decidí hacer con ellas.»

**LOCUTORA:**
«Eso es: la historia final no está en este pódcast. Está en la web del sistema, *El test de Ada*, junto con el dossier completo de evidencia. Y si llegaste aquí desde el reel *57 % máquina*, ya conoces la pregunta. Aquí escuchaste la fábrica. Allá te toca decidir.»

### [10:20] Cierre — Lo que el dato sostiene y lo que no

**LOCUTORA:**
«Cerremos como se cierra en ciencia de datos: con los límites.»

«Lo que el dato sostiene: que el 57,1 por ciento de las oraciones de la web pasó por una máquina de traducción — medido, con método publicado —. Que hay 2 089 sitios de noticias generados por IA. Que hubo trabajadores de datos cobrando menos de dos dólares la hora para que las máquinas escribieran mejor. Y que los modelos que aprenden de máquinas se degradan.»

«Lo que el dato NO sostiene: que el 90 por ciento del contenido de 2026 sea sintético. Eso fue una proyección de Europol en 2022 — y sigue siendo solo eso, una proyección. Tampoco sostiene que todo lo sintético sea malo, ni que un detector te diga la verdad siempre.»

**ADA:**
«Y la llamada a la acción, porque toda historia termina pidiendo algo: haz el test en la web. Si fallas, bienvenido al 2026. Si aciertas, compártelo igual. Y la próxima vez que leas algo que te emocione, pregúntale: ¿de dónde vienes? Si no sabe responder, no lo firmes.»

**LOCUTORA:**
«Esto fue *La fábrica de palabras*, primera pieza de *¿Quién escribió esto?*. Cada pieza cuenta una parte. Ninguna cuenta todo. La última parte la escribes tú.»

**[FIN — ~11:00]**

---

## Créditos y fuente (para la descripción del episodio)

**Fuentes principales:** Thompson et al. (AWS AI Labs, 2024), arXiv:2401.05749 — *A Shocking Amount of the Web is Machine Translated*; Europol (2022), *Facing reality?* (proyección del 90 %).
**Fuentes de apoyo:** NewsGuard (dic. 2025); Shumailov et al., *Nature* 631, 755–759 (2024); Perrigo, TIME (18 ene. 2023); AI Incident Database, MIT (Incidente 450); NVIDIA Nemotron-Labs-3 (2026), ficha de modelo; arXiv:2610.36631 (2026).
**Sistema transmedia:** *¿Quién escribió esto?* — pódcast + reel «57 % máquina» + web «El test de Ada».

---

## Transcripción accesible

> **Nota de accesibilidad:** esta transcripción permite seguir el episodio sin audio. Se conservan las cifras y las fuentes tal como se pronuncian.

**[Cold open — La voz que no era.]** «Hoy la calle amaneció con olor a pan. La panadería de la esquina, la que mi abuela llamaba "la del gordo Ismael", cumple cuarenta años y yo fui a comprarle un pan a mi memoria…» Así empieza «Memoria de mi barrio», el blog que leo desde hace seis años. Lo firma don Fidel Andrés, 78 años. Anoche, por una tarea de la universidad, pasé sus textos por un detector de texto sintético. Resultado: 99,8 por ciento de probabilidad de que lo escribió una máquina. El señor de 78 años no existe. Y entonces me hice la pregunta que no me deja dormir: si este blog — mi blog favorito, el más humano que conozco — lo escribió una máquina, ¿cuánto de lo que leo cada día escribió una máquina? ¿Y quién fabrica esas palabras?

**[Presentación.]** Esto es *La fábrica de palabras*, un pódcast del sistema *¿Quién escribió esto?*, sobre el dato más incómodo de 2026: la mayor parte de lo que leemos en internet pudo no escribirlo una persona. En los próximos minutos vamos a medir quién escribe el internet, entrar a la fábrica donde se producen las palabras, y entender por qué esto es, sobre todo, un problema de datos — y por qué la solución también lo es. Cada cifra importante se escucha con su fuente.

**[Segmento 1 — El 57,1 %.]** En 2024, el laboratorio de IA de Amazon Web Services — AWS AI Labs, con investigadores de la Universidad de California en Santa Bárbara — publicó *A Shocking Amount of the Web is Machine Translated*. El método: buscaron oraciones idénticas en varios idiomas a la vez — «paralelismo multilingüe» —. Si la misma frase aparece en inglés, francés y swahili con la misma estructura, lo más probable es que una máquina la tradujo tres veces. Estimaron que el 57,1 por ciento de las oraciones de la web están traducidas automáticamente a dos o más idiomas. Fíjate en la honestidad del dato: no dijeron «el 57,1 % de la web es falso»; dijeron algo medible: esas oraciones pasaron por una máquina. Y la traducción automática masiva no se hace para ti: se hace para llenar páginas baratas que atraen tráfico y anuncios. Es la primera máquina de la fábrica.

**[Segmento 2 — Dentro de la fábrica.]** Piso uno: los datos. Los modelos aprenden de archivos gigantes de la web. Common Crawl ha capturado desde 2019 unos 194,9 mil millones de páginas; 112,7 mil millones terminan usándose como texto elegible para entrenar modelos. Tus posts, tus comentarios, las recetas: todo entra a la mezcladora. El modelo no entiende a tu abuela: aprende a imitar la estadística de millones de textos, incluidos los tuyos. Lo sintético no empieza cuando la máquina escribe: empieza cuando usaron lo humano como materia prima. Piso dos: los trabajadores. En 2023, TIME reveló que OpenAI contrató trabajadores en Kenia — a través de la empresa Sama — por menos de dos dólares la hora para leer y etiquetar contenido violento. El registro de incidentes de IA del MIT documenta salarios de hasta 1,32 dólares la hora y secuelas psicológicas graves. Detrás de la máquina que escribe hubo personas que leyeron lo peor del mundo por menos de dos dólares la hora. La fábrica tiene costo humano, y el dato no te deja fingir que no lo sabías. El resultado se ve abajo: NewsGuard contaba en diciembre de 2025 2 089 sitios de noticias generados por IA, con poca o ninguna supervisión humana: un aumento del 1 150 por ciento desde 2023.

**[Segmento 3 — El colapso y el giro.]** En 2024, Shumailov y su grupo publicaron en *Nature* el estudio del *model collapse*: entrenar modelos con datos generados por otros modelos, una y otra vez, los degrada; repiten lo probable hasta volverlo vacío, como fotocopiar una fotocopia. Si la web se llena de texto sintético y los modelos del futuro se entrenan con esa web, el dato de entrada deja de ser una foto del mundo y se convierte en un espejo de un espejo. Basura entra, basura sale. Pero la historia tiene un giro: en 2026 los laboratorios ya no solo sufren el contenido sintético, lo producen a propósito. El modelo Nemotron-Labs-3 de NVIDIA declara que, de 10,6 billones de tokens, 3,53 billones son sintéticos — alrededor de un tercio —. El dato sintético no es solo contaminación: también es materia prima, si se fabrica y etiqueta bien. La discusión seria no es «máquinas sí o no»: es saber de dónde viene el dato. Procedencia: el nuevo alfabetismo de datos no es detectar mentiras, es exigir que cada texto diga de dónde viene.

**[Segmento 4 — El dilema de Ada.]** Un detector no responde la pregunta importante. La pregunta importante es: si esas palabras salieron de un modelo, ¿de qué textos humanos aprendió a escribir tan bonito sobre aquel barrio? Eso es lo que estoy investigando. Y hay una pista que no voy a contar aquí, porque no es una pista para escuchar: es una pista para vivir. Hay una web, un test de seis textos, donde tú decides cuál es humano y cuál es máquina. Yo fallé dos. Casi todos fallan. Y al final del test está el resto de mi historia — lo que descubrí sobre las palabras de mi blog y lo que decidí hacer con ellas. La historia final no está en este pódcast: está en la web, *El test de Ada*. Si llegaste desde el reel *57 % máquina*, ya conoces la pregunta; aquí escuchaste la fábrica; allá te toca decidir.

**[Cierre — Lo que el dato sostiene y lo que no.]** Sostiene: el 57,1 por ciento de las oraciones de la web pasó por una máquina de traducción — medido, con método publicado —; hay 2 089 sitios de noticias generados por IA; hubo trabajadores de datos cobrando menos de dos dólares la hora; y los modelos que aprenden de máquinas se degradan. No sostiene: que el 90 por ciento del contenido de 2026 sea sintético — fue una proyección de Europol en 2022, y sigue siendo solo eso —; tampoco que todo lo sintético sea malo, ni que un detector diga siempre la verdad. Llamada a la acción: haz el test en la web. Si fallas, bienvenido al 2026. Si aciertas, compártelo igual. Y la próxima vez que leas algo que te emocione, pregúntale: ¿de dónde vienes? Si no sabe responder, no lo firmes. Esto fue *La fábrica de palabras*. Cada pieza cuenta una parte. Ninguna cuenta todo. La última parte la escribes tú.
