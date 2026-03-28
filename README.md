Aquí lo tienes **listo para copiar directamente en tu README.md**, con la instalación en **tercera persona** y la explicación en **primera persona** 👇

---

# Cómo ejecutar este proyecto

## Requisitos

Antes de comenzar, se deberá tener instalado:

* Node.js (versión LTS recomendada)

Podrá comprobarse ejecutando:

```bash
node -v
npm -v
```

Si no estuviera instalado, se podrá instalar siguiendo los pasos indicados a continuación.

---

## Instalación de Node.js (mediante NVM)

Se recomienda utilizar **NVM (Node Version Manager)** para instalar Node.js.

### 1. Instalar NVM

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
```

Después se deberá cargar NVM:

```bash
source ~/.bashrc
```

(Si se utiliza zsh:)

```bash
source ~/.zshrc
```

---

### 2. Instalar la versión LTS de Node.js

```bash
nvm install --lts
```

---

### 3. Verificar instalación

```bash
node -v
npm -v
```

Si se muestran versiones, la instalación se habrá realizado correctamente.

---

## 1. Clonar el repositorio

Se deberá clonar el repositorio y acceder a la carpeta del proyecto:

```bash
git clone <url del repositorio> 
cd nombre-del-proyecto
```

---

## 2. Instalar dependencias

Se deberá ejecutar el siguiente comando:

```bash
npm install
```

Este comando instalará automáticamente todas las dependencias definidas en el archivo `package.json`.

---

## 3. Ejecutar el servidor de desarrollo

Para iniciar el proyecto, se deberá ejecutar:

```bash
npm run dev
```

El proyecto se ejecutará normalmente en:

```
http://localhost:3000
```

---

## Notas importantes

* No será necesario instalar Next.js de forma global.
* Todas las dependencias se instalarán automáticamente mediante `npm install`.
* Este proyecto utiliza la API pública de REST Countries, por lo que no requiere variables de entorno.

---

---

# Breve explicación del desarrollo del proyecto

## Metodología seguida

He desarrollado el proyecto siguiendo una progresión de menor a mayor complejidad.

En primer lugar, creé un proyecto con Next.js y organicé las carpetas siguiendo la siguiente estructura:
* `app/`
* `components/`
* `lib/`
* `types/`

Esto me permitió mantener el código ordenado y fácil de escalar.

---

### 1. Definición de los tipos

Antes de comenzar con los componentes, definí los tipos en el directorio `types`.

Esto me permitió:

* Tipar correctamente los datos recibidos desde la API.
* Evitar errores al acceder a propiedades.
* Trabajar de forma más segura con TypeScript.

---

### 2. Creación de componentes

Posteriormente, construí los componentes principales:

* `Country.tsx`
* `CountryList.tsx`
* `CountryDetail.tsx`

Organicé las responsabilidades de la siguiente manera:

* `Country` se encarga de mostrar la información básica de cada país.
* `CountryList` recibe un array de países y los recorre para renderizarlos.
* `CountryDetail` muestra la información detallada de un país.

---

### 3. Implementación de la lógica (page.tsx)

En el archivo principal `page.tsx` implementé:

* La llamada a la API mediante funciones en `lib/utils.ts`.
* La gestión de estados utilizando `useState`:

  * países
  * países filtrados
  * búsqueda
  * región
  * loading
  * error
* El uso de `useEffect` para realizar la carga inicial de datos.
* La funcionalidad del botón **Buscar**, que filtra los países por nombre.
* El filtrado por región mediante un `<select>`.

---

### 4. Ruta dinámica

Implementé una ruta dinámica:

```
/country/[name]
```

En esta página:

* Obtengo el parámetro mediante `useParams`.
* Realizo una llamada a la API para obtener los datos del país.
* Muestro la información utilizando `CountryDetail`.
* Incluyo un botón para volver a la página principal.

---

## Problemas encontrados y soluciones aplicadas

### 1. Error 400 en la API

Al utilizar el endpoint `/all`, la API devolvía un error 400.

Esto ocurre porque REST Countries requiere especificar los campos a devolver.

La solución fue modificar la llamada a:

```
all?fields=name,flags,population
```

---

### 2. Estructura de datos compleja (languages y currencies)

La API devuelve `languages` y `currencies` como objetos complejos.

Para evitar complicaciones:

* Decidí no transformar los datos.
* Los mostré directamente utilizando `JSON.stringify`.

Esto me permitió simplificar el código y evitar el uso de funciones adicionales.

---

### 3. Gestión del buscador

Inicialmente, el buscador filtraba automáticamente al escribir.

Decidí modificarlo para:

* Funcionar mediante un botón.
* Ejecutar la búsqueda únicamente cuando el usuario pulsa "Buscar".

Esto me permitió tener un mayor control sobre el estado y evitar renders innecesarios.

---

### 4. Pantallas en blanco

Para evitar pantallas en blanco, implementé:

* Un estado `loading` para controlar la carga.
* Un estado `error` para gestionar fallos.
* Renderizado condicional según el estado de la aplicación.

---

## Conclusión

He desarrollado el proyecto de forma progresiva y modular, separando claramente:

* Tipos
* Lógica de API
* Componentes
* Rutas

Durante el desarrollo he reforzado conceptos como:

* Uso de Next.js con App Router
* Gestión de estado con React
* Consumo de APIs REST
* Renderizado dinámico de listas
* Uso de rutas dinámicas
* Manejo de errores y estados de carga

---
