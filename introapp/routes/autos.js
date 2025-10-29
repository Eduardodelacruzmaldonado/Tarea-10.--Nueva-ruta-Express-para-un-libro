var express = require('express');
var router = express.Router();

/* GET catalogo autos. */
router.get('/catalogo', function(req, res, next) {
    res.render('cata', {title:'Catalogo de autos',
                                    algo: 'Bienvenido' });
});
router.get('/detalle', function(req, res, next) {
    res.render('detalle', {title: 'Detalle de autos',
        auto:'Mazda 3'})
})

module.exports = router;
