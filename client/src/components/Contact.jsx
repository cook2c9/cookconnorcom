import { useState } from 'react';
import styled from 'styled-components';
import Section from './Section.jsx';
import { profile } from '../data/content.js';

const Panel = styled.div`
  width: 100%;
  max-width: 640px;
  text-align: left;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  background: ${({ theme }) => theme.colors.surface};
  padding: 24px;
`;

const Form = styled.form`
  display: grid;
  gap: 12px;
`;

const Field = styled.label`
  display: grid;
  gap: 6px;
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const inputStyles = `
  width: 100%;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--border);
  color: var(--text);
  border-radius: 10px;
  padding: 12px 14px;
  font: inherit;
  outline: none;
  transition: border-color 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
`;

const Input = styled.input`
  ${inputStyles}
  --border: ${({ theme }) => theme.colors.border};
  --text: ${({ theme }) => theme.colors.text};

  &:focus {
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(239, 35, 60, 0.18);
    background: rgba(255, 255, 255, 0.05);
  }
`;

const Textarea = styled.textarea`
  ${inputStyles}
  --border: ${({ theme }) => theme.colors.border};
  --text: ${({ theme }) => theme.colors.text};
  min-height: 140px;
  resize: vertical;

  &:focus {
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(239, 35, 60, 0.18);
    background: rgba(255, 255, 255, 0.05);
  }
`;

const Submit = styled.button`
  justify-self: start;
  padding: 12px 22px;
  border-radius: ${({ theme }) => theme.radii.pill};
  border: 0;
  background: ${({ theme }) => theme.colors.primary};
  color: #fff;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.primaryHover};
    transform: translateY(-1px);
    box-shadow: ${({ theme }) => theme.shadows.glow};
  }
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const Status = styled.p`
  margin: 0;
  font-size: 0.9rem;
  color: ${({ theme, $kind }) =>
    $kind === 'error' ? theme.colors.danger : theme.colors.success};
`;

const Mailto = styled.p`
  margin: 0 0 18px;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 0.95rem;

  a {
    color: ${({ theme }) => theme.colors.primary};
    font-weight: 500;
  }
`;

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus({ kind: 'ok', text: "Thanks — I'll get back to you soon." });
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus({
        kind: 'error',
        text: 'Could not send. Try emailing me directly instead.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Section
      id="contact"
      eyebrow="04 / Contact"
      title="Let's build something"
      lede="Open to interesting roles, freelance work, and friendly hellos."
      centered
    >
      <Panel>
        <Mailto>
          Prefer email? Reach me at{' '}
          <a href={`mailto:${profile.email}`}>{profile.email}</a>.
        </Mailto>
        <Form onSubmit={onSubmit}>
          <Field>
            Name
            <Input
              required
              value={form.name}
              onChange={update('name')}
              placeholder="Your name"
              autoComplete="name"
            />
          </Field>
          <Field>
            Email
            <Input
              required
              type="email"
              value={form.email}
              onChange={update('email')}
              placeholder="you@example.com"
              autoComplete="email"
            />
          </Field>
          <Field>
            Message
            <Textarea
              required
              value={form.message}
              onChange={update('message')}
              placeholder="What's on your mind?"
            />
          </Field>
          <Submit type="submit" disabled={submitting}>
            {submitting ? 'Sending…' : 'Send message'}
          </Submit>
          {status && <Status $kind={status.kind}>{status.text}</Status>}
        </Form>
      </Panel>
    </Section>
  );
}
