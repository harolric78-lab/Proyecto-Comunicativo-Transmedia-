/* ============================================================
   DATOS REALES — Uso del celular / tiempo de pantalla
   Fuentes citadas (consulta: 2026):
   - pantalla : tiempo medio diario en pantalla, usuarios 16-64
                DataReportal/GWI (Digital 2024-2025) vía Ooma
   - movil    : tiempo medio diario SOLO en móvil
                DataReportal vía Exploding Topics / Comparitech
   - redes    : tiempo medio diario en redes sociales
                We Are Social / DataReportal 2024 (vía Punch),
                Japón y Corea del Sur: DataReportal deep dive
   - smart    : % de personas que accede a internet vía smartphone
                DataReportal vía Exploding Topics
   Todas las duraciones están en MINUTOS.
   ============================================================ */
window.CALOR = {
  promedio: { pantalla: 400, movil: 226, redes: 143, smart: 96.3 },
  fuentes: {
    pantalla: 'DataReportal/GWI (Digital 2024-25) vía Ooma',
    movil: 'DataReportal vía Exploding Topics / Comparitech',
    redes: 'We Are Social / DataReportal 2024',
    smart: 'DataReportal vía Exploding Topics'
  },
  paises: {
    'South Africa':            { pantalla: 564, movil: 311, redes: 217, smart: 98.5 },
    'Brazil':                  { pantalla: 553, movil: 312, redes: 214, smart: 98.4 },
    'Philippines':             { pantalla: 532, movil: 321, redes: 213, smart: 98.5 },
    'Colombia':                { pantalla: 523, movil: 287, redes: 202 },
    'Argentina':               { pantalla: 521, movil: 280, redes: 188, smart: 97.2 },
    'Chile':                   { pantalla: 511, movil: 298, redes: 191, smart: 97.3 },
    'Russia':                  { pantalla: 501, redes: 133 },
    'Malaysia':                { pantalla: 497, movil: 282, redes: 168, smart: 98.4 },
    'United Arab Emirates':    { pantalla: 491, redes: 178 },
    'Thailand':                { pantalla: 478, movil: 300, redes: 150, smart: 98.0 },
    'Egypt':                   { pantalla: 475, redes: 161 },
    'Indonesia':               { pantalla: 458, redes: 191, smart: 98.7 },
    'Mexico':                  { pantalla: 457, redes: 184 },
    'Portugal':                { pantalla: 450, redes: 143 },
    'Bulgaria':                { pantalla: 449, redes: 146 },
    'Israel':                  { pantalla: 440, redes: 125 },
    'Taiwan':                  { pantalla: 433, redes: 121 },
    'Saudi Arabia':            { pantalla: 429, redes: 190, smart: 97.6 },
    'United States of America':{ pantalla: 423, movil: 220, redes: 129 },
    'Turkey':                  { pantalla: 417, redes: 144 },
    'Croatia':                 { pantalla: 406 },
    'India':                   { pantalla: 405, redes: 145 },
    'Romania':                 { pantalla: 391, redes: 140 },
    'New Zealand':             { pantalla: 389, redes: 121 },
    'Canada':                  { pantalla: 378, movil: 166 },
    'Vietnam':                 { pantalla: 378, redes: 143, smart: 97.7 },
    'Poland':                  { pantalla: 377 },
    'Hungary':                 { pantalla: 376 },
    'Australia':               { pantalla: 374, movil: 178 },
    'Czechia':                 { pantalla: 374 },
    'Ireland':                 { pantalla: 373 },
    'Sweden':                  { pantalla: 367 },
    'United Kingdom':          { pantalla: 362 },
    'Italy':                   { pantalla: 349, redes: 137 },
    'Greece':                  { pantalla: 348 },
    'Norway':                  { pantalla: 346 },
    'Spain':                   { pantalla: 342 },
    'China':                   { pantalla: 333 },
    'Switzerland':             { pantalla: 332 },
    'Austria':                 { pantalla: 331 },
    'Netherlands':             { pantalla: 330 },
    'Belgium':                 { pantalla: 322 },
    'France':                  { pantalla: 322 },
    'Germany':                 { pantalla: 322 },
    'South Korea':             { pantalla: 319, redes: 66 },
    'Denmark':                 { pantalla: 308 },
    'Japan':                   { pantalla: 236, movil: 114, redes: 53 },
    'Kenya':                   { movil: 297, redes: 223 },
    'Ghana':                   { movil: 343, redes: 163 },
    'Nigeria':                 { redes: 203 }
  }
};
