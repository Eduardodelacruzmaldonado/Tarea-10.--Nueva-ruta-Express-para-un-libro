var express = require('express');
var router = express.Router();

router.get('/detalle', function(req, res, next) {
    res.render('libroDetalle', {
        libro: {
            titulo: 'Dune',
            imagenUrl: '/images/LibrosLargos.jpg'
        }
    });
});

module.exports = router;