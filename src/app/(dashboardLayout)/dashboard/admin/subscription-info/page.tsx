'use client'

import { Button } from '@/components/atoms/button';
import SubscriptionPlan from '@/components/common/Cards/SubscriptionPlan';
import { Feature } from '@/types/common';
import React, { useState } from 'react';



export const featureOptions = [ { id: 'accessListings', value: 'accessListings', label: 'Access to Listings!', description: '' }, { id: 'priorityListings', value: 'priorityListings', label: 'Priority Listings!', description: 'Enhanced visibility for listings.' }, { id: 'verifiedProfile', value: 'verifiedProfile', label: 'Verified Profile!', description: 'Verification badge to build trust.' }, { id: 'basicMarketInsights', value: 'basicMarketInsights', label: 'Basic Market Insights!', description: 'Access to regular reports on market trends.' }, { id: 'basicMessaging', value: 'basicMessaging', label: 'Basic Messaging!', description: '' }, { id: 'accessToAgentNetwork', value: 'accessToAgentNetwork', label: 'Access to Agent Network!', description: '' }, // Add more features here... 
 ];

export default function HomePage() {


 
  const [basicTitle, setBasicTitle] = useState('');
  const [basicDesc, setBasicDesc] = useState('');
  const [basicPrice, setBasicPrice] = useState(0);
  const [basicFeatures, setBasicFeatures] = useState<Feature[]>([]); // ✅ typed
  const [primeTitle, setPrimeTitle] = useState('');
  const [primeDesc, setPrimeDesc] = useState('');
  const [primePrice, setPrimePrice] = useState(0);
  const [primeFeatures, setPrimeFeatures] = useState<Feature[]>([]); // ✅ typed

  return (
    <div>

    
      <div className="flex justify-end items-end p-6">
        
        <Button onClick={() => alert('Subscription Plans Updated!')}>All Save Change</Button>
      </div>

      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">

      <SubscriptionPlan
        code="BASIC"
        planName="Yofarm Hub Basic"
        allFeatures={featureOptions}
      />

      <SubscriptionPlan
        code="PRIME"
        planName="Yofarm Hub Prime"
        allFeatures={featureOptions}
      />

      <SubscriptionPlan
        code="ENTERPRISE"
        planName="Yofarm Hub Enterprise"
        allFeatures={featureOptions}
      
      />
    </div>
    </div>

  
  );
}
