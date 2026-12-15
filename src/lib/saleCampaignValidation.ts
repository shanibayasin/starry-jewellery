import { z } from 'zod';

const sameSitePath = (value: string) =>
  value.startsWith('/') && !value.startsWith('//') && !value.includes('\\');

export const saleCampaignSchema = z
  .object({
    title: z.string().trim().min(1).max(120),
    discountText: z.string().trim().min(1).max(100),
    buttonText: z.string().trim().min(1).max(80),
    buttonLink: z
      .string()
      .trim()
      .min(1)
      .max(2048)
      .refine(sameSitePath, 'Button link must be a same-site path.'),
    startsAt: z.string().datetime(),
    endsAt: z.string().datetime(),
    isActive: z.boolean(),
  })
  .refine((campaign) => Date.parse(campaign.endsAt) > Date.parse(campaign.startsAt), {
    message: 'Campaign end must be after its start.',
    path: ['endsAt'],
  });
