import React from 'react';

interface Organization {
  id: number;
  name: string;
  offers: number;
}

interface OrganizationDetailsProps {
  organization: Organization;
}

const OrganizationDetails: React.FC<OrganizationDetailsProps> = ({ organization }) => {
  return (
    <div>
      <h2>{organization.name}</h2>
      <p>Offers: {organization.offers}</p>
      {/* Add more details here */}
    </div>
  );
};

export default OrganizationDetails;