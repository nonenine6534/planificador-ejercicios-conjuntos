# Planificador de ejercicios conjuntos

Organiza las fases de un ejercicio conjunto (simulado/educativo) y avisa de dos
problemas típicos antes de empezar: un mismo responsable con dos fases a la vez
y recursos que la fase pide pero no están disponibles.

## Problema que resuelve

En una hoja suelta es fácil solapar fases del mismo equipo o dar por hecho un
recurso que nadie confirmó. Aquí cada fase declara responsable, hora de inicio,
duración y recursos, y el programa calcula la ventana total del ejercicio, las
horas de trabajo sumadas, los solapamientos y los recursos faltantes.

## Cómo ejecutar

```bash
node app.js
node test.js
```

Sin dependencias. `app.js` exporta `resumen`, `solapamientos` y
`recursosFaltantes` para reutilizarlos o probarlos.

## Ejemplo

Con las fases de ejemplo (Despliegue, Práctica de comunicaciones, Rescate
simulado y Cierre) la ventana es de 7 h, hay un solapamiento del Equipo A y
falta el recurso `camillas`, porque no está en la lista de disponibles.

## Nota

Proyecto de práctica de Carlos Destrades (nonenine6534), serie de 70 repos.
Simulación/gestión educativa: sin datos reales ni instrucciones de armas.
