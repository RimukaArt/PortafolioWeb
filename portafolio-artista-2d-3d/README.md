# Portafolio Web - Artista 2D & 3D (v4 Softwares & Niveles)

## Cómo modificar tus programas y nivel de dominio
Abre el archivo `data/config.json` y busca el arreglo `"softwareSkills"` dentro de `"artist"`. Cada herramienta tiene esta estructura editable:

```json
{
  "id": "blender",
  "name": "Blender",
  "shortCode": "BL",
  "category": "Modelado 3D & Render",
  "level": 90,
  "levelLabel": "Avanzado",
  "accentColor": "#f97316",
  "details": "Modelado poligonal, retopología, UVs, rigging básico y render en Cycles/Eevee."
}
```
Puedes editar libremente `name`, `level` (0 a 100), `levelLabel`, `details` o agregar/quitar programas sin tocar el código HTML ni CSS.
