import React from 'react';
import { contactDetails } from '../site.js';

const entries = [
  { label: 'Адрес', field: 'address', path: 'M20 10c0 5-8 10-8 10S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z' },
  { label: 'Время работы ПВЗ', field: 'hours', path: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v5l3 2' },
  { label: 'Телефон', field: 'phone', path: 'm7 3 3 4-2 2c1 3 4 6 7 7l2-2 4 3v2a2 2 0 0 1-2 2C10 21 3 14 3 5a2 2 0 0 1 2-2Z' },
  { label: 'Электронная почта', field: 'email', path: 'M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM3 7l9 6 9-6' },
];

export default function ContactList({ addressHref }) {
  const links = { address: addressHref, phone: contactDetails.phoneHref, email: `mailto:${contactDetails.email}` };

  return (
    <address className="contact-list">
      <ul>
        {entries.map(({ label, field, path }) => (
          <li key={field}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={path} />
            </svg>
            <span>
              <span className="is-sr-only">{label}: </span>
              {links[field] ? <a href={links[field]}>{contactDetails[field]}</a> : contactDetails[field]}
            </span>
          </li>
        ))}
      </ul>
    </address>
  );
}
