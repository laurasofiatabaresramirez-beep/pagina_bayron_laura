# Guía Completa de Desarrollo Web, Git e Ingeniería de Software — Modelado de Software

---

## 1. Comandos de Navegación en la Terminal (GitBash / Consola)

* `pwd` (*Print Working Directory*): Muestra la ruta exacta de la carpeta en la que te encuentras ubicado dentro de tu equipo.
* `ls`: Lista todos los archivos y carpetas del directorio actual.
  * `ls -l`: Muestra la lista en formato de detalle (permisos, tamaño, fecha).
  * `ls -la` o `ls -a`: Muestra todos los archivos, incluyendo los archivos ocultos (como la carpeta `.git`).
  * `dir`: Comando equivalente a `ls` si usas la terminal predeterminada de Windows (CMD / PowerShell).
* `cd <nombre-carpeta>` (*Change Directory*): Entra a una carpeta específica (distingue entre mayúsculas y minúsculas).
  * `cd ..`: Retrocede un nivel hacia la carpeta superior o carpeta padre.
  * `cd`: Te regresa directamente a la carpeta raíz principal de tu usuario (`~` o `C:\Users\tu-usuario`).
  * `cd /`: Navega hasta la raíz absoluta del sistema operativo.
* `mkdir <nombre-carpeta>` (*Make Directory*): Crea una nueva carpeta.
* `touch <nombre-archivo>`: Crea un archivo nuevo vacío desde la terminal (ejemplo: `touch .gitignore`).
* `cat <nombre-archivo>`: Muestra en la terminal el contenido de un archivo de texto.

---

## 2. Comandos de Git, Ramas y Despliegue (GitHub Pages)

### Configuración e Inicialización
* `git --version` o `git -v`: Verifica la versión instalada de Git en el sistema.
* `git config --global user.name "Tu Nombre"`: Configura tu nombre de usuario global en Git para firmar tus commits.
* `git config --global user.email "tu@email.com"`: Configura tu correo institucional o de GitHub.
* `git init`: Inicializa el repositorio local en la carpeta donde estás ubicado (instala la "cámara de seguridad" creando la carpeta oculta `.git`).

### Ciclo de Trabajo Diario (Snapshots)
* `git status`: Consulta el estado de los archivos en tu directorio de trabajo:
  * `U` (*Untracked*): Archivo nuevo sin rastrear.
  * `A` (*Added/Staged*): Archivo en la zona de espera para el commit.
  * `M` (*Modified*): Archivo vigilado que sufrió cambios.
  * `D` (*Deleted*): Archivo vigilado que fue eliminado.
* `git add .` o `git add -A`: Prepara todos los archivos nuevos y modificados de la carpeta.
* `git add <nombre-archivo>`: Prepara únicamente un archivo específico.
* `git commit -m "Mensaje descriptivo"`: Guarda la foto (*snapshot*) oficial en el historial con un mensaje.
* `git log`: Despliega el historial de todos los commits guardados (autor, fecha y código hash de 7 caracteres).
* `git checkout <hash-commit>` o `git switch --detach <hash-commit>`: Permite "viajar en el tiempo" a una foto anterior para ver cómo estaba el código.
* `git switch -` o `git checkout main`: Regresa el proyecto al estado actual de la rama principal.

### Ramas (*Branches* / *Worktrees*), Conexión Remota y Publicación
* `git branch`: Muestra las ramas del proyecto y resalta en la que estás trabajando[cite: 203].
* `git branch -M main`: Renombra la rama principal por defecto de `master` a `main`.
* `git remote add origin <URL-del-repositorio>`: Vincula tu repositorio local con tu repositorio remoto en GitHub[cite: 200].
* `git remote -v`: Muestra la lista de repositorios remotos configurados y sus URLs.
* `git remote remove <nombre>`: Elimina la conexión con un repositorio remoto.
* `git push -u origin main`: Sube tus commits a GitHub (el atributo `-u` vincula la rama en el primer envío).
* `git pull origin main`: Descarga los cambios más recientes que estén en GitHub hacia tu equipo.
* `ssh-keygen -t ed25519 -C "tu@email.com"`: Genera el par de llaves de seguridad SSH (pública y privada) para conectar Git con GitHub sin escribir contraseña cada vez.
* **GitHub Pages:** Servicio gratuito de GitHub que permite publicar tu página web estática (HTML, CSS y JS) en una URL pública accesible para cualquier persona desde la configuración del repositorio[cite: 201, 208].
* **Ramas y Agentes de IA (*Worktrees*):** Las ramas permiten crear bifurcaciones para trabajar en paralelo sin dañar el código principal[cite: 203]. Las inteligencias artificiales modernas utilizan *worktrees* (árboles de trabajo) basados en Git para que múltiples agentes editen los mismos archivos sin pisarse ni perder información[cite: 203].

