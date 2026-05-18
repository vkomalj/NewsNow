import { Router } from "express";
import * as newsController from "./news.controller";

const router = Router();

/**
 * @swagger
 * /api/news:
 *   get:
 *     summary: Get latest news
 *     tags:
 *       - News
 *     parameters:
 *       - name: lang
 *         in: query
 *         required: false
 *         schema:
 *           type: string
 *           example: en
 *       - name: country
 *         in: query
 *         required: false
 *         schema:
 *           type: string
 *           example: US
 *     responses:
 *       200:
 *         description: Success
 */
router.get("/", newsController.getLatestNews);

export default router;
