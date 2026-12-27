# Playbook: arma desde cero una calculadora basada en una norma

De la carpeta vacía a la página en línea. El ejemplo es el INSS de obra (INSS: Instituto Nacional del Seguro Social de Brasil), pero el camino sirve para cualquier regla pública con números: tasa, impuesto, multa, beneficio.

**🇧🇷 [Português](PLAYBOOK.es.md) · 🇺🇸 [English](PLAYBOOK.en.md) · 🇪🇸 [Español](PLAYBOOK.es.md)**

## Lo que vas a tener

```
minha-calculadora/
├── FATOS.md                 cada número con su fuente y fecha
├── calculadora/
│   ├── motor.js             solo las reglas, sin pantalla
│   └── index.html           solo la pantalla, sin reglas
└── testes/
    └── motor.test.js        los ejemplos oficiales como prueba
```

El orden importa: primero la fuente, después la regla, después la prueba, y la pantalla al final.

## Paso 1. Reúne la fuente oficial

Descarga el texto compilado de la norma y el manual del organismo. Los blogs y videos sirven para ubicar el tema, no para sacar números.

Pídele a tu IA:

```
Lee estos dos documentos oficiales. Arma una tabla FATOS.md con: regla, valor, artículo o ítem, y fecha de lectura.
No completes nada de memoria. Lo que no esté en el texto va en "Lo que quedó fuera".
```

**Verifica:** abre el artículo de tres filas elegidas al azar. ¿Coincidió? Continúa.

## Paso 2. Desconfía de lo que todo el mundo repite

Compara la tabla con lo que se dice por ahí. En el INSS de obra, dos errores comunes aparecieron así:

- "Factor social de 20%" parece un descuento de 20%. En la norma, 20% es lo que queda en el cálculo.
- "Pasaron cinco años, se acabó" parece simple. En la norma, el plazo cuenta desde el primer día del año siguiente.

Cada diferencia se convierte en un aviso en la pantalla y en una prueba.

## Paso 3. Escribe el motor

Pídele a tu IA:

```
Escribe calculadora/motor.js solo con las reglas de FATOS.md. Sin pantalla, sin red, sin dependencias.
Cada constante lleva el artículo en el comentario. Una entrada no válida genera un error con un mensaje claro.
Lo que no esté en FATOS.md no entra.
```

## Paso 4. Comprueba con los ejemplos del manual

Los manuales de organismos públicos suelen traer cálculos resueltos. Son las mejores pruebas que existen.

```
Escribe testes/motor.test.js con los ejemplos resueltos del manual, con precisión de centavos, citando el ítem.
Agrega los límites de cada rango (100 y 100,01 m²) y entradas no válidas.
```

```bash
node --test
```

**Verifica:** la última línea tiene que mostrar `fail 0`. Una prueba en rojo se resuelve leyendo la norma, nunca cambiando el número esperado.

## Paso 5. Haz la pantalla

```
Crea calculadora/index.html usando motor.js. Una sola página, sin bibliotecas, con preguntas en lenguaje cotidiano.
Muestra el resultado, cada regla que modificó el cálculo y un "ver paso a paso".
Nada de lo que la persona escriba puede salir del navegador. Di qué no cubre el cálculo.
```

**Verifica:** ábrela en 1366, 390 y 320 px. Escribe una letra en el campo numérico. Borra un campo obligatorio.

## Paso 6. Publica

```bash
git init -b main
git add -A && git commit -m "primeira versão"
gh repo create minha-calculadora --public --source=. --push
```

En GitHub, activa Pages en Settings → Pages.

## Paso 7. Mantenla viva

Programa un recordatorio anual: ¿cambió la norma? ¿El manual tiene una versión nueva? Si hubo cambios, el orden es el mismo: `FATOS.md`, motor, prueba, pantalla. Actualiza la fecha de lectura aunque nada haya cambiado.

## Cómo avanza el cálculo

```mermaid
flowchart LR
  A[Área] --> B[Costo de la obra]
  V["VAU (Valor Actualizado Unitario) del Sero (Servicio Electrónico de Medición de Obras)"] --> B
  B --> C[Mano de obra estimada]
  C --> D[Categoría y factor social]
  D --> E[Solo los meses fuera de la caducidad]
  E --> F[Menos concreto y salarios declarados]
  F --> G[36,8% de contribuciones]
  G --> H["Menos trabajador independiente y MEI (microemprendedor individual)"]
  H --> I[Monto a pagar]
```
