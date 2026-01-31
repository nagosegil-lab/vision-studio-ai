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
} from '@react-email/components';
import * as React from 'react';

interface RetentionEmailProps {
  userName?: string;
  creditsGifted: number;
}

export const RetentionEmail = ({ userName, creditsGifted = 10 }: RetentionEmailProps) => {
  const previewText = `We missed you! Here are ${creditsGifted} free credits to get you started again.`;

  return (
    <Html>
      <Head />
      <Preview>{previewText}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Section style={header}>
            <Heading style={h1}>We Missed You! 🎁</Heading>
          </Section>

          <Section style={content}>
            <Text style={text}>
              {userName ? `Hi ${userName},` : 'Hi there,'}
            </Text>
            <Text style={text}>
              We noticed you haven't created any images in a while. As a thank you for being a valued customer, we've added{' '}
              <strong style={highlight}>{creditsGifted} free credits</strong> to your account!
            </Text>
            <Text style={text}>
              Start creating amazing product photos again and transform your business with AI-powered backgrounds.
            </Text>

            <Section style={buttonContainer}>
              <Button style={button} href="https://vision-studio.com/dashboard/studio">
                Start Creating Now
              </Button>
            </Section>

            <Text style={footerText}>
              These credits never expire. Use them whenever you're ready to create stunning product photos.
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
              <Link href="https://vision-studio.com/dashboard/settings" style={link}>
                Account Settings
              </Link>
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

RetentionEmail.PreviewProps = {
  userName: 'John',
  creditsGifted: 10,
} as RetentionEmailProps;

export default RetentionEmail;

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
