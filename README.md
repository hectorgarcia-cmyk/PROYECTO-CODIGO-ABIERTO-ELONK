# PROYECTO CODIGO ABIERTO ELONK

Aplicacion web construida con React y Vite.

## Requisitos

- Node.js 20 o superior
- Git

## Como ejecutar

```bash
cd app
npm install
npm run dev
```

La aplicacion queda disponible en http://localhost:5173

## Estructura

```
PROYECTO CODIGO ABIERTO ELONK/
├── README.md              Este archivo
├── .gitignore             Lo que Git no debe guardar
└── app/                   La aplicacion
    ├── index.html         Pagina base que carga todo
    ├── package.json       Dependencias y comandos
    ├── vite.config.js     Configuracion de Vite
    ├── public/            Archivos publicos (iconos, imagenes)
    └── src/               El codigo
        ├── main.jsx       Punto de entrada
        ├── App.jsx        Componente principal
        ├── App.css        Estilos del componente
        └── index.css      Estilos globales
```

## Comandos

| Comando | Que hace |
|---|---|
| `npm run dev` | Levanta el servidor de desarrollo |
| `npm run build` | Genera la version final para publicar |
| `npm run preview` | Prueba la version final |
| `npm run lint` | Revisa errores en el codigo |

## Autor

Hector Fabio Garcia Vinasco
