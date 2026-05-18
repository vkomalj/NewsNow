import { Request, Response } from "express";
import * as newsService from "./news.service";
import { catchAsync } from "../../utils/catchAsync";
import { sendSuccess } from "../../utils/response";

export const getLatestNews = catchAsync(async (req: Request, res: Response) => {
  const lang = (req.query.lang as string) || "en";
  const country = (req.query.country as string) || "US";
  const offset = parseInt((req.query.offset as string) || "0", 10);
  const limit = parseInt((req.query.limit as string) || "6", 10);

  const news = await newsService.getLatestNews(lang, country, offset, limit);
  sendSuccess(res, 200, news, "New gets successfully ", "NEWS_SUCCESS");
});
