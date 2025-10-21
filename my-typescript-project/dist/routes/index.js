"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const controllers_1 = require("../controllers");
const router = (0, express_1.Router)();
router.get('/some-route', controllers_1.SomeController.someMethod);
router.post('/another-route', controllers_1.SomeController.anotherMethod);
exports.default = router;
