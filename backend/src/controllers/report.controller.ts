import { NextFunction, Request, Response } from 'express';
import { isValidObjectId } from 'mongoose';
import { AppError } from '../middleware/error.middleware';
import { Report } from '../models/report.model';

const isNonEmptyString = (value: unknown): value is string =>
  typeof value === 'string' && value.trim().length > 0;

const findReportOrFail = async (id: string) => {
  if (!isValidObjectId(id)) {
    throw new AppError(404, 'Report not found');
  }

  const report = await Report.findById(id);
  if (!report) {
    throw new AppError(404, 'Report not found');
  }

  return report;
};

export const createReport = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { agentName, location } = req.body;

    if (!isNonEmptyString(agentName)) {
      throw new AppError(400, 'agentName is required');
    }

    if (!isNonEmptyString(location)) {
      throw new AppError(400, 'location is required');
    }

    const report = await Report.create({
      agentName: agentName.trim(),
      location: location.trim(),
      status: 'draft',
      startedAt: new Date(),
      attachments: []
    });

    res.status(201).json({ success: true, data: report });
  } catch (error) {
    next(error);
  }
};

export const addAttachments = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { urls } = req.body;

    if (!Array.isArray(urls) || urls.length === 0) {
      throw new AppError(400, 'urls must be a non-empty array');
    }

    const invalidUrl = urls.find((url) => !isNonEmptyString(url));
    if (invalidUrl !== undefined) {
      throw new AppError(400, 'Each attachment url must be a non-empty string');
    }

    const report = await findReportOrFail(id);
    const receivedAt = new Date();

    report.attachments.push(
      ...urls.map((url: string) => ({
        url: url.trim(),
        receivedAt
      }))
    );

    await report.save();
    res.status(200).json({ success: true, data: report });
  } catch (error) {
    next(error);
  }
};

export const submitReport = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const report = await findReportOrFail(id);

    if (report.status === 'submitted') {
      throw new AppError(400, 'Report is already submitted');
    }

    report.status = 'submitted';
    report.submittedAt = new Date();

    await report.save();
    res.status(200).json({ success: true, data: report });
  } catch (error) {
    next(error);
  }
};

export const getReportById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const report = await findReportOrFail(req.params.id);
    res.status(200).json({ success: true, data: report });
  } catch (error) {
    next(error);
  }
};
