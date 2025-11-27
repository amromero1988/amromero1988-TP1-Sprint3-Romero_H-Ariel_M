import express from 'express'; 
import { 
    obtenerSuperheroePorIdController, 
    obtenerTodosLosSuperheroesController,
    buscarSuperheroesPorAtributoController, 
    obtenerSuperheroesMayoresDe30Controller,
    crearSuperheroeController, eliminarSuperheroe 
} from '../controllers/superheroesController.mjs'; 

const router = express.Router(); 

router.get('/heroes', obtenerTodosLosSuperheroesController); 
router.get('/heroes/:id', obtenerSuperheroePorIdController); 
router.get('/heroes/buscar/:atributo/:valor', buscarSuperheroesPorAtributoController); 
router.get('/heroes/mayores-30', obtenerSuperheroesMayoresDe30Controller);


router.post('/heroes', crearSuperheroeController);
// router.put('/heroes/:id', actualizarSuperheroeController);
// router.delete('/heroes/:id', borrarSuperheroePorIDController);
// router.delete('/heroes/nombre/:nombre', borrarSuperheroePorNombreController);
// router.get('/crear', crearSuperheroeController);
// router.delete('/eliminarSuperheroe/:id', eliminarSuperheroe);

export default router; 
