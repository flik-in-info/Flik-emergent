import React from 'react';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';

const inputClass =
  'bg-white border-black/15 text-[#0A0B0A] placeholder:text-neutral-400 focus-visible:ring-[#22E55A] focus-visible:border-[#0A0B0A]';

const labelClass = 'text-[#0A0B0A] text-xs font-mono uppercase tracking-wider font-medium';

const ContactFormFields = ({ form, update, onInterestChange, interestOptions }) => (
  <>
    <div className="grid sm:grid-cols-2 gap-4">
      <div className="space-y-1.5">
        <Label htmlFor="contact-name" className={labelClass}>
          Full Name
        </Label>
        <Input
          id="contact-name"
          data-testid="contact-fullname"
          value={form.fullName}
          onChange={update('fullName')}
          placeholder="Your full name"
          required
          className={inputClass}
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="contact-phone" className={labelClass}>
          Phone
        </Label>
        <Input
          id="contact-phone"
          data-testid="contact-phone"
          type="tel"
          value={form.phone}
          onChange={update('phone')}
          placeholder="+91 98xx-xxxxxx"
          className={inputClass}
        />
      </div>
    </div>

    <div className="space-y-1.5">
      <Label htmlFor="contact-email" className={labelClass}>
        Work Email
      </Label>
      <Input
        id="contact-email"
        data-testid="contact-email"
        type="email"
        value={form.email}
        onChange={update('email')}
        placeholder="you@company.com"
        required
        className={inputClass}
      />
    </div>

    <div className="space-y-1.5">
      <Label htmlFor="contact-interest" className={labelClass}>
        Deployment Scope
      </Label>
      <Select value={form.interest} onValueChange={onInterestChange}>
        <SelectTrigger
          id="contact-interest"
          data-testid="contact-interest"
          className="bg-white border-black/15 text-[#0A0B0A] focus:ring-[#22E55A] data-[placeholder]:text-neutral-400"
        >
          <SelectValue placeholder="Select primary requirement" />
        </SelectTrigger>
        <SelectContent className="bg-white border-black/15 text-[#0A0B0A]">
          {interestOptions.map((option) => (
            <SelectItem
              key={option}
              value={option}
              data-testid={`contact-interest-${option.toLowerCase().replace(/\s+/g, '-')}`}
              className="focus:bg-[#22E55A]/20 focus:text-[#0A0B0A]"
            >
              {option}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>

    <div className="space-y-1.5">
      <Label htmlFor="contact-message" className={labelClass}>
        Project Details
      </Label>
      <Textarea
        id="contact-message"
        data-testid="contact-message"
        value={form.message}
        onChange={update('message')}
        placeholder="City, project units, launch timeline, and sample flat plans"
        rows={4}
        className={`${inputClass} resize-none`}
      />
    </div>

    <input
      type="text"
      name="botcheck"
      value={form.botcheck || ''}
      onChange={update('botcheck')}
      tabIndex={-1}
      autoComplete="off"
      aria-hidden="true"
      style={{ display: 'none', position: 'absolute', left: '-9999px', opacity: 0 }}
    />
  </>
);

export default ContactFormFields;
