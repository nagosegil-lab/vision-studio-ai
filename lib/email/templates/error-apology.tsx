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

interface ErrorApologyEmailProps {
  userName?: string;
  creditsRefunded: number;
  errorDescription?: string;
}

export const ErrorApologyEmail = ({
  userName,
  creditsRefunded = 1,
  errorDescription,
}: ErrorApologyEmailProps) => {
  const previewText = `We apologize for the inconvenience. We've refunded ${creditsRefunded} credit(s) to your account.`;

  return (
    <Html>
      <Head />
      <Preview>{previewText}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Section style={header}>
            <Heading style={h1}>We're Sorry 😔</Heading>
          </Section>

          <Section style={content}>
            <Text style={text}>
              {userName ? `Hi ${userName},` : 'Hi there,'}
            </Text>
            <Text style={text}>
              We encountered an issue while processing your request. We sincerely apologize for the inconvenience.
            </Text>
            {errorDescription && (
              <Text style={text}>
                <strong>What happened:</strong> {errorDescription}
              </Text>
            )}
            <Text style={text}>
              As compensation, we've automatically refunded <strong style={highlight}>{creditsRefunded} credit(s)</strong> to your account.
            </Text>
            <Text style={text}>
              Please try again - we're here to help if you need anything!
            </Text>

            <Section style={buttonContainer}>
              <Button style={button} href="https://vision-studio.com/dashboard/studio">
                Try Again
              </Button>
            </Section>

            <Text style={footerText}>
              If you continue to experience issues, please contact our support team.
            </Text>
          </Section>

          <Section style={footer}>
            <Text style={footerText}>
              Best regards,<br />
              The Vision Studio AI Team
            </Text>
            <Text style={footerLink}>
              <Link href="https://vision-studio.com/dashboard/help" style={link}>
                Get Help
              </Link>
              {' • '}
              <Link href="https://vision-studio.com" style={link}>
                Visit Vision Studio AI
              </Link>
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

ErrorApologyEmail.PreviewProps = {
  userName: 'John',
  creditsRefunded: 1,
  errorDescription: 'Image processing failed due to a temporary service issue.',
} as ErrorApologyEmailProps;

export default ErrorApologyEmail;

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
  backgroundColor: '#ef4444',
  borderRadius: '8px 8px 0 0',
};

const h1 = {
  color: '#ffffff',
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
