/* Guías y textos escolares oficiales (Mineduc, gratis) por tema, para M2, CL, Ciencias e Historia. */
(function(){
const CN=id=>`https://www.curriculumnacional.cl/estudiante/621/articles-${id}_recurso_pdf.pdf`;
const T={
 mat2:CN(145586), len1:CN(145555), len2:CN(145685), bio1:CN(145680), fis:CN(145422), qui1:CN(145606), his1:CN(145429), his2:CN(145431)
};
const G={
 m2:{
  reales:[["Texto Matemática 2° medio (Mineduc), lección 1: números reales, pág. 16",T.mat2]],
  financiera:[["Texto Matemática 2° medio (Mineduc), lección 3: cambio porcentual, pág. 80",T.mat2]],
  logaritmos:[["Texto Matemática 2° medio (Mineduc), lección 2: raíces y logaritmos, pág. 38",T.mat2]],
  esfera:[["Texto Matemática 2° medio (Mineduc), lección 7: la esfera, pág. 190",T.mat2]],
  trigrazones:[["Texto Matemática 2° medio (Mineduc), lección 8: razones trigonométricas, pág. 210",T.mat2]],
  combinatoria:[["Texto Matemática 2° medio (Mineduc), lección 9: técnicas de conteo, pág. 250",T.mat2]],
  modelos:[["Texto Matemática 2° medio (Mineduc), lección 10: variable aleatoria, pág. 270",T.mat2]],
  condicional:[["Texto Matemática 2° medio (Mineduc), lección 11: probabilidades, pág. 294",T.mat2]]
 },
 cl:{
  estrategia:[["Texto Lengua y Literatura 1° medio (Mineduc), con textos y preguntas",T.len1],["Texto Lengua y Literatura 2° medio (Mineduc), con textos y preguntas",T.len2]],
  literarios:[["Texto Lengua 1° medio (Mineduc): narrativa, unidades 1 a 3",T.len1],["Texto Lengua 2° medio (Mineduc): narrativa y lírica",T.len2]],
  argumentativos:[["Texto Lengua 2° medio (Mineduc): textos argumentativos y medios",T.len2]],
  inferencias:[["Texto Lengua 1° medio (Mineduc): lectura con preguntas de interpretación",T.len1]]
 },
 bio:{
  evolucion:[["Texto Biología 1° medio (Mineduc), unidad 1: evolución y biodiversidad, pág. 10",T.bio1]],
  fotosintesis:[["Texto Biología 1° medio (Mineduc), unidad 3, tema 3: fotosíntesis y respiración, pág. 162",T.bio1]]
 },
 fis:{
  ondas:[["Texto Física 1° y 2° medio (Mineduc), lección 1: las ondas, pág. 6",T.fis]],
  fenomenos:[["Texto Física 1° y 2° medio (Mineduc), lección 2: el sonido, pág. 16",T.fis],["Guía de sonido con ejercicios y respuestas (Instituto San Lorenzo)","https://isl.cl/wp-content/uploads/2020/05/Guia-N%C2%B05-Sonido-I-medio.pdf"]],
  espectro:[["Texto Física 1° y 2° medio (Mineduc), lección 3: la luz y su naturaleza, pág. 36",T.fis]],
  optica:[["Texto Física 1° y 2° medio (Mineduc), lección 4: aplicaciones de la luz, pág. 44",T.fis]],
  tierra:[["Texto Física 1° y 2° medio (Mineduc), lecciones 5 y 6: sismos, pág. 60",T.fis]],
  universo:[["Texto Física 1° y 2° medio (Mineduc), lecciones 7 a 10: universo y modelos, pág. 80",T.fis]],
  movimiento:[["Texto Física 1° y 2° medio (Mineduc), lección 11: movimiento relativo, pág. 130",T.fis]],
  mru:[["Texto Física 1° y 2° medio (Mineduc), lección 12: movimiento rectilíneo, pág. 136",T.fis]],
  newton:[["Texto Física 1° y 2° medio (Mineduc), lección 13: fuerzas y sus efectos, pág. 152",T.fis]],
  fuerzas:[["Texto Física 1° y 2° medio (Mineduc), lección 13: fuerzas y sus efectos, pág. 152",T.fis]]
 },
 qui:{
  leyes:[["Texto Química 1° medio (Mineduc), unidad 2: reacciones químicas, pág. 84",T.qui1],["Texto Química 1° medio (Mineduc), unidad 3: leyes de las reacciones, pág. 156",T.qui1]],
  mol:[["Guía de estequiometría con 44 ejercicios y respuestas (Instituto Nacional)","https://institutonacional.cl/wp-content/uploads/2020/04/2-Quimica-U_Estequiometr%C3%ADa-1.pdf"],["Texto Química 1° medio (Mineduc), unidad 3: cómo contamos partículas, pág. 136",T.qui1]],
  formulas:[["Texto Química 1° medio (Mineduc), unidad 3: relaciones cuantitativas, pág. 136",T.qui1]]
 },
 his:{
  liberalismo:[["Texto Historia 1° medio (Mineduc), unidad 2, lección 1: pensamiento liberal, pág. 74",T.his1]],
  republica:[["Texto Historia 1° medio (Mineduc), unidad 2, lección 2: Estados nacionales, pág. 92",T.his1]],
  economiaxix:[["Texto Historia 1° medio (Mineduc), unidad 3: progreso e industrialización, pág. 132",T.his1]],
  cuestionsocial:[["Texto Historia 1° medio (Mineduc), unidad 5: el cambio de siglo, pág. 260",T.his1]],
  entreguerras:[["Texto Historia 2° medio (Mineduc), unidad 1: crisis, totalitarismos y guerra, pág. 22",T.his2]],
  chilesxx:[["Texto Historia 2° medio (Mineduc), unidad 2: Chile en la primera mitad del siglo XX, pág. 80",T.his2]],
  posguerra:[["Texto Historia 2° medio (Mineduc), unidad 3: Chile y el mundo en la Guerra Fría, pág. 126",T.his2]],
  guerrafria:[["Texto Historia 2° medio (Mineduc), unidad 3: Chile y el mundo en la Guerra Fría, pág. 126",T.his2]],
  dictadura:[["Texto Historia 2° medio (Mineduc), unidad 4: quiebre de la democracia y dictadura, pág. 192",T.his2]],
  transicion:[["Texto Historia 2° medio (Mineduc), unidades 4 y 5: dictadura y transición",T.his2]],
  mercado:[["Texto Historia 1° medio (Mineduc), unidad 1: el funcionamiento del mercado, pág. 36",T.his1]]
 }
};
const PR=window.PRUEBAS||{};
Object.keys(G).forEach(pid=>{const p=PR[pid];if(!p) return;
  p.temas.forEach(t=>{const add=G[pid][t.id];if(add) t.guias=(t.guias||[]).concat(add)})});
})();