---

## 3. Atajos de Teclado, VS Code y Emmet

### Atajos en la Terminal / Consola
* **Tecla `Tab`**: Autocompleta nombres de carpetas y archivos en la terminal. Presionar **Doble `Tab`** muestra las opciones disponibles cuando hay nombres parecidos.
* `code .`: Abre Visual Studio Code posicionado exactamente en la carpeta actual de la terminal (deja un espacio antes del punto).

### Atajos y Comandos de Emmet en HTML/CSS (VS Code)
* `! + Enter` o `html:5 + Enter`: Genera automáticamente la plantilla estructural completa estándar de HTML5.
* `link:css + Enter`: Genera la etiqueta `<link rel="stylesheet" href="style.css">` lista para vincular tu hoja de estilos.
* `a:blank + Enter`: Genera un enlace `<a href="" target="_blank">` para abrir en una pestaña nueva.
* `Cmd/Ctrl + Shift + P`: Abre la paleta de comandos de VS Code (útil para ejecutar `Sort lines ascending` y ordenar reglas CSS alfabéticamente).

### Comandos del Editor de Texto `vi` / `vim` (Integrado en Terminales)
* `i`: Entra en modo inserción/escritura para modificar el texto.
* `Esc`: Sale del modo edición y vuelve a modo lectura/comandos.
* `dd` *(en modo lectura)*: Elimina la línea completa sobre la que está el cursor.
* `yy` *(en modo lectura)*: Copia la línea completa.
* `p`: Pega la línea copiada.
* `:w`: Guarda los cambios (*write*).
* `:q`: Sale del editor (*quit*).
* `:wq` o `:x`: Guarda los cambios y sale del editor.
* `:q!`: Fuerza la salida descartando los cambios sin guardar.

---

## 4. Extensiones Recomendadas de VS Code

* **Live Server**: Crea un servidor local (`localhost`) en tiempo real (*Go Live* o clic derecho -> *Open with Live Server*) que actualiza la página automáticamente en el navegador al presionar `Ctrl + S`[cite: 206].
* **Material Icon Theme**: Cambia los íconos de los archivos y carpetas según su extensión para identificar rápidamente qué tipo de archivo estás editando.

---

## 5. Fundamentos de HTML, CSS y Box Model (Visto en Clase)

