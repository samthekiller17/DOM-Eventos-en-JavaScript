# DOM y Eventos en JavaScript

Repositorio práctico enfocado en el aprendizaje y dominio de la manipulación del **Document Object Model (DOM)** y el manejo de **Eventos en JavaScript** (Vanilla JS), organizado de forma progresiva de menor a mayor complejidad.

---

## 🛠️ Tecnologías Utilizadas

- **HTML5:** Estructuración semántica de cada ejercicio.
- **CSS3:** Diseño responsivo, flexbox y estilos visuales interactivos.
- **JavaScript (Vanilla ES6+):** Manipulación del DOM, selectores, escucha de eventos y lógica del cliente.

---

## 📁 Estructura del Proyecto

Cada ejercicio se encuentra desacoplado en su propio directorio independiente con la siguiente arquitectura:

```text
Ejercicio-XX/
├── index.html          # Estructura del ejercicio
├── css/
│   └── estilos.css     # Estilos y diseño visual
└── js/
    └── app.js          # Lógica y eventos en JavaScript
```

---

## 📋 Lista de Ejercicios

| # | Ejercicio | Eventos Clave | Descripción |
|---|-----------|---------------|-------------|
| **01** | **Saludo personalizado** | `click` | Captura el nombre ingresado por el usuario y muestra un saludo dinámico con validación de campo vacío. |
| **02** | **Contador de clics** | `click` | Incrementa un contador visible con cada clic y permite reiniciarlo a cero, con cambio de color al alcanzar 10. |
| **03** | **Vista previa de texto** | `input` | Refleja en tiempo real y letra por letra el contenido ingresado en un campo de texto. |
| **04** | **Cambiador de color** | `change` | Modifica dinámicamente el color de fondo de una tarjeta según la opción seleccionada en un menú desplegable. |
| **05** | **Mensaje al presionar Enter** | `keydown` | Detecta la pulsación de la tecla Enter para registrar una nueva tarea y limpiar el campo de entrada. |
| **06** | **Calculadora de IMC** | `click` | Calcula el índice de masa corporal a partir de peso y estatura, validando datos y clasificando rangos. |
| **07** | **Verificador de contraseña** | `input` | Evalúa en tiempo real la longitud de la contraseña indicando si es corta, aceptable o fuerte con colores representativos. |
| **08** | **Lista de compras** | `click` | Agrega nuevos elementos ingresados por el usuario a una lista no ordenada `<ul>` en pantalla. |
| **09** | **Tarjeta de perfil en vivo** | `input`, `change` | Actualiza instantáneamente una tarjeta de presentación (nombre, profesión e imagen) a partir de un formulario. |
| **10** | **Semáforo interactivo** | `click` | Simula el funcionamiento de un semáforo mediante botones que iluminan las luces roja, amarilla o verde. |
| **11** | **Formulario con validación** | `submit` | Valida un formulario sin recargar la página, verificando campos vacíos, formato de correo (@) y mayoría de edad. |
| **12** | **Tabla de multiplicar** | `click` | Genera y muestra dinámicamente una tabla HTML con la multiplicación del 1 al 10 para el número ingresado. |
| **13** | **Galería de imágenes** | `click` | Cambia la imagen principal y su título al hacer clic en distintas miniaturas, destacando la miniatura activa. |
| **14** | **Calculadora de presupuesto** | `click` | Permite fijar un presupuesto inicial, registrar gastos individuales y calcular el saldo restante con alerta en saldo negativo. |
| **15** | **Gestor de tareas con estado** | `click`, `mouseenter`, `mouseleave` | Aplicación completa para crear tareas con prioridad, marcarlas como completadas, eliminarlas, contarlas y filtrarlas. |

---

## 🚀 Cómo Ejecutar el Proyecto

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/samthekiller17/DOM-Eventos-en-JavaScript.git
   ```

2. **Abrir cualquier ejercicio:**
   - Navega a la carpeta del ejercicio deseado (ej. `Ejercicio-01`).
   - Abre el archivo `index.html` directamente en tu navegador web de preferencia, o usa la extensión **Live Server** en Visual Studio Code.

---

## 👤 Autor

- **Samuel Pérez** - [@samthekiller17](https://github.com/samthekiller17)
- Proyecto desarrollado para la ruta de formación en **Riwi**.
