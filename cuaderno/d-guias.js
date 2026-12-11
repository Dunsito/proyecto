/* Guías PDF de repaso por tema. CEP = guías Cepech (época PSU) alojadas por la Universidad de Chile.
   (Las fichas de la CDS Providencia se quitaron en dic. 2026: su servidor ya no existe y los 25 enlaces estaban rotos.) */
(function(){
const CEP=p=>`https://www.cec.uchile.cl/~peabingenieria/comagui/${p}`;
window.GUIAS={
 enteros:[["Cepech: Números racionales",CEP("N%fameros/Numeros_Racionales_Cepech.pdf")],["Cepech: Elementos básicos de aritmética",CEP("N%fameros/Elementos_basicos_de_Aritmetica_Cepech.pdf")]],
 porcentaje:[["Cepech: Proporcionalidad y porcentajes",CEP("N%fameros/Proporcionalidad_y_Porcentajes_Cepech.pdf")],["Cepech: Porcentajes y proporción compuesta",CEP("N%fameros/Porcentajes_y_Proporcion_Compuesta.pdf")]],
 potencias:[["Cepech: Potencias y raíces",CEP("Ecuaciones%20y%20funciones/Potencia_y_Raices.pdf")]],
 expresiones:[["Cepech: Álgebra",CEP("Algebra/Algebra_Cepech.pdf")],["Cepech: Guía global de álgebra",CEP("Algebra/Guia_global_algebra_Cepech.pdf")]],
 proporcionalidad:[["Cepech: Proporcionalidad",CEP("N%fameros/Proporcionalidad.pdf")]],
 ecuaciones:[["Cepech: Inecuaciones e intervalos",CEP("Ecuaciones%20y%20funciones/Inecuaciones_e_Intervalos.pdf")]],
 sistemas:[["Cepech: Ecuaciones y sistemas de ecuaciones",CEP("Ecuaciones%20y%20funciones/Ecuaciones_y_Sistemas_de_Ecuaciones_Cepech.pdf")]],
 lineal:[["Cepech: Relaciones y funciones",CEP("Ecuaciones%20y%20funciones/Relaciones_y_Funciones.pdf")],["Cepech: Geometría analítica de la línea recta",CEP("Geometr%eda/Geometria_analitica_en_linea_recta_Cepech.pdf")]],
 cuadratica:[["Cepech: Función cuadrática",CEP("Ecuaciones%20y%20funciones/Funcion_Cuadratica_Cepech.pdf")]],
 pitagoras:[["Cepech: Triángulos I",CEP("Geometr%eda/Triangulos_I_Cepech.pdf")],["Cepech: Cuadriláteros",CEP("Geometr%eda/Cuadrilateros_Cepech.pdf")],["Cepech: Circunferencia y círculo",CEP("Geometr%eda/Circunferencia_y_Circulo.pdf")]],
 cuerpos:[["Cepech: Guía global de geometría (repaso mixto, incluye cuerpos de revolución)",CEP("Geometr%eda/Guia_Global_Geometria.pdf")]],
 semejanza:[["Cepech: Geometría de proporción (semejanza y Thales)",CEP("Geometr%eda/Geometria_de_Proporcion_Cepech.pdf")]],
 isometrias:[["Cepech: Transformaciones isométricas",CEP("Geometr%eda/Transformaciones_Isometricas_Cepech.pdf")]],
 graficos:[["Cepech: Estadística descriptiva",CEP("Probabilidad%20y%20estad%edstica/Estadistica_Descriptiva_Cepech.pdf")]],
 posicion:[],
 probabilidad:[["Cepech: Probabilidad",CEP("Probabilidad%20y%20estad%edstica/Probabilidad_Cepech.pdf")],["Cepech: Probabilidad y estadística",CEP("Probabilidad%20y%20estad%edstica/Probabilidad_y_Estadistica.pdf")]]
};
})();
