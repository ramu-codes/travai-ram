/**
 * File: routes/tripRoutes.js
 * Purpose: Exposes authenticated saved-trip and favourite operations.
 * Authentication: Every endpoint requires a verified bearer token.
 */
const express = require('express');
const asyncHandler = require('../utils/asyncHandler');
const { requireAuth } = require('../middleware/authMiddleware');
const controller = require('../controllers/tripController');

const router = express.Router();
router.use(requireAuth);
router.get('/', asyncHandler(controller.listTrips));
router.post('/', asyncHandler(controller.saveTrip));
router.delete('/:id', asyncHandler(controller.deleteTrip));
router.get('/favourites/list', asyncHandler(controller.listFavourites));
router.post('/favourites/:placeId', asyncHandler(controller.addFavourite));
router.delete('/favourites/:placeId', asyncHandler(controller.removeFavourite));

module.exports = router;
