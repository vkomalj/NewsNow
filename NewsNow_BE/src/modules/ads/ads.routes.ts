import { Router } from 'express';
import * as adsController from './ads.controller';

const router = Router();

/**
 * @swagger
 * /api/ads:
 *   get:
 *     summary: Get Ads Campaigns
 *     description: Fetches a list of mock Google Ads campaigns.
 *     tags: [Ads]
 *     responses:
 *       200:
 *         description: Successful response
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                       name:
 *                         type: string
 *                       status:
 *                         type: string
 *                       impressions:
 *                         type: number
 *                       clicks:
 *                         type: number
 *       500:
 *         description: Server error
 */
router.get('/', adsController.getAdsCampaigns);

export default router;
