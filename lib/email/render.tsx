/**
 * Email Template Renderer
 * Converts React Email components to HTML
 */

import { render } from '@react-email/components';
import { RetentionEmail } from './templates/retention';
import { UpsellEmail } from './templates/upsell';
import { ErrorApologyEmail } from './templates/error-apology';

export type EmailTemplate = 'retention' | 'upsell' | 'error-apology';

interface EmailTemplateProps {
  retention: {
    userName?: string;
    creditsGifted: number;
  };
  upsell: {
    userName?: string;
    creditsRemaining: number;
    imageUrl?: string;
  };
  'error-apology': {
    userName?: string;
    creditsRefunded: number;
    errorDescription?: string;
  };
}

/**
 * Render email template to HTML
 */
export async function renderEmailTemplate<T extends EmailTemplate>(
  template: T,
  props: EmailTemplateProps[T]
): Promise<string> {
  let component: React.ReactElement;

  switch (template) {
    case 'retention':
      component = <RetentionEmail {...(props as EmailTemplateProps['retention'])} />;
      break;
    case 'upsell':
      component = <UpsellEmail {...(props as EmailTemplateProps['upsell'])} />;
      break;
    case 'error-apology':
      component = <ErrorApologyEmail {...(props as EmailTemplateProps['error-apology'])} />;
      break;
    default:
      throw new Error(`Unknown email template: ${template}`);
  }

  return await render(component);
}

/**
 * Get plain text version of email (for fallback)
 */
export function getEmailPlainText(template: EmailTemplate, props: EmailTemplateProps[EmailTemplate]): string {
  switch (template) {
    case 'retention':
      const retentionProps = props as EmailTemplateProps['retention'];
      return `Hi ${retentionProps.userName || 'there'},

We noticed you haven't created any images in a while. As a thank you for being a valued customer, we've added ${retentionProps.creditsGifted} free credits to your account!

Start creating amazing product photos again: https://vision-studio.com/dashboard/studio

Best regards,
The Vision Studio AI Team`;
    case 'upsell':
      const upsellProps = props as EmailTemplateProps['upsell'];
      return `Hi ${upsellProps.userName || 'there'},

You're doing great! You have ${upsellProps.creditsRemaining} credits remaining.

Don't let your creative flow stop. Get more credits now: https://vision-studio.com/dashboard/billing

Best regards,
The Vision Studio AI Team`;
    case 'error-apology':
      const errorProps = props as EmailTemplateProps['error-apology'];
      return `Hi ${errorProps.userName || 'there'},

We encountered an issue while processing your request. We sincerely apologize for the inconvenience.

As compensation, we've automatically refunded ${errorProps.creditsRefunded} credit(s) to your account.

Please try again: https://vision-studio.com/dashboard/studio

Best regards,
The Vision Studio AI Team`;
    default:
      throw new Error(`Unknown email template: ${template}`);
  }
}
