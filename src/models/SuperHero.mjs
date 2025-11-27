// ----------------------------------------------------------
// Definir el Modelo de Datos SuperHero
// -----------------------------------------------------------
import mongoose from 'mongoose'; 
const superheroSchema = new mongoose.Schema( {
       
        nombreSuperHeroe: { type: String, required: true }, 
        nombreReal: { type: String, required: true }, 
        edad: { type: Number, min: 0 }, 
        planetaOrigen: {type: String, default: 'Desconocido' }, 
        debilidad:  { type: String } , 
        poderes: [String], 
        aliados: [String], 
        enemigos: [String], 
        creador: { type: String, required: true },
        createdAt: { type: Date, default: Date.now } 

    }); 

const superHero = mongoose.model ('SuperHero', superheroSchema, 'Grupo XVI'); 


export default superHero 
