'use client';

import { use } from 'react';
import MemberProfile from '../../components/membres/MemberProfile';

export default function MemberProfilePage({ params }) {
  const { id } = use(params);
  return <MemberProfile memberId={id} />;
}
