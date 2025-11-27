import SuperHero from '../models/SuperHero.mjs'; 
import IRepository from './IRepository.mjs'; 


class SuperHeroRepository extends IRepository { 
    async obtenerPorId(id) { 
        return await SuperHero.findById(id); 
    } 
    async obtenerTodos () { 
        return await SuperHero.find({}); 
    } 
    async buscarPorAtributo(atributo, valor) { 
        RESOLVER 
    } 
    async obtenerMayoresDe30() { 
        RESOLVER 
    } 
        //Crear superhéroe
    async crear(superheroe) {
        const nuevoSuperheroe = new SuperHero(superheroe);
        return await nuevoSuperheroe.save();
    }
} 
export default new SuperHeroRepository(); 