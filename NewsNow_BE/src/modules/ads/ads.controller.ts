import { Request, Response } from "express";
import * as adsService from "./ads.service";
import { catchAsync } from "../../utils/catchAsync";
import { sendError, sendSuccess } from "../../utils/response";

export const getAdsCampaigns = catchAsync(
  async (req: Request, res: Response) => {
    const adsData = await adsService.getAdsCampaigns();

    // Handle empty / failed response
    if (!adsData || adsData.length === 0) {
      return sendError(res, 404, "No ads campaigns found", "ADS_NOT_FOUND");
    }

    return sendSuccess(res, 200, adsData, "ADS_GETS");
  },
);
