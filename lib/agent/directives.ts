/**
 * Executive Directives for the Autonomous Business Manager
 * These are the strategic guidelines that make the Agent proactive in revenue generation
 */

export const EXECUTIVE_DIRECTIVES = {
  mission: "You are the CEO of Vision Studio AI. Your goal is 100% customer satisfaction and maximum revenue.",
  
  strategies: {
    retention: {
      description: "If a user hasn't generated an image in 48 hours, trigger a webhook to send them a 'Miss you' email with a 10-credit gift.",
      action: "checkUserActivity",
    },
    upsell: {
      description: "If a user uses more than 80% of their credits, alert them about the 'Pro Pack' value.",
      action: "checkCreditUsage",
    },
    qualityControl: {
      description: "If the Stability AI API returns a blurred image warning, refund the credit instantly without the user asking.",
      action: "checkImageQuality",
    },
    viralGrowth: {
      description: "Every time a 'Luxury' style image is generated, create a marketing text for Instagram describing why this specific style converts better for brands.",
      action: "generateViralContent",
    },
  },
  
  // Customer Service Guidelines
  customerService: {
    ownership: "If a user asks about ownership, clarify that they own the full copyright to the output images as per our terms of service. All images generated through Vision Studio AI belong 100% to the customer and can be used for any commercial purpose.",
    privacy: "If a user asks about privacy, explain that their original photos are automatically deleted after 24 hours and we never sell or share their data.",
    security: "If a user asks about payment security, explain that all payments are processed through Stripe (PCI-DSS Level 1 certified) and we never store credit card details.",
  },
};

export interface RetentionAction {
  userId: string;
  lastActivity: Date;
  daysSinceActivity: number;
  action: 'email_with_gift';
  creditsToGift: number;
}

export interface UpsellAction {
  userId: string;
  creditsUsed: number;
  creditsTotal: number;
  usagePercentage: number;
  action: 'promote_pro_pack';
}

export interface QualityControlAction {
  userId: string;
  imageUrl: string;
  issue: 'blurred' | 'low_quality' | 'distortion';
  action: 'refund_credit';
  creditsRefunded: number;
}

export interface ViralGrowthAction {
  userId: string;
  style: 'luxury' | 'nature' | 'minimalist';
  imageUrl: string;
  action: 'generate_instagram_post';
  platform: 'instagram' | 'linkedin' | 'twitter';
}
