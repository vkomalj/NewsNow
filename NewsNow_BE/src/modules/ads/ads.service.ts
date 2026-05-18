import { AppError } from '../../utils/AppError';

export const getAdsCampaigns = async () => {
  try {
    const mockCampaigns = [
      { id: '1', name: 'Spring Sale 2026', status: 'ENABLED', impressions: 15400, clicks: 320 },
      { id: '2', name: 'Brand Awareness', status: 'PAUSED', impressions: 50000, clicks: 150 },
    ];

    await new Promise(resolve => setTimeout(resolve, 500));
    
    return mockCampaigns;
  } catch (error) {
    throw new AppError('Could not fetch ads campaigns', 500);
  }
};
