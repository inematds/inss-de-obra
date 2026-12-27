# INSS de obra

[![INSS de obra: vea cuánto permite descontar la norma](guia/assets/banner-es.jpg)](https://inematds.github.io/inss-de-obra/guia/es/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

## Qué es

Quien construye una casa en Brasil necesita regularizar ante la Receita Federal (la autoridad tributaria brasileña) el INSS (Instituto Nacional de Seguridad Social; aquí, la contribución a la seguridad social) correspondiente a la mano de obra antes de inscribir la construcción en el registro de la propiedad. La misma norma que cobra también permite descontar. INSS de obra es una calculadora gratuita que muestra los cuatro descuentos (factor social, concreto premezclado, mano de obra declarada y caducidad), cuánto cambia la cuenta con cada uno y qué documentos conservar. Solo se necesita un navegador. No sustituye al contador y no es un proyecto de la Receita Federal.

## 📖 Guía de uso

Guía completa: **https://inematds.github.io/inss-de-obra/guia/es/** · Calculadora: **https://inematds.github.io/inss-de-obra/calculadora/** · Fuentes: **[FATOS.md](FATOS.md)** · Construir desde cero: **[PLAYBOOK.md](PLAYBOOK.es.md)**

## Pida a su IA que lo haga con usted

```
Lee el repositorio https://github.com/inematds/inss-de-obra (README y FATOS.md).
Quiero entender el INSS (contribución a la seguridad social de Brasil) de mi obra. Hazme una pregunta a la vez: persona física o empresa, estado,
tipo de inmueble, área total, mes de inicio y de término, si usé concreto premezclado y tengo las facturas,
y a quién le pagué y declaré con el CNO (Cadastro Nacional de Obras, el registro nacional de obras). No pidas CPF (número de identificación fiscal de personas), contraseñas ni números de documentos.
Después explica cuáles de los 4 descuentos pueden aplicarse a mi caso, con el artículo que figura en FATOS.md.
Si falta alguna regla en FATOS.md, di que no lo sabes. Dime qué documentos reunir y qué preguntarle al contador.
```

## Los 4 descuentos

| Descuento | Cuándo se aplica | Qué hace | El error que hace perderlo |
|---|---|---|---|
| Factor social | obra de persona física | deja en la cuenta solo del 20% al 90% de la base, según el área | equivocarse en el área; interpretar el porcentaje como el descuento |
| Concreto premezclado | material que llega listo de la planta | genera un crédito que se resta de la base | responder "Não" (no) en el Sero (Serviço Eletrônico para Aferição de Obras, el sistema de la Receita Federal que calcula la contribución de la obra) o perder la factura |
| Mano de obra declarada | pago declarado con el CNO de la obra | resta de la base los salarios declarados; en el caso de trabajadores independientes y MEI (microemprendedor individual), descuenta de la contribución el 20% de lo declarado, hasta el límite de la parte patronal | pagar solo con recibo, sin declarar |
| Caducidad | obra terminada antes de la fecha de corte | elimina o reduce los meses cobrados | contar cinco años corridos; no tener documentos de la época |

**Atención con la caducidad:** el plazo de cinco años se cuenta desde el primer día del año siguiente. En una obra terminada en junio de 2021, el cobro todavía puede determinarse hasta fines de 2026.

## Cuánto cuesta

La guía y la calculadora son gratuitas, sin cobro por uso. La calculadora no usa IA ni servicios externos. Usted paga la contribución de su obra, a la Receita Federal, y al contador, si desea contratar uno. Si le pide ayuda a su IA, esta consume el límite del plan que usted ya tiene.

## Qué incluye el kit

Este kit sirve para que usted descubra cuánto permite descontar la norma del INSS de su obra. Para eso, recibe:

- **Calculadora** (`calculadora/index.html`): estima el valor con y sin descuentos, muestra la cuenta paso a paso y enumera los documentos que debe reunir.
- **Motor de cálculo** (`calculadora/motor.js`): las reglas en un solo archivo, sin dependencias.
- **Ficha de fuentes** (`FATOS.md`): cada número con el artículo de la norma o el ítem del manual.
- **Playbook** (`PLAYBOOK.md`): cómo armar una calculadora como esta desde cero.
- **21 pruebas** (`testes/`): reproducen los ejemplos resueltos del Manual do Sero (el manual oficial del sistema Sero).

---

## Instalación técnica

No hay nada que instalar para usarla: abra `calculadora/index.html` en el navegador, incluso sin internet. Para ejecutar las pruebas, se necesita Node.js 20 o superior.

```bash
git clone https://github.com/inematds/inss-de-obra.git
cd inss-de-obra
node --test
```

Las 21 pruebas cubren: límites de los cinco tramos del factor social, persona física × empresa, crédito del concreto (ejemplo de Tocantins), caducidad total y parcial, corte por año, alícuotas, tope del crédito de trabajadores independientes y MEI, factor de ajuste, tabla por estado, exención, valor inferior a R$ 10 y entrada inválida. Ejecutadas en Linux el 27/12/2026.

**Límites:** el valor del metro cuadrado, o VAU (Valor Atualizado Unitário, valor unitario actualizado), no viene en el kit, porque solo encontramos esa cifra dentro del Sero. Quedan fuera los prefabricados, los edificios de estacionamientos, las obras por partes, los condominios, los consorcios y las empresas con contabilidad regular. El Sero se encarga de actualizar los créditos según la Selic (la tasa de interés de referencia de Brasil). Todavía no hemos comparado los resultados con una liquidación real.

## El proceso, de principio a fin

1. **Leer la norma** 🧠 sesión con Nei: abrir la IN (Instrucción Normativa) 2.021/2021 compilada y el Manual do Sero, y anotar cada regla en `FATOS.md`, con artículo y fecha.
2. **Escribir la regla** 🧠: modificar `calculadora/motor.js` y solo ese archivo.
3. **Probar** ⚙️ `node --test`: cada regla nueva recibe una prueba, de preferencia con un ejemplo del manual.
4. **Revisar la pantalla** 🧠: abrir `calculadora/index.html` en 1366, 390 y 320 px.
5. **Actualizar la guía** 🧠: `guia/index.html`, `guia/en/` y `guia/es/`, con la misma regla en los tres README.
6. **Publicar** ⚙️ `git push`: GitHub Pages publica automáticamente.
7. **Revisar en enero** 🧠: cada año, verificar si cambió la norma o el manual y actualizar la fecha en `FATOS.md`.

## Aviso

Material educativo. La norma puede cambiar y cada obra tiene detalles que una calculadora no ve. El valor que cuenta es el del Sero. Antes de concluir la liquidación, hable con un contador. Licencia MIT.
