/* Guías PDF de repaso por tema. CDS = fichas Matemática IV medio de la CDS Providencia (siguen el temario PAES M1, con solucionario).
   CEP = guías Cepech (época PSU) alojadas por la Universidad de Chile. */
(function(){
const CDS=n=>`https://campus.cdsprovidencia.cl/pluginfile.php/79/mod_label/intro/Mat.IVmedio.${n}.pdf`;
const CEP=p=>`https://www.cec.uchile.cl/~peabingenieria/comagui/${p}`;
window.GUIAS={
 enteros:[["Ficha 1: Aplicando los enteros y las fracciones",CDS(1)],["Ficha 2: Enteros y fracciones (continuación)",CDS(2)],["Cepech: Números racionales",CEP("N%fameros/Numeros_Racionales_Cepech.pdf")],["Cepech: Elementos básicos de aritmética",CEP("N%fameros/Elementos_basicos_de_Aritmetica_Cepech.pdf")]],
 porcentaje:[["Ficha 4: Porcentajes",CDS(4)],["Cepech: Proporcionalidad y porcentajes",CEP("N%fameros/Proporcionalidad_y_Porcentajes_Cepech.pdf")],["Cepech: Porcentajes y proporción compuesta",CEP("N%fameros/Porcentajes_y_Proporcion_Compuesta.pdf")]],
 potencias:[["Ficha 3: Aplicando las potencias",CDS(3)],["Cepech: Potencias y raíces",CEP("Ecuaciones%20y%20funciones/Potencia_y_Raices.pdf")]],
 expresiones:[["Ficha: Productos notables",CDS(5)],["Ficha 6: Factorización",CDS(6)],["Cepech: Álgebra",CEP("Algebra/Algebra_Cepech.pdf")],["Cepech: Guía global de álgebra",CEP("Algebra/Guia_global_algebra_Cepech.pdf")]],
 proporcionalidad:[["Ficha 7: Proporcionalidad",CDS(7)],["Cepech: Proporcionalidad",CEP("N%fameros/Proporcionalidad.pdf")]],
 ecuaciones:[["Ficha 8: Ecuaciones",CDS(8)],["Ficha 9: Inecuaciones",CDS(9)],["Cepech: Inecuaciones e intervalos",CEP("Ecuaciones%20y%20funciones/Inecuaciones_e_Intervalos.pdf")]],
 sistemas:[["Ficha 10: Sistemas de ecuaciones",CDS(10)],["Cepech: Ecuaciones y sistemas de ecuaciones",CEP("Ecuaciones%20y%20funciones/Ecuaciones_y_Sistemas_de_Ecuaciones_Cepech.pdf")]],
 lineal:[["Ficha 11: Función lineal",CDS(11)],["Cepech: Relaciones y funciones",CEP("Ecuaciones%20y%20funciones/Relaciones_y_Funciones.pdf")],["Cepech: Geometría analítica de la línea recta",CEP("Geometr%eda/Geometria_analitica_en_linea_recta_Cepech.pdf")]],
 cuadratica:[["Ficha 12: Ecuación y función cuadrática",CDS(12)],["Ficha 13: Función cuadrática",CDS(13)],["Cepech: Función cuadrática",CEP("Ecuaciones%20y%20funciones/Funcion_Cuadratica_Cepech.pdf")]],
 pitagoras:[["Ficha 14: Áreas, perímetros y Pitágoras",CDS(14)],["Cepech: Triángulos I",CEP("Geometr%eda/Triangulos_I_Cepech.pdf")],["Cepech: Cuadriláteros",CEP("Geometr%eda/Cuadrilateros_Cepech.pdf")],["Cepech: Circunferencia y círculo",CEP("Geometr%eda/Circunferencia_y_Circulo.pdf")]],
 cuerpos:[["Ficha 15: Áreas y volúmenes de prismas y cilindros",CDS(15)],["Cepech: Guía global de geometría (repaso mixto, incluye cuerpos de revolución)",CEP("Geometr%eda/Guia_Global_Geometria.pdf")]],
 semejanza:[["Ficha 17: Semejanza",CDS(17)],["Ficha 18: Aplicando Tales",CDS(18)],["Cepech: Geometría de proporción (semejanza y Thales)",CEP("Geometr%eda/Geometria_de_Proporcion_Cepech.pdf")]],
 isometrias:[["Ficha 16: Movimientos de figuras",CDS(16)],["Cepech: Transformaciones isométricas",CEP("Geometr%eda/Transformaciones_Isometricas_Cepech.pdf")]],
 graficos:[["Ficha 19: Tablas de frecuencia",CDS(19)],["Ficha 20: Tipos de gráficos",CDS(20)],["Ficha 21: Medidas de tendencia central",CDS(21)],["Cepech: Estadística descriptiva",CEP("Probabilidad%20y%20estad%edstica/Estadistica_Descriptiva_Cepech.pdf")]],
 posicion:[["Ficha 22: Medidas de posición",CDS(22)],["Ficha: Percentiles",CDS(23)],["Ficha 24: Diagrama de cajón",CDS(24)]],
 probabilidad:[["Ficha 25: Probabilidades",CDS(25)],["Cepech: Probabilidad",CEP("Probabilidad%20y%20estad%edstica/Probabilidad_Cepech.pdf")],["Cepech: Probabilidad y estadística",CEP("Probabilidad%20y%20estad%edstica/Probabilidad_y_Estadistica.pdf")]]
};
})();
