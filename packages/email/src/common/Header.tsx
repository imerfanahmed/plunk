import {Section, Text} from '@react-email/components';
import * as React from 'react';

export function Header() {
  return (
    <Section className="border-b border-gray-100 bg-white px-8 py-8">
      <Text className="m-0 text-center text-xl font-bold text-gray-900">
        MagicOffice <span className="font-normal text-gray-500">Email Server</span>
      </Text>
    </Section>
  );
}
