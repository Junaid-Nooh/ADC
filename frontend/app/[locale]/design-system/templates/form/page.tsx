import { FormPageTemplate } from '@/components/templates';
import { Input, Textarea, Select, FieldLabel } from '@/components/form';
import Button from '@/components/Button';

export default function FormTemplateDemo() {
  return (
    <FormPageTemplate
      hero={{
        eyebrow: 'Get in touch',
        title: 'Contact us',
        body: 'Have a question? Our team will get back to you within two working days.',
      }}
      formSlot={
        <form className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <FieldLabel htmlFor="t-first" required>First name</FieldLabel>
              <Input id="t-first" placeholder="Jane" />
            </div>
            <div>
              <FieldLabel htmlFor="t-last" required>Last name</FieldLabel>
              <Input id="t-last" placeholder="Doe" />
            </div>
          </div>
          <div>
            <FieldLabel htmlFor="t-email" required>Email</FieldLabel>
            <Input id="t-email" type="email" placeholder="you@example.com" />
          </div>
          <div>
            <FieldLabel htmlFor="t-subject">Subject</FieldLabel>
            <Select id="t-subject">
              <option value="">Choose…</option>
              <option value="member">Membership</option>
              <option value="event">Event</option>
              <option value="other">Other</option>
            </Select>
          </div>
          <div>
            <FieldLabel htmlFor="t-msg">Message</FieldLabel>
            <Textarea id="t-msg" placeholder="How can we help?" />
          </div>
          <Button variant="brand" size="lg">Send</Button>
        </form>
      }
      sidePanelSlot={
        <div className="space-y-6 text-body-md">
          <div>
            <h3 className="text-heading-1 font-semibold mb-2">Main office</h3>
            <p className="text-foreground-muted">Abu Dhabi, UAE</p>
          </div>
          <div>
            <h3 className="text-heading-1 font-semibold mb-2">Working hours</h3>
            <p className="text-foreground-muted">Sun–Thu · 8:00 — 16:00</p>
          </div>
        </div>
      }
    />
  );
}
