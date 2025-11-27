import { obtenerSuperheroePorId, obtenerTodosLosSuperheroes, 
buscarSuperheroesPorAtributo, obtenerSuperheroesMayoresDe30,      } from '../services/superheroesService.mjs'; 

import { renderizarSuperheroe, renderizarListaSuperheroes } 
from '../views/responseView.mjs'; 

import SuperHeroe from '../models/SuperHero.mjs';

// --------------------buscar por ID ---------------------
export async function obtenerSuperheroePorIdController (req, res) { 
try { 
    const {id} = req.params; 
    const superheroe = await obtenerSuperheroePorId(id); 
    if (!superheroe) { 
        return res.status(404).send({ mensaje: 'Superhéroe no encontrado' });
} 
 
    const superheroeFormateado = renderizarSuperheroe (superheroe); 
    res.status(200).json(superheroeFormateado); 
    } catch (error) { 
        res.status(500).send({ mensaje: 'Error al obtener el superhéroe', error: error.message }); 
    } 
} 

// -------------------- obtener todos los superheroes ---------------------
export async function obtenerTodosLosSuperheroesController(req, res) { 
    try { 
        const superheroes = await obtenerTodosLosSuperheroes(); 
        
        const superheroesFormateados = renderizarListaSuperheroes(superheroes); 
        res.status(200).json(superheroesFormateados); 
    } catch (error) { 
        res.status(500).send({ mensaje: 'Error al obtener los superhéroes', 
        error: error.message }); 
    } 
} 

// -------------------- buscar por atributo ---------------------
export async function buscarSuperheroesPorAtributoController (req, res) { 
try { 
    const { atributo, valor } = req.params; 
    const superheroes = await buscarSuperheroesPorAtributo(atributo, valor); 
    if (superheroes.length === 0) {
        return res.status(404).send(   
     
        { mensaje: 'No se encontraron superhéroes con ese atributo' }); 
    } 
     
    const superheroesFormateados = renderizarListaSuperheroes (superheroes); 
    res.status (200).json (superheroesFormateados); 
    } catch (error) { 
        res.status(500).send({ mensaje: 'Error al buscar los superhéroes', 
            error: error.message }); 
    } 
} 

// -------------------- obtener superhéroes mayores de 30 ---------------------
export async function obtenerSuperheroesMayoresDe30Controller (req, res) { 
    try { 
    const superheroes = await obtenerSuperheroesMayoresDe30(); 
    if (superheroes.length === 0) {
        return res.status(404).send(
            { mensaje: 'No se encontraron superhéroes mayores de 30 años' }); 
    } 
     

    const superheroesFormateados = renderizarListaSuperheroes (superheroes); 
    res.status(200).json(superheroesFormateados); 
} catch (error) { 
    res.status(500).send( 
    {mensaje: 'Error al obtener superhéroes mayores de 30', error: error.message}); 
    } 
} 

// -------------------- agregar superhéroe ---------------------
export async function crearSuperheroeController(req, res) {
    try {
        const superheroeCreado = await crearSuperheroe(req.body);
        const superheroeFormateado = renderizarSuperheroe(superheroeCreado);
        res.status(201).json(superheroeFormateado);
    } catch (error) {
        res.status(500).send({ mensaje: 'Error al crear el superhéroe', error: error.message });
    }
}

// export async function crearSuperheroeController(req, res) { 
//     try {
//         const nuevoHeroe = new SuperHeroe(req.body);
//         const heroeGuardado = await nuevoHeroe.save();

//     res.status(201).json({
//       mensaje: "Superhéroe creado correctamente",
//       superheroe: heroeGuardado
//     });
//   } catch (error) {
//     res.status(400).json({
//       error: "Error al crear el superhéroe",
//       detalles: error.message
//     });
//   }
// }

// -------------------- eliminar superhéroe ---------------------
export async function eliminarSuperheroe (req, res) { 
    try {
        const { id } = req.body; 
        const superEliminado = await SuperHeroe.findByIdAndDelete(id);

    if (!superEliminado) {
      return res.status(404).json({ mensaje: "Superhéroe no encontrado" });
    }                                                       
    res.status(200).json({ mensaje: "Superhéroe eliminado con éxito", superheroe: superEliminado });
  } catch (error) {
    res.status(500).json({ mensaje: "Error al eliminar superhéroe", error: error.message });
  }     
}   