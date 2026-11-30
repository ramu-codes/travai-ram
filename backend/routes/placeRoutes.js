/**
 * File: routes/placeRoutes.js
 * Purpose: Exposes public, read-only destination discovery endpoints.
 * Endpoints: GET /api/places and GET /api/places/:idOrSlug.
 */
const express = require('express');
const asyncHandler = require('../utils/asyncHandler');
const controller = require('../controllers/destinationController');

const router = express.Router();
router.get('/', asyncHandler(controller.listDestinations));
router.get('/:idOrSlug', asyncHandler(controller.getDestination));

module.exports = router;
