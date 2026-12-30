import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const base = {
  titulo: z.string(),
  descripcion: z.string().max(165),
  fecha: z.coerce.date(),
  actualizado: z.coerce.date().optional(),
  borrador: z.boolean().default(false),
};

export const collections = {
  rutas: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/rutas' }),
    schema: z.object({
      ...base,
      nombre: z.string(), // corto, para el mapa y las listas
      resumen: z.string(),
      municipio: z.string(),
      paisaje: z.enum(['costa', 'montaña']),
      dificultad: z.enum(['fácil', 'media', 'difícil']),
      km: z.number(),
      horas: z.string(),
      desnivel: z.number().optional(), // metros de subida
      tipo: z.string(),
      sendero: z.string().optional(),
      inicio: z.string(),
      comoLlegar: z.string(), // lo que se busca en el mapa del móvil
      coord: z.tuple([z.number(), z.number()]), // [longitud, latitud]
      etiqueta: z.enum(['izquierda', 'derecha']).default('derecha'), // lado del nombre en el mapa
      aviso: z.string().optional(),
      imagen: z.string(), // public/img/rutas/<imagen>.webp, <imagen>-p.webp y <imagen>-og.jpg
      imagenAlt: z.string(),
      credito: z.object({ autor: z.string(), enlace: z.string() }).optional(), // solo fotos ajenas CC BY-SA 4.0
      fotos: z.array(z.object({ src: z.string(), alt: z.string(), pie: z.string(), ancho: z.number(), alto: z.number() })).default([]),
    }),
  }),
  guias: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/guias' }),
    schema: z.object({
      ...base,
      dibujo: z.enum(['mochila', 'regalo']), // src/components/Estampa.astro
      bloques: z.array(z.object({
        tipo: z.enum(['marcar', 'tarjetas', 'pasos', 'capas', 'lista', 'aviso']),
        titulo: z.string(),
        texto: z.string().optional(),
        tono: z.enum(['alerta', 'calma']).optional(), // color del recuadro
        extra: z.boolean().default(false), // en «marcar»: no cuenta para tener la mochila lista
        enlace: z.tuple([z.string(), z.string()]).optional(),
        lista: z.array(z.object({ icono: z.string().optional(), nombre: z.string(), texto: z.string().optional(), enlace: z.tuple([z.string(), z.string()]).optional() })).default([]),
      })),
      rutas: z.array(z.string()).default([]), // rutas que se enseñan al final
    }),
  }),
};
