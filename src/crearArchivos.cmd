@echo off
mkdir config
type nul > config\dbConfig.mjs

mkdir models
type nul > models\SuperHero.mjs

mkdir repositories
type nul > repositories\Irepository.mjs
type nul > repositories\SuperHeroRepository.mjs

mkdir services
type nul > services\SuperheroesService.mjs

mkdir controllers
type nul > controllers\superheroesController.mjs

mkdir routes
type nul > routes\superHeroRoutes.mjs

mkdir views
type nul > views\responseView.mjs

type nul > app.mjs

echo Estructura de carpetas y archivos creada exitosamente!