### División de Responsabilidades
* **HTML (Maquetado y Semántica):** Define qué elementos existen y su significado estructural (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`), **no** cómo se ven[cite: 200, 201].
* **CSS (Apariencia):** Define el diseño visual mediante reglas compuestas por: **Selector + `{ propiedad: valor; }`**[cite: 201, 208].
* **JavaScript (Lógica e Interactividad):** Maneja variables, alcance (*scope*), tipos de datos y funciones para dar comportamiento dinámico a la página[cite: 207].

### Modelo de Cajas (*Box Model*) y Tipos de Cajas
* **Cajas `block` (Bloque):** Ocupan todo el ancho disponible de su contenedor y generan un salto de línea (ej. `<div>`, `<section>`, `<p>`, `<h1>`)[cite: 197].
* **Cajas `inline` (En línea):** Ocupan solo el ancho de su contenido y se ubican una al lado de la otra (ej. `<a>`, `<span>`, `<img>`)[cite: 197].
* **Propiedades de cada caja:** Contenido (*content*), relleno interno (*padding*), borde (*border*), margen externo (*margin*) y dimensiones (`width` / `height`)[cite: 197].

### Los 3 Principios de CSS
1. **Cascada:** El orden en el que se leen las reglas importa; las reglas que aparecen más abajo sobrescriben a las anteriores si tienen la misma especificidad[cite: 197].
2. **Herencia:** Los elementos hijos heredan propiedades de estilo (como tipografía o color de texto) de sus contenedores padres[cite: 197].
3. **Especificidad (de mayor a menor peso):**
   1. `!important` *(sobrescribe todo; evitar salvo emergencias)*.
   2. Estilo en línea (`style="..."` en HTML).
   3. Selector de ID (`#mi-id` — peso `100`).
   4. Selector de Clase (`.mi-clase` — peso `10`).
   5. Selector de Etiqueta (`h1`, `p`, `div` — peso `1`).

### Metodología BEM, Rutas y Trucos Prácticos
* **Metodología BEM:** Nombra las clases según su rol estructural[cite: 208]:
  * **Bloque:** `.noticia-blog`
  * **Elemento hijo (`__`):** `.noticia-blog__titulo`
  * **Modificador (`--`):** `.noticia-blog--destacado`
* **Rutas relativas:** `./` busca desde el nivel actual; `../` retrocede un nivel hacia la carpeta padre.
* **Íconos SVG:** Se pueden insertar íconos vectoriales ligeros copiando directamente el código de la etiqueta `<svg>` en el HTML[cite: 208].
* **Centrar contenedor:** `width: 1200px; margin: 0 auto;`
* **Limpiar listas y enlaces:** `list-style-type: none;` y `text-decoration: none;`.
* **Desplazamiento suave:** `html { scroll-behavior: smooth; }`.

---

## 6. Teoría de Ingeniería de Software y Metodologías (Enfoque del Curso)

### Ciclos de Vida del Software
* **Modelo en Cascada (*Waterfall*):** Secuencial y rígido. Funciona únicamente si los requerimientos están completamente claros y definidos desde el inicio, ya que no se valida con el cliente hasta etapas finales[cite: 200].
* **Modelo Iterativo e Incremental / Espiral:** Construye el software por partes, evaluando riesgos y priorizando desde el inicio los componentes que aportan mayor valor al cliente[cite: 200].
* **Modelo en V:** Relaciona cada fase de desarrollo con su respectiva fase de pruebas y validación[cite: 203].
* **Metodologías Ágiles (Scrum y Extreme Programming):** Enfocadas en el trabajo colaborativo en equipos multidisciplinarios mediante entregas cortas, roles definidos, artefactos y reuniones periódicas[cite: 197, 200, 203].

### Ingeniería de Requerimientos
* **Definición:** Descripción formal y detallada de las necesidades y expectativas del cliente[cite: 198]. Debe ser clara para que el cliente la entienda, pero lo suficientemente técnica para que el desarrollador sepa qué construir[cite: 199].
* **Tipos:** Funcionales (qué debe hacer el sistema), de rendimiento (tiempos de respuesta) y de apariencia (interfaz y diseño)[cite: 198].
* **Problema vs. Consecuencia:** Al indagar, hay que identificar la causa raíz real del problema y no quedarse solo con los síntomas o consecuencias visibles[cite: 199].
* **Gestión de Cambios:** Es vital documentar y versionar los requerimientos porque evolucionan con el tiempo; así el equipo sabe si trabaja sobre la versión final o una preliminar[cite: 198, 205].

### Formulación de Proyecto y Modelado (Segunda Parte del Curso)
* **Origen del Proyecto:** Todo proyecto debe formularse a partir de una **Necesidad** (resolver una carencia o falla) o una **Oportunidad** (mejorar o automatizar algo que ya existe)[cite: 209].
* **Diagramas de Modelado:** Para diseñar la solución antes de programar a gran escala se utilizan **Casos de Uso** (y sus diagramas), **Diagramas de Flujo** y modelos de **Bases de Datos Relacionales**[cite: 198, 210].

---

## 7. Consejos Prácticos del Profesor (IA, Productividad y Herramientas)

* **Uso estratégico de la IA (Arquitecturas Agénticas):** La IA no reemplaza saber ingeniería de software[cite: 206]. Si entiendes la estructura del proyecto (vistas, componentes, estilos), puedes hacer ajustes puntuales tú mismo sin gastar tokens ni tiempo pidiéndoselo al chat[cite: 206].
* **Redacción propia antes de usar IA:** Al formular el problema o propuesta de un proyecto, escribe primero tus propias ideas y observaciones del entorno; usa la IA después para pulir, aclarar o estructurar tu texto, nunca para que invente el problema por ti[cite: 209].
* **Referencias visuales (*Benchmarking*):** Antes de maquetar una web, analiza páginas existentes (como tiendas o portales universitarios) para tomar ideas de cómo organizan sus tarjetas, menús y secciones[cite: 207].
* **Navegación visual sin escribir rutas:** Arrastra una carpeta desde el Explorador de Archivos y suéltala dentro de GitBash para pegar su ruta completa automáticamente, o suéltala sobre el ícono de VS Code para abrir el proyecto al instante.
* **VS Code Port Forwarding (Túneles de prueba):** En la pestaña **Ports** de VS Code, agrega el puerto `5500` (de Live Server), cambia su visibilidad a `Public` y obtendrás una URL pública temporal respaldada por GitHub para mostrar tu avance en vivo.
* **GitHub Student Developer Pack:** Ingresa a [education.github.com](https://education.github.com) con tu correo institucional universitario para obtener herramientas gratuitas como **GitHub Copilot**.
* **El archivo `.gitignore`:** Se crea en la raíz del proyecto para indicarle a Git qué archivos o carpetas nunca debe subir al repositorio (como contraseñas en `.env`, carpetas de caché `__pycache__/`, librerías `node_modules/` o archivos del sistema como `.DS_Store`).