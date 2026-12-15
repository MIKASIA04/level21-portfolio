import React from 'react';
import { ContactSection } from '../components/ContactSection';

interface ContactPageProps {
  preselectedPillar?: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({ preselectedPillar }) => (
  <div className="page-view page-contact">
    <ContactSection preselectedPillar={preselectedPillar} />
  </div>
);
