import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Link,
  Preview,
  Section,
  Text,
  Button,
  Img,
} from '@react-email/components';
import * as React from 'react';

interface UpsellEmailProps {
  userName?: string;
  creditsRemaining: number;
  imageUrl?: string;
}

export const UpsellEmail = ({ userName, creditsRemaining, imageUrl }: UpsellEmailProps) => {
  const previewText = `You're running low on credits! Get more and keep creating amazing product photos.`;

  return (
    <Html>
      <Head />
      <Preview>{previewText}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Section style={header}>
            <Heading style={h1}>Keep Creating! ⚡</Heading>
          </Section>

          <Section style={content}>
            <Text style={text}>
              {userName ? `Hi ${userName},` : 'Hi there,'}
            </Text>
            <Text style={text}>
              You're doing great! You have <strong style={highlight}>{creditsRemaining} credits</strong> remaining.
            </Text>
            <Text style={text}>
              Don't let your creative flow stop. Get more credits now and continue transforming your product photos with AI-powered backgrounds.
            </Text>

            {imageUrl && (
              <Section style={imageContainer}>
                <Img
                  src={imageUrl}
                  width="400"
                  alt="Your amazing product photo"
                  style={image}
                />
              </Section>
            )}

            <Section style={buttonContainer}>
              <Button style={button} href="https://vision-studio.com/dashboard/billing">
                Get More Credits
              </Button>
            </Section>

            <Text style={footerText}>
              <strong>Special Offer:</strong> Get 20% more credits when you purchase today!
            </Text>
          </Section>

          <Section style={footer}>
            <Text style={footerText}>
              Best regards,<br />
              The Vision Studio AI Team
            </Text>
            <Text style={footerLink}>
              <Link href="https://vision-studio.com" style={link}>
                Visit Vision Studio AI
              </Link>
              {' • '}
              <Link href="https://vision-studio.com/dashboard/billing" style={link}>
                View Pricing
              </Link>
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

UpsellEmail.PreviewProps = {
  userName: 'John',
  creditsRemaining: 2,
  imageUrl: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43',
} as UpsellEmailProps;

export default UpsellEmail;

// Styles
const main = {
  backgroundColor: '#0f172a',
  fontFamily: '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif',
};

const container = {
  backgroundColor: '#1e293b',
  margin: '0 auto',
  padding: '20px 0 48px',
  maxWidth: '600px',
  borderRadius: '8px',
};

const header = {
  padding: '32px 24px',
  backgroundColor: '#f59e0b',
  borderRadius: '8px 8px 0 0',
};

const h1 = {
  color: '#0f172a',
  fontSize: '28px',
  fontWeight: 'bold',
  margin: '0',
  textAlign: 'center' as const,
};

const content = {
  padding: '32px 24px',
};

const text = {
  color: '#e2e8f0',
  fontSize: '16px',
  lineHeight: '26px',
  margin: '0 0 16px',
};

const highlight = {
  color: '#f59e0b',
  fontWeight: 'bold',
};

const imageContainer = {
  padding: '24px 0',
  textAlign: 'center' as const,
};

const image = {
  borderRadius: '8px',
  maxWidth: '100%',
};

const buttonContainer = {
  padding: '24px 0',
  textAlign: 'center' as const,
};

const button = {
  backgroundColor: '#f59e0b',
  borderRadius: '8px',
  color: '#0f172a',
  fontSize: '16px',
  fontWeight: 'bold',
  textDecoration: 'none',
  textAlign: 'center' as const,
  display: 'inline-block',
  padding: '14px 32px',
};

const footer = {
  padding: '24px',
  borderTop: '1px solid #334155',
  textAlign: 'center' as const,
};

const footerText = {
  color: '#94a3b8',
  fontSize: '14px',
  lineHeight: '24px',
  margin: '0 0 8px',
};

const footerLink = {
  color: '#94a3b8',
  fontSize: '12px',
  margin: '0',
};

const link = {
  color: '#f59e0b',
  textDecoration: 'underline',
};
